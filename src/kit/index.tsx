import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { kf, kfObj, mouthOpen, speaking, wobble } from '../lib/anim';
import { Cam, CameraProvider } from '../scene/Camera';
import { Bokeh, Vignette } from '../components/Lighting';
import { EXPR, Expr } from '../characters/parts';
import { POSE, Pose } from '../characters/types';
import { animPose } from '../characters/arms';
import { Helena } from '../characters/Cast2';

export const P = (n: keyof typeof POSE, o: Partial<Pose> = {}): Pose => ({ ...POSE[n], ...o });
export const X = (n: keyof typeof EXPR, o: Partial<Expr> = {}): Expr => ({ ...EXPR[n], ...o });
export { animPose, kf, kfObj };

/** Rampa 0→1 a partir de um quadro. */
export const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
/** Janela 0→1→0 entre dois quadros. */
export const win = (f: number, a: number, b: number, fade = 12) =>
  interpolate(f, [a, a + fade, Math.max(a + fade + 1, b - fade), Math.max(a + fade + 2, b)], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/* ------------------------------------------------------------ câmera por planos */
export type Shot = { from: number; to: number; a: Cam; b: Cam; mid?: [number, Partial<Cam>][] };
export const camAt = (f: number, shots: Shot[]): Cam => {
  const s = shots.find((sh) => f >= sh.from && f < sh.to) ?? shots[shots.length - 1];
  const keys = (k: keyof Cam): [number, number][] => [
    [s.from, s.a[k]],
    ...(s.mid ?? []).filter(([, c]) => c[k] !== undefined).map(([t, c]) => [t, c[k] as number] as [number, number]),
    [s.to, s.b[k]],
  ];
  return { x: kf(f, keys('x')), y: kf(f, keys('y')), z: kf(f, keys('z')) };
};
/** Plano atual (índice), útil para trocar cenários por corte. */
export const shotIndex = (f: number, shots: Shot[]) => Math.max(0, shots.findIndex((sh) => f >= sh.from && f < sh.to));

/** Mundo 2D com câmera, paralaxe (via Layer), partículas e vinheta. */
export const World: React.FC<{ cam: Cam; frame: number; children: React.ReactNode; bokeh?: number; filter?: string; defs?: React.ReactNode }> = ({
  cam, frame, children, bokeh = 0.8, filter, defs,
}) => (
  <CameraProvider cam={cam}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, filter }}>
      {defs}
      {children}
      {bokeh > 0 && <Bokeh frame={frame} count={18} opacity={bokeh} />}
    </svg>
    <Vignette />
  </CameraProvider>
);

/** Posiciona um personagem no plano (pés em x,y). */
export const Actor: React.FC<{ x: number; y?: number; s?: number; flip?: boolean; children: React.ReactNode; opacity?: number }> = ({ x, y = 440, s = 1, flip, children, opacity }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
    {children}
  </g>
);

/** Atalho de props de fala para um personagem. */
export const voice = (f: number, speaker: string, extra = 1) => ({
  talk: mouthOpen(f, speaker),
  gesture: Math.min(1, speaking(f, speaker) * extra),
  speaker,
});

/** "Dublagem" de fundo para personagens que conversam sem áudio próprio. */
export const mime = (f: number, seed: number) =>
  Math.max(0, Math.min(1, 0.12 + 0.6 * Math.abs(Math.sin(f * 0.42 + seed)) * Math.abs(Math.sin(f * 0.11 + seed * 2)) - 0.08));

/** Caminhada que termina com os pés juntos. */
export const walkPhase = (f: number, s: number, e: number) => {
  if (f <= s || f >= e) return 0;
  const cycles = Math.max(1, Math.round((e - s) / 18));
  return ((f - s) / (e - s)) * cycles;
};

/* ------------------------------------------------------------ Dra. Helena em inserto */
/**
 * Retrato da Dra. Helena num medalhão (picture-in-picture) para comentar uma cena
 * sem interrompê-la. Aparece/desaparece com o tempo da fala.
 */
export const HelenaInset: React.FC<{ frame: number; from: number; to: number; side?: 'left' | 'right'; poseKeys?: [number, Pose][]; expr?: Expr; cx?: number; cy?: number; r?: number }> = ({
  frame, from, to, side = 'right', poseKeys, expr = EXPR.warm, cx: cxIn, cy: cyIn, r: rIn,
}) => {
  const a = win(frame, from - 10, to + 14, 12);
  if (a <= 0) return null;
  const pose = animPose(frame, poseKeys ?? [[from, P('storyOpen', { lookX: side === 'right' ? -0.5 : 0.5 })], [to, P('storyOpen', { lookX: side === 'right' ? -0.4 : 0.4 })]]);
  const r = rIn ?? 210;
  const cx = cxIn ?? (side === 'right' ? 1640 : 280);
  const cy = cyIn ?? 360;
  const k = r / 210;
  const pop = 0.85 + a * 0.15;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, opacity: a }}>
      <defs>
        <clipPath id={`inset-${side}`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
        <radialGradient id={`inset-bg-${side}`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#5A2A6A" />
          <stop offset="1" stopColor="#1E0828" />
        </radialGradient>
      </defs>
      <g transform={`translate(${cx} ${cy}) scale(${pop}) translate(${-cx} ${-cy})`}>
        <circle cx={cx} cy={cy + 8} r={r + 6} fill="rgba(0,0,0,0.45)" />
        <circle cx={cx} cy={cy} r={r} fill={`url(#inset-bg-${side})`} />
        <g clipPath={`url(#inset-${side})`}>
          {/* estante desfocada ao fundo */}
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={cx - 200 + i * 52} y={cy - 190 + (i % 3) * 8} width={36} height={120} fill={['#6E1630', '#4A2160', '#8E6A2C', '#9A2F4E'][i % 4]} opacity={0.35} />
          ))}
          <g transform={`translate(${cx} ${cy + 520 * k}) scale(${0.92 * k})`}>
            <Helena id={`hin-${side}`} frame={frame} pose={pose} expr={expr} {...voice(frame, 'helena')} />
          </g>
        </g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#C9A15A" strokeWidth={6} />
        <circle cx={cx} cy={cy} r={r - 10} fill="none" stroke="#8E6A2C" strokeWidth={1.5} strokeDasharray="5 7" />
        <g transform={`translate(${cx} ${cy + r + 2}) scale(${Math.max(0.75, k)})`}>
          <rect x={-120} y={-20} width={240} height={40} rx={20} fill="#2A1036" stroke="#C9A15A" strokeWidth={2} />
          <text x={0} y={8} textAnchor="middle" fontFamily={sans} fontSize={20} letterSpacing={4} fill={C.goldLight}>
            DRA. HELENA
          </text>
        </g>
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------ tipografia animada */
/** Palavra-chave elegante (sem caixa), com losango dourado. */
export const KeyWord: React.FC<{ frame: number; at: number; x: number; y: number; text: string; size?: number; color?: string; italic?: boolean; anchor?: 'start' | 'middle' | 'end'; out?: number }> = ({
  frame, at, x, y, text, size = 46, color = C.cream, italic = true, anchor = 'start', out,
}) => {
  const a = ramp(frame, at - 3, 12) * (out ? 1 - ramp(frame, out, 12) : 1);
  if (a <= 0) return null;
  return (
    <g transform={`translate(${x + (1 - a) * -24} ${y})`} opacity={a}>
      {anchor === 'start' && <path d="M -28 -14 l 9 -9 l 9 9 l -9 9 z" fill="#C9A15A" />}
      <text x={0} y={0} fontSize={size} fill={color} fontFamily={italic ? serifItalic : serif} textAnchor={anchor} style={{ textShadow: '0 3px 14px rgba(0,0,0,0.6)' } as React.CSSProperties}>
        {text}
      </text>
    </g>
  );
};

/** Título de cena (ex.: "Primeira história"). */
export const SceneTitle: React.FC<{ frame: number; from: number; to: number; kicker: string; title: string }> = ({ frame, from, to, kicker, title }) => {
  const a = win(frame, from, to, 14);
  if (a <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: 'center', paddingTop: 70, opacity: a, pointerEvents: 'none' }}>
      <div style={{ fontFamily: sans, color: C.goldLight, letterSpacing: 10, fontSize: 22 }}>{kicker.toUpperCase()}</div>
      <div style={{ width: 300 * a, height: 2, margin: '14px auto', background: 'linear-gradient(90deg, transparent, #C9A15A, transparent)' }} />
      <div style={{ fontFamily: serif, fontSize: 64, color: C.cream, textShadow: '0 4px 20px rgba(0,0,0,0.7)' }}>{title}</div>
    </AbsoluteFill>
  );
};

/** Faixa discreta com o nome do capítulo no canto. */
export const ChapterTag: React.FC<{ text: string; opacity?: number }> = ({ text, opacity = 1 }) => (
  <div style={{ position: 'absolute', top: 36, left: 48, fontFamily: sans, fontSize: 16, letterSpacing: 6, color: C.goldLight, opacity: 0.55 * opacity }}>{text}</div>
);

/** Transição suave (fade pelo escuro) entre dois planos. */
export const Dip: React.FC<{ frame: number; at: number; len?: number; color?: string }> = ({ frame, at, len = 10, color = '#0E0312' }) => {
  const a = interpolate(frame, [at - len, at, at + len], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (a <= 0) return null;
  return <AbsoluteFill style={{ backgroundColor: color, opacity: a }} />;
};

/** Brilho ondulante para objetos mágicos/gráficos dourados. */
export const shimmer = (f: number, seed = 0) => 0.85 + wobble(f, seed, 2) * 0.15;
