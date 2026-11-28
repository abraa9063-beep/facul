import React from 'react';

/** Expressão facial contínua; todos os campos são interpoláveis. */
export type Expr = {
  raise: number; // sobrancelhas: -1 baixas .. 1 erguidas
  worry: number; // ponta interna: 1 preocupada, -1 brava
  smile: number; // -1 triste .. 1 sorriso
  eye: number; // abertura base dos olhos (0.3 .. 1.25)
  blush: number; // 0..1
};

export const EXPR: Record<string, Expr> = {
  neutral: { raise: 0, worry: 0, smile: 0.2, eye: 1, blush: 0.3 },
  happy: { raise: 0.45, worry: 0, smile: 0.95, eye: 0.92, blush: 0.55 },
  proud: { raise: 0.6, worry: -0.2, smile: 0.75, eye: 0.7, blush: 0.45 },
  surprised: { raise: 1, worry: 0.2, smile: 0.05, eye: 1.25, blush: 0.3 },
  worried: { raise: 0.1, worry: 0.9, smile: -0.45, eye: 0.95, blush: 0.2 },
  forced: { raise: 0.25, worry: 0.7, smile: 0.55, eye: 0.82, blush: 0.25 },
  dramatic: { raise: 0.4, worry: 1, smile: -0.35, eye: 0.42, blush: 0.65 },
  deadpan: { raise: -0.25, worry: -0.05, smile: 0, eye: 0.55, blush: 0.15 },
  sad: { raise: -0.1, worry: 0.8, smile: -0.6, eye: 0.7, blush: 0.15 },
  excited: { raise: 0.85, worry: 0.1, smile: 1, eye: 1.1, blush: 0.6 },
  warm: { raise: 0.2, worry: 0.15, smile: 0.6, eye: 0.85, blush: 0.4 },
};

type EyeProps = {
  id: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  iris: string;
  irisR: number;
  open: number; // 0 fechado .. 1.25 arregalado
  lookX: number;
  lookY: number;
  lid: string;
  lidLine?: string;
  lashes?: number; // quantidade de cílios
  mirror?: boolean;
};

export const Eye: React.FC<EyeProps> = ({
  id, cx, cy, rx, ry, iris, irisR, open, lookX, lookY, lid, lidLine = '#2a0a16', lashes = 0, mirror,
}) => {
  const o = Math.max(0, Math.min(1.25, open));
  // pálpebra superior desce conforme fecha; inferior sobe um pouco
  const topY = cy - ry + (1 - Math.min(1, o)) * ry * 2 * 0.92 - (o > 1 ? (o - 1) * ry * 0.5 : 0);
  const botY = cy + ry - (1 - Math.min(1, o)) * ry * 0.18;
  const ix = cx + lookX * rx * 0.38;
  const iy = cy + lookY * ry * 0.3;
  const s = mirror ? -1 : 1;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-clip`}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry * (o > 1 ? 1 + (o - 1) * 0.5 : 1)} />
        </clipPath>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry * (o > 1 ? 1 + (o - 1) * 0.5 : 1)} fill="#FFF9F2" />
      <g clipPath={`url(#${id}-clip)`}>
        <circle cx={ix} cy={iy} r={irisR} fill={iris} />
        <circle cx={ix} cy={iy} r={irisR * 0.78} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth={irisR * 0.12} />
        <circle cx={ix} cy={iy} r={irisR * 0.46} fill="#160810" />
        <circle cx={ix - irisR * 0.32} cy={iy - irisR * 0.36} r={irisR * 0.24} fill="#fff" opacity={0.95} />
        <circle cx={ix + irisR * 0.3} cy={iy + irisR * 0.3} r={irisR * 0.1} fill="#fff" opacity={0.7} />
        {/* sombra da pálpebra no globo */}
        <ellipse cx={cx} cy={topY + 2} rx={rx * 1.2} ry={ry * 0.35} fill="rgba(80,20,40,0.18)" />
        {/* pálpebras */}
        <rect x={cx - rx * 1.3} y={cy - ry * 3} width={rx * 2.6} height={topY - (cy - ry * 3)} fill={lid} />
        <rect x={cx - rx * 1.3} y={botY} width={rx * 2.6} height={ry * 2} fill={lid} />
      </g>
      <path
        d={`M ${cx - rx * 1.02} ${cy + (topY - cy) * 0.5} Q ${cx} ${topY - ry * 0.18} ${cx + rx * 1.02} ${cy + (topY - cy) * 0.5}`}
        fill="none"
        stroke={lidLine}
        strokeWidth={Math.max(2.5, rx * 0.13)}
        strokeLinecap="round"
      />
      {Array.from({ length: lashes }).map((_, i) => {
        const t = 0.55 + (i / Math.max(1, lashes - 1)) * 0.45; // concentra no canto externo
        const px = cx + s * (t * 2 - 1) * rx;
        const py = cy + (topY - cy) * 0.5 - Math.sin(t * Math.PI) * (ry * 0.18 + (cy - topY) * 0.5) * 0.9;
        const ang = s * (-25 + t * 55);
        const len = rx * (0.32 + t * 0.22);
        const rad = ((ang - 90) * Math.PI) / 180;
        return (
          <path
            key={i}
            d={`M ${px} ${py} q ${Math.cos(rad) * len * 0.5} ${Math.sin(rad) * len * 0.5 - 2} ${Math.cos(rad) * len} ${Math.sin(rad) * len}`}
            stroke={lidLine}
            strokeWidth={rx * 0.07}
            strokeLinecap="round"
            fill="none"
          />
        );
      })}
    </g>
  );
};

/** Sobrancelha; side -1 = esquerda da tela, 1 = direita. */
export const Brow: React.FC<{
  cx: number; cy: number; w: number; side: -1 | 1; e: Expr; color: string; thick?: number; arch?: number;
}> = ({ cx, cy, w, side, e, color, thick = 7, arch = 10 }) => {
  const y = cy - e.raise * 13;
  const inner = y - e.worry * 11;
  const outer = y + e.worry * 3 + (e.raise > 0.5 ? -(e.raise - 0.5) * 6 : 0);
  const xi = cx - side * w * 0.5;
  const xo = cx + side * w * 0.5;
  return (
    <path
      d={`M ${xi} ${inner} Q ${cx} ${Math.min(inner, outer) - arch} ${xo} ${outer}`}
      stroke={color}
      strokeWidth={thick}
      strokeLinecap="round"
      fill="none"
    />
  );
};

/** Boca procedural: abertura pelo áudio, curvatura pela expressão. */
export const Mouth: React.FC<{
  cx: number; cy: number; w: number; e: Expr; open: number; lip: string; inner?: string; lipWidth?: number; teeth?: boolean;
}> = ({ cx, cy, w, e, open, lip, inner = '#4A0C1E', lipWidth = 5, teeth = true }) => {
  const s = e.smile;
  const width = w * (0.85 + Math.max(0, s) * 0.25 - open * 0.12);
  const corner = cy - s * w * 0.16;
  const mid = cy + s * w * 0.06;
  const o = open * w * 0.42;
  const upper = mid - o * 0.15 - 1;
  const lower = mid + o + Math.max(0, s) * o * 0.2;
  const L = cx - width / 2;
  const R = cx + width / 2;
  const shape = `M ${L} ${corner} Q ${cx} ${upper - (mid - corner) * 0.4} ${R} ${corner} Q ${cx} ${lower + (mid - corner) * 0.9} ${L} ${corner} Z`;
  return (
    <g>
      {open > 0.04 && (
        <>
          <path d={shape} fill={inner} />
          {teeth && <path d={`M ${L + width * 0.18} ${corner + 1} Q ${cx} ${upper + o * 0.32} ${R - width * 0.18} ${corner + 1}`} fill="#FFF5EA" opacity={0.9} />}
          <ellipse cx={cx} cy={lower - o * 0.25} rx={width * 0.22} ry={o * 0.25} fill="#B23A55" opacity={0.85} />
        </>
      )}
      <path
        d={open > 0.04 ? shape : `M ${L} ${corner} Q ${cx} ${mid + (mid - corner) * 0.9} ${R} ${corner}`}
        fill="none"
        stroke={lip}
        strokeWidth={lipWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </g>
  );
};

/** Braço com dois segmentos. Ângulos em graus; 0 = apontando para baixo. */
export const Arm: React.FC<{
  x: number; y: number; a1: number; a2: number; l1: number; l2: number; w: number;
  sleeve: string; skin: string; hand: React.ReactNode; cuff?: React.ReactNode; sleeveLen?: number; shade?: string;
}> = ({ x, y, a1, a2, l1, l2, w, sleeve, skin, hand, cuff, sleeveLen = 1, shade = 'rgba(0,0,0,0.15)' }) => (
  <g transform={`translate(${x} ${y}) rotate(${a1})`}>
    <path d={`M ${-w / 2} 0 L ${-w * 0.42} ${l1} L ${w * 0.42} ${l1} L ${w / 2} 0 Z`} fill={sleeveLen >= 1 ? sleeve : skin} />
    {sleeveLen < 1 && <path d={`M ${-w / 2} 0 L ${-w * 0.47} ${l1 * sleeveLen} L ${w * 0.47} ${l1 * sleeveLen} L ${w / 2} 0 Z`} fill={sleeve} />}
    <circle cx={0} cy={0} r={w / 2} fill={sleeve} />
    <path d={`M ${w * 0.15} 0 L ${w * 0.3} ${l1}`} stroke={shade} strokeWidth={w * 0.25} />
    <g transform={`translate(0 ${l1}) rotate(${a2})`}>
      <circle cx={0} cy={0} r={w * 0.42} fill={sleeveLen >= 2 ? sleeve : skin} />
      <path d={`M ${-w * 0.42} 0 L ${-w * 0.34} ${l2} L ${w * 0.34} ${l2} L ${w * 0.42} 0 Z`} fill={sleeveLen >= 2 ? sleeve : skin} />
      {cuff && <g transform={`translate(0 ${l2 * 0.88})`}>{cuff}</g>}
      <g transform={`translate(0 ${l2})`}>{hand}</g>
    </g>
  </g>
);

/** Perna simples com sapato; ângulo em graus a partir do quadril. */
export const Leg: React.FC<{ x: number; y: number; a: number; len: number; w: number; color: string; shoe: string; dir?: 1 | -1 }> = ({
  x, y, a, len, w, color, shoe, dir = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M ${-w / 2} 0 L ${-w * 0.42} ${len} L ${w * 0.42} ${len} L ${w / 2} 0 Z`} fill={color} />
    <path d={`M ${-w * 0.55} ${len - 4} Q ${-w * 0.5} ${len + 18} ${dir * w * 0.2} ${len + 18} L ${dir * w * 1.25} ${len + 18} Q ${dir * w * 1.4} ${len + 4} ${dir * w * 0.5} ${len - 6} Z`} fill={shoe} />
  </g>
);
