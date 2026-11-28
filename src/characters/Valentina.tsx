import React from 'react';
import { blink, wobble } from '../lib/anim';
import { Brow, Eye, Mouth } from './parts';
import { Limb, armDrive } from './arms';
import { Phone } from './Biped';
import type { CharProps } from './types';

/**
 * Valentina — porquinha antropomórfica fictícia, glamourosa e teatral.
 * Origem (0,0) = centro dos pés. Altura ≈ 680 unidades.
 */
const SKIN = '#F4AFC0';
const SKIN_SH = '#DE8CA3';
const HAIR = '#4B1129';
const HAIR_HI = '#7B2448';
const DRESS = '#7A1736';

export const Valentina: React.FC<CharProps> = ({ id, frame, pose, expr, talk, gesture = 0, seed = 1, speaker = 'valentina', prop = 'none' }) => {
  const breathe = Math.sin(frame * 0.07 + seed) * 0.006;
  const g = gesture;
  const arms = armDrive(frame, pose, g, speaker, seed);
  const headTilt = pose.head + wobble(frame, seed + 5) * 2.5 + g * wobble(frame, seed + 7, 3) * 3;
  const lid = 1 - blink(frame, seed);
  const eyeOpen = expr.eye * lid;
  const earDroop = Math.max(0, expr.worry * 0.6 - expr.smile * 0.2) * 22;

  return (
    <g transform={`rotate(${pose.tilt} 0 -100) scale(${1 - breathe * 0.5} ${1 + breathe})`}>
      <defs>
        <linearGradient id="v-dress" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#4A0C22" />
          <stop offset="0.35" stopColor={DRESS} />
          <stop offset="0.6" stopColor="#9B2448" />
          <stop offset="1" stopColor="#4A0C22" />
        </linearGradient>
        <radialGradient id="v-skin" cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#FFD3DD" />
          <stop offset="0.6" stopColor={SKIN} />
          <stop offset="1" stopColor={SKIN_SH} />
        </radialGradient>
        <linearGradient id="v-gold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F1D89B" />
          <stop offset="0.5" stopColor="#C9A15A" />
          <stop offset="1" stopColor="#8E6A2C" />
        </linearGradient>
        <linearGradient id="v-hair" x1="0" x2="0.3" y1="0" y2="1">
          <stop offset="0" stopColor={HAIR_HI} />
          <stop offset="0.5" stopColor={HAIR} />
          <stop offset="1" stopColor="#2A0716" />
        </linearGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx={0} cy={4} rx={150} ry={18} fill="rgba(10,0,10,0.35)" />

      {/* vestido sereia */}
      <path
        d="M -64 -398 C -74 -360 -52 -340 -50 -322 C -60 -290 -84 -262 -80 -228 C -76 -170 -50 -140 -46 -96 C -60 -50 -110 -20 -128 0 L 128 0 C 110 -20 60 -50 46 -96 C 50 -140 76 -170 80 -228 C 84 -262 60 -290 50 -322 C 52 -340 74 -360 64 -398 Q 0 -372 -64 -398 Z"
        fill="url(#v-dress)"
      />
      {/* brilho do cetim */}
      <path d="M 18 -330 C 36 -280 44 -220 30 -150 C 24 -110 30 -60 60 -12" stroke="rgba(255,190,210,0.35)" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M -36 -300 C -50 -250 -48 -200 -38 -160" stroke="rgba(255,190,210,0.18)" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* barra dourada */}
      <path d="M -128 0 C -110 -20 -60 -50 -46 -96 Q 0 -86 46 -96 C 60 -50 110 -20 128 0" fill="none" stroke="url(#v-gold)" strokeWidth={5} opacity={0.85} />
      {/* cintura */}
      <path d="M -52 -318 Q 0 -304 52 -318" stroke="url(#v-gold)" strokeWidth={6} fill="none" />
      <circle cx={0} cy={-311} r={9} fill="url(#v-gold)" />
      {/* saltos */}
      <path d="M -40 2 l -16 0 l 4 -10 l 14 -2 z M 40 2 l 16 0 l -4 -10 l -14 -2 z" fill="#2A0716" />

      {/* colo e ombros */}
      <path d="M -66 -400 Q -60 -432 -26 -440 L 26 -440 Q 60 -432 66 -400 Q 0 -372 -66 -400 Z" fill="url(#v-skin)" />
      {/* decote coração */}
      <path d="M -66 -400 Q -34 -414 0 -386 Q 34 -414 66 -400" fill="none" stroke="url(#v-gold)" strokeWidth={4} />
      {/* colar de pérolas */}
      {Array.from({ length: 11 }).map((_, i) => {
        const t = (i / 10) * Math.PI;
        return <circle key={i} cx={Math.cos(t) * -34} cy={-430 + Math.sin(t) * 18} r={5.2} fill="#FFF6EA" stroke="#D9C6B0" strokeWidth={1} />;
      })}

      {/* braços */}
      <Limb side={-1} x={-60} y={-394} ang={arms.L} l1={100} l2={92} w1={29} w2={25} skin={SKIN} shade={SKIN_SH} cuff="#C9A15A" cuffW={30} handStyle="chubby" handSize={24} />
      <Limb side={1} x={60} y={-394} ang={arms.R} l1={100} l2={92} w1={29} w2={25} skin={SKIN} shade={SKIN_SH} cuff="#C9A15A" cuffW={30} handStyle="chubby" handSize={24} item={prop === 'phone' && Math.round(pose.hR) === 4 ? <Phone /> : undefined} />

      {/* cabeça */}
      <g transform={`translate(0 -548) rotate(${headTilt} 0 100)`}>
        {/* cabelo de trás */}
        <path d="M -138 30 C -160 -60 -110 -150 0 -152 C 110 -150 160 -60 138 30 C 136 70 118 96 96 92 C 112 60 100 20 80 0 L -80 0 C -100 20 -112 60 -96 92 C -118 96 -136 70 -138 30 Z" fill="url(#v-hair)" />
        {/* orelhas */}
        <g transform={`rotate(${-earDroop} -80 -70)`}>
          <path d="M -104 -52 Q -168 -70 -170 -126 Q -164 -140 -150 -136 Q -104 -128 -46 -100 Z" fill={SKIN} />
          <path d="M -98 -64 Q -150 -80 -154 -122 Q -112 -116 -64 -98 Z" fill="#E7889F" />
          <path d="M -170 -126 Q -160 -112 -150 -136" fill="none" stroke={SKIN_SH} strokeWidth={3} />
        </g>
        <g transform={`rotate(${earDroop} 80 -70)`}>
          <path d="M 104 -52 Q 168 -70 170 -126 Q 164 -140 150 -136 Q 104 -128 46 -100 Z" fill={SKIN} />
          <path d="M 98 -64 Q 150 -80 154 -122 Q 112 -116 64 -98 Z" fill="#E7889F" />
          <path d="M 170 -126 Q 160 -112 150 -136" fill="none" stroke={SKIN_SH} strokeWidth={3} />
        </g>
        {/* rosto */}
        <ellipse cx={0} cy={0} rx={114} ry={104} fill="url(#v-skin)" />
        {/* blush */}
        <ellipse cx={-70} cy={34} rx={26} ry={15} fill="#E0607F" opacity={expr.blush * 0.55} />
        <ellipse cx={70} cy={34} rx={26} ry={15} fill="#E0607F" opacity={expr.blush * 0.55} />
        {/* sombra dos olhos (maquiagem) */}
        <ellipse cx={-42} cy={-34} rx={30} ry={16} fill="#8A3FA0" opacity={0.3} />
        <ellipse cx={42} cy={-34} rx={30} ry={16} fill="#8A3FA0" opacity={0.3} />
        <Eye id={`${id}-eL`} cx={-42} cy={-18} rx={24} ry={27} iris="#6B3FA0" irisR={14} open={eyeOpen} lookX={pose.lookX} lookY={pose.lookY} lid={SKIN} lashes={5} mirror />
        <Eye id={`${id}-eR`} cx={42} cy={-18} rx={24} ry={27} iris="#6B3FA0" irisR={14} open={eyeOpen} lookX={pose.lookX} lookY={pose.lookY} lid={SKIN} lashes={5} />
        <Brow cx={-44} cy={-60} w={42} side={-1} e={expr} color="#3E0A1D" thick={6} />
        <Brow cx={44} cy={-60} w={42} side={1} e={expr} color="#3E0A1D" thick={6} />
        {/* focinho */}
        <ellipse cx={0} cy={34} rx={46} ry={31} fill="#F592AC" stroke="#D97393" strokeWidth={3} />
        <ellipse cx={-6} cy={26} rx={30} ry={12} fill="rgba(255,230,236,0.4)" />
        <ellipse cx={-15} cy={36} rx={7} ry={11} fill="#A63E61" />
        <ellipse cx={15} cy={36} rx={7} ry={11} fill="#A63E61" />
        <Mouth cx={0} cy={80} w={54} e={expr} open={talk} lip="#B0123F" lipWidth={6} />
        {/* pinta */}
        <circle cx={56} cy={66} r={3.2} fill="#5A1530" />
        {/* franja ondulada */}
        <path d="M -112 -32 C -118 -112 -40 -150 44 -128 C 92 -116 118 -80 116 -48 C 96 -88 58 -100 22 -92 C -10 -86 -26 -64 -34 -44 C -54 -64 -84 -62 -112 -32 Z" fill="url(#v-hair)" />
        <path d="M -94 -60 C -70 -110 -10 -130 40 -118" stroke={HAIR_HI} strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
        {/* presilha dourada */}
        <g transform="translate(70 -104) rotate(-28)">
          <rect x={-22} y={-6} width={44} height={12} rx={6} fill="url(#v-gold)" />
          <circle cx={0} cy={0} r={6} fill="#FFF1C9" />
        </g>
        {/* brincos */}
        <g transform={`translate(-112 46) rotate(${wobble(frame, seed + 2, 2) * 8})`}>
          <circle cx={0} cy={0} r={5} fill="url(#v-gold)" />
          <path d="M 0 4 L -7 22 L 0 34 L 7 22 Z" fill="url(#v-gold)" />
        </g>
        <g transform={`translate(112 46) rotate(${wobble(frame, seed + 3, 2) * 8})`}>
          <circle cx={0} cy={0} r={5} fill="url(#v-gold)" />
          <path d="M 0 4 L -7 22 L 0 34 L 7 22 Z" fill="url(#v-gold)" />
        </g>
      </g>
    </g>
  );
};
