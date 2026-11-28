import React from 'react';
import { blink, wobble } from '../lib/anim';
import { Brow, Eye, Leg, Mouth } from './parts';
import { Limb, armDrive } from './arms';
import type { CharProps } from './types';

/** Rui — urso antropomórfico, amigo entusiasmado. Altura ≈ 680. */
const FUR = '#8A5A3B';
const FUR_SH = '#5E3A24';

export const Rui: React.FC<CharProps> = ({ id, frame, pose, expr, talk, gesture = 0, seed = 4, speaker = 'rui', prop = 'none' }) => {
  const glass =
    prop === 'glass' && Math.round(pose.hR) === 4 ? (
      <g transform="translate(0 -34)">
        <path d="M -16 -48 L 16 -48 L 4 -14 L -4 -14 Z" fill="rgba(240,220,170,0.55)" stroke="rgba(255,245,220,0.85)" strokeWidth={2} />
        <path d="M -12 -40 L 12 -40 L 3 -20 L -3 -20 Z" fill="#C9A15A" opacity={0.75} />
        <rect x={-2} y={-14} width={4} height={30} fill="rgba(255,245,220,0.75)" />
        <ellipse cx={0} cy={17} rx={11} ry={3} fill="rgba(255,245,220,0.7)" />
      </g>
    ) : undefined;
  const g = gesture;
  const arms = armDrive(frame, pose, g, speaker, seed);
  const lid = 1 - blink(frame, seed);
  const breathe = Math.sin(frame * 0.05 + seed) * 0.007;
  return (
    <g transform={`rotate(${pose.tilt} 0 -100) scale(${1 - breathe * 0.5} ${1 + breathe})`}>
      <defs>
        <radialGradient id={`${id}-fur`} cx="0.42" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#B07A55" />
          <stop offset="0.65" stopColor={FUR} />
          <stop offset="1" stopColor={FUR_SH} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={130} ry={16} fill="rgba(10,0,10,0.35)" />
      <Leg x={-34} y={-200} a={0} len={184} w={44} color="#1E0B22" shoe="#120610" dir={-1} />
      <Leg x={34} y={-200} a={0} len={184} w={44} color="#1E0B22" shoe="#120610" />
      <path d="M -92 -400 Q -104 -300 -84 -190 L 84 -190 Q 104 -300 92 -400 Q 0 -420 -92 -400 Z" fill="#2E1240" />
      <path d="M -30 -404 L 0 -300 L 30 -404 Z" fill="#F2E6D2" />
      <path d="M -8 -394 L 8 -394 L 12 -320 L 0 -304 L -12 -320 Z" fill="#C9A15A" />
      <path d="M -30 -404 L 0 -300 L -46 -380 Z M 30 -404 L 0 -300 L 46 -380 Z" fill="#4A2160" />
      <Limb side={-1} x={-84} y={-386} ang={arms.L} l1={100} l2={90} w1={32} w2={28} skin={FUR} shade="#5E3A24" sleeve="#2E1240" sleeveTo={1.85} handStyle="paw" handSize={27} />
      <Limb side={1} x={84} y={-386} ang={arms.R} l1={100} l2={90} w1={32} w2={28} skin={FUR} shade="#5E3A24" sleeve="#2E1240" sleeveTo={1.85} handStyle="paw" handSize={27} item={glass} />
      <g transform={`translate(0 -508) rotate(${pose.head + wobble(frame, seed + 8) * 2.5} 0 100)`}>
        <circle cx={-78} cy={-70} r={32} fill={FUR} />
        <circle cx={-78} cy={-70} r={18} fill="#C79A78" />
        <circle cx={78} cy={-70} r={32} fill={FUR} />
        <circle cx={78} cy={-70} r={18} fill="#C79A78" />
        <ellipse cx={0} cy={0} rx={104} ry={96} fill={`url(#${id}-fur)`} />
        <ellipse cx={0} cy={36} rx={52} ry={40} fill="#E2C2A0" />
        <Eye id={`${id}-eL`} cx={-40} cy={-22} rx={15} ry={17} iris="#3A1E10" irisR={10} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={FUR} lidLine="#2E1A10" />
        <Eye id={`${id}-eR`} cx={40} cy={-22} rx={15} ry={17} iris="#3A1E10" irisR={10} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={FUR} lidLine="#2E1A10" />
        <Brow cx={-42} cy={-50} w={34} side={-1} e={expr} color="#3A2214" thick={8} />
        <Brow cx={42} cy={-50} w={34} side={1} e={expr} color="#3A2214" thick={8} />
        <ellipse cx={0} cy={16} rx={18} ry={12} fill="#1B0A0A" />
        <ellipse cx={-5} cy={12} rx={6} ry={3} fill="#fff" opacity={0.35} />
        <Mouth cx={0} cy={50} w={40} e={expr} open={talk} lip="#3A1E10" lipWidth={4} />
      </g>
    </g>
  );
};
