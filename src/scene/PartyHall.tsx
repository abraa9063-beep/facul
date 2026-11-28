import React from 'react';
import { C } from '../theme';
import { wobble } from '../lib/anim';
import { Layer } from './Camera';
import { Guest, GuestKind } from '../characters/Guest';

/** Definições compartilhadas do salão (gradientes e filtros). */
export const HallDefs: React.FC = () => (
  <defs>
    <linearGradient id="h-wall" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#12051A" />
      <stop offset="0.55" stopColor="#2A1036" />
      <stop offset="1" stopColor="#3A1440" />
    </linearGradient>
    <linearGradient id="h-night" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#0E0A2A" />
      <stop offset="0.7" stopColor="#2B1850" />
      <stop offset="1" stopColor="#5A2A5E" />
    </linearGradient>
    <radialGradient id="h-glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#FFE3A8" stopOpacity="0.9" />
      <stop offset="0.25" stopColor="#F0C477" stopOpacity="0.45" />
      <stop offset="1" stopColor="#F0C477" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="h-column" x1="0" x2="1">
      <stop offset="0" stopColor="#6E5A58" />
      <stop offset="0.35" stopColor="#E8DCC8" />
      <stop offset="0.6" stopColor="#CDBBA2" />
      <stop offset="1" stopColor="#4E3A3E" />
    </linearGradient>
    <linearGradient id="h-floor" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4A1530" />
      <stop offset="0.3" stopColor="#3A0F26" />
      <stop offset="1" stopColor="#1A0612" />
    </linearGradient>
    <linearGradient id="h-gold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#F1D89B" />
      <stop offset="0.5" stopColor="#C9A15A" />
      <stop offset="1" stopColor="#8E6A2C" />
    </linearGradient>
    <linearGradient id="h-drape" x1="0" x2="1">
      <stop offset="0" stopColor="#3E0A1D" />
      <stop offset="0.3" stopColor="#8E2244" />
      <stop offset="0.5" stopColor="#5A1028" />
      <stop offset="0.75" stopColor="#9A2F4E" />
      <stop offset="1" stopColor="#3E0A1D" />
    </linearGradient>
    <radialGradient id="h-rug" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#5A2068" />
      <stop offset="0.8" stopColor="#3A1248" />
      <stop offset="1" stopColor="#2A0C36" />
    </radialGradient>
    <filter id="h-blur-fg" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="7" />
    </filter>
    <filter id="h-blur-soft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="14" />
    </filter>
  </defs>
);

const Window: React.FC<{ x: number; moon?: boolean }> = ({ x, moon }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M -170 170 L -170 -420 A 170 170 0 0 1 170 -420 L 170 170 Z" fill="url(#h-night)" />
    {moon && <circle cx={60} cy={-430} r={46} fill="#F6E7C6" opacity={0.85} />}
    {moon && <circle cx={60} cy={-430} r={110} fill="url(#h-glow)" opacity={0.35} />}
    {/* luzes da cidade */}
    {Array.from({ length: 18 }).map((_, i) => (
      <rect key={i} x={-160 + ((i * 47) % 320)} y={60 + ((i * 29) % 90)} width={6} height={10} fill="#F0C477" opacity={0.35 + ((i * 13) % 5) * 0.1} />
    ))}
    <path d="M -170 170 L -170 -420 A 170 170 0 0 1 170 -420 L 170 170" fill="none" stroke="url(#h-gold)" strokeWidth={14} />
    <path d="M 0 -590 L 0 170 M -170 -160 L 170 -160 M -170 -420 L 170 -420" stroke="#8E6A2C" strokeWidth={6} opacity={0.8} />
    <path d="M -120 -500 L -60 -540" stroke="rgba(255,255,255,0.12)" strokeWidth={30} strokeLinecap="round" />
    {/* cortininas laterais */}
    <path d="M -210 -560 Q -150 -300 -200 180 L -250 180 Q -230 -300 -260 -560 Z" fill="url(#h-drape)" />
    <path d="M 210 -560 Q 150 -300 200 180 L 250 180 Q 230 -300 260 -560 Z" fill="url(#h-drape)" />
    <path d="M -270 -590 Q 0 -500 270 -590 L 270 -620 L -270 -620 Z" fill="#6E1630" />
  </g>
);

const Sconce: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={-20} r={150 + wobble(frame, x, 3) * 6} fill="url(#h-glow)" opacity={0.55} />
    <path d="M -24 20 Q 0 50 24 20 L 14 0 L -14 0 Z" fill="url(#h-gold)" />
    <rect x={-5} y={-30} width={10} height={30} fill="#F5E9D8" />
    <ellipse cx={0} cy={-40} rx={6} ry={12} fill="#FFE3A8" />
  </g>
);

const Chandelier: React.FC<{ x: number; frame: number; scale?: number }> = ({ x, frame, scale = 1 }) => {
  const sway = Math.sin(frame * 0.02 + x) * 1.2;
  return (
    <g transform={`translate(${x} -760) rotate(${sway}) scale(${scale})`}>
      <line x1={0} y1={-400} x2={0} y2={160} stroke="#8E6A2C" strokeWidth={5} />
      <circle cx={0} cy={250} r={300} fill="url(#h-glow)" opacity={0.5} />
      <path d="M -220 230 Q 0 330 220 230" fill="none" stroke="url(#h-gold)" strokeWidth={10} />
      <path d="M -150 180 Q 0 250 150 180" fill="none" stroke="url(#h-gold)" strokeWidth={8} />
      <ellipse cx={0} cy={170} rx={30} ry={22} fill="url(#h-gold)" />
      {[-220, -150, -75, 0, 75, 150, 220].map((cx, i) => {
        const cy = i % 2 ? 190 : 235;
        return (
          <g key={i}>
            <rect x={cx - 6} y={cy - 36} width={12} height={36} fill="#F5E9D8" />
            <ellipse cx={cx} cy={cy - 46} rx={7} ry={13} fill="#FFE3A8" opacity={0.85 + Math.sin(frame * 0.3 + i) * 0.15} />
            <path d={`M ${cx} ${cy} l -7 26 l 7 14 l 7 -14 z`} fill="rgba(255,240,220,0.7)" />
          </g>
        );
      })}
      {Array.from({ length: 16 }).map((_, i) => {
        const t = i / 15;
        const px = -200 + t * 400;
        const py = 240 + Math.sin(t * Math.PI) * 60;
        return <circle key={i} cx={px} cy={py + 10} r={4} fill="#FFF6EA" opacity={0.6 + Math.sin(frame * 0.2 + i) * 0.3} />;
      })}
    </g>
  );
};

const Column: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-70} y={-900} width={140} height={1240} fill="url(#h-column)" />
    {[-40, -14, 14, 40].map((fx) => (
      <rect key={fx} x={fx - 4} y={-860} width={8} height={1160} fill="rgba(60,30,40,0.18)" />
    ))}
    <rect x={-96} y={-930} width={192} height={44} fill="url(#h-gold)" />
    <rect x={-90} y={300} width={180} height={50} fill="url(#h-gold)" />
  </g>
);

export type GuestSpec = { x: number; kind: GuestKind; seed: number; s: number; glass?: boolean; flip?: boolean };
export const GUESTS: GuestSpec[] = [
  { x: -1500, kind: 'cervo', seed: 11, s: 0.82, glass: true },
  { x: -1150, kind: 'coelho', seed: 12, s: 0.78 },
  { x: -880, kind: 'raposa', seed: 13, s: 0.8, glass: true, flip: true },
  { x: 760, kind: 'ave', seed: 14, s: 0.78, glass: true, flip: true },
  { x: 1060, kind: 'cao', seed: 15, s: 0.8 },
  { x: 1420, kind: 'coelho', seed: 16, s: 0.76, glass: true, flip: true },
];

/** Fundo e plano médio do salão. */
export const PartyBack: React.FC<{ frame: number; laugh?: number }> = ({ frame, laugh = 0 }) => (
  <>
    <Layer d={0.4}>
      <rect x={-3200} y={-1600} width={6400} height={2200} fill="url(#h-wall)" />
      {[-1700, -850, 0, 850, 1700].map((x, i) => (
        <Window key={x} x={x} moon={i === 3} />
      ))}
      {[-1275, -425, 425, 1275].map((x) => (
        <Sconce key={x} x={x} y={-250} frame={frame} />
      ))}
      <rect x={-3200} y={190} width={6400} height={8} fill="#8E6A2C" opacity={0.7} />
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={-3100 + i * 400} y={215} width={340} height={110} fill="none" stroke="#8E6A2C" strokeWidth={3} opacity={0.45} />
      ))}
    </Layer>
    <Layer d={0.7}>
      {[-1900, -650, 650, 1900].map((x) => (
        <Column key={x} x={x} />
      ))}
      {[-1250, 0, 1250].map((x) => (
        <Chandelier key={x} x={x} frame={frame} />
      ))}
      {/* mesa com torre de taças */}
      <g transform="translate(1800 330)">
        <rect x={-220} y={-150} width={440} height={150} fill="#F5E9D8" />
        <rect x={-220} y={-150} width={440} height={24} fill="#E2CDB0" />
        {[0, 1, 2, 3].map((row) =>
          Array.from({ length: 4 - row }).map((_, i) => (
            <path key={`${row}-${i}`} d={`M ${(i - (3 - row) / 2) * 44 - 18} ${-190 - row * 46} l 36 0 l -12 30 l -12 0 z`} fill="rgba(240,210,150,0.7)" stroke="rgba(255,245,220,0.8)" strokeWidth={2} />
          )),
        )}
      </g>
      {GUESTS.map((g) => (
        <g key={g.seed} transform={`translate(${g.x} 360) scale(${g.flip ? -g.s : g.s} ${g.s})`}>
          <Guest kind={g.kind} frame={frame} seed={g.seed} laugh={laugh} glass={g.glass} />
        </g>
      ))}
    </Layer>
  </>
);

/** Piso, tapete e reflexos no plano dos personagens. */
export const PartyFloor: React.FC = () => (
  <Layer d={1}>
    <rect x={-3200} y={300} width={6400} height={1400} fill="url(#h-floor)" />
    <rect x={-3200} y={296} width={6400} height={10} fill="#8E6A2C" opacity={0.8} />
    {Array.from({ length: 22 }).map((_, i) => (
      <path key={i} d={`M ${-3000 + i * 300} 306 L ${-3600 + i * 360} 1700`} stroke="rgba(232,204,142,0.07)" strokeWidth={3} />
    ))}
    <ellipse cx={-20} cy={470} rx={1050} ry={115} fill="url(#h-rug)" />
    <ellipse cx={-20} cy={470} rx={1020} ry={100} fill="none" stroke="url(#h-gold)" strokeWidth={6} opacity={0.8} />
    <ellipse cx={-20} cy={470} rx={960} ry={86} fill="none" stroke="#C9A15A" strokeWidth={2} strokeDasharray="14 10" opacity={0.6} />
  </Layer>
);

/** Primeiro plano desfocado (cortinas e silhuetas). */
export const PartyFront: React.FC<{ frame: number }> = ({ frame }) => (
  <Layer d={1.45} filter="url(#h-blur-fg)">
    <path d="M -2350 -1300 Q -2050 -300 -2200 1300 L -2700 1300 L -2700 -1300 Z" fill="url(#h-drape)" />
    <path d="M 2350 -1300 Q 2050 -300 2200 1300 L 2700 1300 L 2700 -1300 Z" fill="url(#h-drape)" />
    <g transform={`translate(1700 900) rotate(${wobble(frame, 4) * 2})`} fill="#12051A">
      {[-60, -30, 0, 30, 60].map((a) => (
        <path key={a} d="M 0 0 Q 40 -260 0 -520 Q -40 -260 0 0 Z" transform={`rotate(${a})`} />
      ))}
    </g>
    <g transform="translate(-1650 760)">
      <ellipse cx={0} cy={0} rx={220} ry={34} fill="#1E0A20" />
      <rect x={-12} y={0} width={24} height={500} fill="#1E0A20" />
      <path d="M -90 -90 L -54 -90 L -66 -40 L -78 -40 Z" fill="rgba(240,210,150,0.5)" />
      <path d="M 40 -100 L 76 -100 L 64 -50 L 52 -50 Z" fill="rgba(240,210,150,0.5)" />
    </g>
  </Layer>
);

/** Sofá de veludo; parte de trás e da frente desenhadas separadamente. */
export const ChaiseBack: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 440)`}>
    <path d="M -200 -150 Q -210 -330 -110 -330 Q -40 -330 -20 -270 Q 60 -300 150 -250 Q 200 -220 190 -150 Z" fill="#5A1028" />
    <path d="M -190 -170 Q -195 -310 -110 -312 Q -50 -310 -34 -260" fill="none" stroke="#9A2F4E" strokeWidth={10} opacity={0.6} />
    {[-140, -60, 30, 110].map((bx) => (
      <circle key={bx} cx={bx} cy={-230} r={6} fill="#C9A15A" />
    ))}
  </g>
);
export const ChaiseFront: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 440)`}>
    <rect x={-215} y={-160} width={420} height={110} rx={40} fill="#7A1736" />
    <rect x={-215} y={-160} width={420} height={30} rx={15} fill="#9A2F4E" />
    <path d="M -230 -190 Q -260 -150 -228 -90 L -190 -90 Q -170 -150 -200 -190 Z" fill="#6E1630" />
    <rect x={-195} y={-55} width={16} height={55} fill="url(#h-gold)" />
    <rect x={170} y={-55} width={16} height={55} fill="url(#h-gold)" />
    <path d="M -200 -60 L 195 -60" stroke="url(#h-gold)" strokeWidth={5} />
  </g>
);
