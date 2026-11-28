import React from 'react';
import { blink, wobble } from '../lib/anim';
import { Brow, Eye, Leg, Mouth } from './parts';
import { Limb, armDrive } from './arms';
import { Phone } from './Biped';
import type { CharProps } from './types';

/** Júlio — sapo antropomórfico, amigo leal e de humor seco. Altura ≈ 620. */
const SKIN = '#7DB565';
const SKIN_SH = '#4F8A45';
const BLAZER = '#4A2160';

export const Julio: React.FC<CharProps> = ({ id, frame, pose, expr, talk, gesture = 0, seed = 2, prop = 'glass', speaker = 'julio' }) => {
  const breathe = Math.sin(frame * 0.06 + seed) * 0.006;
  const g = gesture;
  const arms = armDrive(frame, pose, g, speaker, seed);
  const lid = 1 - blink(frame, seed);
  const step = Math.sin(pose.walk * Math.PI * 2);
  const glass =
    prop === 'glass' && Math.round(pose.hR) === 4 ? (
      <g transform="translate(0 -30)">
        <path d="M -15 -46 L 15 -46 L 4 -14 L -4 -14 Z" fill="rgba(240,220,170,0.55)" stroke="rgba(255,245,220,0.85)" strokeWidth={2} />
        <path d="M -11 -38 L 11 -38 L 3 -19 L -3 -19 Z" fill="#C9A15A" opacity={0.75} />
        <rect x={-2} y={-14} width={4} height={30} fill="rgba(255,245,220,0.75)" />
        <ellipse cx={0} cy={17} rx={10} ry={3} fill="rgba(255,245,220,0.7)" />
      </g>
    ) : prop === 'phone' && Math.round(pose.hR) === 4 ? (
      <Phone />
    ) : undefined;
  return (
    <g transform={`translate(0 ${-Math.abs(step) * 6}) rotate(${pose.tilt} 0 -100) scale(${1 - breathe * 0.5} ${1 + breathe})`}>
      <defs>
        <radialGradient id={`${id}-skin`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#B4DE96" />
          <stop offset="0.6" stopColor={SKIN} />
          <stop offset="1" stopColor={SKIN_SH} />
        </radialGradient>
        <linearGradient id={`${id}-blazer`} x1="0" x2="1">
          <stop offset="0" stopColor="#2A1036" />
          <stop offset="0.45" stopColor={BLAZER} />
          <stop offset="1" stopColor="#2A1036" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={110} ry={15} fill="rgba(10,0,10,0.35)" />
      <Leg x={-26} y={-196} a={step * 16} len={180} w={34} color="#2A1036" shoe="#5A2A1A" dir={-1} />
      <Leg x={26} y={-196} a={-step * 16} len={180} w={34} color="#2A1036" shoe="#5A2A1A" />
      {/* tronco */}
      <path d="M -72 -396 Q -80 -300 -64 -190 L 64 -190 Q 80 -300 72 -396 Q 0 -414 -72 -396 Z" fill="#F2E6D2" />
      <path d="M -74 -396 Q -84 -300 -66 -186 L -8 -186 L -18 -330 L -34 -398 Z" fill={`url(#${id}-blazer)`} />
      <path d="M 74 -396 Q 84 -300 66 -186 L 8 -186 L 18 -330 L 34 -398 Z" fill={`url(#${id}-blazer)`} />
      <path d="M -34 -398 L -18 -330 L -40 -372 Z M 34 -398 L 18 -330 L 40 -372 Z" fill="#6B3485" />
      <circle cx={-2} cy={-262} r={5} fill="#C9A15A" />
      <circle cx={-2} cy={-226} r={5} fill="#C9A15A" />
      {/* gravata-borboleta */}
      <path d="M 0 -392 L -28 -406 L -28 -378 Z M 0 -392 L 28 -406 L 28 -378 Z" fill="#8E1F3F" />
      <circle cx={0} cy={-392} r={7} fill="#6E1630" />
      <Limb side={-1} x={-64} y={-384} ang={arms.L} l1={92} l2={84} w1={24} w2={21} skin={SKIN} shade={SKIN_SH} sleeve={BLAZER} sleeveTo={1.85} handStyle="frog" handSize={22} />
      <Limb side={1} x={64} y={-384} ang={arms.R} l1={92} l2={84} w1={24} w2={21} skin={SKIN} shade={SKIN_SH} sleeve={BLAZER} sleeveTo={1.85} handStyle="frog" handSize={22} item={glass} />
      {/* cabeça */}
      <g transform={`translate(0 -474) rotate(${pose.head + wobble(frame, seed + 8) * 2.5} 0 70)`}>
        <ellipse cx={0} cy={8} rx={122} ry={78} fill={`url(#${id}-skin)`} />
        <circle cx={-58} cy={-58} r={44} fill={`url(#${id}-skin)`} />
        <circle cx={58} cy={-58} r={44} fill={`url(#${id}-skin)`} />
        <ellipse cx={-80} cy={30} rx={10} ry={6} fill="#9CCB80" />
        <ellipse cx={86} cy={18} rx={7} ry={5} fill="#9CCB80" />
        <ellipse cx={64} cy={42} rx={6} ry={4} fill="#9CCB80" />
        <Eye id={`${id}-eL`} cx={-58} cy={-60} rx={30} ry={30} iris="#B07A2A" irisR={15} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={SKIN} lidLine="#2F5A2A" />
        <Eye id={`${id}-eR`} cx={58} cy={-60} rx={30} ry={30} iris="#B07A2A" irisR={15} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={SKIN} lidLine="#2F5A2A" />
        <Brow cx={-58} cy={-104} w={36} side={-1} e={expr} color="#2F5A2A" thick={5} arch={6} />
        <Brow cx={58} cy={-104} w={36} side={1} e={expr} color="#2F5A2A" thick={5} arch={6} />
        <circle cx={-12} cy={-6} r={3.5} fill="#2F5A2A" />
        <circle cx={12} cy={-6} r={3.5} fill="#2F5A2A" />
        <Mouth cx={0} cy={32} w={130} e={expr} open={talk * 0.75} lip="#2F5A2A" lipWidth={5} teeth={false} inner="#3A1020" />
      </g>
    </g>
  );
};
