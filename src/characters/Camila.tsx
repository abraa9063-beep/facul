import React from 'react';
import { blink, wobble } from '../lib/anim';
import { Brow, Eye, Leg, Mouth } from './parts';
import { Limb, armDrive } from './arms';
import { Trophy } from './Biped';
import type { CharProps } from './types';

/** Camila — gata antropomórfica, colega do grupo. Altura ≈ 640. */
const FUR = '#E9B98A';
const FUR_SH = '#C98A55';

export const Camila: React.FC<CharProps> = ({ id, frame, pose, expr, talk, gesture = 0, seed = 3, prop = 'phone', speaker = 'camila' }) => {
  const g = gesture;
  const arms = armDrive(frame, pose, g, speaker, seed);
  const lid = 1 - blink(frame, seed);
  const step = Math.sin(pose.walk * Math.PI * 2);
  const breathe = Math.sin(frame * 0.07 + seed) * 0.006;
  const phone =
    prop === 'phone' && Math.round(pose.hR) === 4 ? (
      <g transform="translate(0 -12)">
        <rect x={-15} y={-27} width={30} height={54} rx={6} fill="#1B0A14" />
        <rect x={-12} y={-23} width={24} height={46} rx={4} fill="#F6E7C6" opacity={0.92} />
        <circle cx={0} cy={0} r={44} fill="#FFE9B0" opacity={0.12} />
      </g>
    ) : prop === 'trophy' && Math.round(pose.hR) === 4 ? (
      <Trophy />
    ) : undefined;
  return (
    <g transform={`translate(0 ${-Math.abs(step) * 7}) rotate(${pose.tilt + step * 1.5} 0 -100) scale(${1 - breathe * 0.5} ${1 + breathe})`}>
      <defs>
        <linearGradient id={`${id}-dress`} x1="0" x2="1">
          <stop offset="0" stopColor="#8E6A2C" />
          <stop offset="0.4" stopColor="#D9B46A" />
          <stop offset="0.6" stopColor="#F1D89B" />
          <stop offset="1" stopColor="#8E6A2C" />
        </linearGradient>
        <radialGradient id={`${id}-fur`} cx="0.42" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#F8D9B6" />
          <stop offset="0.65" stopColor={FUR} />
          <stop offset="1" stopColor={FUR_SH} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={100} ry={14} fill="rgba(10,0,10,0.35)" />
      <Leg x={-20} y={-180} a={step * 18} len={166} w={22} color={FUR} shoe="#8E6A2C" />
      <Leg x={20} y={-180} a={-step * 18} len={166} w={22} color={FUR} shoe="#8E6A2C" />
      {/* vestido midi dourado */}
      <path d="M -50 -404 Q -60 -360 -44 -320 Q -70 -260 -74 -150 Q 0 -132 74 -150 Q 70 -260 44 -320 Q 60 -360 50 -404 Q 0 -392 -50 -404 Z" fill={`url(#${id}-dress)`} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = Math.sin(i * 2.3) * 50;
        const y = -170 - ((i * 37) % 220);
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.12 + i));
        return <circle key={i} cx={x} cy={y} r={2.6} fill="#FFF6DA" opacity={tw} />;
      })}
      <rect x={-20} y={-460} width={40} height={60} fill={FUR_SH} />
      <path d="M -46 -404 Q 0 -380 46 -404 L 30 -424 Q 0 -436 -30 -424 Z" fill={`url(#${id}-fur)`} />
      <Limb side={-1} x={-48} y={-396} ang={arms.L} l1={94} l2={88} w1={21} w2={18} skin={FUR} shade="#C98A55" handStyle="paw" handSize={21} />
      <Limb side={1} x={48} y={-396} ang={arms.R} l1={94} l2={88} w1={21} w2={18} skin={FUR} shade="#C98A55" handStyle="paw" handSize={21} item={phone} />
      <g transform={`translate(0 -516) rotate(${pose.head + wobble(frame, seed + 8) * 2.5} 0 90)`}>
        {/* orelhas */}
        <path d="M -86 -36 L -92 -126 L -26 -82 Z" fill={FUR} />
        <path d="M -78 -48 L -82 -104 L -40 -78 Z" fill="#F0A6B4" />
        <path d="M 86 -36 L 92 -126 L 26 -82 Z" fill={FUR} />
        <path d="M 78 -48 L 82 -104 L 40 -78 Z" fill="#F0A6B4" />
        <ellipse cx={0} cy={0} rx={98} ry={90} fill={`url(#${id}-fur)`} />
        {/* listras de gata malhada */}
        <path d="M -16 -88 L -10 -54 M 0 -90 L 0 -50 M 16 -88 L 10 -54" stroke={FUR_SH} strokeWidth={7} strokeLinecap="round" />
        <path d="M -98 -6 L -70 0 M -96 14 L -72 12 M 98 -6 L 70 0 M 96 14 L 72 12" stroke={FUR_SH} strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={0} cy={38} rx={52} ry={38} fill="#FBEBDD" />
        <ellipse cx={-56} cy={26} rx={20} ry={11} fill="#E9798F" opacity={expr.blush * 0.5} />
        <ellipse cx={56} cy={26} rx={20} ry={11} fill="#E9798F" opacity={expr.blush * 0.5} />
        <Eye id={`${id}-eL`} cx={-36} cy={-12} rx={22} ry={20} iris="#4F9A62" irisR={13} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={FUR} lashes={3} mirror />
        <Eye id={`${id}-eR`} cx={36} cy={-12} rx={22} ry={20} iris="#4F9A62" irisR={13} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={FUR} lashes={3} />
        <Brow cx={-38} cy={-46} w={32} side={-1} e={expr} color="#8A5A30" thick={4.5} />
        <Brow cx={38} cy={-46} w={32} side={1} e={expr} color="#8A5A30" thick={4.5} />
        <path d="M -9 22 L 9 22 L 0 32 Z" fill="#D9707F" />
        <Mouth cx={0} cy={50} w={34} e={expr} open={talk} lip="#8A4A3A" lipWidth={3.5} />
        <path d="M -40 34 L -96 24 M -40 42 L -96 44 M 40 34 L 96 24 M 40 42 L 96 44" stroke="rgba(255,255,255,0.75)" strokeWidth={2} />
        <circle cx={-96} cy={40} r={5} fill="#E8CC8E" />
        <circle cx={96} cy={40} r={5} fill="#E8CC8E" />
      </g>
    </g>
  );
};
