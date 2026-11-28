"""Sintetiza as falas do roteiro com edge-tts (gratuito) e gera a linha do tempo.

Uso:  python scripts/gerar_vozes.py scripts/roteiro_completo.json
Saída: public/audio/<id>.mp3  +  src/data/timeline.json

Gravações reais: coloque gravacoes/<id>.mp3 (ou .wav/.m4a) e rode de novo.
A gravação substitui a voz-guia daquela fala; o tempo das palavras é estimado
pelo tamanho de cada palavra (ou vem do Whisper, se instalado: pip install faster-whisper).

Para cada fala grava: duração real (ffprobe), palavras com tempo (WordBoundary)
e um envelope de volume por quadro (30 fps) usado para a sincronia labial.
"""
import asyncio, json, os, subprocess, sys
import edge_tts

FPS = 30
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(ROOT, "public", "audio")
OUT_JSON = os.path.join(ROOT, "src", "data", "timeline.json")
LEAD_IN = 3.0  # segundos de abertura (título) antes da primeira fala
REC_DIR = os.path.join(ROOT, "gravacoes")


def find_recording(fid):
    for ext in (".mp3", ".wav", ".m4a", ".ogg"):
        p = os.path.join(REC_DIR, fid + ext)
        if os.path.exists(p):
            return p
    return None


def words_from_recording(path, text, dur):
    """Tempo de cada palavra numa gravação humana."""
    try:
        from faster_whisper import WhisperModel  # opcional
        model = WhisperModel("small", compute_type="int8")
        segs, _ = model.transcribe(path, language="pt", word_timestamps=True)
        ws = [{"t": round(w.start, 3), "d": round(w.end - w.start, 3), "w": w.word.strip()} for s in segs for w in s.words]
        if ws:
            return ws
    except Exception:
        pass
    toks = [t.strip(".,!?;:…\"'()") for t in text.split()]
    weights = [max(2, len(t)) for t in toks]
    speech = max(0.5, dur - 0.3)
    acc, out = 0.15, []
    for t, w in zip(toks, weights):
        d = speech * w / sum(weights)
        out.append({"t": round(acc, 3), "d": round(d * 0.9, 3), "w": t})
        acc += d
    return out


async def synth(text, cfg, path):
    comm = edge_tts.Communicate(text, cfg["voice"], rate=cfg["rate"], pitch=cfg["pitch"],
                                boundary="WordBoundary")
    words = []
    with open(path, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append({"t": round(chunk["offset"] / 1e7, 3),
                              "d": round(chunk["duration"] / 1e7, 3),
                              "w": chunk["text"]})
    return words


async def synth_cached(text, cfg, path):
    """Reaproveita o áudio se texto e voz não mudaram; tenta de novo em falhas de rede."""
    meta_path = path[:-4] + ".json"
    key = {"text": text, **cfg}
    if os.path.exists(path) and os.path.exists(meta_path):
        with open(meta_path, encoding="utf-8") as f:
            meta = json.load(f)
        if meta.get("key") == key and meta.get("words"):
            return meta["words"]
    for tentativa in range(5):
        try:
            words = await synth(text, cfg, path)
            break
        except Exception as e:  # rede instável
            print(f"  tentativa {tentativa + 1} falhou: {e}")
            await asyncio.sleep(2 + 2 * tentativa)
    else:
        raise RuntimeError("falha ao sintetizar: " + text)
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump({"key": key, "words": words}, f, ensure_ascii=False)
    return words


def duration(path):
    out = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                   "-of", "default=nw=1:nk=1", path])
    return float(out.strip())


def envelope(path):
    """RMS por quadro, normalizado para 0..1."""
    sr = 16000
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(sr),
                                   "-f", "s16le", "-"])
    import array
    a = array.array("h"); a.frombytes(raw)
    hop = sr // FPS
    vals = []
    for i in range(0, len(a), hop):
        seg = a[i:i + hop]
        if not seg:
            break
        vals.append((sum(x * x for x in seg) / len(seg)) ** 0.5)
    ref = sorted(vals)[int(len(vals) * 0.95)] if vals else 1
    ref = ref or 1
    return [round(min(1.0, v / ref), 2) for v in vals]


async def main(roteiro_path):
    with open(roteiro_path, encoding="utf-8") as f:
        rot = json.load(f)
    os.makedirs(AUDIO_DIR, exist_ok=True)
    t = LEAD_IN
    lines = []
    chapters = {}
    for fala in rot["falas"]:
        cfg = rot["vozes"][fala["speaker"]]
        t += fala.get("pausaAntes", 0)
        cap = fala["id"].split("_")[0]
        if cap not in chapters:
            chapters[cap] = {"id": cap, "start": round((t - fala.get("pausaAntes", 0)) * FPS) if lines else 0}
        path = os.path.join(AUDIO_DIR, fala["id"] + ".mp3")
        rec = find_recording(fala["id"])
        if rec:
            subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", rec, "-ac", "1", "-ar", "24000", "-b:a", "96k", path])
            file_dur = duration(path)
            words = words_from_recording(path, fala["text"], file_dur)
        else:
            words = await synth_cached(fala["text"], cfg, path)
            file_dur = duration(path)
        # o MP3 do edge-tts tem ~0,8 s de silêncio no fim: agenda pelo fim da última palavra
        dur = min(file_dur, words[-1]["t"] + words[-1]["d"] + 0.25) if words else file_dur
        lines.append({
            "id": fala["id"], "speaker": fala["speaker"], "text": fala["text"],
            "start": round(t, 3), "duration": round(dur, 3),
            "startFrame": round(t * FPS), "durationFrames": round(dur * FPS),
            "words": words, "env": envelope(path), "chapter": cap,
            **({"direcao": fala["direcao"]} if "direcao" in fala else {}),
        })
        print(f"{fala['id']:7s} {fala['speaker']:10s} {dur:6.2f}s  {len(words)} palavras")
        t += dur + fala.get("pausaDepois", 0.4)
    total = round(t * FPS)
    caps = list(chapters.values())
    titles = {c["id"]: c["titulo"] for c in rot.get("capitulos", [])}
    for i, c in enumerate(caps):
        c["end"] = caps[i + 1]["start"] if i + 1 < len(caps) else total
        c["titulo"] = titles.get(c["id"], c["id"])
        print(f"  {c['id']}: {c['start'] / FPS:7.1f}s -> {c['end'] / FPS:7.1f}s  ({(c['end'] - c['start']) / FPS:5.1f}s)  {c['titulo']}")
    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump({"fps": FPS, "leadIn": LEAD_IN, "totalFrames": total, "chapters": caps, "lines": lines},
                  f, ensure_ascii=False)
    n_words = sum(len(l["text"].split()) for l in lines)
    print(f"TOTAL: {t:.1f}s ({total} quadros), {n_words} palavras faladas")


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "scripts", "roteiro_completo.json")))
