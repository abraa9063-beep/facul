import React from 'react';
import { wobble } from '../lib/anim';
import { Layer } from './Camera';

/* =====================================================================
 * Cenários. Convenção: pés dos personagens em y = 440 no plano d = 1;
 * linha do rodapé em y ≈ 300. Móveis com "Back" (atrás) e "Front" (à frente)
 * permitem sentar personagens escondendo as pernas.
 * ===================================================================== */

export const SetDefs: React.FC = () => (
  <defs>
    <linearGradient id="s-gold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#F1D89B" />
      <stop offset="0.5" stopColor="#C9A15A" />
      <stop offset="1" stopColor="#8E6A2C" />
    </linearGradient>
    <linearGradient id="s-office-wall" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#3A1844" />
      <stop offset="1" stopColor="#5A2A5E" />
    </linearGradient>
    <linearGradient id="s-dusk" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#3B2A6A" />
      <stop offset="0.55" stopColor="#B0577A" />
      <stop offset="1" stopColor="#F0B27A" />
    </linearGradient>
    <linearGradient id="s-night" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0E0A2A" />
      <stop offset="1" stopColor="#3A2060" />
    </linearGradient>
    <linearGradient id="s-wood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#6A3A2A" />
      <stop offset="1" stopColor="#3E1E16" />
    </linearGradient>
    <linearGradient id="s-floor" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4A2030" />
      <stop offset="1" stopColor="#1E0A12" />
    </linearGradient>
    <linearGradient id="s-velvet" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9A2F4E" />
      <stop offset="1" stopColor="#5A1028" />
    </linearGradient>
    <linearGradient id="s-glass" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#2A2050" />
      <stop offset="1" stopColor="#4A2A6A" />
    </linearGradient>
    <radialGradient id="s-lamp" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#FFE3A8" stopOpacity="0.85" />
      <stop offset="0.3" stopColor="#F0C477" stopOpacity="0.35" />
      <stop offset="1" stopColor="#F0C477" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="s-drape" x1="0" x2="1">
      <stop offset="0" stopColor="#3E0A1D" />
      <stop offset="0.3" stopColor="#8E2244" />
      <stop offset="0.5" stopColor="#5A1028" />
      <stop offset="0.75" stopColor="#9A2F4E" />
      <stop offset="1" stopColor="#3E0A1D" />
    </linearGradient>
  </defs>
);

/* ------------------------------------------------------------ móveis */
const Books: React.FC<{ x: number; y: number; w: number; seed: number }> = ({ x, y, w, seed }) => {
  const cols = ['#6E1630', '#4A2160', '#8E6A2C', '#9A2F4E', '#2F4E4A', '#C9A15A', '#5A2A5E', '#E2CDB0'];
  let cx = x;
  const out: React.ReactNode[] = [];
  let i = 0;
  while (cx < x + w - 14) {
    const bw = 14 + ((seed * 7 + i * 13) % 12);
    const bh = 70 + ((seed * 11 + i * 17) % 30);
    const tilt = (seed + i) % 9 === 0 ? -8 : 0;
    out.push(<rect key={i} x={cx} y={y - bh} width={bw} height={bh} fill={cols[(seed + i * 3) % cols.length]} transform={`rotate(${tilt} ${cx} ${y})`} />);
    out.push(<rect key={`g${i}`} x={cx + 2} y={y - bh + 10} width={bw - 4} height={3} fill="#C9A15A" opacity={0.6} />);
    cx += bw + 2;
    i++;
  }
  return <g>{out}</g>;
};

export const Bookshelf: React.FC<{ x: number; w?: number }> = ({ x, w = 420 }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-10} y={-560} width={w + 20} height={870} fill="url(#s-wood)" />
    {[-420, -260, -100, 60, 220].map((y, i) => (
      <g key={y}>
        <rect x={0} y={y - 130} width={w} height={130} fill="#2A120E" />
        <Books x={6} y={y} w={w - 12} seed={i * 5 + 3} />
        <rect x={-10} y={y} width={w + 20} height={14} fill="#7A4A32" />
      </g>
    ))}
  </g>
);

export const Plant: React.FC<{ x: number; y?: number; frame: number; s?: number }> = ({ x, y = 300, frame, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-50, -30, -10, 10, 30, 50].map((a, i) => (
      <path key={i} d="M 0 0 Q 30 -120 0 -240 Q -30 -120 0 0 Z" fill={i % 2 ? '#3E6A4A' : '#2E5A3E'} transform={`rotate(${a + wobble(frame, i + 20, 0.6) * 2})`} />
    ))}
    <path d="M -60 0 L 60 0 L 46 110 L -46 110 Z" fill="#8E6A2C" />
    <rect x={-66} y={-6} width={132} height={14} rx={4} fill="url(#s-gold)" />
  </g>
);

export const Lamp: React.FC<{ x: number; y: number; frame: number; s?: number }> = ({ x, y, frame, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-150} r={230 + wobble(frame, x, 2) * 6} fill="url(#s-lamp)" />
    <path d="M -60 -120 L 60 -120 L 40 -190 L -40 -190 Z" fill="#E2CDB0" />
    <rect x={-4} y={-120} width={8} height={110} fill="url(#s-gold)" />
    <ellipse cx={0} cy={-8} rx={36} ry={10} fill="url(#s-gold)" />
  </g>
);

/** Poltrona; Back = encosto (atrás do personagem), Front = assento e braços (à frente). */
export const ArmchairBack: React.FC<{ x: number; flip?: boolean; color?: string }> = ({ x, flip, color = '#6E1630' }) => (
  <g transform={`translate(${x} 440) scale(${flip ? -1 : 1} 1)`}>
    <path d="M -130 -150 Q -140 -370 0 -380 Q 140 -370 130 -150 Z" fill={color} />
    <path d="M -110 -170 Q -116 -350 0 -356 Q 116 -350 110 -170" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={8} />
    {[-60, 0, 60].map((bx) => (
      <circle key={bx} cx={bx} cy={-300} r={5} fill="#C9A15A" />
    ))}
  </g>
);
export const ArmchairFront: React.FC<{ x: number; flip?: boolean; color?: string }> = ({ x, flip, color = '#7A1736' }) => (
  <g transform={`translate(${x} 440) scale(${flip ? -1 : 1} 1)`}>
    <rect x={-150} y={-170} width={300} height={120} rx={36} fill={color} />
    <rect x={-150} y={-170} width={300} height={28} rx={14} fill="rgba(255,255,255,0.1)" />
    <path d="M -160 -240 Q -186 -200 -158 -60 L -112 -60 Q -100 -180 -124 -240 Z" fill={color} />
    <path d="M 160 -240 Q 186 -200 158 -60 L 112 -60 Q 100 -180 124 -240 Z" fill={color} />
    <rect x={-140} y={-55} width={14} height={55} fill="url(#s-gold)" />
    <rect x={126} y={-55} width={14} height={55} fill="url(#s-gold)" />
  </g>
);

export const SofaBack: React.FC<{ x: number; w?: number }> = ({ x, w = 560 }) => (
  <g transform={`translate(${x} 440)`}>
    <rect x={-w / 2} y={-330} width={w} height={200} rx={50} fill="url(#s-velvet)" />
    {[-1, 0, 1].map((k) => (
      <rect key={k} x={k * (w / 3) - w / 6 + 10} y={-310} width={w / 3 - 20} height={150} rx={30} fill="rgba(0,0,0,0.12)" />
    ))}
  </g>
);
export const SofaFront: React.FC<{ x: number; w?: number }> = ({ x, w = 560 }) => (
  <g transform={`translate(${x} 440)`}>
    <rect x={-w / 2 - 10} y={-170} width={w + 20} height={120} rx={36} fill="#7A1736" />
    <rect x={-w / 2 - 10} y={-170} width={w + 20} height={26} rx={13} fill="rgba(255,255,255,0.1)" />
    <rect x={-w / 2 - 40} y={-250} width={70} height={200} rx={30} fill="#6E1630" />
    <rect x={w / 2 - 30} y={-250} width={70} height={200} rx={30} fill="#6E1630" />
    <rect x={-w / 2} y={-50} width={14} height={50} fill="url(#s-gold)" />
    <rect x={w / 2 - 14} y={-50} width={14} height={50} fill="url(#s-gold)" />
  </g>
);

/** Mesa vista de frente (esconde pernas de quem está sentado atrás). */
export const TableFront: React.FC<{ x: number; w: number; y?: number; top?: string; skirt?: string; children?: React.ReactNode }> = ({
  x, w, y = 440, top = '#F5E9D8', skirt = '#E2CDB0', children,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-190} width={w} height={26} fill={top} />
    <rect x={-w / 2} y={-166} width={w} height={166} fill={skirt} />
    <path d={`M ${-w / 2} -166 L ${w / 2} -166`} stroke="#C9A15A" strokeWidth={4} />
    {children}
  </g>
);

/* ------------------------------------------------------------ cenários completos */

/** Consultório da Dra. Helena: fundo (d 0.5–0.8) e chão. */
export const OfficeBack: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <Layer d={0.55}>
      <rect x={-3000} y={-1500} width={6000} height={1900} fill="url(#s-office-wall)" />
      {/* painéis */}
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={-2800 + i * 400} y={120} width={340} height={170} fill="none" stroke="#8E6A2C" strokeWidth={3} opacity={0.4} />
      ))}
      <rect x={-3000} y={96} width={6000} height={8} fill="#8E6A2C" opacity={0.6} />
      {/* janela ao entardecer */}
      <g transform="translate(560 0)">
        <rect x={-260} y={-560} width={520} height={600} fill="url(#s-dusk)" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={-250 + i * 37} y={-80 - ((i * 53) % 160)} width={30} height={120 + ((i * 53) % 160)} fill="#2A1840" opacity={0.85} />
        ))}
        {Array.from({ length: 24 }).map((_, i) => (
          <rect key={`w${i}`} x={-244 + ((i * 41) % 500)} y={-40 - ((i * 29) % 150)} width={6} height={8} fill="#FFD79A" opacity={0.7} />
        ))}
        <rect x={-270} y={-570} width={540} height={620} fill="none" stroke="url(#s-gold)" strokeWidth={14} />
        <path d="M 0 -560 L 0 40 M -260 -260 L 260 -260" stroke="#8E6A2C" strokeWidth={8} />
        <path d="M -330 -620 Q -260 -300 -320 60 L -380 60 Q -340 -300 -390 -620 Z" fill="url(#s-drape)" />
        <path d="M 330 -620 Q 260 -300 320 60 L 380 60 Q 340 -300 390 -620 Z" fill="url(#s-drape)" />
      </g>
      {/* diploma e quadros */}
      <g transform="translate(-180 -330)">
        <rect x={-110} y={-80} width={220} height={160} fill="#F5E9D8" stroke="url(#s-gold)" strokeWidth={12} />
        <text x={0} y={-30} textAnchor="middle" fontSize={20} fill="#6E1630" fontFamily="Georgia, serif">DIPLOMA</text>
        <path d="M -70 0 L 70 0 M -60 20 L 60 20 M -40 40 L 40 40" stroke="#8E6A2C" strokeWidth={3} />
        <circle cx={70} cy={50} r={16} fill="#9A2F4E" />
      </g>
      <g transform="translate(60 -380)">
        <rect x={-60} y={-70} width={120} height={140} fill="#2A1036" stroke="url(#s-gold)" strokeWidth={8} />
        <circle cx={0} cy={-10} r={30} fill="#9A2F4E" opacity={0.7} />
        <path d="M -40 50 Q 0 0 40 50" fill="#C9A15A" opacity={0.6} />
      </g>
    </Layer>
    <Layer d={0.8}>
      <Bookshelf x={-1250} w={460} />
      <Plant x={1180} y={300} frame={frame} s={1.3} />
    </Layer>
  </>
);
export const OfficeFloor: React.FC = () => (
  <Layer d={1}>
    <rect x={-3000} y={300} width={6000} height={1400} fill="url(#s-floor)" />
    <rect x={-3000} y={296} width={6000} height={10} fill="#8E6A2C" opacity={0.7} />
    <ellipse cx={0} cy={470} rx={900} ry={90} fill="#3A1248" />
    <ellipse cx={0} cy={470} rx={860} ry={78} fill="none" stroke="url(#s-gold)" strokeWidth={4} opacity={0.7} />
  </Layer>
);
/** Mesa de trabalho com luminária, no plano 1. */
export const OfficeDesk: React.FC<{ x: number; frame: number }> = ({ x, frame }) => (
  <g transform={`translate(${x} 440)`}>
    <Lamp x={-80} y={-200} frame={frame} s={0.7} />
    <rect x={-220} y={-200} width={440} height={24} fill="#7A4A32" />
    <rect x={-210} y={-176} width={30} height={176} fill="#5A3022" />
    <rect x={180} y={-176} width={30} height={176} fill="#5A3022" />
    <rect x={-180} y={-176} width={180} height={90} fill="#5A3022" />
    <rect x={40} y={-236} width={110} height={36} fill="#4A2160" />
    <rect x={50} y={-262} width={90} height={26} fill="#9A2F4E" />
    <path d="M 160 -214 l 30 -6" stroke="#C9A15A" strokeWidth={5} />
  </g>
);

/** Sala de reunião da agência. */
export const MeetingBack: React.FC<{ frame: number; screen?: React.ReactNode }> = ({ frame, screen }) => (
  <>
    <Layer d={0.4}>
      <rect x={-3000} y={-1500} width={6000} height={1900} fill="url(#s-night)" />
      {Array.from({ length: 30 }).map((_, i) => (
        <g key={i}>
          <rect x={-2400 + i * 170} y={-200 - ((i * 97) % 380)} width={130} height={600 + ((i * 97) % 380)} fill="#1E1438" />
          {Array.from({ length: 10 }).map((__, j) => (
            <rect key={j} x={-2390 + i * 170 + (j % 3) * 40} y={-180 - ((i * 97) % 380) + Math.floor(j / 3) * 70} width={20} height={26} fill="#F0C477" opacity={(i + j) % 4 === 0 ? 0.7 : 0.15} />
          ))}
        </g>
      ))}
    </Layer>
    <Layer d={0.7}>
      {/* parede de vidro com caixilhos */}
      <rect x={-3000} y={-1500} width={6000} height={1800} fill="url(#s-glass)" opacity={0.35} />
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={-2700 + i * 340} y={-1500} width={14} height={1800} fill="#2A1036" />
      ))}
      <rect x={-3000} y={250} width={6000} height={60} fill="#2A1036" />
      {/* tela da apresentação */}
      <g transform="translate(0 -300)">
        <rect x={-380} y={-220} width={760} height={440} rx={10} fill="#1B0A14" stroke="#4A2160" strokeWidth={10} />
        <rect x={-360} y={-200} width={720} height={400} fill="#F5E9D8" />
        {screen}
      </g>
    </Layer>
    <Layer d={0.9}>
      {[-1200, 1200].map((x) => (
        <Plant key={x} x={x} y={300} frame={frame} s={1.1} />
      ))}
    </Layer>
    <Layer d={1}>
      <rect x={-3000} y={300} width={6000} height={1400} fill="#2A1A2E" />
      <rect x={-3000} y={296} width={6000} height={8} fill="#4A2160" />
    </Layer>
  </>
);

/** Sala da Valentina à noite. */
export const HomeBack: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <Layer d={0.5}>
      <rect x={-3000} y={-1500} width={6000} height={1900} fill="#3A1030" />
      {Array.from({ length: 40 }).map((_, i) => (
        <path key={i} d={`M ${-2900 + i * 150} -1500 L ${-2900 + i * 150} 300`} stroke="#4A1840" strokeWidth={30} opacity={0.5} />
      ))}
      <g transform="translate(-520 -260)">
        <rect x={-200} y={-260} width={400} height={480} fill="url(#s-night)" />
        <circle cx={70} cy={-150} r={46} fill="#F6E7C6" />
        <circle cx={70} cy={-150} r={120} fill="url(#s-lamp)" opacity={0.4} />
        {Array.from({ length: 12 }).map((_, i) => (
          <circle key={i} cx={-180 + ((i * 67) % 360)} cy={-240 + ((i * 41) % 200)} r={2} fill="#fff" opacity={0.7} />
        ))}
        <rect x={-210} y={-270} width={420} height={500} fill="none" stroke="#C9A15A" strokeWidth={12} />
        <path d="M 0 -260 L 0 220 M -200 -20 L 200 -20" stroke="#8E6A2C" strokeWidth={7} />
        <path d="M -260 -300 Q -200 0 -250 260 L -300 260 Q -270 0 -320 -300 Z" fill="url(#s-drape)" />
      </g>
      {/* porta-retratos (memórias de palco) */}
      {[[200, -380, 1], [360, -300, 0], [520, -400, 2]].map(([x, y, k], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x={-60} y={-75} width={120} height={150} fill="#2A1036" stroke="url(#s-gold)" strokeWidth={7} />
          <circle cx={0} cy={-10} r={24} fill="#F4AFC0" />
          <path d="M -30 60 Q 0 0 30 60 Z" fill={k === 1 ? '#C9A15A' : '#7A1736'} />
        </g>
      ))}
    </Layer>
    <Layer d={0.85}>
      <Lamp x={700} y={300} frame={frame} s={1.4} />
      <Plant x={-1100} y={300} frame={frame} s={1.1} />
    </Layer>
    <Layer d={1}>
      <rect x={-3000} y={300} width={6000} height={1400} fill="#2A0A1E" />
      <rect x={-3000} y={296} width={6000} height={8} fill="#8E6A2C" opacity={0.6} />
      <ellipse cx={0} cy={480} rx={760} ry={80} fill="#4A1858" />
    </Layer>
  </>
);

/** Quarto de estudo do Bento. */
export const StudyBack: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <Layer d={0.5}>
      <rect x={-3000} y={-1500} width={6000} height={1900} fill="#2A2040" />
      <Bookshelf x={300} w={380} />
      <g transform="translate(-500 -300)">
        <rect x={-180} y={-200} width={360} height={360} fill="url(#s-night)" />
        <rect x={-190} y={-210} width={380} height={380} fill="none" stroke="#8E6A2C" strokeWidth={10} />
      </g>
    </Layer>
    <Layer d={1}>
      <rect x={-3000} y={300} width={6000} height={1400} fill="#1E1428" />
      <Lamp x={-200} y={250} frame={frame} s={0.8} />
    </Layer>
  </>
);

/** Palco de teatro (linha do tempo, capítulo 3). */
export const StageBack: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <Layer d={0.5}>
      <rect x={-3000} y={-1500} width={6000} height={1900} fill="#160719" />
      {Array.from({ length: 24 }).map((_, i) => (
        <path key={i} d={`M ${-2800 + i * 240} -1500 Q ${-2760 + i * 240 + wobble(frame, i, 0.5) * 10} -400 ${-2800 + i * 240} 400`} stroke={i % 2 ? '#5A1028' : '#3E0A1D'} strokeWidth={130} fill="none" />
      ))}
    </Layer>
    <Layer d={1}>
      <rect x={-3000} y={300} width={6000} height={1400} fill="#3A1A10" />
      {Array.from({ length: 30 }).map((_, i) => (
        <path key={i} d={`M -3000 ${310 + i * 40} L 3000 ${310 + i * 40}`} stroke="#2A1008" strokeWidth={3} />
      ))}
      <rect x={-3000} y={296} width={6000} height={12} fill="url(#s-gold)" />
    </Layer>
  </>
);
