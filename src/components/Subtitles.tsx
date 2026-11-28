import React from 'react';
import { interpolate } from 'remotion';
import { FPS, TL } from '../lib/anim';
import { SPEAKER, sans } from '../theme';

type Tok = { text: string; t: number };
type Chunk = { toks: Tok[]; start: number; end: number };

/** Divide a fala em blocos curtos e atribui a cada token o tempo da palavra correspondente. */
const chunksFor = (lineIdx: number): Chunk[] => {
  const l = TL.lines[lineIdx];
  const raw = l.text.split(/\s+/).filter(Boolean);
  const w = l.words;
  const toks: Tok[] = raw.map((text, i) => ({
    text,
    t: w.length === raw.length ? w[i].t : (i / raw.length) * l.duration,
  }));
  const out: Chunk[] = [];
  let cur: Tok[] = [];
  toks.forEach((tk, i) => {
    cur.push(tk);
    const endSentence = /[.!?…]$/.test(tk.text);
    const comma = /[,;:]$/.test(tk.text);
    if (endSentence || (comma && cur.length >= 5) || cur.length >= 9 || i === toks.length - 1) {
      out.push({ toks: cur, start: cur[0].t, end: 0 });
      cur = [];
    }
  });
  out.forEach((c, i) => (c.end = i < out.length - 1 ? out[i + 1].start : l.duration + 0.3));
  return out;
};
const CACHE = TL.lines.map((_, i) => chunksFor(i));

export const Subtitles: React.FC<{ frame: number }> = ({ frame }) => {
  const idx = TL.lines.findIndex((l) => frame >= l.startFrame && frame < l.startFrame + l.durationFrames + 10);
  if (idx < 0) return null;
  const l = TL.lines[idx];
  const t = (frame - l.startFrame) / FPS;
  const chunk = CACHE[idx].find((c) => t >= c.start - 0.05 && t < c.end) ?? CACHE[idx][CACHE[idx].length - 1];
  const sp = SPEAKER[l.speaker];
  const fadeIn = interpolate(frame, [l.startFrame - 2, l.startFrame + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [l.startFrame + l.durationFrames, l.startFrame + l.durationFrames + 10], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: 230,
        background: 'linear-gradient(to top, rgba(12,3,14,0.78), rgba(12,3,14,0.45) 55%, rgba(12,3,14,0))',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 54,
        opacity: fadeIn * fadeOut, fontFamily: sans,
      }}
    >
      <div style={{ color: sp.cor, fontSize: 22, letterSpacing: 5, textTransform: 'uppercase', fontWeight: 700, marginBottom: 10, opacity: 0.95 }}>
        {sp.nome}
      </div>
      <div style={{ fontSize: 44, lineHeight: 1.25, maxWidth: 1500, textAlign: 'center', textShadow: '0 2px 10px rgba(0,0,0,0.7)' }}>
        {chunk.toks.map((tk, i) => (
          <span key={i} style={{ color: t >= tk.t - 0.03 ? '#F5E9D8' : 'rgba(245,233,216,0.55)' }}>
            {tk.text}
            {i < chunk.toks.length - 1 ? ' ' : ''}
          </span>
        ))}
      </div>
    </div>
  );
};
