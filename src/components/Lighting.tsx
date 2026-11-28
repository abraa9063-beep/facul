import React from 'react';
import { wobble } from '../lib/anim';

/** Holofote teatral em coordenadas de tela: escurece em volta e projeta um cone de luz. */
export const Spotlight: React.FC<{ x: number; y: number; r: number; dark: number; cone?: number; id?: string; tint?: string }> = ({
  x, y, r, dark, cone = 1, id = 'spot', tint = '#FFE6B8',
}) => (
  <g style={{ pointerEvents: 'none' }}>
    <defs>
      <radialGradient id={`${id}-shade`} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r * 2.4}>
        <stop offset="0" stopColor="#0C0310" stopOpacity={0} />
        <stop offset="0.28" stopColor="#0C0310" stopOpacity={0.05 * dark} />
        <stop offset="0.6" stopColor="#0C0310" stopOpacity={0.55 * dark} />
        <stop offset="1" stopColor="#0C0310" stopOpacity={0.85 * dark} />
      </radialGradient>
      <linearGradient id={`${id}-cone`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={tint} stopOpacity={0.5} />
        <stop offset="1" stopColor={tint} stopOpacity={0.04} />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={1080} fill={`url(#${id}-shade)`} />
    {cone > 0 && (
      <path
        d={`M ${x - 50} -40 L ${x + 50} -40 L ${x + r * 0.95} ${y + r * 0.55} L ${x - r * 0.95} ${y + r * 0.55} Z`}
        fill={`url(#${id}-cone)`}
        opacity={0.28 * cone}
        style={{ mixBlendMode: 'screen' }}
      />
    )}
  </g>
);

/** Partículas de poeira dourada / bokeh flutuando no ar. */
export const Bokeh: React.FC<{ frame: number; count?: number; opacity?: number }> = ({ frame, count = 26, opacity = 1 }) => (
  <g opacity={opacity} style={{ mixBlendMode: 'screen' }}>
    {Array.from({ length: count }).map((_, i) => {
      const sx = (i * 397) % 1920;
      const sy = (i * 211) % 1080;
      const x = (sx + frame * (0.3 + (i % 5) * 0.12) + wobble(frame, i, 0.8) * 30) % 2000 - 40;
      const y = (sy - frame * (0.15 + (i % 3) * 0.1) + 1200) % 1160 - 40;
      const r = 3 + (i % 7) * 2.2;
      const a = 0.12 + (i % 4) * 0.06 + Math.sin(frame * 0.05 + i) * 0.05;
      return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? '#F0C477' : '#F6C3CF'} opacity={a} />;
    })}
  </g>
);

/** Vinheta cinematográfica. */
export const Vignette: React.FC<{ strength?: number }> = ({ strength = 1 }) => (
  <div
    style={{
      position: 'absolute', inset: 0, pointerEvents: 'none',
      background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(8,2,10,${0.55 * strength}) 100%)`,
    }}
  />
);
