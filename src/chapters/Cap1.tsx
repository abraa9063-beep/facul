import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { chEnd, endOf, kf, kfObj, mouthOpen, speaking, startOf, wordFrame, clamp } from '../lib/anim';
import { animPose } from '../characters/arms';
import { Cam, CameraProvider, Layer, toScreen } from '../scene/Camera';
import { ChaiseBack, ChaiseFront, GUESTS, HallDefs, PartyBack, PartyFloor, PartyFront } from '../scene/PartyHall';
import { PatternStage } from '../scene/PatternStage';
import { Valentina } from '../characters/Valentina';
import { Julio } from '../characters/Julio';
import { Camila } from '../characters/Camila';
import { Rui } from '../characters/Rui';
import { EXPR, Expr } from '../characters/parts';
import { POSE, Pose } from '../characters/types';
import { Curtain } from '../components/Curtain';
import { Bokeh, Spotlight, Vignette } from '../components/Lighting';

const P = (name: keyof typeof POSE, over: Partial<Pose> = {}): Pose => ({ ...POSE[name], ...over });
const X = (name: keyof typeof EXPR, over: Partial<Expr> = {}): Expr => ({ ...EXPR[name], ...over });

/** Boca "dublando" quando o personagem conversa sem áudio próprio (fundo da cena). */
const mime = (f: number, seed: number) => clamp(0.12 + 0.6 * Math.abs(Math.sin(f * 0.42 + seed)) * Math.abs(Math.sin(f * 0.11 + seed * 2)) - 0.08);

/** Fase de caminhada que termina sempre com os pés juntos. */
const walkPhase = (f: number, s: number, e: number) => {
  if (f <= s || f >= e) return 0;
  const cycles = Math.max(1, Math.round((e - s) / 18));
  return ((f - s) / (e - s)) * cycles;
};

/** Câmera por plano, com cortes secos entre planos. */
type Shot = { from: number; to: number; a: Cam; b: Cam; mid?: [number, Partial<Cam>][] };
const camAt = (f: number, shots: Shot[]): Cam => {
  const s = shots.find((sh) => f >= sh.from && f < sh.to) ?? shots[shots.length - 1];
  const keys = (k: keyof Cam): [number, number][] => [
    [s.from, s.a[k]],
    ...(s.mid ?? []).filter(([, c]) => c[k] !== undefined).map(([t, c]) => [t, c[k] as number] as [number, number]),
    [s.to, s.b[k]],
  ];
  return { x: kf(f, keys('x')), y: kf(f, keys('y')), z: kf(f, keys('z')) };
};

const Title: React.FC<{ opacity: number; frame: number; disclaimer?: number }> = ({ opacity, frame, disclaimer = 0 }) => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity, pointerEvents: 'none' }}>
    <div style={{ textAlign: 'center', transform: `translateY(${-20 + (1 - opacity) * 20}px)` }}>
      <div style={{ fontFamily: sans, color: C.goldLight, letterSpacing: 14, fontSize: 24, marginBottom: 26, opacity: 0.9 }}>
        UM FILME EDUCATIVO
      </div>
      <div
        style={{
          fontFamily: serif, fontSize: 132, fontWeight: 700, lineHeight: 1,
          background: 'linear-gradient(180deg, #FFF1C9 0%, #E8CC8E 45%, #A9813E 100%)',
          WebkitBackgroundClip: 'text', color: 'transparent',
          filter: `drop-shadow(0 6px 18px rgba(0,0,0,0.55))`,
        }}
      >
        Por trás dos holofotes
      </div>
      <div style={{ width: 420, height: 2, margin: '30px auto', background: 'linear-gradient(90deg, transparent, #C9A15A, transparent)' }} />
      <div style={{ fontFamily: serifItalic, fontSize: 46, color: C.cream, opacity: 0.95 }}>Transtorno de Personalidade Histriônica</div>
      <div style={{ fontFamily: sans, fontSize: 22, color: C.roseLight, letterSpacing: 6, marginTop: 40, opacity: disclaimer }}>
        HISTÓRIA FICTÍCIA · CONTEÚDO EDUCATIVO · NÃO SUBSTITUI AVALIAÇÃO PROFISSIONAL
      </div>
      <div style={{ fontFamily: sans, fontSize: 18, color: C.cream, opacity: 0.5 + Math.sin(frame * 0.05) * 0.1, marginTop: 14, letterSpacing: 4 }}>
        {disclaimer > 0 ? 'CAPÍTULO 1 · ABERTURA' : ''}
      </div>
    </div>
  </AbsoluteFill>
);

export const Cap1: React.FC = () => {
  const f = useCurrentFrame();
  const S = startOf;
  const E = endOf;
  const END = chEnd('c1');

  // marcos temporais derivados do áudio real
  const tDona = wordFrame('c1_01', 'dona');
  const tTerceiro = wordFrame('c1_02', 'terceiro');
  const tDespencou = wordFrame('c1_02', 'despencou');
  const tContinuei = wordFrame('c1_02', 'Continuei');
  const tSozinha = wordFrame('c1_02', 'Sozinha');
  const tAplausos = wordFrame('c1_02', 'aplausos');
  const tLisboa = wordFrame('c1_07', 'Lisboa');
  const tAi = wordFrame('c1_07', 'Ai');
  const tOtavio = wordFrame('c1_07', 'Otávio');
  const tDesmaiando = wordFrame('c1_07', 'desmaiando');
  const tSentada = wordFrame('c1_08', 'sentada');
  const tComeca = wordFrame('c1_11', 'começa');
  const camilaIn = S('c1_04') - 45;
  const camilaStop = S('c1_04') + 12;
  const sitWalkA = E('c1_06') - 42;
  const sitWalkB = E('c1_06') + 2;
  const sitA = E('c1_06') - 4;
  const sitB = E('c1_06') + 12;
  const otaWalkA = E('c1_06') - 24;
  const otaWalkB = S('c1_07') + 14;
  const standA = S('c1_11') + 10;
  const standB = S('c1_11') + 40;
  const curtainCloseA = tComeca - 8;
  const curtainCloseB = tComeca + 34;

  const shots: Shot[] = [
    { from: 0, to: S('c1_02'), a: { x: 140, y: -70, z: 0.7 }, b: { x: -60, y: -40, z: 0.88 } },
    {
      from: S('c1_02'), to: camilaIn, a: { x: -90, y: -30, z: 1.24 }, b: { x: 40, y: -40, z: 1.34 },
      mid: [[S('c1_03') - 4, { x: -60 }], [S('c1_03') + 24, { x: 30, z: 1.3 }]],
    },
    { from: camilaIn, to: S('c1_06'), a: { x: 280, y: -30, z: 0.96 }, b: { x: 330, y: -40, z: 1.04 } },
    {
      from: S('c1_06'), to: S('c1_07') - 10, a: { x: -110, y: -110, z: 1.85 }, b: { x: -360, y: -70, z: 1.5 },
      mid: [[sitWalkA, { x: -150, y: -105, z: 1.98 }]],
    },
    {
      from: S('c1_07') - 10, to: S('c1_09'), a: { x: -330, y: -70, z: 1.42 }, b: { x: -250, y: -100, z: 1.78 },
      mid: [[S('c1_08') - 2, { x: -320, y: -75, z: 1.5 }], [S('c1_08') + 8, { x: -260, y: -95, z: 1.72 }]],
    },
    { from: S('c1_09'), to: S('c1_10'), a: { x: -40, y: -70, z: 0.78 }, b: { x: 0, y: -80, z: 0.86 } },
    { from: S('c1_10'), to: S('c1_11'), a: { x: 0, y: 0, z: 1 }, b: { x: 0, y: 0, z: 1 } },
    { from: S('c1_11'), to: END + 1, a: { x: -260, y: -80, z: 1.12 }, b: { x: -230, y: -90, z: 1.24 } },
  ];
  const cam = camAt(f, shots);
  const inPattern = f >= S('c1_10') && f < S('c1_11');

  // ---------- Valentina ----------
  const vx = kf(f, [[0, -180], [sitWalkA, -180], [sitWalkB, -460], [standA, -460], [standB, -330]]);
  const vSit = f < standA ? kf(f, [[sitA, 0], [sitB, 1]]) : kf(f, [[standA, 1], [standB, 0]]);
  const vWalkBob = f > sitWalkA && f < sitWalkB ? -Math.abs(Math.sin((f - sitWalkA) * 0.35)) * 8 : 0;
  const vPose = animPose(f, [
    [0, P('storyOpen', { lookX: 0.6 })],
    [40, P('storyBig', { lookX: 0.5 })],
    [S('c1_01') + 75, P('storyOpen', { lookX: 0.7 })],
    [S('c1_01') + 140, P('diva', { lookX: 0.6 })],
    [S('c1_02'), P('storyOpen', { lookX: 0.6 })],
    [tTerceiro, P('storyBig', { lookX: 0.5 })],
    [tDespencou, P('diva', { lookX: 0.3, lookY: -0.6 })],
    [tContinuei, P('storyOpen', { lookX: 0.6 })],
    [tSozinha, P('hug', { lookX: 0.4, head: -4 })],
    [tAplausos, P('cheer', { lookX: 0.5, lookY: -0.4 })],
    [E('c1_02') + 10, P('handsHip', { lookX: 0.8, head: 6 })],
    [S('c1_04') + 4, P('handsHip', { lookX: 0.8, head: 4 })],
    [S('c1_04') + 18, P('idle', { lookX: 1, head: -4 })],
    [S('c1_05'), P('hug', { lookX: 1, head: -2 })],
    [S('c1_06') + 10, P('idle', { lookX: 0.9, lookY: 0.1 })],
    [S('c1_06') + 90, P('hug', { lookX: 0.6, lookY: 0.45, head: 8 })],
    [sitWalkA, P('idle', { lookX: -0.6, lookY: 0.2, head: 4 })],
    [sitB, P('idle', { lookX: 0.4, lookY: 0.1 })],
    [tLisboa, P('diva', { lookX: 0.9, lookY: -0.2 })],
    [tAi, P('swoon', { lookY: -0.7 })],
    [tOtavio, P('swoon', { lookX: 0.9, lookY: -0.1, head: -8 })],
    [tDesmaiando, P('swoon', { lookX: 0.4, lookY: -0.8, tilt: -12, head: -20 })],
    [S('c1_08') + 6, P('swoon', { lookX: 0.9, lookY: -0.1, tilt: -10 })],
    [tSentada + 8, P('idle', { lookX: 0.9, lookY: 0.2, head: 6 })],
    [E('c1_08') + 25, P('shrug', { lookX: 0.6, head: 10 })],
    [S('c1_09'), P('shrug', { lookX: 0.6, head: 6 })],
    [S('c1_09') + 30, P('idle', { lookX: 0.2, lookY: -0.6, head: -4 })],
    [S('c1_11'), P('idle', { lookX: 0.8, lookY: 0 })],
    [standB, P('hug', { lookX: 0.9, head: 6 })],
    [END, P('hug', { lookX: 0.2, head: 4 })],
  ]);
  const vExpr = kfObj(f, [
    [0, X('happy')],
    [S('c1_02'), X('proud')],
    [tDespencou, X('surprised')],
    [tContinuei, X('proud')],
    [tAplausos, X('excited')],
    [E('c1_02') + 10, X('proud')],
    [S('c1_04') + 6, X('proud')],
    [S('c1_04') + 20, X('surprised')],
    [S('c1_05'), X('forced')],
    [S('c1_06') + 40, X('worried')],
    [S('c1_06') + 110, X('sad')],
    [sitB, X('worried')],
    [tLisboa, X('forced')],
    [tAi, X('dramatic')],
    [S('c1_08') + 4, X('dramatic')],
    [tSentada + 6, X('surprised')],
    [E('c1_08') + 20, X('forced', { blush: 0.9 })],
    [S('c1_09') + 30, X('happy')],
    [S('c1_11'), X('warm')],
    [END, X('warm')],
  ]);
  const vTalk = f < S('c1_02') ? mime(f, 1) * 0.8 : mouthOpen(f, 'valentina');
  const vGest = f < S('c1_02') ? 0.7 : speaking(f, 'valentina');

  // ---------- Otávio ----------
  const ox = kf(f, [[0, 60], [otaWalkA, 60], [otaWalkB, -170], [standA, -170], [standB, -100]]);
  const oPose = animPose(f, [
    [0, P('glass', { lookX: -0.8 })],
    [S('c1_03') - 4, P('glass', { lookX: -0.8 })],
    [S('c1_03') + 10, P('glass', { lookX: 0.05, lookY: 0.05, head: 6 })],
    [E('c1_03'), P('glass', { lookX: -0.6 })],
    [S('c1_04') + 10, P('glass', { lookX: 0.9 })],
    [S('c1_06') + 60, P('glass', { lookX: -0.9, head: -4 })],
    [otaWalkB, P('glass', { lookX: -0.9, head: -6 })],
    [tAi, P('glass', { lookX: -1, lookY: 0.2, aL1: 30, aL2: -60 })],
    [S('c1_08'), P('glass', { lookX: -0.9, lookY: 0.3 })],
    [tSentada, P('glass', { lookX: 0.1, lookY: 0.1, head: 4 })],
    [E('c1_08') + 20, P('glass', { lookX: -0.8 })],
    [S('c1_11'), P('glass', { lookX: -0.9, aL1: 50, aL2: -30 })],
    [END, P('glass', { lookX: -0.9, aL1: 40, aL2: -40 })],
  ]);
  const oExpr = kfObj(f, [
    [0, X('happy')],
    [S('c1_03'), X('warm')],
    [S('c1_03') + 50, X('deadpan', { smile: 0.25 })],
    [S('c1_04') + 15, X('surprised')],
    [S('c1_05'), X('happy')],
    [S('c1_06') + 60, X('worried')],
    [tAi, X('worried')],
    [S('c1_08'), X('deadpan')],
    [E('c1_08') + 20, X('deadpan', { smile: 0.35 })],
    [S('c1_09') + 30, X('happy')],
    [S('c1_11'), X('warm')],
    [END, X('warm')],
  ]);
  const oWalk = walkPhase(f, otaWalkA, otaWalkB);

  // ---------- Rui ----------
  const rx = kf(f, [[0, 330], [S('c1_05') - 10, 330], [S('c1_05') + 22, 420]]);
  const rPose = animPose(f, [
    [0, P('idle', { lookX: -0.8 })],
    [S('c1_04') + 8, P('idle', { lookX: 0.9 })],
    [S('c1_05'), P('cheer', { lookX: 0.9, lookY: -0.2 })],
    [E('c1_05') + 10, P('storyOpen', { lookX: 0.9 })],
    [S('c1_06') + 40, P('idle', { lookX: 0.9 })],
    [END, P('idle', { lookX: 0.8 })],
  ]);
  const rExpr = kfObj(f, [
    [0, X('happy')],
    [S('c1_04') + 10, X('surprised')],
    [S('c1_05'), X('excited')],
    [E('c1_05') + 20, X('happy')],
    [END, X('happy')],
  ]);

  // ---------- Camila ----------
  const cx = kf(f, [[0, 1400], [camilaIn, 1400], [camilaStop, 680]]);
  const cPose = animPose(f, [
    [0, P('idle', { lookX: -0.8 })],
    [camilaStop, P('phoneUp', { lookX: -0.8 })],
    [E('c1_04') + 10, P('phoneUp', { lookX: -0.7, head: -4 })],
    [S('c1_06') + 30, P('storyOpen', { lookX: -0.6 })],
    [END, P('storyOpen', { lookX: -0.6 })],
  ]);
  const cExpr = kfObj(f, [[0, X('excited')], [E('c1_05') + 20, X('happy')], [END, X('happy')]]);
  const cWalk = walkPhase(f, camilaIn, camilaStop);
  const bgChat = f > E('c1_05') + 20 ? 1 : 0;

  // ---------- luz ----------
  const spotX = kf(f, [
    [0, -1500], [tDona, -180], [S('c1_04') + 10, -180], [S('c1_04') + 55, 680],
    [tLisboa, 680], [tAi + 6, -440], [S('c1_09'), -300], [S('c1_11'), -320],
  ]);
  const spotDark = kf(f, [[0, 0.95], [tDona, 0.6], [S('c1_02'), 0.5], [S('c1_06'), 0.78], [S('c1_07'), 0.55], [S('c1_09'), 0.4], [S('c1_11'), 0.45]]);
  const spot = toScreen(cam, spotX, -120, 1);
  const laugh = Math.max(
    kf(f, [[tAplausos, 0], [tAplausos + 10, 1], [tAplausos + 50, 0]]),
    kf(f, [[E('c1_03') - 10, 0], [E('c1_03') + 4, 1], [E('c1_03') + 40, 0]]),
  );
  const ruiLaugh = laugh * Math.abs(Math.sin(f * 0.5)) * 10;

  // Cena "humano": todos recebem um pequeno holofote, um de cada vez
  const humanT = (i: number) => S('c1_09') + 18 + i * 16;
  const desat = kf(f, [[S('c1_09'), 0], [S('c1_09') + 15, 1], [E('c1_09') - 5, 1], [E('c1_09') + 8, 0]]);

  // cortinas e título
  const curtainOpen = f < S('c1_11') ? kf(f, [[40, 0], [115, 1]]) : kf(f, [[curtainCloseA, 1], [curtainCloseB, 0]]);
  const titleIn = f < S('c1_11') ? kf(f, [[0, 1], [32, 1], [62, 0]]) : kf(f, [[curtainCloseB - 10, 0], [curtainCloseB + 15, 1]]);
  const disclaimer = f < S('c1_11') ? 0 : kf(f, [[curtainCloseB + 20, 0], [curtainCloseB + 40, 1]]);
  const flash = Math.max(
    kf(f, [[S('c1_10') - 6, 0], [S('c1_10'), 1], [S('c1_10') + 8, 0]]),
    kf(f, [[S('c1_11') - 6, 0], [S('c1_11'), 1], [S('c1_11') + 8, 0]]),
  );

  const risen = f >= standA && vSit < 0.6;
  const seatedClip = vSit > 0.001 && !risen;
  const vDrop = vSit * 150;

  return (
    <AbsoluteFill style={{ backgroundColor: C.purpleDeep }}>

      {!inPattern && (
        <CameraProvider cam={cam}>
          <svg
            width={1920}
            height={1080}
            viewBox="0 0 1920 1080"
            style={{ position: 'absolute', inset: 0, filter: desat > 0 ? `saturate(${1 - desat * 0.75}) brightness(${1 - desat * 0.35})` : undefined }}
          >
            <HallDefs />
            <defs>
              <clipPath id="v-sitclip">
                <rect x={-4000} y={-4000} width={8000} height={4000 + 392} />
              </clipPath>
            </defs>
            <PartyBack frame={f} laugh={laugh} />
            <PartyFloor />
            <Layer d={1}>
              <ellipse cx={spotX} cy={450} rx={260} ry={46} fill="#FFE6B8" opacity={0.12} />
              <ChaiseBack x={-460} />
              <g transform={`translate(${rx} ${440 - ruiLaugh})`}>
                <Rui id="rui" frame={f} pose={rPose} expr={rExpr} talk={f < E('c1_05') + 5 ? mouthOpen(f, 'rui') : bgChat * mime(f, 3) * 0.6} gesture={Math.max(speaking(f, 'rui'), bgChat * 0.5)} />
              </g>
              <g transform={`translate(${cx} 440)`}>
                <Camila id="cam" frame={f} pose={{ ...cPose, walk: cWalk }} expr={cExpr} talk={f < E('c1_04') + 5 ? mouthOpen(f, 'camila') : bgChat * mime(f + 40, 5) * 0.7} gesture={Math.max(speaking(f, 'camila'), bgChat * 0.6)} />
              </g>
              <g transform={`translate(${ox} ${440 - laugh * Math.abs(Math.sin(f * 0.5)) * 6})`}>
                <Julio id="ota" frame={f} pose={{ ...oPose, walk: oWalk }} expr={oExpr} talk={mouthOpen(f, 'julio')} gesture={speaking(f, 'julio') * 0.6} />
              </g>
              {/* ao se levantar no final, ela sai do sofá: o sofá passa a ficar atrás dela */}
              {risen && <ChaiseFront x={-460} />}
              <g clipPath={seatedClip ? 'url(#v-sitclip)' : undefined}>
                <g transform={`translate(${vx} ${440 + vDrop + vWalkBob})`}>
                  <Valentina id="val" frame={f} pose={vPose} expr={vExpr} talk={vTalk} gesture={vGest} />
                </g>
              </g>
              {!risen && <ChaiseFront x={-460} />}
            </Layer>
            <PartyFront frame={f} />
            <Spotlight x={spot.x} y={spot.y} r={380 * spot.s} dark={spotDark * (1 - desat * 0.4)} cone={1 - desat} />
            {/* pequenos holofotes: todo mundo gosta de ser visto */}
            {desat > 0 &&
              [
                { x: -460, y: 0, d: 1 }, { x: -170, y: 0, d: 1 }, { x: rx, y: 0, d: 1 }, { x: cx, y: 0, d: 1 },
                ...GUESTS.map((g) => ({ x: g.x, y: 40, d: 0.7 })),
              ].map((p, i) => {
                const sp = toScreen(cam, p.x, p.y, p.d);
                const a = kf(f, [[humanT(i), 0], [humanT(i) + 10, 1]]) * desat;
                return (
                  <g key={i} opacity={a} style={{ mixBlendMode: 'screen' }}>
                    <path d={`M ${sp.x - 16} -20 L ${sp.x + 16} -20 L ${sp.x + 150 * sp.s} ${sp.y + 380 * sp.s} L ${sp.x - 150 * sp.s} ${sp.y + 380 * sp.s} Z`} fill="#FFE6B8" opacity={0.16} />
                    <ellipse cx={sp.x} cy={sp.y + 400 * sp.s} rx={170 * sp.s} ry={30 * sp.s} fill="#FFE6B8" opacity={0.3} />
                  </g>
                );
              })}
            <Bokeh frame={f} />
          </svg>
          {desat > 0 && (
            <AbsoluteFill style={{ alignItems: 'center', paddingTop: 110, opacity: kf(f, [[S('c1_09') + 8, 0], [S('c1_09') + 24, 1], [E('c1_09'), 1], [E('c1_09') + 8, 0]]) }}>
              <div style={{ fontFamily: serifItalic, fontSize: 76, color: C.goldLight, textShadow: '0 4px 24px rgba(0,0,0,0.6)' }}>
                Gostar de atenção é humano.
              </div>
            </AbsoluteFill>
          )}
        </CameraProvider>
      )}

      {inPattern && (
        <PatternStage
          frame={f}
          m={{
            start: S('c1_10'), end: E('c1_10'),
            persistente: wordFrame('c1_10', 'persistente'), rigido: wordFrame('c1_10', 'rígido'),
            situacoes: wordFrame('c1_10', 'situações'), sofrimento: wordFrame('c1_10', 'sofrimento'),
            prejuizos: wordFrame('c1_10', 'prejuízos'),
          }}
        />
      )}

      <Vignette />
      {curtainOpen < 1 && <Curtain open={curtainOpen} frame={f} />}
      {titleIn > 0 && <Title opacity={titleIn} frame={f} disclaimer={disclaimer} />}
      <AbsoluteFill style={{ backgroundColor: '#FFF1DC', opacity: flash * 0.5, mixBlendMode: 'screen' }} />
      {/* faixa de identificação discreta */}
      <div style={{ position: 'absolute', top: 36, left: 48, fontFamily: sans, fontSize: 16, letterSpacing: 6, color: C.goldLight, opacity: 0.55 * (1 - titleIn) * (curtainOpen > 0.9 ? 1 : 0) }}>
        CAPÍTULO 1 · ABERTURA
      </div>
      <div style={{ position: 'absolute', top: 36, right: 48, fontFamily: sans, fontSize: 14, letterSpacing: 4, color: C.cream, opacity: 0.4 * (1 - titleIn) * (curtainOpen > 0.9 ? 1 : 0) }}>
        PERSONAGENS FICTÍCIOS
      </div>
    </AbsoluteFill>
  );
};
