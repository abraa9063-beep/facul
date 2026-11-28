import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { chEnd, chStart, endOf, startOf, wordFrame } from '../lib/anim';
import { Layer } from '../scene/Camera';
import { ArmchairBack, ArmchairFront, OfficeBack, OfficeDesk, OfficeFloor, SetDefs } from '../scene/Sets';
import { Helena } from '../characters/Cast2';
import { Valentina } from '../characters/Valentina';
import { Actor, ChapterTag, KeyWord, P, Shot, World, X, animPose, camAt, kf, kfObj, ramp, voice, walkPhase, win } from '../kit';
import { Book, Boxes, Dimensional, GfxDefs, LifeLine, PageF60, Scrim, Spectrum, pop } from '../kit/graphics';

/** Medalhão com ícone (traços que não são doença). */
const Medal: React.FC<{ frame: number; at: number; x: number; y: number; label: string; icon: React.ReactNode; out: number }> = ({ frame, at, x, y, label, icon, out }) => {
  const p = pop(frame, at) * (1 - ramp(frame, out, 12));
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle r={80} fill="url(#g-glass)" stroke="url(#g-gold)" strokeWidth={4} />
      {icon}
      <text y={124} textAnchor="middle" fontFamily={serifItalic} fontSize={30} fill={C.cream}>{label}</text>
    </g>
  );
};

export const Cap2: React.FC = () => {
  const f = useCurrentFrame();
  const S = startOf;
  const E = endOf;
  const A = chStart('c2');
  const END = chEnd('c2');

  // ---------- câmera ----------
  const shots: Shot[] = [
    { from: A, to: S('c2_02') - 4, a: { x: -900, y: -120, z: 1.0 }, b: { x: -150, y: -110, z: 1.1 } },
    { from: S('c2_02') - 4, to: S('c2_05') - 4, a: { x: 300, y: -110, z: 1.32 }, b: { x: 330, y: -120, z: 1.4 } },
    { from: S('c2_05') - 4, to: S('c2_06') - 4, a: { x: 120, y: -60, z: 0.92 }, b: { x: 100, y: -70, z: 0.98 } },
    { from: S('c2_06') - 4, to: S('c2_08') - 4, a: { x: 360, y: -120, z: 1.45 }, b: { x: 380, y: -120, z: 1.5 }, mid: [[S('c2_07'), { x: 340, z: 1.38 }]] },
    { from: S('c2_08') - 4, to: S('c2_09') - 30, a: { x: -420, y: -100, z: 1.3 }, b: { x: -440, y: -110, z: 1.36 } },
    { from: S('c2_09') - 30, to: END + 1, a: { x: 180, y: -100, z: 1.15 }, b: { x: 160, y: -110, z: 1.25 } },
  ];
  const cam = camAt(f, shots);

  // ---------- Helena ----------
  const tTimida = wordFrame('c2_02', 'tímida');
  const tExpansiva = wordFrame('c2_02', 'expansiva');
  const tTracos = wordFrame('c2_02', 'traços');
  const tDoenca = wordFrame('c2_02', 'doença');
  const tVestir = wordFrame('c2_03', 'vestir');
  const tReconh = wordFrame('c2_03', 'reconhecimento');
  const tSem = wordFrame('c2_03', 'sem');
  const tPadrao3 = wordFrame('c2_03', 'padrão');
  const tPersist = wordFrame('c2_04', 'persistente');
  const tInflex = wordFrame('c2_04', 'inflexível');
  const tSitua = wordFrame('c2_04', 'situações');
  const tCultura = wordFrame('c2_04', 'cultura');
  const tAdolesc = wordFrame('c2_04', 'adolescência');
  const tSofr = wordFrame('c2_04', 'sofrimento');
  const tF60 = wordFrame('c2_06', 'F60');
  const tCaixas = wordFrame('c2_07', 'caixas');
  const tValent = wordFrame('c2_07', 'Valentina');
  const tGrav = wordFrame('c2_08', 'gravidade');
  const tTracos8 = wordFrame('c2_08', 'traços');
  const tDeixa = wordFrame('c2_08', 'deixa');

  const hx = kf(f, [[A, -520], [S('c2_01') + 60, -520], [S('c2_02') - 10, -80], [S('c2_08') - 4, -80], [S('c2_09') - 30, -80], [END, -80]]);
  const hWalkA = S('c2_01') + 60;
  const hWalkB = S('c2_02') - 10;
  const hPose = animPose(f, [
    [A, P('notebook', { lookX: -0.8, lookY: -0.2 })],
    [S('c2_01') + 50, P('notebook', { lookX: 0.4 })],
    [hWalkB, P('welcome', { lookX: 0.2 })],
    [S('c2_02') + 20, P('storyOpen', { lookX: 0.3 })],
    [tTimida, P('point', { aR1: 30, aR2: -60, hR: 1, lookX: 0.6 })],
    [tExpansiva, P('welcome', { lookX: 0.6 })],
    [tTracos, P('storyOpen', { lookX: 0.1 })],
    [tDoenca, P('shrug', { lookX: 0 })],
    [S('c2_03') + 10, P('storyOpen', { lookX: 0.6 })],
    [tVestir, P('chest', { lookX: 0.4 })],
    [tReconh, P('storyOpen', { lookX: 0.5 })],
    [tSem, P('shrug', { lookX: 0.1 })],
    [tPadrao3, P('think', { lookX: 0.3 })],
    [S('c2_04') + 10, P('storyOpen', { lookX: 0.2 })],
    [tPersist, P('point', { lookX: 0.7 })],
    [tSitua, P('welcome', { lookX: 0.4 })],
    [tAdolesc, P('point', { lookX: 0.7, aR1: 70 })],
    [tSofr, P('chest', { lookX: 0.1 })],
    [S('c2_05'), P('notebook', { lookX: 0.5, lookY: -0.3 })],
    [S('c2_06') + 10, P('storyOpen', { lookX: 0.5 })],
    [tF60, P('point', { lookX: 0.8 })],
    [S('c2_07') + 10, P('storyOpen', { lookX: 0.4 })],
    [tCaixas, P('shrug', { lookX: 0.6 })],
    [tValent, P('welcome', { lookX: 1, head: -6 })],
    [S('c2_08') + 10, P('notebook', { lookX: 0.8 })],
    [S('c2_09'), P('notebook', { lookX: 0.9 })],
    [S('c2_10'), P('welcome', { lookX: 0.8, head: 6 })],
    [END, P('notebook', { lookX: 0.7 })],
  ]);
  const hExpr = kfObj(f, [
    [A, X('neutral')],
    [S('c2_02'), X('warm')],
    [tDoenca, X('happy')],
    [S('c2_04'), X('neutral')],
    [tSofr, X('worried', { worry: 0.4 })],
    [S('c2_06'), X('warm')],
    [tCaixas, X('proud', { smile: 0.6 })],
    [S('c2_09'), X('surprised', { smile: 0.4 })],
    [S('c2_10'), X('happy')],
    [END, X('happy')],
  ]);

  // ---------- Valentina (entra no fim) ----------
  const vIn = tValent;
  const vx = kf(f, [[vIn, 1100], [S('c2_09') + 8, 420]]);
  const vPose = animPose(f, [
    [vIn, P('idle', { lookX: -0.6 })],
    [S('c2_09'), P('storyOpen', { lookX: -0.4 })],
    [wordFrame('c2_09', 'sempre'), P('chest', { lookX: -0.3 })],
    [wordFrame('c2_09', 'multidimensional'), P('diva', { lookX: -0.2, lookY: -0.4 })],
    [S('c2_10') + 10, P('handsHip', { lookX: -0.6 })],
    [END, P('handsHip', { lookX: -0.6 })],
  ]);
  const vExpr = kfObj(f, [[vIn, X('excited')], [S('c2_10'), X('proud')], [END, X('happy')]]);

  // ---------- gráficos ----------
  const gfxA = win(f, S('c2_02'), S('c2_05') - 2, 10);
  return (
    <AbsoluteFill>
      <World cam={cam} frame={f} defs={<SetDefs />}>
        <OfficeBack frame={f} />
        <OfficeFloor />
        <Layer d={1}>
          <OfficeDesk x={720} frame={f} />
          <ArmchairBack x={-640} />
          <ArmchairFront x={-640} />
          <Actor x={hx}>
            <Helena id="hel2" frame={f} pose={{ ...hPose, walk: walkPhase(f, hWalkA, hWalkB) }} expr={hExpr} {...voice(f, 'helena')} />
          </Actor>
          {f >= vIn - 2 && (
            <Actor x={vx}>
              <Valentina id="val2" frame={f} pose={vPose} expr={vExpr} {...voice(f, 'valentina')} />
            </Actor>
          )}
        </Layer>
      </World>

      {/* camada de gráficos (tela) */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <GfxDefs />
        <Scrim x={1400} y={470} rx={700} ry={430} a={gfxA * 0.9} id="sc2a" />
        <Scrim x={1300} y={520} rx={620} ry={440} a={win(f, S('c2_06') - 4, S('c2_08') - 4, 10) * 0.8} id="sc2b" />
        <Scrim x={620} y={520} rx={640} ry={450} a={win(f, S('c2_08') - 4, S('c2_09') - 20, 10) * 0.9} id="sc2c" />
        {/* c2_01: pergunta */}
        <g opacity={win(f, S('c2_01') + 100, E('c2_01') + 10, 12)}>
          <text x={1400} y={420} textAnchor="middle" fontFamily={serifItalic} fontSize={64} fill={C.goldLight}>personalidade?</text>
        </g>
        {/* c2_02: espectro e verbos */}
        <g opacity={gfxA}>
          <KeyWord frame={f} at={wordFrame('c2_02', 'pensar')} x={1040} y={250} text="pensar" out={S('c2_03')} />
          <KeyWord frame={f} at={wordFrame('c2_02', 'sentir')} x={1300} y={250} text="sentir" out={S('c2_03')} />
          <KeyWord frame={f} at={wordFrame('c2_02', 'relacionar')} x={1540} y={250} text="se relacionar" out={S('c2_03')} />
          <Spectrum frame={f} at={tTimida - 6} x={1400} y={470} left="tímida" right="expansiva" marker={kf(f, [[tTimida, 0.15], [tExpansiva, 0.85], [tTracos, 0.6]])} out={S('c2_03') - 4} />
          <g opacity={ramp(f, tTracos, 12) * (1 - ramp(f, S('c2_03') - 4, 10))}>
            <text x={1400} y={640} textAnchor="middle" fontFamily={serif} fontSize={48} fill={C.cream}>traços ≠ doença</text>
          </g>
          {/* c2_03 */}
          <Medal frame={f} at={wordFrame('c2_03', 'expansiva')} x={1100} y={380} label="expansiva" out={S('c2_04') - 6} icon={<path d="M -34 10 L 10 -20 L 10 40 Z M 10 -10 q 30 10 0 40" fill="#E8CC8E" stroke="#E8CC8E" strokeWidth={3} />} />
          <Medal frame={f} at={tVestir} x={1400} y={380} label="roupa chamativa" out={S('c2_04') - 6} icon={<path d="M -20 -40 L 20 -40 L 10 -10 L 40 50 L -40 50 L -10 -10 Z" fill="#E58FA6" stroke="#E8CC8E" strokeWidth={3} />} />
          <Medal frame={f} at={tReconh} x={1700} y={380} label="reconhecimento" out={S('c2_04') - 6} icon={<g transform="translate(0 30) scale(1.1)"><path d="M -26 -40 L 26 -40 Q 24 0 0 8 Q -24 0 -26 -40 Z" fill="#D9B46A" /><rect x={-14} y={8} width={28} height={10} fill="#8E6A2C" /></g>} />
          <g opacity={ramp(f, tSem, 12) * (1 - ramp(f, S('c2_04') - 6, 10))}>
            <text x={1400} y={610} textAnchor="middle" fontFamily={serifItalic} fontSize={44} fill={C.goldLight}>sem, necessariamente, um transtorno</text>
          </g>
          <g opacity={ramp(f, tPadrao3, 12) * (1 - ramp(f, S('c2_04') - 6, 10))}>
            <text x={1400} y={690} textAnchor="middle" fontFamily={serif} fontSize={38} fill="#F6C3CF">o que importa: o padrão e o quanto ele limita a vida</text>
          </g>
          {/* c2_04 */}
          <KeyWord frame={f} at={tPersist} x={1060} y={200} text="persistente" />
          <KeyWord frame={f} at={tInflex} x={1440} y={200} text="inflexível" />
          <KeyWord frame={f} at={tSitua} x={1060} y={280} text="em muitas situações" size={42} />
          <KeyWord frame={f} at={tCultura} x={1060} y={360} text="foge do esperado na cultura" size={42} />
          <LifeLine frame={f} at={tAdolesc - 20} x={1400} y={560} mark={tAdolesc} />
          <KeyWord frame={f} at={tSofr} x={1100} y={760} text="sofrimento ou prejuízo importante" color="#F6C3CF" size={42} />
        </g>

        {/* c2_05: os dois livros */}
        <Book frame={f} at={wordFrame('c2_05', 'dois') - 4} x={560} y={500} s={0.9} color="#6E1630" title="CID" sub="OMS" out={S('c2_06') - 4} />
        <Book frame={f} at={wordFrame('c2_05', 'sistemas')} x={1080} y={500} s={0.9} color="#4A2160" title="DSM" sub="APA" out={S('c2_06') - 4} />

        {/* c2_06: CID aberta no F60.4 */}
        {f >= S('c2_06') - 4 && f < S('c2_07') + 6 && (
          <g opacity={1 - ramp(f, S('c2_07') - 6, 10)}>
            <Book frame={f} at={S('c2_06')} x={1310} y={520} s={1.25} color="#6E1630" title="CID-10" sub="OMS" open={kf(f, [[tF60 - 50, 0], [tF60 - 20, 1]])} page={<PageF60 frame={f} hi={tF60} />} />
            <KeyWord frame={f} at={wordFrame('c2_06', 'estatísticas')} x={830} y={810} text="estatísticas · sistemas de saúde · registros" size={34} out={tF60 - 30} />
          </g>
        )}
        {/* c2_07: DSM e as caixas */}
        {f >= S('c2_07') - 6 && f < S('c2_08') + 6 && (
          <g opacity={1 - ramp(f, S('c2_08') - 6, 10)}>
            <Book frame={f} at={S('c2_07')} x={1180} y={480} s={1.05} color="#4A2160" title="DSM-5-TR" sub="APA · 2022" out={tCaixas - 30} />
            <KeyWord frame={f} at={wordFrame('c2_07', 'critérios')} x={1000} y={810} text="critérios detalhados · clínica e pesquisa" size={34} out={tCaixas - 30} />
            <Boxes frame={f} at={tCaixas - 24} x={1400} y={520} labels={['categoria A', 'categoria B', 'categoria C']} jiggle={tValent - 10} />
          </g>
        )}
        {/* c2_08: CID-11 dimensional */}
        {f >= S('c2_08') - 6 && f < S('c2_09') && (
          <g opacity={1 - ramp(f, S('c2_09') - 30, 12)}>
            <Dimensional frame={f} at={S('c2_08') + 10} x={620} y={420} level={0.42} traitsAt={tTracos8} />
            <g opacity={ramp(f, tGrav - 20, 10)}>
              <text x={620} y={760} textAnchor="middle" fontFamily={serifItalic} fontSize={38} fill={C.cream}>
                gravidade + traços predominantes
              </text>
            </g>
            <g opacity={ramp(f, tDeixa - 4, 10)} transform="translate(620 830)">
              <text textAnchor="middle" fontFamily={serif} fontSize={40} fill="#F6C3CF">
                <tspan textDecoration="line-through">histriônico</tspan>
                <tspan fill={C.cream} fontFamily={sans} fontSize={26} dx={20}>deixa de ser diagnóstico próprio</tspan>
              </text>
            </g>
          </g>
        )}
        {/* c2_09: "multidimensional" brilha */}
        <g opacity={win(f, wordFrame('c2_09', 'multidimensional'), E('c2_09') + 30, 8)}>
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2 + f * 0.03;
            return <circle key={i} cx={1180 + Math.cos(a) * 260} cy={400 + Math.sin(a) * 140} r={6} fill={i % 2 ? '#F6C3CF' : '#E8CC8E'} />;
          })}
        </g>
      </svg>
      <ChapterTag text="CAPÍTULO 2 · TRANSTORNOS DE PERSONALIDADE" opacity={ramp(f, A + 80, 20)} />
    </AbsoluteFill>
  );
};
