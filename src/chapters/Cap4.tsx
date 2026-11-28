import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { chEnd, chStart, endOf, startOf, wordFrame } from '../lib/anim';
import { Layer, toScreen } from '../scene/Camera';
import { HallDefs, PartyBack, PartyFloor, PartyFront } from '../scene/PartyHall';
import { HomeBack, MeetingBack, SetDefs, SofaBack, SofaFront, StudyBack, TableFront } from '../scene/Sets';
import { Valentina } from '../characters/Valentina';
import { Julio } from '../characters/Julio';
import { Camila } from '../characters/Camila';
import { Rui } from '../characters/Rui';
import { Bento, Lucia } from '../characters/Cast2';
import { Biped, HeadCtx, Phone } from '../characters/Biped';
import { Spotlight } from '../components/Lighting';
import { Actor, ChapterTag, Dip, HelenaInset, KeyWord, P, SceneTitle, Shot, World, X, animPose, camAt, kf, kfObj, mime, ramp, voice, walkPhase, win } from '../kit';
import { GfxDefs, PhoneChat, Scrim } from '../kit/graphics';
import type { CharProps } from '../characters/types';

/** Recorte para personagens sentados atrás de mesa/sofá (esconde o que passa do chão). */
const Seated: React.FC<{ id: string; floor?: number; children: React.ReactNode }> = ({ id, floor = 438, children }) => (
  <g>
    <defs>
      <clipPath id={id}>
        <rect x={-5000} y={-5000} width={10000} height={5000 + floor} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

/** Caio: colega novo do financeiro (variação do corpo do Bento, outro pelo e outra roupa). */
const Caio: React.FC<CharProps> = (p) => {
  const head = (ctx: HeadCtx) => (
    <g>
      <ellipse cx={0} cy={0} rx={80} ry={84} fill="#9A9AA8" />
      <path d="M -60 -50 L -80 -120 L -20 -76 Z M 60 -50 L 80 -120 L 20 -76 Z" fill="#7A7A88" />
      <path d={`M ${-70 + ctx.turn * 10} -10 Q 0 -40 ${70 + ctx.turn * 10} -10 L ${60 + ctx.turn * 10} 20 Q 0 0 ${-60 + ctx.turn * 10} 20 Z`} fill="#3A3A48" />
      <ellipse cx={ctx.turn * 10} cy={40} rx={40} ry={30} fill="#E8E4EE" />
      <circle cx={-30 + ctx.turn * 10} cy={-4} r={11} fill="#fff" />
      <circle cx={30 + ctx.turn * 10} cy={-4} r={11} fill="#fff" />
      <circle cx={-30 + ctx.turn * 12 + ctx.pose.lookX * 4} cy={-4} r={6 * ctx.lid + 0.5} fill="#1B0A14" />
      <circle cx={30 + ctx.turn * 12 + ctx.pose.lookX * 4} cy={-4} r={6 * ctx.lid + 0.5} fill="#1B0A14" />
      <ellipse cx={ctx.turn * 10} cy={30} rx={9} ry={6} fill="#1B0A14" />
      <path d={`M ${-14 + ctx.turn * 10} 52 Q ${ctx.turn * 10} ${56 + ctx.expr.smile * 8} ${14 + ctx.turn * 10} 52`} stroke="#3A3A48" strokeWidth={3} fill="none" />
    </g>
  );
  return (
    <Biped
      {...p}
      seed={p.seed ?? 81}
      cfg={{
        skin: '#9A9AA8', shade: '#6A6A78', hipY: -190, legLen: 176, legW: 24, legColor: '#2A2440', shoe: '#120610', shadowRx: 95,
        shoulderX: 58, shoulderY: -384,
        arm: { l1: 92, l2: 84, w1: 22, w2: 19, sleeve: '#8FA8C8', sleeveTo: 1.9, handStyle: 'paw', handSize: 20 },
        headY: -490,
        torso: () => (
          <g>
            <path d="M -60 -390 Q -68 -300 -58 -190 L 58 -190 Q 68 -300 60 -390 Q 0 -404 -60 -390 Z" fill="#8FA8C8" />
            <path d="M -16 -396 L 0 -370 L 16 -396" stroke="#F5E9D8" strokeWidth={6} fill="none" />
            <g transform="translate(34 -330)">
              <rect x={-22} y={-14} width={44} height={30} rx={4} fill="#F5E9D8" />
              <rect x={-22} y={-14} width={44} height={8} rx={3} fill="#C9A15A" />
            </g>
          </g>
        ),
        head,
      }}
    />
  );
};

export const Cap4: React.FC = () => {
  const f = useCurrentFrame();
  const S = startOf;
  const E = endOf;
  const A = chStart('c4');
  const END = chEnd('c4');

  const part1 = f < S('c4_08') - 4;
  const part2 = f >= S('c4_08') - 4 && f < S('c4_15') - 4;
  const part3 = f >= S('c4_15') - 4 && f < S('c4_21') - 4;
  const outro = f >= S('c4_21') - 4;
  const study = f >= S('c4_19') - 4 && f < S('c4_20') - 4;

  // =============================================================== HISTÓRIA 1 — A FESTA
  const tBrinde = wordFrame('c4_02', 'brinde');
  const tViena = wordFrame('c4_03', 'Viena');
  const tAfastam = wordFrame('c4_07', 'afastam');
  const tMedo = wordFrame('c4_07', 'medo');
  const shots1: Shot[] = [
    { from: A, to: S('c4_02') - 4, a: { x: 0, y: -40, z: 0.78 }, b: { x: 0, y: -60, z: 0.86 } },
    { from: S('c4_02') - 4, to: S('c4_03'), a: { x: 140, y: -110, z: 1.55 }, b: { x: 120, y: -110, z: 1.62 } },
    { from: S('c4_03'), to: S('c4_04') - 4, a: { x: -60, y: -90, z: 1.25 }, b: { x: -100, y: -100, z: 1.38 } },
    { from: S('c4_04') - 4, to: S('c4_06') - 4, a: { x: -230, y: -110, z: 1.7 }, b: { x: -240, y: -110, z: 1.78 } },
    { from: S('c4_06') - 4, to: S('c4_07') + 30, a: { x: -520, y: -130, z: 2.1 }, b: { x: -520, y: -130, z: 2.2 } },
    { from: S('c4_07') + 30, to: S('c4_08') - 4, a: { x: 120, y: -50, z: 0.95 }, b: { x: 60, y: -60, z: 0.88 } },
  ];
  const vx1 = kf(f, [[A, -600], [S('c4_03') - 6, -600], [S('c4_03') + 14, -130], [S('c4_05'), -130], [S('c4_06'), -520], [END, -520]]);
  const vPose1 = animPose(f, [
    [A, P('idle', { lookX: 0.6 })],
    [S('c4_02') + 20, P('idle', { lookX: 0.8 })],
    [S('c4_03') + 4, P('cheer', { lookX: 0.4 })],
    [wordFrame('c4_03', 'maravilhosa'), P('storyBig', { lookX: 0.2 })],
    [wordFrame('c4_03', 'contei'), P('chest', { lookX: 0.1 })],
    [tViena, P('diva', { lookY: -0.5 })],
    [S('c4_04') + 10, P('idle', { lookX: -0.5 })],
    [S('c4_05'), P('shrug', { lookX: 0.4 })],
    [S('c4_06'), P('hug', { lookX: -0.3, lookY: 0.4, head: 8 })],
    [S('c4_07') + 60, P('hug', { lookX: 0.7, lookY: 0.2 })],
    [tMedo, P('hug', { lookX: 0, lookY: 0.5, head: 10 })],
    [S('c4_08'), P('hug', { lookY: 0.5 })],
  ]);
  const vExpr1 = kfObj(f, [
    [A, X('happy')],
    [S('c4_03'), X('excited')],
    [tViena, X('proud')],
    [S('c4_04') + 10, X('surprised', { smile: 0 })],
    [S('c4_05'), X('forced')],
    [S('c4_06'), X('sad')],
    [S('c4_08'), X('sad')],
  ]);
  const rPose1 = animPose(f, [
    [A, P('glass', { lookX: -0.3 })],
    [S('c4_02') + 10, P('glass', { lookX: 0 })],
    [tBrinde, P('glass', { aR1: 70, aR2: -100, lookX: 0, lookY: -0.2 })],
    [S('c4_03') + 10, P('glass', { aR1: 30, aR2: -110, lookX: -0.7 })],
    [S('c4_05'), P('glass', { lookX: -0.6 })],
    [S('c4_07') + 60, P('storyOpen', { lookX: 0.6, hR: 4 })],
    [S('c4_08'), P('storyOpen', { lookX: 0.6, hR: 4 })],
  ]);
  const rExpr1 = kfObj(f, [[A, X('happy')], [S('c4_02'), X('excited')], [S('c4_03') + 10, X('surprised', { smile: 0.1 })], [S('c4_04'), X('worried', { worry: 0.4, smile: 0 })], [S('c4_07') + 60, X('happy')], [S('c4_08'), X('happy')]]);
  const jx1 = kf(f, [[A, -360], [S('c4_04') - 30, -360], [S('c4_04') - 4, -330]]);
  const jPose1 = animPose(f, [
    [A, P('glass', { lookX: 0.6 })],
    [S('c4_03') + 20, P('glass', { lookX: -0.8 })],
    [S('c4_04'), P('glass', { aL1: 20, aL2: -150, wL: 30, hL: 1, lookX: -0.9, tilt: -6, head: -10 })],
    [E('c4_04') + 6, P('glass', { lookX: -0.8 })],
    [S('c4_07') + 60, P('glass', { lookX: -0.6 })],
    [S('c4_08'), P('glass', { lookX: -0.6 })],
  ]);
  const cx1 = kf(f, [[A, 380], [tAfastam - 20, 380], [tAfastam + 60, 900]]);
  const leaving = walkPhase(f, tAfastam - 20, tAfastam + 60);
  const spotX1 = kf(f, [[A, 80], [S('c4_03') + 4, 80], [S('c4_03') + 24, -130], [S('c4_05') + 10, -130], [S('c4_06'), 120], [END, 120]]);

  // =============================================================== HISTÓRIA 2 — A REUNIÃO
  const tNumeros = wordFrame('c4_09', 'números');
  const tFenom = wordFrame('c4_10', 'fenômeno');
  const tMagico = wordFrame('c4_10', 'mágico');
  const tQuantos = wordFrame('c4_11', 'quantos');
  const tMuitos = wordFrame('c4_12', 'muitos');
  const tCaio = wordFrame('c4_12', 'Caio');
  const tMelhor = wordFrame('c4_12', 'melhor');
  const tImpress = wordFrame('c4_14', 'impressionista');
  const tIntim = wordFrame('c4_14', 'intimidade');
  const tConfianca = wordFrame('c4_14', 'confiança');
  const B2 = S('c4_08') - 4;
  const shots2: Shot[] = [
    { from: B2, to: S('c4_09') - 4, a: { x: 0, y: -110, z: 0.82 }, b: { x: 0, y: -100, z: 0.9 } },
    { from: S('c4_09') - 4, to: S('c4_10') - 4, a: { x: -420, y: -110, z: 1.35 }, b: { x: -400, y: -110, z: 1.42 } },
    { from: S('c4_10') - 4, to: S('c4_11') - 4, a: { x: 170, y: 90, z: 1.5 }, b: { x: 170, y: 90, z: 1.6 } },
    { from: S('c4_11') - 4, to: S('c4_12') - 4, a: { x: -330, y: -110, z: 1.2 }, b: { x: -350, y: -110, z: 1.28 } },
    { from: S('c4_12') - 4, to: S('c4_13') - 4, a: { x: 320, y: 80, z: 1.35 }, b: { x: 330, y: 80, z: 1.42 } },
    { from: S('c4_13') - 4, to: S('c4_14') - 4, a: { x: 470, y: 60, z: 2.0 }, b: { x: 470, y: 60, z: 2.1 } },
    { from: S('c4_14') - 4, to: S('c4_15') - 4, a: { x: 40, y: -60, z: 0.95 }, b: { x: 20, y: -60, z: 1.0 } },
  ];
  const lPose = animPose(f, [
    [B2, P('notebook', { lookX: 0.6 })],
    [S('c4_09'), P('point', { aR1: 60, aR2: -30, hR: 2, lookX: 0.7 })],
    [tNumeros, P('storyOpen', { lookX: 0.8 })],
    [S('c4_10') + 20, P('crossed', { lookX: 0.8 })],
    [S('c4_11'), P('think', { lookX: 0.8 })],
    [tQuantos, P('storyOpen', { lookX: 0.8 })],
    [S('c4_12') + 20, P('crossed', { lookX: 0.8 })],
    [S('c4_14'), P('crossed', { lookX: 0.6, head: 6 })],
    [S('c4_15'), P('crossed', { lookX: 0.6 })],
  ]);
  const lExpr = kfObj(f, [[B2, X('neutral')], [S('c4_10') + 30, X('deadpan')], [S('c4_11'), X('deadpan', { raise: 0.3 })], [S('c4_12') + 40, X('deadpan', { worry: -0.4 })], [S('c4_15'), X('deadpan')]]);
  const vPose2 = animPose(f, [
    [B2, P('lap', { lookX: -0.6 })],
    [S('c4_10') - 2, P('cheer', { lookX: -0.4 })],
    [tFenom, P('storyBig', { lookX: -0.4 })],
    [tMagico, P('swoon', { lookY: -0.4 })],
    [S('c4_11') + 10, P('lap', { lookX: -0.6 })],
    [tMuitos, P('shrug', { lookX: -0.5 })],
    [tCaio, P('welcome', { aR1: 90, aR2: -60, lookX: 0.9 })],
    [tMelhor, P('chest', { lookX: 0.8 })],
    [S('c4_13') + 10, P('lap', { lookX: 0.6 })],
    [S('c4_14') + 60, P('lap', { lookX: -0.3, lookY: 0.3 })],
    [S('c4_15'), P('lap', { lookY: 0.3 })],
  ]);
  const vExpr2 = kfObj(f, [[B2, X('neutral')], [S('c4_10'), X('excited')], [tMagico, X('dramatic')], [S('c4_11') + 10, X('surprised')], [tMuitos, X('forced')], [tCaio, X('excited')], [S('c4_14') + 60, X('worried')], [S('c4_15'), X('worried')]]);
  const caioPose = animPose(f, [
    [B2, P('lap', { lookX: -0.4 })],
    [tCaio + 10, P('lap', { lookX: -0.9 })],
    [S('c4_13') + 10, P('lap', { aR1: 130, aR2: -40, hR: 1, lookX: 0 })],
    [E('c4_13'), P('lap', { lookX: -0.5 })],
    [S('c4_15'), P('lap', { lookX: -0.5 })],
  ]);
  const caioExpr = kfObj(f, [[B2, X('neutral')], [tCaio + 10, X('surprised')], [S('c4_13'), X('forced')], [S('c4_15'), X('neutral')]]);

  // =============================================================== HISTÓRIA 3 — O RELACIONAMENTO
  const tAudio = wordFrame('c4_18', 'áudio');
  const tFoto = wordFrame('c4_18', 'foto');
  const tGosta = wordFrame('c4_18', 'gosta');
  const tValid = wordFrame('c4_20', 'validação');
  const tInseg = wordFrame('c4_20', 'insegurança');
  const tAutoest = wordFrame('c4_20', 'autoestima');
  const B3 = S('c4_15') - 4;
  const bentoLeaveA = E('c4_16') + 4;
  const bentoLeaveB = S('c4_17') + 50;
  const shots3: Shot[] = [
    { from: B3, to: S('c4_16') - 4, a: { x: 0, y: -40, z: 0.85 }, b: { x: 0, y: -30, z: 0.95 } },
    { from: S('c4_16') - 4, to: S('c4_17') - 4, a: { x: 120, y: 90, z: 1.5 }, b: { x: 130, y: 90, z: 1.55 } },
    { from: S('c4_17') - 4, to: S('c4_18') - 4, a: { x: -150, y: 70, z: 1.75 }, b: { x: -150, y: 70, z: 1.85 } },
    { from: S('c4_18') - 4, to: S('c4_19') - 4, a: { x: 150, y: 110, z: 1.3 }, b: { x: 160, y: 110, z: 1.36 } },
    { from: S('c4_19') - 4, to: S('c4_20') - 4, a: { x: 0, y: 90, z: 1.5 }, b: { x: 0, y: 90, z: 1.6 } },
    { from: S('c4_20') - 4, to: S('c4_21') - 4, a: { x: 260, y: 80, z: 1.25 }, b: { x: 230, y: 80, z: 1.32 } },
  ];
  const vPose3 = animPose(f, [
    [B3, P('lap', { lookX: 0.7 })],
    [S('c4_16') + 30, P('lap', { lookX: 0.8, head: 4 })],
    [S('c4_17'), P('lap', { lookX: 0.6, lookY: 0.3, head: 8 })],
    [S('c4_18') - 4, P('phoneUp', { aR1: 24, aR2: -130, lookX: 0.4, lookY: 0.3 })],
    [tGosta, P('phoneUp', { aR1: 24, aR2: -134, aL1: 14, aL2: -110, wL: 20, lookX: 0.4, lookY: 0.2, head: 6 })],
    [S('c4_20'), P('hug', { lookY: 0.5, head: 10 })],
    [S('c4_21'), P('hug', { lookY: 0.5 })],
  ]);
  const vExpr3 = kfObj(f, [[B3, X('happy')], [S('c4_16') + 40, X('worried')], [S('c4_17'), X('forced', { smile: 0.2 })], [S('c4_18'), X('worried')], [tGosta, X('sad')], [S('c4_21'), X('sad')]]);
  const bx3 = kf(f, [[B3, 140], [bentoLeaveA, 140], [bentoLeaveB, 1100]]);
  const bSit = kf(f, [[bentoLeaveA - 10, 1], [bentoLeaveA + 6, 0]]);
  const bPose3 = animPose(f, [
    [B3, P('lap', { lookX: -0.7 })],
    [S('c4_16'), P('storyOpen', { lookX: -0.8 })],
    [E('c4_16') - 10, P('shrug', { lookX: -0.8 })],
    [bentoLeaveA + 10, P('idle', { lookX: 0.6 })],
    [S('c4_19'), P('phoneUp', { lookX: 0.2, lookY: 0.4 })],
    [S('c4_20'), P('phoneUp', { lookX: 0.2, lookY: 0.4 })],
  ]);
  const bExpr3 = kfObj(f, [[B3, X('warm')], [S('c4_16'), X('warm')], [bentoLeaveA, X('neutral')], [S('c4_19'), X('sad', { smile: -0.2 })], [S('c4_20'), X('sad')]]);

  // =============================================================== câmera e montagem
  const cam = part1 ? camAt(f, shots1) : part2 ? camAt(f, shots2) : part3 ? camAt(f, shots3) : { x: 0, y: 0, z: 1 };
  const spot1 = toScreen(cam, spotX1, -120);
  const crowdTurn = ramp(f, S('c4_07') + 60, 40);

  // tela da reunião: barras / campo vazio
  const screen = (
    <g>
      <text x={-320} y={-150} fontFamily={sans} fontSize={30} fontWeight={700} fill="#4A2160">CAMPANHA · RESULTADOS</text>
      {[0.5, 0.75, 0.6, 0.9].map((h, i) => (
        <rect key={i} x={-300 + i * 90} y={120 - 220 * h * ramp(f, B2 + 20 + i * 5, 20)} width={60} height={220 * h * ramp(f, B2 + 20 + i * 5, 20)} fill={['#9A2F4E', '#C9A15A', '#4A2160', '#E58FA6'][i]} />
      ))}
      <text x={100} y={-60} fontFamily={sans} fontSize={26} fill="#4A2160">Clientes novos:</text>
      <text x={150} y={40} fontFamily={serif} fontSize={110} fill="#9A2F4E" opacity={ramp(f, tQuantos, 10)}>?</text>
    </g>
  );

  return (
    <AbsoluteFill>
      {/* ---------------- História 1 ---------------- */}
      {part1 && (
        <World cam={cam} frame={f} defs={<><HallDefs /><SetDefs /></>} filter={f > S('c4_06') - 4 ? `saturate(${1 - ramp(f, S('c4_06'), 40) * 0.35})` : undefined}>
          <PartyBack frame={f} laugh={0} />
          <Layer d={0.7}>
            {/* faixa de aniversário */}
            <g transform="translate(0 -560)">
              <path d="M -700 -40 Q 0 60 700 -40" stroke="#C9A15A" strokeWidth={4} fill="none" />
              {Array.from({ length: 15 }).map((_, i) => {
                const t = i / 14;
                const x = -700 + t * 1400;
                const y = -40 + Math.sin(t * Math.PI) * 50;
                return <path key={i} d={`M ${x - 30} ${y} L ${x + 30} ${y} L ${x} ${y + 60} Z`} fill={['#9A2F4E', '#C9A15A', '#F6C3CF'][i % 3]} />;
              })}
              <text x={0} y={140} textAnchor="middle" fontFamily={serif} fontSize={72} fill="#F1D89B">Feliz aniversário, Rui!</text>
            </g>
          </Layer>
          <PartyFloor />
          <Layer d={1}>
            {/* mesa do bolo */}
            <g transform="translate(640 440)">
              <rect x={-120} y={-200} width={240} height={200} fill="#F5E9D8" />
              <rect x={-120} y={-200} width={240} height={20} fill="#E2CDB0" />
              <rect x={-70} y={-290} width={140} height={90} rx={10} fill="#F6C3CF" />
              <rect x={-70} y={-260} width={140} height={14} fill="#9A2F4E" />
              {[-40, -10, 20, 45].map((x, i) => (
                <g key={x}>
                  <rect x={x - 3} y={-322} width={6} height={32} fill="#F5E9D8" />
                  <ellipse cx={x} cy={-330} rx={5} ry={9 + Math.sin(f * 0.4 + i) * 2} fill="#FFD79A" />
                </g>
              ))}
            </g>
            <Actor x={cx1}>
              <Camila id="cam4" frame={f} pose={animPose(f, [[A, P('idle', { lookX: -0.6 })], [S('c4_03') + 20, P('idle', { lookX: -0.8 })], [S('c4_07') + 60, P('storyOpen', { lookX: -0.5 })], [tAfastam, P('idle', { lookX: 0.6 })], [S('c4_08'), P('idle', { lookX: 0.6 })]])} expr={X('happy')} talk={f > S('c4_07') + 60 && f < tAfastam ? mime(f, 4) * 0.6 : 0} gesture={0.4} prop="none" />
            </Actor>
            <Actor x={80}>
              <Rui id="rui4" frame={f} pose={rPose1} expr={rExpr1} {...voice(f, 'rui')} prop="glass" />
            </Actor>
            <Actor x={jx1}>
              <Julio id="jul4" frame={f} pose={jPose1} expr={kfObj(f, [[A, X('happy')], [S('c4_03') + 20, X('worried', { smile: 0.1 })], [S('c4_04'), X('warm')], [S('c4_07'), X('worried')], [S('c4_08'), X('worried')]])} {...voice(f, 'julio', 0.5)} />
            </Actor>
            <Actor x={vx1}>
              <Valentina id="val4" frame={f} pose={vPose1} expr={vExpr1} {...voice(f, 'valentina')} />
            </Actor>
          </Layer>
          <PartyFront frame={f} />
          <Spotlight x={spot1.x} y={spot1.y} r={360 * spot1.s} dark={0.45 + crowdTurn * 0.25} cone={1 - crowdTurn * 0.5} id="sp4" />
        </World>
      )}

      {/* ---------------- História 2 ---------------- */}
      {part2 && (
        <World cam={cam} frame={f} defs={<SetDefs />}>
          <MeetingBack frame={f} screen={screen} />
          <Layer d={1}>
            <Actor x={-520}>
              <Lucia id="luc4" frame={f} pose={lPose} expr={lExpr} {...voice(f, 'lucia')} />
            </Actor>
            <Seated id="seat4a">
              <Actor x={-150} y={440 + 140}>
                <Rui id="rui4b" frame={f} pose={P('lap', { lookX: kf(f, [[B2, -0.6], [S('c4_10'), 0.6], [S('c4_11'), -0.6], [tCaio, 0.8]]) })} expr={X('neutral', { smile: 0.1 })} talk={0} />
              </Actor>
              <Actor x={170} y={440 + 150}>
                <Valentina id="val4b" frame={f} pose={vPose2} expr={vExpr2} {...voice(f, 'valentina')} />
              </Actor>
              <Actor x={470} y={440 + 140}>
                <Caio id="caio" frame={f} pose={caioPose} expr={caioExpr} talk={0} gesture={0} />
              </Actor>
            </Seated>
            <TableFront x={160} w={1000}>
              {[-380, -40, 300].map((x, i) => (
                <g key={x} transform={`translate(${x} -190)`}>
                  <rect x={-40} y={-10} width={80} height={10} fill="#E2CDB0" />
                  <rect x={30 + i * 4} y={-46} width={18} height={36} rx={4} fill="#9A2F4E" />
                </g>
              ))}
            </TableFront>
          </Layer>
        </World>
      )}

      {/* ---------------- História 3 ---------------- */}
      {part3 && !study && (
        <World cam={cam} frame={f} defs={<SetDefs />} filter={f >= S('c4_18') - 4 ? 'brightness(0.78) saturate(0.85)' : undefined}>
          <HomeBack frame={f} />
          <Layer d={1}>
            <SofaBack x={0} />
            <Seated id="seat4b" floor={392}>
              <Actor x={-150} y={440 + 150}>
                <Valentina id="val4c" frame={f} pose={vPose3} expr={vExpr3} {...voice(f, 'valentina')} prop="phone" />
              </Actor>
              {bSit > 0 && f < bentoLeaveA + 6 && (
                <Actor x={bx3} y={440 + 150 * bSit}>
                  <Bento id="ben4" frame={f} pose={bPose3} expr={bExpr3} {...voice(f, 'bento')} />
                </Actor>
              )}
            </Seated>
            <SofaFront x={0} />
            {f >= bentoLeaveA + 6 && f < bentoLeaveB + 30 && (
              <Actor x={bx3}>
                <Bento id="ben4w" frame={f} pose={{ ...bPose3, walk: walkPhase(f, bentoLeaveA, bentoLeaveB) }} expr={bExpr3} talk={0} />
              </Actor>
            )}
          </Layer>
        </World>
      )}
      {study && (
        <World cam={cam} frame={f} defs={<SetDefs />}>
          <StudyBack frame={f} />
          <Layer d={1}>
            <Seated id="seat4c">
              <Actor x={0} y={440 + 140}>
                <Bento id="ben4s" frame={f} pose={bPose3} expr={bExpr3} {...voice(f, 'bento')} itemR={<Phone />} />
              </Actor>
            </Seated>
            <TableFront x={0} w={700} top="#7A4A32" skirt="#5A3022">
              <rect x={-260} y={-230} width={150} height={40} fill="#4A2160" />
              <rect x={-250} y={-256} width={130} height={26} fill="#9A2F4E" />
              <rect x={120} y={-214} width={160} height={24} fill="#F5E9D8" transform="rotate(-6 200 -200)" />
            </TableFront>
          </Layer>
        </World>
      )}

      {/* ---------------- Fecho: as três histórias ---------------- */}
      {outro && (
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, #3A1446, #12051A)' }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <SetDefs />
            {[
              { x: 400, bg: '#2A1036', label: 'na festa', e: X('sad'), p: P('hug', { lookY: 0.4 }) },
              { x: 960, bg: '#1E1438', label: 'no trabalho', e: X('worried'), p: P('lap', { lookY: 0.3 }) },
              { x: 1520, bg: '#3A1030', label: 'no amor', e: X('sad'), p: P('phoneUp', { aR1: 24, aR2: -130, lookY: 0.3 }) },
            ].map((fr, i) => {
              const a = ramp(f, S('c4_21') + i * 10, 16);
              return (
                <g key={i} opacity={a} transform={`translate(${fr.x} ${470 + (1 - a) * 40})`}>
                  <rect x={-240} y={-300} width={480} height={540} fill={fr.bg} stroke="#C9A15A" strokeWidth={8} />
                  <clipPath id={`trip${i}`}>
                    <rect x={-236} y={-296} width={472} height={532} />
                  </clipPath>
                  <g clipPath={`url(#trip${i})`}>
                    <g transform="translate(0 560) scale(0.95)">
                      <Valentina id={`valtrip${i}`} frame={f} pose={fr.p} expr={fr.e} talk={0} prop="phone" />
                    </g>
                  </g>
                  <text y={300} textAnchor="middle" fontFamily={serifItalic} fontSize={36} fill={C.cream}>{fr.label}</text>
                </g>
              );
            })}
            <g opacity={ramp(f, wordFrame('c4_21', 'vilã') - 4, 14)}>
              <text x={960} y={120} textAnchor="middle" fontFamily={serif} fontSize={58} fill={C.goldLight}>não é vilã</text>
            </g>
            <g opacity={ramp(f, wordFrame('c4_21', 'sofre') - 4, 14)}>
              <text x={960} y={830} textAnchor="middle" fontFamily={serifItalic} fontSize={44} fill="#F6C3CF">é alguém que sofre, tentando ser vista</text>
            </g>
          </svg>
        </AbsoluteFill>
      )}

      {/* ---------------- gráficos e textos ---------------- */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <GfxDefs />
        {/* comentário da Helena na festa */}
        {part1 && (
          <g>
            <Scrim x={560} y={300} rx={560} ry={230} a={win(f, S('c4_07') + 30, S('c4_08') - 6, 10) * 0.8} id="sc4a" />
            <KeyWord frame={f} at={wordFrame('c4_07', 'desconforto')} x={140} y={240} text="desconforto real, não tédio" size={42} out={S('c4_08') - 8} />
            <KeyWord frame={f} at={wordFrame('c4_07', 'espaço')} x={140} y={320} text="amigos sem espaço" size={42} out={S('c4_08') - 8} />
            <KeyWord frame={f} at={tAfastam} x={140} y={400} text="afastamento → mais medo" size={42} color="#F6C3CF" out={S('c4_08') - 8} />
          </g>
        )}
        {/* reunião */}
        {part2 && (
          <g>
            <g opacity={win(f, wordFrame('c4_13', 'duas') - 4, S('c4_14') - 4, 8)}>
              <rect x={1180} y={180} width={360} height={110} rx={14} fill="#F5E9D8" stroke="#C9A15A" strokeWidth={4} />
              <text x={1360} y={226} textAnchor="middle" fontFamily={sans} fontSize={30} fontWeight={700} fill="#4A2160">CAIO · Financeiro</text>
              <text x={1360} y={268} textAnchor="middle" fontFamily={sans} fontSize={24} fill="#9A2F4E">na empresa há 2 semanas</text>
            </g>
            <Scrim x={1460} y={330} rx={520} ry={240} a={win(f, S('c4_14'), S('c4_15') - 6, 10) * 0.85} id="sc4b" />
            <KeyWord frame={f} at={tImpress} x={1060} y={280} text="fala impressionista" size={46} out={S('c4_15') - 8} />
            <KeyWord frame={f} at={tIntim} x={1060} y={360} text="intimidade maior que a real" size={42} out={S('c4_15') - 8} />
            <KeyWord frame={f} at={tConfianca} x={1060} y={440} text="confiança da equipe abalada" size={40} color="#F6C3CF" out={S('c4_15') - 8} />
          </g>
        )}
        {/* conversa no celular */}
        {part3 && f >= S('c4_18') - 4 && (
          <g opacity={1 - ramp(f, S('c4_21') - 10, 8)}>
            <PhoneChat
              frame={f}
              x={1400}
              y={540}
              s={0.95}
              contact="Bento"
              msgs={[
                { text: '', at: tAudio, mine: true, kind: 'audio' },
                { text: '', at: tFoto, mine: true, kind: 'photo' },
                { text: 'Você ainda gosta de mim?', at: tGosta, mine: true },
                { text: 'Gosto, Val. Mas eu me sinto cansado...', at: S('c4_19') + 20 },
              ]}
            />
          </g>
        )}
        {part3 && (
          <g>
            <Scrim x={480} y={300} rx={480} ry={220} a={win(f, S('c4_20'), S('c4_21') - 6, 10) * 0.85} id="sc4c" />
            <KeyWord frame={f} at={tValid} x={120} y={240} text="validação constante" size={44} out={S('c4_21') - 8} />
            <KeyWord frame={f} at={tInseg} x={120} y={320} text="insegurança" size={44} out={S('c4_21') - 8} />
            <KeyWord frame={f} at={tAutoest} x={120} y={400} text="autoestima no olhar do outro" size={40} color="#F6C3CF" out={S('c4_21') - 8} />
          </g>
        )}
      </svg>

      <SceneTitle frame={f} from={S('c4_01') - 6} to={E('c4_01') + 20} kicker="primeira história" title="O aniversário do Rui" />
      <SceneTitle frame={f} from={S('c4_08') - 4} to={E('c4_08') + 16} kicker="segunda história" title="A reunião" />
      <SceneTitle frame={f} from={S('c4_15') - 4} to={E('c4_15') + 16} kicker="terceira história" title="O relacionamento" />
      <HelenaInset frame={f} from={S('c4_07')} to={E('c4_07')} side="right" />
      <HelenaInset frame={f} from={S('c4_14')} to={E('c4_14')} side="left" cx={280} cy={330} r={190} />
      <HelenaInset frame={f} from={S('c4_20')} to={E('c4_20')} side="right" />
      <Dip frame={f} at={S('c4_08') - 4} />
      <Dip frame={f} at={S('c4_15') - 4} />
      <Dip frame={f} at={S('c4_18') - 4} len={8} />
      <Dip frame={f} at={S('c4_21') - 4} />
      <ChapterTag text="CAPÍTULO 4 · DIFICULDADES SOCIAIS" opacity={ramp(f, A + 80, 20)} />
    </AbsoluteFill>
  );
};
