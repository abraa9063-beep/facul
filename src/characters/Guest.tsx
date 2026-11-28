import React from 'react';
import { wobble } from '../lib/anim';

/** Convidados de fundo: silhuetas antropomórficas com luz de contorno. */
export type GuestKind = 'coelho' | 'raposa' | 'cervo' | 'ave' | 'cao';

export const Guest: React.FC<{ kind: GuestKind; frame: number; seed: number; color?: string; rim?: string; laugh?: number; glass?: boolean }> = ({
  kind, frame, seed, color = '#2A1036', rim = 'rgba(232,204,142,0.55)', laugh = 0, glass,
}) => {
  const bob = wobble(frame, seed, 1.5) * 4 - laugh * Math.abs(Math.sin(frame * 0.5 + seed)) * 10;
  const head = wobble(frame, seed + 2, 1.2) * 5 + laugh * Math.sin(frame * 0.45 + seed) * 6;
  const arm = 12 + wobble(frame, seed + 4, 1.8) * 10;
  const ears: Record<GuestKind, React.ReactNode> = {
    coelho: <path d="M -30 -60 Q -46 -170 -18 -176 Q 0 -120 -6 -66 Z M 30 -60 Q 46 -170 18 -176 Q 0 -120 6 -66 Z" />,
    raposa: <path d="M -60 -30 L -54 -112 L -12 -70 Z M 60 -30 L 54 -112 L 12 -70 Z" />,
    cervo: <path d="M -36 -66 L -50 -130 L -76 -150 M -50 -130 L -30 -160 M 36 -66 L 50 -130 L 76 -150 M 50 -130 L 30 -160" strokeWidth={9} strokeLinecap="round" fill="none" />,
    ave: <path d="M -10 -76 Q 0 -120 30 -110 Q 10 -96 8 -74 Z M 70 6 L 110 18 L 70 28 Z" />,
    cao: <path d="M -70 -40 Q -110 10 -84 60 Q -62 20 -56 -10 Z M 70 -40 Q 110 10 84 60 Q 62 20 56 -10 Z" />,
  };
  return (
    <g transform={`translate(0 ${bob})`}>
      <g fill={color} stroke={color}>
        <path d="M -70 0 L -60 -260 Q -64 -330 -40 -360 L 40 -360 Q 64 -330 60 -260 L 70 0 Z" stroke="none" />
        <g transform={`translate(-58 -340) rotate(${arm})`}>
          <rect x={-14} y={0} width={28} height={170} rx={14} stroke="none" />
        </g>
        <g transform={`translate(58 -340) rotate(${glass ? -150 : -arm})`}>
          <rect x={-14} y={0} width={28} height={glass ? 120 : 170} rx={14} stroke="none" />
        </g>
        <g transform={`translate(0 -430) rotate(${head})`}>
          {ears[kind]}
          <ellipse cx={0} cy={0} rx={70} ry={72} stroke="none" />
        </g>
      </g>
      {/* contorno de luz */}
      <g fill="none" stroke={rim} strokeWidth={4} strokeLinecap="round">
        <path d="M 60 -260 Q 64 -330 40 -360" />
        <g transform={`translate(0 -430) rotate(${head})`}>
          <path d="M 30 -64 Q 72 -40 68 16" />
        </g>
      </g>
      {glass && (
        <g transform={`translate(${58 + Math.sin((-150 * Math.PI) / 180) * -120} ${-340 + Math.cos((-150 * Math.PI) / 180) * 120})`}>
          <path d="M -12 -36 L 12 -36 L 3 -10 L -3 -10 Z" fill="rgba(240,220,170,0.6)" />
          <rect x={-1.5} y={-10} width={3} height={18} fill="rgba(255,245,220,0.6)" />
        </g>
      )}
    </g>
  );
};
