import React from 'react';
import { blink, wobble } from '../lib/anim';
import { Leg } from './parts';
import type { Expr } from './parts';
import { HandStyle, Limb, armDrive } from './arms';
import type { CharProps, Pose } from './types';

export type HeadCtx = { frame: number; expr: Expr; talk: number; lid: number; pose: Pose; turn: number; id: string };

export type BipedCfg = {
  skin: string;
  shade: string;
  hipY: number;
  legLen: number;
  legW: number;
  legColor: string;
  shoe: string;
  shadowRx: number;
  shoulderX: number;
  shoulderY: number;
  arm: { l1: number; l2: number; w1: number; w2: number; sleeve?: string; sleeveTo?: number; cuff?: string; handStyle: HandStyle; handSize: number };
  headY: number;
  back?: (frame: number, expr: Expr) => React.ReactNode; // atrás de tudo (cauda, cabelo longo)
  torso: (frame: number) => React.ReactNode;
  head: (ctx: HeadCtx) => React.ReactNode;
};

/** Corpo bípede genérico: pernas, tronco, braços realistas e cabeça com vida própria. */
export const Biped: React.FC<CharProps & { cfg: BipedCfg; itemL?: React.ReactNode; itemR?: React.ReactNode }> = ({
  id, frame, pose, expr, talk, gesture = 0, seed = 5, speaker, cfg, itemL, itemR,
}) => {
  const breathe = Math.sin(frame * 0.065 + seed) * 0.007;
  const step = Math.sin(pose.walk * Math.PI * 2);
  const lid = 1 - blink(frame, seed);
  const arms = armDrive(frame, pose, gesture, speaker, seed);
  const headRot = pose.head + wobble(frame, seed + 5) * 2.5 + gesture * wobble(frame, seed + 7, 3) * 3;
  const nod = gesture * Math.max(0, Math.sin(frame * 0.35 + seed)) * talk * 4; // acenos leves ao falar
  const a = cfg.arm;
  return (
    <g transform={`translate(0 ${-Math.abs(step) * 7}) rotate(${pose.tilt + step * 1.2} 0 -100) scale(${1 - breathe * 0.5} ${1 + breathe})`}>
      <ellipse cx={0} cy={4} rx={cfg.shadowRx} ry={15} fill="rgba(10,0,10,0.35)" />
      {cfg.back?.(frame, expr)}
      <Leg x={-cfg.legW * 0.62} y={cfg.hipY} a={step * 18} len={cfg.legLen} w={cfg.legW} color={cfg.legColor} shoe={cfg.shoe} dir={-1} />
      <Leg x={cfg.legW * 0.62} y={cfg.hipY} a={-step * 18} len={cfg.legLen} w={cfg.legW} color={cfg.legColor} shoe={cfg.shoe} />
      {cfg.torso(frame)}
      <Limb side={-1} x={-cfg.shoulderX} y={cfg.shoulderY} ang={arms.L} l1={a.l1} l2={a.l2} w1={a.w1} w2={a.w2} skin={cfg.skin} shade={cfg.shade} sleeve={a.sleeve} sleeveTo={a.sleeveTo} cuff={a.cuff} handStyle={a.handStyle} handSize={a.handSize} item={itemL} />
      <Limb side={1} x={cfg.shoulderX} y={cfg.shoulderY} ang={arms.R} l1={a.l1} l2={a.l2} w1={a.w1} w2={a.w2} skin={cfg.skin} shade={cfg.shade} sleeve={a.sleeve} sleeveTo={a.sleeveTo} cuff={a.cuff} handStyle={a.handStyle} handSize={a.handSize} item={itemR} />
      <g transform={`translate(0 ${cfg.headY}) rotate(${headRot + nod} 0 90)`}>
        {cfg.head({ frame, expr, talk, lid, pose, turn: pose.lookX * 0.5, id })}
      </g>
    </g>
  );
};

/** Bico (coruja, pavão): a parte de baixo abre com a fala. */
export const Beak: React.FC<{ cx: number; cy: number; w: number; h: number; open: number; color: string; dark: string }> = ({ cx, cy, w, h, open, color, dark }) => (
  <g transform={`translate(${cx} ${cy})`}>
    <path d={`M ${-w * 0.38} ${h * 0.2} L ${w * 0.38} ${h * 0.2} L 0 ${h * 0.75 + open * h * 0.55} Z`} fill={dark} />
    <path d={`M ${-w / 2} 0 Q 0 ${-h * 0.25} ${w / 2} 0 L 0 ${h * 0.7} Z`} fill={color} />
    <path d={`M ${-w * 0.2} ${h * 0.05} Q 0 ${-h * 0.05} ${w * 0.2} ${h * 0.05}`} stroke="rgba(255,255,255,0.4)" strokeWidth={2} fill="none" />
  </g>
);

/** Caderno/prancheta (para a Dra. Helena). */
export const Notebook: React.FC = () => (
  <g transform="translate(-8 -20) rotate(-8)">
    <rect x={-34} y={-46} width={68} height={92} rx={5} fill="#5A1028" />
    <rect x={-29} y={-41} width={60} height={82} rx={3} fill="#F5E9D8" />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={-22} y1={-28 + i * 14} x2={22} y2={-28 + i * 14} stroke="#C9A15A" strokeWidth={1.5} opacity={0.6} />
    ))}
    <rect x={-36} y={-46} width={8} height={92} rx={3} fill="#C9A15A" />
  </g>
);

/** Troféu (Camila, capítulo 5). */
export const Trophy: React.FC = () => (
  <g transform="translate(0 -40)">
    <path d="M -26 -40 L 26 -40 Q 24 0 0 8 Q -24 0 -26 -40 Z" fill="#D9B46A" />
    <path d="M -26 -34 Q -44 -30 -34 -12 Q -28 -4 -18 -6" stroke="#C9A15A" strokeWidth={5} fill="none" />
    <path d="M 26 -34 Q 44 -30 34 -12 Q 28 -4 18 -6" stroke="#C9A15A" strokeWidth={5} fill="none" />
    <rect x={-5} y={8} width={10} height={20} fill="#C9A15A" />
    <rect x={-18} y={28} width={36} height={10} rx={2} fill="#8E6A2C" />
    <path d="M -14 -34 Q -10 -16 -2 -8" stroke="rgba(255,250,230,0.7)" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** Celular segurado (tela acesa). */
export const Phone: React.FC = () => (
  <g transform="translate(0 -14)">
    <rect x={-16} y={-28} width={32} height={56} rx={6} fill="#1B0A14" />
    <rect x={-13} y={-24} width={26} height={48} rx={4} fill="#F6E7C6" opacity={0.92} />
    <circle cx={0} cy={0} r={48} fill="#FFE9B0" opacity={0.12} />
  </g>
);
