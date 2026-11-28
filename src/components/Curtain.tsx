import React from 'react';
import { wobble } from '../lib/anim';

/** Cortina de teatro em tela cheia. open: 0 fechada .. 1 aberta. */
export const Curtain: React.FC<{ open: number; frame: number }> = ({ open, frame }) => {
  const half = (side: -1 | 1) => {
    const shift = open * 1050;
    const gather = 1 - open * 0.45;
    const folds = 9;
    return (
      <g transform={`translate(${960 + side * shift} 0) scale(${side * gather} 1)`}>
        <rect x={0} y={0} width={975} height={1090} fill="#4A0C22" />
        {Array.from({ length: folds }).map((_, i) => {
          const w = 960 / folds;
          const x = i * w;
          const sway = wobble(frame, i + (side > 0 ? 20 : 0), 1.2) * 6 * (1 - open * 0.5);
          return (
            <path
              key={i}
              d={`M ${x - 2} 0 L ${x + w + 2} 0 Q ${x + w + 2 + sway} 600 ${x + w + 2 + sway * 2} 1090 L ${x - 2 + sway * 2} 1090 Q ${x - 2 + sway} 600 ${x - 2} 0 Z`}
              fill="url(#cur-fold)"
            />
          );
        })}
        {/* franja dourada */}
        <rect x={0} y={1040} width={980} height={14} fill="url(#cur-gold)" />
        {Array.from({ length: 40 }).map((_, i) => (
          <rect key={i} x={i * 24.5} y={1052} width={6} height={26} fill="#C9A15A" opacity={0.85} />
        ))}
        <path d="M 960 0 L 960 1090" stroke="#2A0716" strokeWidth={10} opacity={0.6} />
      </g>
    );
  };
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <linearGradient id="cur-fold" x1="0" x2="1">
          <stop offset="0" stopColor="#3E0A1D" />
          <stop offset="0.35" stopColor="#8E2244" />
          <stop offset="0.55" stopColor="#A8345A" />
          <stop offset="0.8" stopColor="#6E1630" />
          <stop offset="1" stopColor="#3E0A1D" />
        </linearGradient>
        <linearGradient id="cur-gold" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F1D89B" />
          <stop offset="1" stopColor="#8E6A2C" />
        </linearGradient>
        <linearGradient id="cur-valance" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3E0A1D" />
          <stop offset="1" stopColor="#7A1736" />
        </linearGradient>
      </defs>
      {half(-1)}
      <g transform="translate(1920 0) scale(-1 1)">{half(-1)}</g>
      {/* bambinela */}
      <path d="M 0 0 L 1920 0 L 1920 110 Q 1680 190 1440 110 Q 1200 190 960 110 Q 720 190 480 110 Q 240 190 0 110 Z" fill="url(#cur-valance)" />
      <path d="M 0 110 Q 240 190 480 110 Q 720 190 960 110 Q 1200 190 1440 110 Q 1680 190 1920 110" fill="none" stroke="url(#cur-gold)" strokeWidth={8} />
      {[480, 960, 1440].map((x) => (
        <circle key={x} cx={x} cy={112} r={14} fill="url(#cur-gold)" />
      ))}
    </svg>
  );
};
