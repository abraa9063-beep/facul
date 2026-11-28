import { Easing, interpolate } from 'remotion';
import timeline from '../data/timeline.json';

export const FPS = 30;

export type Line = {
  id: string;
  speaker: string;
  text: string;
  start: number;
  duration: number;
  startFrame: number;
  durationFrames: number;
  words: { t: number; d: number; w: string }[];
  env: number[];
  chapter?: string;
  direcao?: string;
};

export type Chapter = { id: string; titulo: string; start: number; end: number };
export const TL = timeline as unknown as { fps: number; leadIn: number; totalFrames: number; lines: Line[]; chapters: Chapter[] };

/** Início e fim (quadros) de um capítulo, ex.: chStart('c2'). */
export const chapter = (id: string): Chapter => {
  const c = (TL.chapters ?? []).find((x) => x.id === id);
  if (c) return c;
  // compatibilidade: timeline antiga só com o capítulo 1
  return { id, titulo: id, start: 0, end: TL.totalFrames };
};
export const chStart = (id: string) => chapter(id).start;
export const chEnd = (id: string) => chapter(id).end;

export const line = (id: string): Line => {
  const l = TL.lines.find((x) => x.id === id);
  if (!l) throw new Error('Fala não encontrada: ' + id);
  return l;
};
export const startOf = (id: string) => line(id).startFrame;
export const endOf = (id: string) => line(id).startFrame + line(id).durationFrames;

/** Quadro absoluto em que uma palavra (trecho) de uma fala começa. */
export const wordFrame = (id: string, needle: string, fallback = 0) => {
  const l = line(id);
  const w = l.words.find((x) => x.w.toLowerCase().includes(needle.toLowerCase()));
  return l.startFrame + Math.round((w ? w.t : fallback) * FPS);
};

const ease = Easing.bezier(0.45, 0, 0.25, 1);

/** Interpola um número por pares [quadro, valor] com easing suave. */
export const kf = (frame: number, keys: [number, number][], easing = ease) => {
  if (keys.length === 1) return keys[0][1];
  const sorted = [...keys].sort((a, b) => a[0] - b[0]).map((k) => [k[0], k[1]] as [number, number]);
  // marcos coincidentes (ex.: duas palavras no mesmo quadro) viram estritamente crescentes
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i][0] <= sorted[i - 1][0]) sorted[i][0] = sorted[i - 1][0] + 0.01;
  }
  return interpolate(
    frame,
    sorted.map((k) => k[0]),
    sorted.map((k) => k[1]),
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing },
  );
};

/** Interpola objetos numéricos (poses, expressões). */
export function kfObj<T extends Record<string, number>>(frame: number, keys: [number, T][]): T {
  const out: Record<string, number> = {};
  for (const k of Object.keys(keys[0][1])) {
    out[k] = kf(frame, keys.map(([f, v]) => [f, v[k]] as [number, number]));
  }
  return out as T;
}

/** Ruído suave determinístico (soma de senos). */
export const wobble = (frame: number, seed: number, speed = 1) =>
  Math.sin(frame * 0.031 * speed + seed * 1.7) * 0.6 +
  Math.sin(frame * 0.053 * speed + seed * 3.1) * 0.3 +
  Math.sin(frame * 0.097 * speed + seed * 5.3) * 0.1;

/** Fechamento da pálpebra 0..1 com piscadas espaçadas e irregulares. */
export const blink = (frame: number, seed: number) => {
  const period = 95 + (Math.abs(Math.sin(seed * 12.9898)) * 70) | 0;
  const local = (frame + seed * 37) % period;
  const second = (frame + seed * 37) % (period * 3) < period ? 0 : 1; // às vezes pisca duas vezes
  const b = (t: number) => (t >= 0 && t < 7 ? Math.sin((t / 7) * Math.PI) : 0);
  return Math.min(1, b(local) + (second ? b(local - 10) : 0));
};

/** Abertura da boca 0..1 a partir do envelope de áudio da fala ativa do personagem. */
export const mouthOpen = (frame: number, speaker: string) => {
  for (const l of TL.lines) {
    if (l.speaker !== speaker) continue;
    const i = frame - l.startFrame;
    if (i >= 0 && i < l.durationFrames && i < l.env.length) {
      const a = l.env[Math.max(0, i - 1)] ?? 0;
      const b = l.env[i] ?? 0;
      const c = l.env[Math.min(l.env.length - 1, i + 1)] ?? 0;
      const v = b * 0.5 + Math.max(a, c) * 0.5;
      return Math.max(0, Math.min(1, (v - 0.1) * 1.35));
    }
  }
  return 0;
};

/** 0..1: quanto o personagem está "em fala" (com rampas), para gestos. */
export const speaking = (frame: number, speaker: string) => {
  let best = 0;
  for (const l of TL.lines) {
    if (l.speaker !== speaker) continue;
    const s = l.startFrame;
    const e = l.startFrame + l.durationFrames;
    const v = interpolate(frame, [s - 6, s + 6, e - 6, e + 8], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    best = Math.max(best, v);
  }
  return best;
};

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
