import React from 'react';
import { interpolate } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { kf, kfObj, mouthOpen, wobble } from '../lib/anim';
import { Valentina } from '../characters/Valentina';
import { EXPR } from '../characters/parts';
import { POSE } from '../characters/types';
import { Bokeh } from '../components/Lighting';

type Marks = {
  start: number; end: number;
  persistente: number; rigido: number; situacoes: number; sofrimento: number; prejuizos: number;
};

const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

const IconFesta: React.FC = () => (
  <g stroke="#E8CC8E" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g transform="rotate(-16 -14 0)">
      <path d="M -40 -40 L -10 -40 L -18 0 L -32 0 Z" fill="rgba(232,204,142,0.25)" />
      <path d="M -25 0 L -25 34 M -38 34 L -12 34" />
    </g>
    <g transform="rotate(16 14 0)">
      <path d="M 10 -40 L 40 -40 L 32 0 L 18 0 Z" fill="rgba(232,204,142,0.25)" />
      <path d="M 25 0 L 25 34 M 12 34 L 38 34" />
    </g>
    <path d="M 0 -62 L 0 -50 M -12 -58 L -6 -50 M 12 -58 L 6 -50" />
  </g>
);
const IconTrabalho: React.FC = () => (
  <g stroke="#E8CC8E" strokeWidth={4} fill="none" strokeLinejoin="round">
    <rect x={-46} y={-26} width={92} height={60} rx={8} fill="rgba(232,204,142,0.2)" />
    <path d="M -16 -26 L -16 -40 L 16 -40 L 16 -26 M -46 2 L 46 2" />
    <rect x={-8} y={-4} width={16} height={12} rx={2} fill="#E8CC8E" />
  </g>
);
const IconRelacao: React.FC = () => (
  <g stroke="#E8CC8E" strokeWidth={4} fill="rgba(232,204,142,0.2)">
    <circle cx={-16} cy={0} r={28} />
    <circle cx={16} cy={0} r={28} />
  </g>
);

const Medal: React.FC<{ x: number; y: number; show: number; dim: number; label: string; children: React.ReactNode; frame: number; seed: number }> = ({
  x, y, show, dim, label, children, frame, seed,
}) => {
  const fl = wobble(frame, seed, 1.4) * 6;
  return (
    <g transform={`translate(${x} ${y + fl}) scale(${0.6 + show * 0.4})`} opacity={show * (1 - dim * 0.55)}>
      <circle r={96} fill="url(#ps-medal)" />
      <circle r={96} fill="none" stroke="url(#ps-gold)" strokeWidth={5} />
      <circle r={84} fill="none" stroke="#8E6A2C" strokeWidth={1.5} strokeDasharray="4 6" />
      {children}
      <text y={140} textAnchor="middle" fontFamily={sans} fontSize={24} letterSpacing={5} fill="#E8CC8E">
        {label.toUpperCase()}
      </text>
    </g>
  );
};

/** Cena abstrata: o padrão atravessa várias áreas da vida e gera sofrimento. */
export const PatternStage: React.FC<{ frame: number; m: Marks }> = ({ frame, m }) => {
  const local = frame - m.start;
  const push = 1 + (local / (m.end - m.start)) * 0.06;
  const pain = ramp(frame, m.sofrimento, 20);
  const medalT = [m.situacoes - 8, m.situacoes + 2, m.situacoes + 12];
  const threads = medalT.map((t) => ramp(frame, t + 4, 22));
  const medals = medalT.map((t) => ramp(frame, t, 16));
  const heart = { x: 960, y: 700 };
  const pts = [
    { x: 330, y: 330, label: 'Amizades', icon: <IconFesta /> },
    { x: 1590, y: 330, label: 'Trabalho', icon: <IconTrabalho /> },
    { x: 1590, y: 690, label: 'Afetos', icon: <IconRelacao /> },
  ];
  const expr = kfObj(frame, [
    [m.start, EXPR.worried],
    [m.situacoes, EXPR.forced],
    [m.sofrimento, EXPR.sad],
    [m.end, EXPR.sad],
  ]);
  const pose = kfObj(frame, [
    [m.start, { ...POSE.hug, lookX: -0.4, lookY: 0.2 }],
    [m.situacoes, { ...POSE.shrug, lookX: 0.5, lookY: -0.2 }],
    [m.sofrimento, { ...POSE.hug, lookX: 0, lookY: 0.45, head: 10 }],
    [m.end, { ...POSE.hug, lookX: 0, lookY: 0.5, head: 12 }],
  ]);
  const tags = [
    { t: m.persistente, txt: 'persistente' },
    { t: m.rigido, txt: 'rígido' },
    { t: m.situacoes, txt: 'em muitas situações' },
  ];
  const threadColor = pain > 0.5 ? '#C2416A' : '#E8CC8E';
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="ps-bg" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#4A2160" />
          <stop offset="0.55" stopColor="#24092E" />
          <stop offset="1" stopColor="#0E0312" />
        </radialGradient>
        <radialGradient id="ps-medal" cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#5A2068" />
          <stop offset="1" stopColor="#1E0828" />
        </radialGradient>
        <linearGradient id="ps-gold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F1D89B" />
          <stop offset="0.5" stopColor="#C9A15A" />
          <stop offset="1" stopColor="#8E6A2C" />
        </linearGradient>
        <radialGradient id="ps-pool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE6B8" stopOpacity={0.35} />
          <stop offset="1" stopColor="#FFE6B8" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="ps-cone" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFE6B8" stopOpacity={0.45} />
          <stop offset="1" stopColor="#FFE6B8" stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#ps-bg)" />
      {/* tom avermelhado quando surge o sofrimento */}
      <rect width={1920} height={1080} fill="#6E1630" opacity={pain * 0.25} />
      {/* cortinas laterais */}
      <path d="M 0 0 L 170 0 Q 120 540 190 1080 L 0 1080 Z" fill="#3E0A1D" />
      <path d="M 1920 0 L 1750 0 Q 1800 540 1730 1080 L 1920 1080 Z" fill="#3E0A1D" />
      <path d="M 960 -40 L 1040 -40 L 1260 1080 L 660 1080 L 880 -40 Z" fill="url(#ps-cone)" opacity={0.9 - pain * 0.4} style={{ mixBlendMode: 'screen' }} />
      <ellipse cx={960} cy={1010} rx={420} ry={70} fill="url(#ps-pool)" />

      {/* fios do padrão */}
      {pts.map((p, i) => {
        const mx = (heart.x + p.x) / 2;
        const my = Math.min(heart.y, p.y) - 120 + wobble(frame, i + 30, 1) * 20;
        return (
          <path
            key={i}
            d={`M ${heart.x} ${heart.y} Q ${mx} ${my} ${p.x} ${p.y}`}
            stroke={threadColor}
            strokeWidth={3 + pain * 1.5}
            fill="none"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - threads[i]}
            opacity={0.85}
          />
        );
      })}
      {pts.map((p, i) => (
        <Medal key={p.label} x={p.x} y={p.y} show={medals[i]} dim={pain} label={p.label} frame={frame} seed={i + 40}>
          {p.icon}
        </Medal>
      ))}

      <g transform={`translate(960 1200) scale(${1.32 * push})`}>
        <Valentina id="vps" frame={frame} pose={pose} expr={expr} talk={mouthOpen(frame, 'valentina')} gesture={0} seed={7} />
      </g>

      {/* palavras-chave */}
      <g fontFamily={serifItalic}>
        {tags.map((tg, i) => {
          const a = ramp(frame, tg.t - 3, 12);
          return (
            <g key={tg.txt} transform={`translate(${250 + (1 - a) * -30} ${600 + i * 78})`} opacity={a * (1 - pain * 0.35)}>
              <path d="M -26 -12 l 9 -9 l 9 9 l -9 9 z" fill="#C9A15A" />
              <text x={0} y={0} fontSize={46} fill={C.cream}>
                {tg.txt}
              </text>
            </g>
          );
        })}
      </g>
      <g fontFamily={serif} textAnchor="middle">
        <text x={960} y={128} fontSize={58} fill="#F6C3CF" opacity={ramp(frame, m.sofrimento - 3, 14)} letterSpacing={2}>
          sofrimento
          <tspan fill="#C9A15A" dx={22} dy={-4}>·</tspan>
          <tspan fill="#F6C3CF" dx={22} dy={4} fillOpacity={ramp(frame, m.prejuizos - 3, 14)}>prejuízos nas relações</tspan>
        </text>
      </g>
      <Bokeh frame={frame} count={18} opacity={0.7 - pain * 0.3} />
    </svg>
  );
};
