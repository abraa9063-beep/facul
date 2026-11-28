import React from 'react';
import { spring } from 'remotion';
import { FPS, TL, kfObj, wobble } from '../lib/anim';
import type { Pose } from './types';

/* =====================================================================
 * Sistema de braços
 *  - poses-chave interpoladas por MOLA (aceleração, leve passagem do ponto, assentamento)
 *  - AÇÃO SOBREPOSTA: ombro lidera, cotovelo atrasa 3 quadros, pulso 6
 *  - GESTOS DE BATIDA sincronizados às palavras fortes da fala
 *  - movimento ocioso (respiração / peso) para o braço nunca congelar
 *  - limites anatômicos (cotovelo nunca dobra ao contrário)
 * ===================================================================== */

const SPRING = { damping: 14, stiffness: 120, mass: 0.85 };
const MOVE = 16; // quadros que um movimento leva para chegar à pose-chave

/** Valor animado por mola através de pares [quadro, valor]. O braço chega à pose por volta do quadro indicado. */
export const springKeys = (frame: number, keys: [number, number][]) => {
  const k = [...keys].sort((a, b) => a[0] - b[0]);
  const sp = (t: number) => spring({ frame: Math.max(0, t), fps: FPS, config: SPRING });
  // início de cada movimento: um pouco antes da chave (no máximo MOVE quadros)
  const starts = k.map((kk, i) => (i === 0 ? -1e9 : kk[0] - Math.min(MOVE, Math.max(4, kk[0] - k[i - 1][0]))));
  let from = k[0][1];
  let value = k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (frame < starts[i]) break;
    // ponto de partida = onde o movimento anterior estava quando este começou (continuidade)
    if (i > 1) from = from + (k[i - 1][1] - from) * sp(starts[i] - starts[i - 1]);
    value = from + (k[i][1] - from) * sp(frame - starts[i]);
  }
  return value;
};

const ARM_FIELDS = ['aL1', 'aL2', 'wL', 'aR1', 'aR2', 'wR'] as const;
const LAG: Record<string, number> = { aL1: 0, aR1: 0, aL2: 3, aR2: 3, wL: 6, wR: 6 };

/**
 * Pose animada: braços por mola com atraso entre articulações; demais campos por interpolação suave.
 * Use no lugar de kfObj para poses de personagens.
 */
export const animPose = (frame: number, keys: [number, Pose][]): Pose => {
  const base = kfObj(frame, keys);
  const out: Pose = { ...base };
  for (const f of ARM_FIELDS) {
    const kk = keys.map(([t, p]) => [t, p[f]] as [number, number]);
    out[f] = springKeys(frame - LAG[f], kk);
  }
  // forma da mão troca no meio do movimento (valor discreto)
  for (const h of ['hL', 'hR'] as const) {
    let cur = keys[0][1][h];
    for (const [t, p] of [...keys].sort((a, b) => a[0] - b[0])) if (frame >= t - MOVE / 2) cur = p[h];
    out[h] = cur;
  }
  return out;
};

/** Ênfase de fala: impulsos suaves que antecedem as palavras fortes do personagem. */
export const beats = (frame: number, speaker?: string) => {
  const out = { L: 0, R: 0 };
  if (!speaker) return out;
  for (const l of TL.lines) {
    if (l.speaker !== speaker) continue;
    if (frame < l.startFrame - 10 || frame > l.startFrame + l.durationFrames + 20) continue;
    const excl = /!|\?/.test(l.text) ? 1.25 : 1;
    l.words.forEach((w, i) => {
      const clean = w.w.replace(/[^\p{L}\d]/gu, '');
      const strong = clean.length >= 6 || i === 0 || /^[A-ZÁÉÍÓÚ]/.test(clean);
      if (!strong) return;
      const tf = l.startFrame + w.t * FPS - 4; // o gesto antecede a palavra
      const dt = frame - tf;
      if (dt < 0 || dt > 30) return;
      const g = (dt / 5) * Math.exp(1 - dt / 5); // sobe rápido, desce devagar
      const amp = excl * (0.7 + Math.min(0.5, clean.length / 20));
      if (i % 3 === 1) out.L += g * amp;
      else out.R += g * amp;
    });
  }
  out.L = Math.min(1.4, out.L);
  out.R = Math.min(1.4, out.R);
  return out;
};

export type ArmAngles = { a1: number; a2: number; a3: number; hand: number; shrug: number };

/** Combina pose (já animada), batidas de fala e movimento ocioso em ângulos finais. */
export const armDrive = (frame: number, pose: Pose, gesture: number, speaker: string | undefined, seed: number) => {
  const b = beats(frame, speaker);
  const breath = Math.sin(frame * 0.07 + seed) * 1.6;
  const side = (s: 'L' | 'R'): ArmAngles => {
    const a1 = pose[s === 'L' ? 'aL1' : 'aR1'];
    const a2 = pose[s === 'L' ? 'aL2' : 'aR2'];
    const w = pose[s === 'L' ? 'wL' : 'wR'];
    const bb = b[s] * gesture;
    const idle = wobble(frame, seed + (s === 'L' ? 3 : 7), 0.9);
    // braço levantado gesticula mais no cotovelo; braço baixo, mais no ombro
    const raised = Math.min(1, Math.max(0, (a1 - 20) / 80));
    const A1 = a1 + breath * 0.6 + idle * 2.2 + bb * (6 + 4 * (1 - raised));
    const A2 = a2 - bb * (14 + 10 * raised) + idle * 2.5;
    const A3 = w + bb * 16 + wobble(frame, seed + 11, 1.6) * 4;
    return {
      a1: A1,
      a2: Math.max(-165, Math.min(6, A2)),
      a3: Math.max(-70, Math.min(70, A3)),
      hand: pose[s === 'L' ? 'hL' : 'hR'],
      shrug: Math.max(0, a1 - 80) * 0.14 + bb * 1.5,
    };
  };
  return { L: side('L'), R: side('R') };
};

/* ------------------------------------------------------------------ mãos */

export const HAND = { relaxed: 0, open: 1, point: 2, fist: 3, hold: 4 } as const;
/** Mãos proporcionais ao braço (palma + dedos ≈ 0,4 do antebraço). */
const HAND_SCALE = 1.6;
export type HandStyle = 'chubby' | 'frog' | 'paw' | 'human';

/** Mão desenhada para o braço esquerdo da tela, pendendo para +y (palma para a frente). */
export const Hand: React.FC<{ shape: number; style: HandStyle; skin: string; shade: string; size: number }> = ({
  shape, style, skin, shade, size,
}) => {
  const s = Math.round(shape);
  const k = size / 20; // escala base: palma de ~20 unidades
  const palmW = style === 'paw' ? 15 : style === 'frog' ? 12 : 13;
  const palmH = style === 'paw' ? 15 : 15;
  const fingerW = style === 'chubby' ? 7.5 : style === 'frog' ? 4.5 : style === 'paw' ? 7 : 5;
  const fingers = style === 'paw' ? 4 : style === 'frog' ? 4 : 4;
  const tip = style === 'frog' ? '#A6D58B' : style === 'paw' ? '#E9A0AE' : skin;
  const finger = (i: number, len: number, spread: number, curl: number) => {
    const x = (i - (fingers - 1) / 2) * (palmW * 1.35) / fingers;
    const ang = spread * (i - (fingers - 1) / 2);
    const L = len * (1 - curl * 0.55);
    return (
      <g key={i} transform={`translate(${x} ${palmH * 0.8}) rotate(${ang})`}>
        <line x1={0} y1={0} x2={0} y2={L} stroke={skin} strokeWidth={fingerW} strokeLinecap="round" />
        {curl > 0.4 && <line x1={-fingerW * 0.3} y1={L * 0.6} x2={fingerW * 0.3} y2={L * 0.6} stroke={shade} strokeWidth={1.2} />}
        {style === 'frog' && <circle cx={0} cy={L + 1} r={fingerW * 0.75} fill={tip} />}
        {style === 'paw' && curl < 0.5 && <ellipse cx={0} cy={L - 1} rx={fingerW * 0.32} ry={fingerW * 0.26} fill={tip} />}
      </g>
    );
  };
  const thumb = (open: number) => (
    <g transform={`translate(${palmW * 0.55} ${palmH * 0.35}) rotate(${-35 - open * 25})`}>
      <line x1={0} y1={0} x2={0} y2={palmH * (0.55 + open * 0.25)} stroke={skin} strokeWidth={fingerW * 1.05} strokeLinecap="round" />
    </g>
  );
  let body: React.ReactNode;
  if (s === HAND.open) {
    body = (
      <>
        {Array.from({ length: fingers }).map((_, i) => finger(i, palmH * 0.95, 11, 0))}
        {style !== 'paw' && thumb(1)}
      </>
    );
  } else if (s === HAND.point) {
    body = (
      <>
        {Array.from({ length: fingers }).map((_, i) => finger(i, palmH * (i === 1 ? 1.15 : 0.7), 3, i === 1 ? 0 : 1))}
        {style !== 'paw' && thumb(0.2)}
      </>
    );
  } else if (s === HAND.fist) {
    body = (
      <>
        <ellipse cx={0} cy={palmH * 0.95} rx={palmW * 0.95} ry={palmH * 0.45} fill={skin} />
        {Array.from({ length: fingers - 1 }).map((_, i) => (
          <line key={i} x1={(i - 1) * palmW * 0.45} y1={palmH * 0.75} x2={(i - 1) * palmW * 0.45} y2={palmH * 1.25} stroke={shade} strokeWidth={1.3} />
        ))}
      </>
    );
  } else if (s === HAND.hold) {
    body = (
      <>
        <path
          d={`M ${-palmW * 0.9} ${palmH * 0.6} Q ${-palmW * 1.1} ${palmH * 1.5} 0 ${palmH * 1.55} Q ${palmW * 0.9} ${palmH * 1.5} ${palmW * 0.8} ${palmH * 0.9}`}
          fill="none"
          stroke={skin}
          strokeWidth={fingerW * 1.6}
          strokeLinecap="round"
        />
        {thumb(0.1)}
      </>
    );
  } else {
    body = (
      <>
        {Array.from({ length: fingers }).map((_, i) => finger(i, palmH * 0.85, 5, 0.55))}
        {style !== 'paw' && thumb(0.35)}
      </>
    );
  }
  return (
    <g transform={`scale(${k})`}>
      <ellipse cx={0} cy={palmH * 0.45} rx={palmW * 0.82} ry={palmH * 0.7} fill={skin} />
      <ellipse cx={palmW * 0.2} cy={palmH * 0.55} rx={palmW * 0.35} ry={palmH * 0.4} fill={shade} opacity={0.25} />
      {body}
    </g>
  );
};

/* ------------------------------------------------------------------ braço */

/**
 * Braço contínuo (traços com pontas arredondadas → articulações sem emenda).
 * side -1 = braço à esquerda da tela. Ângulos em graus: a1 abre o ombro para fora,
 * a2 dobra o cotovelo (negativo = para dentro/para cima), a3 gira o pulso.
 */
export const Limb: React.FC<{
  side: -1 | 1;
  x: number; y: number;
  ang: ArmAngles;
  l1: number; l2: number; w1: number; w2: number;
  skin: string; shade: string;
  sleeve?: string; sleeveTo?: number; // 0 = sem manga, 1 = até o cotovelo, 2 = até o pulso
  cuff?: string; cuffW?: number;
  handStyle: HandStyle; handSize: number;
  item?: React.ReactNode;
}> = ({ side, x, y, ang, l1, l2, w1, w2, skin, shade, sleeve, sleeveTo = 0, cuff, cuffW = 0, handStyle, handSize, item }) => {
  const r = Math.PI / 180;
  const sy = y - ang.shrug;
  const t1 = ang.a1 * r;
  const t2 = (ang.a1 + ang.a2) * r;
  const ex = x + side * Math.sin(t1) * l1;
  const ey = sy + Math.cos(t1) * l1;
  const wx = ex + side * Math.sin(t2) * l2;
  const wy = ey + Math.cos(t2) * l2;
  const handRot = side * -(ang.a1 + ang.a2 + ang.a3);
  const sleeveW1 = w1 * 1.18;
  const sleeveW2 = w2 * 1.2;
  // ponto onde a manga termina no antebraço
  const sf = Math.min(1, Math.max(0, sleeveTo - 1));
  const sx2 = ex + (wx - ex) * sf * 0.92;
  const sy2 = ey + (wy - ey) * sf * 0.92;
  return (
    <g>
      {/* braço */}
      <line x1={x} y1={sy} x2={ex} y2={ey} stroke={skin} strokeWidth={w1} strokeLinecap="round" />
      <line x1={ex} y1={ey} x2={wx} y2={wy} stroke={skin} strokeWidth={w2} strokeLinecap="round" />
      {/* sombra lateral (volume) */}
      <line x1={x + side * w1 * 0.18} y1={sy + 2} x2={ex + side * w1 * 0.16} y2={ey} stroke={shade} strokeWidth={w1 * 0.28} strokeLinecap="round" opacity={0.35} />
      <line x1={ex + side * w2 * 0.16} y1={ey} x2={wx + side * w2 * 0.14} y2={wy} stroke={shade} strokeWidth={w2 * 0.26} strokeLinecap="round" opacity={0.3} />
      {/* manga */}
      {sleeve && sleeveTo > 0 && (
        <>
          <line x1={x} y1={sy} x2={sleeveTo >= 1 ? ex : x + (ex - x) * sleeveTo} y2={sleeveTo >= 1 ? ey : sy + (ey - sy) * sleeveTo} stroke={sleeve} strokeWidth={sleeveW1} strokeLinecap="round" />
          {sleeveTo > 1 && <line x1={ex} y1={ey} x2={sx2} y2={sy2} stroke={sleeve} strokeWidth={sleeveW2} strokeLinecap="round" />}
          <line x1={x - side * 2} y1={sy + 3} x2={ex - side * 2} y2={ey} stroke="rgba(0,0,0,0.18)" strokeWidth={sleeveW1 * 0.25} strokeLinecap="round" />
        </>
      )}
      {/* punho / pulseira */}
      {cuff && (
        <line
          x1={ex + (wx - ex) * 0.84}
          y1={ey + (wy - ey) * 0.84}
          x2={ex + (wx - ex) * 0.93}
          y2={ey + (wy - ey) * 0.93}
          stroke={cuff}
          strokeWidth={cuffW || w2 * 1.15}
          strokeLinecap="butt"
        />
      )}
      {/* objeto segurado: fica de pé no ponto de pegada, atrás dos dedos */}
      {item && (
        <g transform={`translate(${wx + side * Math.sin((ang.a1 + ang.a2 + ang.a3) * r) * handSize * 1.25} ${wy + Math.cos((ang.a1 + ang.a2 + ang.a3) * r) * handSize * 1.25})`}>{item}</g>
      )}
      {/* mão */}
      <g transform={`translate(${wx} ${wy}) rotate(${handRot}) scale(${side === -1 ? 1 : -1} 1) translate(0 ${w2 * 0.12})`}>
        <Hand shape={ang.hand} style={handStyle} skin={skin} shade={shade} size={handSize * HAND_SCALE} />
      </g>
    </g>
  );
};

/** Posição do pulso (útil para prender objetos em coordenadas do personagem). */
export const wristPos = (side: -1 | 1, x: number, y: number, ang: ArmAngles, l1: number, l2: number) => {
  const r = Math.PI / 180;
  const t1 = ang.a1 * r;
  const t2 = (ang.a1 + ang.a2) * r;
  const ex = x + side * Math.sin(t1) * l1;
  const ey = y - ang.shrug + Math.cos(t1) * l1;
  return { x: ex + side * Math.sin(t2) * l2, y: ey + Math.cos(t2) * l2 };
};
