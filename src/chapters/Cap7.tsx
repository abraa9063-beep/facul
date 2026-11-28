import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { chEnd, chStart, endOf, startOf, wordFrame } from '../lib/anim';
import { Layer, toScreen } from '../scene/Camera';
import { HallDefs, PartyBack, PartyFloor, PartyFront } from '../scene/PartyHall';
import { SetDefs } from '../scene/Sets';
import { Valentina } from '../characters/Valentina';
import { Julio } from '../characters/Julio';
import { Camila } from '../characters/Camila';
import { Rui } from '../characters/Rui';
import { Curtain } from '../components/Curtain';
import { Spotlight } from '../components/Lighting';
import { Actor, ChapterTag, KeyWord, P, Shot, World, X, animPose, camAt, kf, kfObj, mime, ramp, voice } from '../kit';
import { GfxDefs, LabelTag, Scrim, pop } from '../kit/graphics';

const CREDITOS = {
  disciplina: 'Saúde Mental',
  discentes: ['Ana Clara Pereira Cruz', 'Ana Paula Guimarães Santos', 'Letícia Moreira Coelho', 'Lívia Lara Marques', 'Maria Clara Maciel Magalhães'],
  docente: 'Saulo Luiz Carvalho Silva',
};
const REFERENCIAS = [
  'American Psychiatric Association. DSM-5-TR. 2022.',
  'Organização Mundial da Saúde. CID-10, F60.4.',
  'Organização Mundial da Saúde. CID-11.',
  'Novais F, Araújo A, Godinho P. Historical roots of histrionic personality disorder. Front Psychol. 2015. doi:10.3389/fpsyg.2015.01463',
  'Manual MSD — Transtorno de personalidade histriônica.',
  'StatPearls — Histrionic Personality Disorder.',
];

export const Cap7: React.FC = () => {
  const f = useCurrentFrame();
  const S = startOf;
  const E = endOf;
  const A = chStart('c7');
  const END = chEnd('c7');

  const tDivide = wordFrame('c7_01', 'divide');
  const tInteira = wordFrame('c7_04', 'inteira');
  const tRotulo = wordFrame('c7_05', 'rótulo');
  const tApenas = wordFrame('c7_05', 'apenas');
  const curtainA = S('c7_06') - 10;
  const curtainB = S('c7_06') + 30;
  const credits = E('c7_06') + 15;

  const shots: Shot[] = [
    { from: A, to: S('c7_02') - 4, a: { x: 120, y: -40, z: 0.8 }, b: { x: 60, y: -60, z: 0.92 } },
    { from: S('c7_02') - 4, to: S('c7_04') - 4, a: { x: -230, y: -110, z: 1.55 }, b: { x: -230, y: -110, z: 1.68 } },
    { from: S('c7_04') - 4, to: S('c7_05') - 4, a: { x: 0, y: -60, z: 1.2 }, b: { x: 20, y: -40, z: 0.82 } },
    { from: S('c7_05') - 4, to: END + 1, a: { x: -330, y: -110, z: 1.45 }, b: { x: -330, y: -110, z: 1.55 } },
  ];
  const cam = camAt(f, shots);

  const vPose = animPose(f, [
    [A, P('idle', { lookX: 0.7 })],
    [A + 40, P('storyOpen', { aL1: 30, aR1: 30, aL2: -100, aR2: -100, lookX: 0.8 })],
    [tDivide, P('welcome', { lookX: 0.8 })],
    [S('c7_02'), P('chest', { lookX: 0.8, head: 6 })],
    [S('c7_03'), P('glass', { hR: 0, aR1: 40, aR2: -60, lookX: 0.8 })],
    [E('c7_03') + 10, P('hug', { lookX: 0.8 })],
    [S('c7_04') + 40, P('idle', { lookX: 0.3 })],
    [S('c7_05'), P('idle', { lookX: 0, lookY: 0.2 })],
    [tApenas + 20, P('welcome', { lookX: 0, lookY: -0.2 })],
    [END, P('welcome', { lookX: 0 })],
  ]);
  const vExpr = kfObj(f, [[A, X('happy')], [S('c7_02'), X('warm')], [S('c7_03'), X('happy')], [S('c7_05'), X('neutral')], [tRotulo, X('worried', { worry: 0.4 })], [tApenas + 20, X('happy')], [END, X('warm')]]);
  const jPose = animPose(f, [
    [A, P('glass', { lookX: -0.6 })],
    [S('c7_02'), P('glass', { aL1: 30, aL2: -60, hL: 1, lookX: -0.8 })],
    [S('c7_03') + 20, P('glass', { lookX: -0.8 })],
    [E('c7_03') + 10, P('glass', { aR1: 60, aR2: -110, lookX: -0.8 })],
    [END, P('glass', { lookX: -0.6 })],
  ]);
  const spots = [toScreen(cam, -300, -120), toScreen(cam, 420, -120)];
  const shared = ramp(f, tDivide - 10, 20);

  const facets = ['amiga leal', 'artista', 'criativa', 'sensível', 'divertida', 'em transformação'];

  return (
    <AbsoluteFill>
      {f < credits && (
        <World cam={cam} frame={f} defs={<><HallDefs /><SetDefs /></>}>
          <PartyBack frame={f} laugh={ramp(f, E('c7_03'), 10) * (1 - ramp(f, E('c7_03') + 50, 20)) * 0.8} />
          <PartyFloor />
          <Layer d={1}>
            <Actor x={420}>
              <Camila id="cam7" frame={f} pose={animPose(f, [[A, P('storyBig', { lookX: -0.4 })], [S('c7_02'), P('storyOpen', { lookX: 0.6 })]])} expr={X('excited')} talk={f < S('c7_02') ? mime(f, 7) * 0.7 : 0} gesture={0.8} prop="none" />
            </Actor>
            <Actor x={700}>
              <Rui id="rui7" frame={f} pose={animPose(f, [[A, P('glass', { lookX: -0.7 })]])} expr={X('happy')} talk={0} prop="glass" />
            </Actor>
            <Actor x={-40}>
              <Julio id="jul7" frame={f} pose={jPose} expr={kfObj(f, [[A, X('happy')], [S('c7_02'), X('warm')], [END, X('happy')]])} {...voice(f, 'julio')} />
            </Actor>
            <Actor x={-330}>
              <Valentina id="val7" frame={f} pose={vPose} expr={vExpr} {...voice(f, 'valentina')} />
            </Actor>
          </Layer>
          <PartyFront frame={f} />
          <Spotlight x={spots[0].x} y={spots[0].y} r={360 * spots[0].s} dark={0.45 * (1 - shared * 0.4)} cone={1} id="sp7a" />
          {shared > 0 && (
            <g opacity={shared} style={{ mixBlendMode: 'screen' }}>
              <path d={`M ${spots[1].x - 40} -40 L ${spots[1].x + 40} -40 L ${spots[1].x + 320 * spots[1].s} ${spots[1].y + 260 * spots[1].s} L ${spots[1].x - 320 * spots[1].s} ${spots[1].y + 260 * spots[1].s} Z`} fill="#FFE6B8" opacity={0.18} />
            </g>
          )}
        </World>
      )}

      {f < credits && (
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <GfxDefs />
          {/* uma pessoa inteira */}
          {f >= S('c7_04') - 4 && f < S('c7_05') - 4 && (
            <g>
              <Scrim x={960} y={190} rx={820} ry={170} a={0.85} id="sc7a" />
              <KeyWord frame={f} at={tInteira} x={960} y={150} text="uma pessoa inteira" anchor="middle" size={60} color={C.goldLight} out={S('c7_05') - 8} />
              <KeyWord frame={f} at={wordFrame('c7_04', 'história')} x={960} y={225} text="história · talentos · sofrimento" anchor="middle" size={40} out={S('c7_05') - 8} />
              <KeyWord frame={f} at={wordFrame('c7_04', 'estigma')} x={960} y={300} text="compreender → menos estigma, mais cuidado" anchor="middle" size={38} color="#F6C3CF" out={S('c7_05') - 8} />
            </g>
          )}
          {/* o rótulo cai e aparecem as facetas */}
          {f >= S('c7_05') - 4 && f < curtainB && (
            <g>
              {f >= tRotulo - 4 && <LabelTag frame={f} x={960 + (-330 - cam.x) * cam.z} y={610} text="TPH" fallAt={tApenas + 14} />}
              {facets.map((t, i) => {
                const p = pop(f, tApenas + 30 + i * 6);
                const ang = (-150 + i * 60) * (Math.PI / 180);
                const x = 960 + Math.cos(ang) * 520;
                const y = 420 + Math.sin(ang) * 300;
                return p > 0.01 ? (
                  <g key={t} transform={`translate(${x} ${y}) scale(${Math.min(1, p)})`}>
                    <rect x={-130} y={-34} width={260} height={60} rx={30} fill="#2A1036" stroke="#C9A15A" strokeWidth={3} opacity={0.92} />
                    <text y={8} textAnchor="middle" fontFamily={serifItalic} fontSize={30} fill={C.cream}>{t}</text>
                  </g>
                ) : null;
              })}
            </g>
          )}
        </svg>
      )}

      {/* cortina, título e aviso */}
      {f >= curtainA && f < credits + 20 && <Curtain open={kf(f, [[curtainA, 1], [curtainB, 0]])} frame={f} />}
      {f >= curtainB - 10 && f < credits + 20 && (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: interpolate(f, [curtainB - 10, curtainB + 15, credits, credits + 20], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: serif, fontSize: 118, fontWeight: 700, background: 'linear-gradient(180deg, #FFF1C9 0%, #E8CC8E 45%, #A9813E 100%)', WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.55))' }}>
              Por trás dos holofotes
            </div>
            <div style={{ width: 420, height: 2, margin: '26px auto', background: 'linear-gradient(90deg, transparent, #C9A15A, transparent)' }} />
            <div style={{ fontFamily: serifItalic, fontSize: 42, color: C.cream }}>Transtorno de Personalidade Histriônica</div>
            <div style={{ fontFamily: sans, fontSize: 22, color: C.roseLight, letterSpacing: 5, marginTop: 40 }}>
              CONTEÚDO EDUCATIVO · NÃO SUBSTITUI AVALIAÇÃO PROFISSIONAL
            </div>
            <div style={{ fontFamily: sans, fontSize: 20, color: C.cream, letterSpacing: 3, marginTop: 14, opacity: 0.8 }}>
              Se você se identificou, procure um psicólogo ou psiquiatra.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* créditos e referências */}
      {f >= credits && (
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, #3A1446 0%, #160719 70%)', opacity: ramp(f, credits, 20) }}>
          <div style={{ position: 'absolute', left: 140, top: 120, width: 760, fontFamily: sans, color: C.cream }}>
            <div style={{ fontSize: 20, letterSpacing: 8, color: C.goldLight }}>DISCIPLINA</div>
            <div style={{ fontFamily: serif, fontSize: 52, marginTop: 10 }}>{CREDITOS.disciplina}</div>
            <div style={{ fontSize: 20, letterSpacing: 8, color: C.goldLight, marginTop: 50 }}>DISCENTES</div>
            {CREDITOS.discentes.map((n, i) => (
              <div key={n} style={{ fontFamily: serifItalic, fontSize: 36, marginTop: 12, opacity: ramp(f, credits + 15 + i * 6, 12) }}>{n}</div>
            ))}
            <div style={{ fontSize: 20, letterSpacing: 8, color: C.goldLight, marginTop: 50 }}>DOCENTE</div>
            <div style={{ fontFamily: serifItalic, fontSize: 38, marginTop: 12 }}>{CREDITOS.docente}</div>
          </div>
          <div style={{ position: 'absolute', left: 1000, top: 120, width: 800, fontFamily: sans, color: C.cream, opacity: ramp(f, credits + 40, 20) }}>
            <div style={{ fontSize: 20, letterSpacing: 8, color: C.goldLight }}>REFERÊNCIAS</div>
            {REFERENCIAS.map((r) => (
              <div key={r} style={{ fontSize: 23, lineHeight: 1.4, marginTop: 18, opacity: 0.92 }}>{r}</div>
            ))}
            <div style={{ fontSize: 18, marginTop: 50, color: C.roseLight, letterSpacing: 3 }}>PERSONAGENS E SITUAÇÕES FICTÍCIOS</div>
          </div>
        </AbsoluteFill>
      )}
      {f < curtainA && <ChapterTag text="CAPÍTULO 7 · CONCLUSÃO" opacity={ramp(f, A + 80, 20)} />}
    </AbsoluteFill>
  );
};
