import React from 'react';
import { wobble } from '../lib/anim';
import { Brow, Eye, Mouth } from './parts';
import { Beak, Biped, BipedCfg, Notebook, HeadCtx } from './Biped';
import type { CharProps } from './types';

type P = CharProps & { itemL?: React.ReactNode; itemR?: React.ReactNode };

/* =========================================================== Dra. Helena */
const H_SKIN = '#B57A55';
const H_SH = '#8E5A3C';
const H_HAIR = '#2A1410';

const helenaHead = ({ expr, talk, lid, pose, turn, id }: HeadCtx) => {
  const tx = turn * 10;
  const curls: [number, number, number][] = [
    [-70, -40, 42], [-44, -82, 46], [0, -98, 50], [44, -82, 46], [70, -40, 42], [-86, 8, 34], [86, 8, 34], [-76, 52, 28], [76, 52, 28], [26, -110, 30], [-26, -110, 30],
  ];
  return (
    <g>
      {curls.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={H_HAIR} />
      ))}
      <ellipse cx={-70} cy={10} rx={11} ry={16} fill={H_SKIN} />
      <ellipse cx={70} cy={10} rx={11} ry={16} fill={H_SKIN} />
      <circle cx={-72} cy={26} r={4} fill="#C9A15A" />
      <circle cx={72} cy={26} r={4} fill="#C9A15A" />
      <ellipse cx={0} cy={4} rx={70} ry={84} fill={`url(#${id}-skin)`} />
      {/* franja de cachos */}
      {[-50, -24, 2, 28, 52].map((x, i) => (
        <circle key={i} cx={x} cy={-68 + Math.abs(x) * 0.25} r={20} fill={H_HAIR} />
      ))}
      <ellipse cx={-40 + tx} cy={30} rx={15} ry={9} fill="#C46A60" opacity={expr.blush * 0.4} />
      <ellipse cx={40 + tx} cy={30} rx={15} ry={9} fill="#C46A60" opacity={expr.blush * 0.4} />
      <Eye id={`${id}-eL`} cx={-28 + tx} cy={-6} rx={14} ry={15} iris="#4A2A1A" irisR={9} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={H_SKIN} lidLine="#2A1410" lashes={2} mirror />
      <Eye id={`${id}-eR`} cx={28 + tx} cy={-6} rx={14} ry={15} iris="#4A2A1A" irisR={9} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={H_SKIN} lidLine="#2A1410" lashes={2} />
      <Brow cx={-30 + tx} cy={-34} w={30} side={-1} e={expr} color="#2A1410" thick={5} arch={6} />
      <Brow cx={30 + tx} cy={-34} w={30} side={1} e={expr} color="#2A1410" thick={5} arch={6} />
      {/* óculos */}
      <g fill="none" stroke="#C9A15A" strokeWidth={3}>
        <circle cx={-28 + tx} cy={-5} r={23} />
        <circle cx={28 + tx} cy={-5} r={23} />
        <path d={`M ${-5 + tx} -8 Q ${tx} -13 ${5 + tx} -8`} />
        <path d={`M ${-51 + tx} -8 L -68 -12 M ${51 + tx} -8 L 68 -12`} />
      </g>
      <path d={`M ${-2 + tx * 1.3} 6 Q ${-8 + tx * 1.3} 24 ${-1 + tx * 1.3} 27 Q ${6 + tx * 1.3} 28 ${8 + tx * 1.3} 24`} stroke={H_SH} strokeWidth={3} fill="none" strokeLinecap="round" />
      <Mouth cx={tx} cy={48} w={36} e={expr} open={talk} lip="#7E2E40" lipWidth={4.5} />
    </g>
  );
};

const helenaCfg: BipedCfg = {
  skin: H_SKIN, shade: H_SH, hipY: -196, legLen: 180, legW: 22, legColor: H_SKIN, shoe: '#3E0A1D', shadowRx: 100,
  shoulderX: 56, shoulderY: -396,
  arm: { l1: 94, l2: 86, w1: 22, w2: 19, sleeve: '#8C7AA8', sleeveTo: 1.88, handStyle: 'human', handSize: 21 },
  headY: -505,
  torso: () => (
    <g>
      {/* saia longa vinho */}
      <path d="M -54 -220 Q -76 -120 -84 -40 L 84 -40 Q 76 -120 54 -220 Z" fill="#6E1630" />
      <path d="M -20 -210 Q -26 -120 -30 -44" stroke="rgba(0,0,0,0.18)" strokeWidth={6} fill="none" />
      {/* blusa creme */}
      <path d="M -58 -400 Q -64 -300 -54 -214 L 54 -214 Q 64 -300 58 -400 Q 0 -416 -58 -400 Z" fill="#F2E6D2" />
      {/* cardigã lavanda aberto */}
      <path d="M -60 -400 Q -68 -300 -58 -206 L -22 -206 L -16 -330 L -26 -404 Z" fill="#8C7AA8" />
      <path d="M 60 -400 Q 68 -300 58 -206 L 22 -206 L 16 -330 L 26 -404 Z" fill="#8C7AA8" />
      <path d="M -60 -400 Q -68 -300 -58 -206" stroke="#6E5E8C" strokeWidth={5} fill="none" />
      <path d="M -24 -412 Q 0 -400 24 -412 L 16 -432 L -16 -432 Z" fill={H_SKIN} />
      <circle cx={0} cy={-372} r={6} fill="#C9A15A" />
      <path d="M -14 -404 Q 0 -380 14 -404" stroke="#C9A15A" strokeWidth={1.5} fill="none" />
    </g>
  ),
  head: helenaHead,
};

export const Helena: React.FC<P> = (p) => (
  <g>
    <defs>
      <radialGradient id={`${p.id}-skin`} cx="0.42" cy="0.38" r="0.75">
        <stop offset="0" stopColor="#CF9670" />
        <stop offset="0.65" stopColor={H_SKIN} />
        <stop offset="1" stopColor={H_SH} />
      </radialGradient>
    </defs>
    <Biped {...p} speaker={p.speaker ?? 'helena'} seed={p.seed ?? 21} cfg={helenaCfg} itemR={p.itemR ?? (Math.round(p.pose.hR) === 4 ? <Notebook /> : undefined)} />
  </g>
);

/* =========================================================== Lúcia (coruja) */
const L_F = '#7A6656';
const L_SH = '#56463A';
const luciaCfg: BipedCfg = {
  skin: '#9C8470', shade: L_SH, hipY: -196, legLen: 182, legW: 26, legColor: '#2B2433', shoe: '#120610', shadowRx: 110,
  shoulderX: 66, shoulderY: -392,
  arm: { l1: 96, l2: 86, w1: 26, w2: 22, sleeve: '#2B2433', sleeveTo: 1.9, handStyle: 'human', handSize: 22 },
  headY: -505,
  torso: () => (
    <g>
      <path d="M -68 -398 Q -76 -300 -66 -192 L 66 -192 Q 76 -300 68 -398 Q 0 -414 -68 -398 Z" fill="#2B2433" />
      <path d="M -24 -404 L 0 -320 L 24 -404 Z" fill="#EADFCB" />
      <path d="M -24 -404 L 0 -320 L -40 -370 Z M 24 -404 L 0 -320 L 40 -370 Z" fill="#3B3245" />
      <path d="M -66 -192 L 66 -192" stroke="#1E1824" strokeWidth={6} />
      <g transform="translate(36 -350)">
        <circle r={9} fill="#C9A15A" />
        <circle r={4} fill="#F1D89B" />
      </g>
    </g>
  ),
  head: ({ expr, talk, lid, pose, turn, id }) => {
    const tx = turn * 10;
    return (
      <g>
        <path d="M -70 -60 L -84 -120 L -40 -84 Z M 70 -60 L 84 -120 L 40 -84 Z" fill={L_SH} />
        <ellipse cx={0} cy={0} rx={94} ry={88} fill={L_F} />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M ${-70 + i * 17} ${50 + Math.abs(i - 4) * -4} q 8 10 16 0`} stroke={L_SH} strokeWidth={3} fill="none" opacity={0.6} />
        ))}
        {/* disco facial */}
        <path d={`M ${tx} 54 Q ${-82 + tx} 40 ${-74 + tx} -24 Q ${-56 + tx} -62 ${-6 + tx} -40 L ${tx} -30 L ${6 + tx} -40 Q ${56 + tx} -62 ${74 + tx} -24 Q ${82 + tx} 40 ${tx} 54 Z`} fill="#EADFCB" />
        <circle cx={-34 + tx} cy={-6} r={30} fill="none" stroke={L_SH} strokeWidth={4} />
        <circle cx={34 + tx} cy={-6} r={30} fill="none" stroke={L_SH} strokeWidth={4} />
        <Eye id={`${id}-eL`} cx={-34 + tx} cy={-6} rx={23} ry={23} iris="#D9962E" irisR={14} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid="#EADFCB" lidLine={L_SH} mirror />
        <Eye id={`${id}-eR`} cx={34 + tx} cy={-6} rx={23} ry={23} iris="#D9962E" irisR={14} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid="#EADFCB" lidLine={L_SH} />
        <Brow cx={-36 + tx} cy={-44} w={40} side={-1} e={expr} color={L_SH} thick={7} arch={4} />
        <Brow cx={36 + tx} cy={-44} w={40} side={1} e={expr} color={L_SH} thick={7} arch={4} />
        <Beak cx={tx} cy={18} w={22} h={28} open={talk} color="#C98A2E" dark="#7A4A1A" />
        {/* óculos de leitura na ponta do bico */}
        <path d={`M ${-30 + tx} 26 L ${-8 + tx} 26 M ${8 + tx} 26 L ${30 + tx} 26`} stroke="#C9A15A" strokeWidth={2.5} />
      </g>
    );
  },
};
export const Lucia: React.FC<P> = (p) => <Biped {...p} speaker={p.speaker ?? 'lucia'} seed={p.seed ?? 31} cfg={luciaCfg} itemL={p.itemL} itemR={p.itemR} />;

/* =========================================================== Bento (cão) */
const B_F = '#D9A15C';
const B_SH = '#A8783E';
const bentoCfg: BipedCfg = {
  skin: B_F, shade: B_SH, hipY: -198, legLen: 184, legW: 30, legColor: '#3A1A3E', shoe: '#5A2A1A', shadowRx: 115,
  shoulderX: 74, shoulderY: -392,
  arm: { l1: 98, l2: 88, w1: 28, w2: 24, sleeve: '#E8DCC8', sleeveTo: 1.9, handStyle: 'paw', handSize: 24 },
  headY: -508,
  torso: () => (
    <g>
      <path d="M -76 -398 Q -86 -300 -72 -190 L 72 -190 Q 86 -300 76 -398 Q 0 -416 -76 -398 Z" fill="#E8DCC8" />
      {[-40, -14, 14, 40].map((x) => (
        <path key={x} d={`M ${x} -380 q 6 12 0 24 q -6 12 0 24 q 6 12 0 24 q -6 12 0 24 q 6 12 0 24 q -6 12 0 24 q 6 12 0 24`} stroke="#CDBFA8" strokeWidth={4} fill="none" />
      ))}
      <path d="M -76 -200 L 76 -200" stroke="#CDBFA8" strokeWidth={12} />
      <path d="M -30 -410 Q 0 -390 30 -410" stroke="#CDBFA8" strokeWidth={10} fill="none" />
    </g>
  ),
  head: ({ expr, talk, lid, pose, turn, id, frame }) => {
    const tx = turn * 10;
    const earSwing = wobble(frame, 41, 1.4) * 4 + expr.worry * 8;
    return (
      <g>
        <ellipse cx={0} cy={0} rx={92} ry={86} fill={B_F} />
        <g transform={`rotate(${earSwing} -78 -40)`}>
          <path d="M -70 -60 Q -118 -40 -110 40 Q -100 70 -80 50 Q -70 0 -50 -40 Z" fill={B_SH} />
        </g>
        <g transform={`rotate(${-earSwing} 78 -40)`}>
          <path d="M 70 -60 Q 118 -40 110 40 Q 100 70 80 50 Q 70 0 50 -40 Z" fill={B_SH} />
        </g>
        <ellipse cx={tx} cy={38} rx={50} ry={38} fill="#F2DFC0" />
        <Eye id={`${id}-eL`} cx={-34 + tx} cy={-16} rx={16} ry={17} iris="#5A3418" irisR={11} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={B_F} lidLine="#5A3418" mirror />
        <Eye id={`${id}-eR`} cx={34 + tx} cy={-16} rx={16} ry={17} iris="#5A3418" irisR={11} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={B_F} lidLine="#5A3418" />
        <Brow cx={-36 + tx} cy={-46} w={30} side={-1} e={expr} color="#7A4A20" thick={6} />
        <Brow cx={36 + tx} cy={-46} w={30} side={1} e={expr} color="#7A4A20" thick={6} />
        <ellipse cx={tx} cy={18} rx={18} ry={12} fill="#2A1410" />
        <ellipse cx={-5 + tx} cy={14} rx={6} ry={3} fill="#fff" opacity={0.35} />
        <Mouth cx={tx} cy={52} w={40} e={expr} open={talk} lip="#5A3418" lipWidth={4} />
      </g>
    );
  },
};
export const Bento: React.FC<P> = (p) => <Biped {...p} speaker={p.speaker ?? 'bento'} seed={p.seed ?? 41} cfg={bentoCfg} itemL={p.itemL} itemR={p.itemR} />;

/* =========================================================== Bia (coelha) */
const BI_F = '#EEE6F0';
const BI_SH = '#C8B8CC';
const biaCfg: BipedCfg = {
  skin: BI_F, shade: BI_SH, hipY: -186, legLen: 170, legW: 20, legColor: BI_F, shoe: '#6E1630', shadowRx: 95,
  shoulderX: 50, shoulderY: -386,
  arm: { l1: 90, l2: 84, w1: 20, w2: 17, sleeve: '#C9708A', sleeveTo: 1.9, handStyle: 'paw', handSize: 20 },
  headY: -488,
  torso: () => (
    <g>
      <path d="M -50 -392 Q -62 -300 -72 -160 Q 0 -146 72 -160 Q 62 -300 50 -392 Q 0 -404 -50 -392 Z" fill="#F2E6D2" />
      <path d="M -54 -392 Q -62 -300 -60 -214 L -18 -214 L -12 -330 L -22 -396 Z" fill="#C9708A" />
      <path d="M 54 -392 Q 62 -300 60 -214 L 18 -214 L 12 -330 L 22 -396 Z" fill="#C9708A" />
      {[-300, -268, -236].map((y) => (
        <circle key={y} cx={-15} cy={y} r={3.5} fill="#F6C3CF" />
      ))}
    </g>
  ),
  head: ({ expr, talk, lid, pose, turn, id, frame }) => {
    const tx = turn * 10;
    const droop = Math.max(0, expr.worry * 0.8 - expr.smile * 0.3);
    const twitch = Math.max(0, Math.sin(frame * 0.21)) > 0.97 ? 4 : 0;
    return (
      <g>
        <g transform={`rotate(${-8 - twitch} -30 -60)`}>
          <ellipse cx={-34} cy={-150} rx={22} ry={78} fill={BI_F} />
          <ellipse cx={-34} cy={-146} rx={11} ry={62} fill="#F0A6B4" />
        </g>
        <g transform={`rotate(${10 + droop * 70} 30 -60)`}>
          <ellipse cx={34} cy={-150} rx={22} ry={78} fill={BI_F} />
          <ellipse cx={34} cy={-146} rx={11} ry={62} fill="#F0A6B4" />
        </g>
        <ellipse cx={0} cy={0} rx={84} ry={80} fill={BI_F} />
        <ellipse cx={-44 + tx} cy={30} rx={16} ry={10} fill="#F0A6B4" opacity={0.3 + expr.blush * 0.4} />
        <ellipse cx={44 + tx} cy={30} rx={16} ry={10} fill="#F0A6B4" opacity={0.3 + expr.blush * 0.4} />
        <Eye id={`${id}-eL`} cx={-30 + tx} cy={-8} rx={19} ry={21} iris="#7A6FA8" irisR={12} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={BI_F} lidLine="#4A3A5A" lashes={3} mirror />
        <Eye id={`${id}-eR`} cx={30 + tx} cy={-8} rx={19} ry={21} iris="#7A6FA8" irisR={12} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={BI_F} lidLine="#4A3A5A" lashes={3} />
        <Brow cx={-32 + tx} cy={-40} w={26} side={-1} e={expr} color="#8A7A9A" thick={4} />
        <Brow cx={32 + tx} cy={-40} w={26} side={1} e={expr} color="#8A7A9A" thick={4} />
        <path d={`M ${-7 + tx} 20 L ${7 + tx} 20 L ${tx} 28 Z`} fill="#E07A90" />
        <Mouth cx={tx} cy={44} w={30} e={expr} open={talk} lip="#8A5A6A" lipWidth={3.5} />
      </g>
    );
  },
};
export const Bia: React.FC<P> = (p) => <Biped {...p} speaker={p.speaker ?? 'bia'} seed={p.seed ?? 51} cfg={biaCfg} itemL={p.itemL} itemR={p.itemR} />;

/* =========================================================== Nero (pavão) */
const N_F = '#2F6F86';
const N_SH = '#1F4E60';
const neroCfg: BipedCfg = {
  skin: N_F, shade: N_SH, hipY: -196, legLen: 180, legW: 24, legColor: '#1E0B22', shoe: '#120610', shadowRx: 110,
  shoulderX: 62, shoulderY: -394,
  arm: { l1: 96, l2: 88, w1: 24, w2: 20, sleeve: '#4A2160', sleeveTo: 1.88, cuff: '#C9A15A', handStyle: 'human', handSize: 21 },
  headY: -500,
  back: (frame, expr) => {
    // cauda em leque: abre mais quanto mais orgulhoso
    const spread = 0.75 + Math.max(0, expr.raise) * 0.2 + Math.max(0, expr.smile) * 0.1;
    const n = 15;
    return (
      <g transform="translate(0 -250)">
        {Array.from({ length: n }).map((_, i) => {
          const a = (-90 + (i - (n - 1) / 2) * 12 * spread + wobble(frame, i, 0.8) * 1.5) * (Math.PI / 180);
          const L = 245 + (i % 2) * 22;
          const x = Math.cos(a) * L;
          const y = Math.sin(a) * L;
          return (
            <g key={i}>
              <line x1={0} y1={0} x2={x} y2={y} stroke="#2A5A4A" strokeWidth={5} />
              <ellipse cx={x} cy={y} rx={30} ry={40} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} fill="#2F7A6A" />
              <ellipse cx={x} cy={y} rx={18} ry={24} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} fill="#C9A15A" />
              <ellipse cx={x} cy={y} rx={10} ry={13} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} fill="#1F3A6A" />
            </g>
          );
        })}
      </g>
    );
  },
  torso: () => (
    <g>
      <path d="M -66 -400 Q -76 -300 -66 -192 L 66 -192 Q 76 -300 66 -400 Q 0 -416 -66 -400 Z" fill="#4A2160" />
      <path d="M -22 -406 L 0 -310 L 22 -406 Z" fill="#F2E6D2" />
      <path d="M -10 -398 Q 0 -380 10 -398 L 6 -350 L 0 -340 L -6 -350 Z" fill="#C9A15A" />
      <path d="M -66 -400 Q -76 -300 -66 -192 M 66 -400 Q 76 -300 66 -192" stroke="#C9A15A" strokeWidth={4} fill="none" />
      <path d="M -22 -406 L -44 -360 M 22 -406 L 44 -360" stroke="#C9A15A" strokeWidth={3} />
    </g>
  ),
  head: ({ expr, talk, lid, pose, turn, id, frame }) => {
    const tx = turn * 8;
    return (
      <g>
        {/* crista */}
        {[-24, -12, 0, 12, 24].map((x, i) => (
          <g key={i} transform={`rotate(${x * 0.9 + wobble(frame, i + 60, 2) * 3} 0 -60)`}>
            <line x1={0} y1={-60} x2={0} y2={-120} stroke={N_SH} strokeWidth={3} />
            <ellipse cx={0} cy={-124} rx={7} ry={10} fill={N_F} />
            <circle cx={0} cy={-124} r={4} fill="#C9A15A" />
          </g>
        ))}
        <ellipse cx={0} cy={10} rx={64} ry={72} fill={N_F} />
        <path d={`M ${-50 + tx} -14 Q ${-30 + tx} -34 ${-10 + tx} -14 Q ${-30 + tx} 4 ${-50 + tx} -14 Z`} fill="#F2E6D2" />
        <path d={`M ${50 + tx} -14 Q ${30 + tx} -34 ${10 + tx} -14 Q ${30 + tx} 4 ${50 + tx} -14 Z`} fill="#F2E6D2" />
        <Eye id={`${id}-eL`} cx={-30 + tx} cy={-14} rx={12} ry={12} iris="#1B0A14" irisR={8} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={N_F} lidLine={N_SH} mirror />
        <Eye id={`${id}-eR`} cx={30 + tx} cy={-14} rx={12} ry={12} iris="#1B0A14" irisR={8} open={expr.eye * lid} lookX={pose.lookX} lookY={pose.lookY} lid={N_F} lidLine={N_SH} />
        <Brow cx={-32 + tx} cy={-38} w={26} side={-1} e={expr} color="#C9A15A" thick={4} />
        <Brow cx={32 + tx} cy={-38} w={26} side={1} e={expr} color="#C9A15A" thick={4} />
        <Beak cx={tx} cy={14} w={22} h={34} open={talk} color="#C9A15A" dark="#6E4A1A" />
      </g>
    );
  },
};
export const Nero: React.FC<P> = (p) => <Biped {...p} speaker={p.speaker ?? 'nero'} seed={p.seed ?? 61} cfg={neroCfg} itemL={p.itemL} itemR={p.itemR} />;
