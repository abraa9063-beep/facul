import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { chEnd, chStart, endOf, startOf, wordFrame } from '../lib/anim';
import { Layer } from '../scene/Camera';
import { HallDefs, PartyBack, PartyFloor } from '../scene/PartyHall';
import { OfficeBack, OfficeFloor, SetDefs, TableFront } from '../scene/Sets';
import { Valentina } from '../characters/Valentina';
import { Julio } from '../characters/Julio';
import { Camila } from '../characters/Camila';
import { Rui } from '../characters/Rui';
import { Bia, Helena, Nero } from '../characters/Cast2';
import { Actor, ChapterTag, Dip, HelenaInset, KeyWord, P, Shot, World, X, animPose, camAt, kf, kfObj, mime, ramp, voice, win } from '../kit';
import { Checklist, GfxDefs, Iceberg, Scrim, Venn3, pop } from '../kit/graphics';

/** Claquete de "cena". */
const Clapper: React.FC<{ frame: number; at: number; n: number }> = ({ frame, at, n }) => {
  const a = win(frame, at - 2, at + 46, 8);
  if (a <= 0) return null;
  const snap = Math.max(0, 1 - Math.max(0, frame - at - 6) / 6);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, opacity: a }}>
      <g transform={`translate(960 300) scale(${0.9 + a * 0.1})`}>
        <rect x={-200} y={-40} width={400} height={180} rx={10} fill="#1B0A14" stroke="#C9A15A" strokeWidth={4} />
        <g transform={`rotate(${-18 * snap} -200 -40)`}>
          <rect x={-200} y={-90} width={400} height={50} fill="#1B0A14" stroke="#C9A15A" strokeWidth={4} />
          {Array.from({ length: 6 }).map((_, i) => (
            <path key={i} d={`M ${-180 + i * 68} -90 l 34 0 l -20 50 l -34 0 z`} fill="#F5E9D8" />
          ))}
        </g>
        <text x={0} y={40} textAnchor="middle" fontFamily={sans} fontSize={30} letterSpacing={8} fill={C.goldLight}>MESMA SITUAÇÃO</text>
        <text x={0} y={110} textAnchor="middle" fontFamily={serif} fontSize={64} fill={C.cream}>Cena {n}</text>
      </g>
    </svg>
  );
};

/** Faixa com o nome do padrão. */
const PatternBadge: React.FC<{ frame: number; from: number; to: number; text: string; color: string }> = ({ frame, from, to, text, color }) => {
  const a = win(frame, from, to, 12);
  if (a <= 0) return null;
  return (
    <g opacity={a} transform={`translate(560 ${200 - (1 - a) * 20})`}>
      <rect x={-260} y={-50} width={520} height={84} rx={42} fill="#1B0A14" stroke={color} strokeWidth={4} />
      <text x={0} y={8} textAnchor="middle" fontFamily={sans} fontSize={34} letterSpacing={10} fontWeight={700} fill={color}>{text}</text>
    </g>
  );
};

export const Cap5: React.FC = () => {
  const f = useCurrentFrame();
  const S = startOf;
  const E = endOf;
  const A = chStart('c5');
  const END = chEnd('c5');

  const take1 = f < S('c5_04') - 4;
  const take2 = f >= S('c5_04') - 4 && f < S('c5_07') - 4;
  const take3 = f >= S('c5_07') - 4 && f < S('c5_09') - 4;
  const venn = f >= S('c5_09') - 4 && f < S('c5_10') - 4;
  const office = f >= S('c5_10') - 4;
  const biaAlone = f >= S('c5_05') - 6 && take2;
  const takeStart = take1 ? A : take2 ? S('c5_04') - 4 : S('c5_07') - 4;

  // ---------- câmera ----------
  const shots: Shot[] = [
    { from: A, to: S('c5_02') - 4, a: { x: 0, y: -10, z: 0.82 }, b: { x: 40, y: -30, z: 0.9 } },
    { from: S('c5_02') - 4, to: S('c5_03') + 40, a: { x: 0, y: 20, z: 1.45 }, b: { x: 0, y: 10, z: 1.55 } },
    { from: S('c5_03') + 40, to: S('c5_04') - 4, a: { x: 180, y: -10, z: 1.05 }, b: { x: 170, y: -20, z: 1.1 } },
    { from: S('c5_04') - 4, to: S('c5_05') - 6, a: { x: 120, y: 40, z: 1.2 }, b: { x: 30, y: 60, z: 1.55 } },
    { from: S('c5_05') - 6, to: S('c5_07') - 4, a: { x: -880, y: -110, z: 1.6 }, b: { x: -880, y: -110, z: 1.5 } },
    { from: S('c5_07') - 4, to: S('c5_08') + 40, a: { x: 0, y: -40, z: 1.05 }, b: { x: 0, y: -60, z: 1.25 } },
    { from: S('c5_08') + 40, to: S('c5_09') - 4, a: { x: 200, y: -30, z: 1.0 }, b: { x: 190, y: -40, z: 1.05 } },
    { from: S('c5_09') - 4, to: S('c5_10') - 4, a: { x: 0, y: 0, z: 1 }, b: { x: 0, y: 0, z: 1 } },
    { from: S('c5_10') - 4, to: S('c5_12') - 4, a: { x: 420, y: -110, z: 1.25 }, b: { x: 440, y: -110, z: 1.3 } },
    { from: S('c5_12') - 4, to: END + 1, a: { x: 60, y: -110, z: 1.25 }, b: { x: 60, y: -120, z: 1.4 } },
  ];
  const cam = camAt(f, shots);

  // ---------- jantar: elementos comuns a cada cena ----------
  const tt = f - takeStart; // tempo dentro da cena
  const cPose = animPose(f, [
    [takeStart, P('idle', { lookX: -0.3 })],
    [takeStart + 30, P('cheer', { hL: 1, hR: 4, aR1: 150, aR2: -10, lookY: -0.3 })],
    [takeStart + 80, P('phoneUp', { hR: 4, lookX: -0.4 })],
    [takeStart + 2000, P('phoneUp', { hR: 4, lookX: -0.4 })],
  ]);
  const applause = tt > 20 && tt < 110 ? 1 : 0;
  const clap = (seed: number) => P('storyOpen', { aL1: 30, aR1: 30, aL2: -90 - Math.abs(Math.sin(f * 0.6 + seed)) * 30 * applause, aR2: -90 - Math.abs(Math.sin(f * 0.6 + seed + 1)) * 30 * applause, hL: 1, hR: 1, lookX: 0.6 });

  // ---------- Valentina (cena 1) ----------
  const tLembra = wordFrame('c5_02', 'lembra');
  const tTrezentas = wordFrame('c5_02', 'trezentas');
  const vUp = kf(f, [[S('c5_02') + 10, 1], [S('c5_02') + 30, 0]]);
  const vPose = animPose(f, [
    [A, P('lap', { lookX: 0.6 })],
    [A + 40, clap(1)],
    [S('c5_02') - 10, P('lap', { lookX: 0.6 })],
    [S('c5_02') + 20, P('cheer', { lookX: 0.4 })],
    [tLembra, P('chest', { lookX: 0 })],
    [tTrezentas, P('storyBig', { lookY: -0.4 })],
    [E('c5_02') + 20, P('diva', { lookX: -0.2 })],
    [S('c5_04'), P('diva', { lookX: 0 })],
  ]);
  const vExpr = kfObj(f, [[A, X('happy')], [S('c5_02'), X('excited')], [tLembra, X('dramatic')], [tTrezentas, X('proud')], [S('c5_04'), X('proud')]]);

  // ---------- Bia (cena 2) ----------
  const tEsquecer = wordFrame('c5_04', 'esquecer');
  const tDeixa = wordFrame('c5_04', 'deixa');
  const biaPose = animPose(f, [
    [S('c5_04') - 4, P('lap', { lookX: 0.7 })],
    [S('c5_04') + 20, P('hug', { lookX: 0.8 })],
    [tEsquecer, P('chest', { lookX: 0.6, lookY: 0.2 })],
    [tDeixa, P('storyOpen', { aL1: 50, aR1: 50, lookX: 0.4 })],
    [E('c5_04') + 10, P('hug', { lookY: 0.4 })],
    [S('c5_05'), P('hug', { lookX: 0.2, lookY: 0.5, head: 10 })],
    [S('c5_07'), P('hug', { lookY: 0.5 })],
  ]);
  const biaExpr = kfObj(f, [[S('c5_04') - 4, X('happy')], [S('c5_04') + 10, X('worried')], [tEsquecer, X('sad', { worry: 1 })], [tDeixa, X('dramatic', { eye: 0.9 })], [S('c5_05'), X('sad')], [S('c5_07'), X('sad')]]);

  // ---------- Nero (cena 3) ----------
  const tSuperior = wordFrame('c5_07', 'superior');
  const tTalento = wordFrame('c5_07', 'talento');
  const neroPose = animPose(f, [
    [S('c5_07') - 4, P('lap', { lookX: 0.4 })],
    [S('c5_07') + 10, P('crossed', { lookX: 0.6, head: -6 })],
    [tSuperior, P('chest', { lookX: 0.1, head: -10 })],
    [tTalento, P('storyOpen', { lookX: -0.2, lookY: -0.4, head: -12 })],
    [E('c5_07') + 10, P('crossed', { lookX: 0, head: -10 })],
    [S('c5_09'), P('crossed', { head: -10 })],
  ]);
  const neroExpr = kfObj(f, [[S('c5_07') - 4, X('neutral')], [S('c5_07') + 10, X('deadpan', { raise: 0.4 })], [tSuperior, X('proud', { eye: 0.6 })], [tTalento, X('proud', { raise: 0.8, eye: 0.55 })], [S('c5_09'), X('proud')]]);
  const neroUp = kf(f, [[S('c5_07') + 4, 1], [S('c5_07') + 24, 0]]);

  // ---------- consultório (c5_10 em diante) ----------
  const tIsolado = wordFrame('c5_11', 'isolado');
  const tDuradouro = wordFrame('c5_11', 'duradouro');
  const tContextos = wordFrame('c5_11', 'contextos');
  const tSofr = wordFrame('c5_11', 'sofrimento');
  const tProf = wordFrame('c5_11', 'profissional');
  const tSignif = wordFrame('c5_10', 'significado');
  const hPose = animPose(f, [
    [S('c5_10') - 4, P('storyOpen', { lookX: 0.6 })],
    [wordFrame('c5_10', 'diferenças'), P('welcome', { lookX: 0.5 })],
    [tSignif, P('chest', { lookX: 0.4 })],
    [S('c5_11'), P('point', { hR: 2, aR1: 40, aR2: -80, lookX: 0.5 })],
    [wordFrame('c5_11', 'Todo'), P('shrug', { lookX: 0.3 })],
    [tDuradouro, P('storyOpen', { lookX: 0.6 })],
    [tProf, P('chest', { lookX: 0.4 })],
    [S('c5_12'), P('notebook', { lookX: 0.8 })],
    [S('c5_13'), P('point', { hR: 2, aR1: 60, aR2: -40, lookX: 0.9, head: 6 })],
    [END, P('notebook', { lookX: 0.8 })],
  ]);
  const hExpr = kfObj(f, [[S('c5_10'), X('warm')], [S('c5_11'), X('neutral')], [tProf, X('warm')], [S('c5_12'), X('surprised', { smile: 0.4 })], [S('c5_13'), X('happy', { raise: 0.2 })], [END, X('happy')]]);
  const jPose = animPose(f, [
    [S('c5_12') - 4, P('phoneUp', { lookX: -0.6 })],
    [wordFrame('c5_12', 'diagnosticar'), P('phoneUp', { aR1: 60, aR2: -110, lookX: -0.4 })],
    [wordFrame('c5_12', 'família'), P('shrug', { hR: 4, lookX: -0.7 })],
    [S('c5_13') + 20, P('phoneUp', { aR1: 14, aR2: -60, lookX: -0.6, head: 10 })],
    [END, P('phoneUp', { aR1: 14, aR2: -60, lookX: -0.6 })],
  ]);

  const focus = take1 ? 'val' : take2 ? 'bia' : 'nero';
  const showDinner = (take1 || take2 || take3) && !biaAlone;

  return (
    <AbsoluteFill>
      {showDinner && (
        <World cam={cam} frame={f} defs={<><HallDefs /><SetDefs /></>}>
          <PartyBack frame={f} laugh={applause * 0.6} />
          <PartyFloor />
          <Layer d={1}>
            <Actor x={520}>
              <Camila id="cam5" frame={f} pose={cPose} expr={X('excited')} talk={tt > 90 ? mime(f, 5) * 0.5 : 0} gesture={0.4} prop="trophy" />
            </Actor>
            <g>
              <defs>
                <clipPath id="din5">
                  <rect x={-5000} y={-5000} width={10000} height={5438} />
                </clipPath>
              </defs>
              <g clipPath="url(#din5)">
                <Actor x={-560} y={590}>
                  <Rui id="rui5" frame={f} pose={animPose(f, [[takeStart, P('lap', { lookX: 0.8 })], [takeStart + 30, clap(2)], [takeStart + 120, P('lap', { lookX: 0.8 })]])} expr={X('happy')} talk={0} />
                </Actor>
                <Actor x={-300} y={590}>
                  <Julio id="jul5" frame={f} pose={animPose(f, [[takeStart, P('lap', { lookX: 0.8 })], [takeStart + 30, clap(3)], [takeStart + 120, P('glass', { lookX: focus === 'nero' ? 0.6 : 0.8 })]])} expr={kfObj(f, [[takeStart, X('happy')], [takeStart + 140, X(focus === 'val' ? 'worried' : focus === 'bia' ? 'worried' : 'deadpan', { smile: 0.1 })]])} talk={0} />
                </Actor>
                {take1 && (
                  <Actor x={-20} y={440 + 150 * vUp}>
                    <Valentina id="val5" frame={f} pose={vPose} expr={vExpr} {...voice(f, 'valentina')} />
                  </Actor>
                )}
                {take2 && (
                  <Actor x={-20} y={590}>
                    <Bia id="bia5" frame={f} pose={biaPose} expr={biaExpr} {...voice(f, 'bia')} />
                  </Actor>
                )}
                {take3 && (
                  <Actor x={-20} y={440 + 150 * neroUp}>
                    <Nero id="nero5" frame={f} pose={neroPose} expr={neroExpr} {...voice(f, 'nero')} />
                  </Actor>
                )}
              </g>
            </g>
            <TableFront x={-200} w={1000} top="#F5E9D8" skirt="#6E1630">
              {[-380, -120, 140, 380].map((x) => (
                <g key={x} transform={`translate(${x} -190)`}>
                  <ellipse cx={0} cy={-4} rx={56} ry={10} fill="#F5E9D8" stroke="#C9A15A" strokeWidth={3} />
                  <path d="M 60 -40 L 76 -40 L 70 -14 L 66 -14 Z" fill="rgba(240,210,150,0.7)" />
                </g>
              ))}
              {[-250, 10, 270].map((x, i) => (
                <g key={x} transform={`translate(${x} -190)`}>
                  <rect x={-5} y={-60} width={10} height={60} fill="#F5E9D8" />
                  <ellipse cx={0} cy={-68} rx={6} ry={11 + Math.sin(f * 0.4 + i) * 2} fill="#FFD79A" />
                  <circle cx={0} cy={-68} r={40} fill="#FFD79A" opacity={0.12} />
                </g>
              ))}
            </TableFront>
          </Layer>
        </World>
      )}
      {biaAlone && (
        <World cam={cam} frame={f} defs={<><HallDefs /><SetDefs /></>} filter="saturate(0.6) brightness(0.7)">
          <PartyBack frame={f} laugh={0} />
          <PartyFloor />
          <Layer d={1}>
            <Actor x={-880}>
              <Bia id="bia5b" frame={f} pose={biaPose} expr={biaExpr} {...voice(f, 'bia')} />
            </Actor>
          </Layer>
        </World>
      )}
      {venn && (
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, #3A1446, #12051A)' }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <GfxDefs />
            <SetDefs />
            <Venn3 frame={f} at={S('c5_09') + 4} x={960} y={440} labels={['histriônico', 'borderline', 'narcisista']} r={210}>
              {[
                { x: -190, y: -60, C: Valentina, id: 'vv' },
                { x: 190, y: -60, C: Bia, id: 'vb' },
                { x: 0, y: 230, C: Nero, id: 'vn' },
              ].map((c, i) => {
                const p = pop(f, S('c5_09') + 12 + i * 8);
                return (
                  <g key={c.id} transform={`translate(${c.x} ${c.y}) scale(${0.34 * Math.min(1, p)})`}>
                    <g transform="translate(0 520)">
                      <c.C id={c.id} frame={f} pose={P('idle', { lookX: 0 })} expr={i === 1 ? X('worried') : X('proud')} talk={0} />
                    </g>
                  </g>
                );
              })}
            </Venn3>
            <g opacity={ramp(f, wordFrame('c5_09', 'depressão') - 4, 14)}>
              <circle cx={1620} cy={380} r={90} fill="#4A2160" stroke="#C9A15A" strokeWidth={3} />
              <text x={1620} y={390} textAnchor="middle" fontFamily={serifItalic} fontSize={32} fill={C.cream}>depressão</text>
            </g>
            <g opacity={ramp(f, wordFrame('c5_09', 'ansiedade') - 4, 14)}>
              <circle cx={1640} cy={620} r={90} fill="#4A2160" stroke="#C9A15A" strokeWidth={3} />
              <text x={1640} y={630} textAnchor="middle" fontFamily={serifItalic} fontSize={32} fill={C.cream}>ansiedade</text>
            </g>
            <KeyWord frame={f} at={wordFrame('c5_09', 'sobrepor')} x={960} y={120} text="os padrões podem se sobrepor" anchor="middle" size={46} color={C.goldLight} />
          </svg>
        </AbsoluteFill>
      )}
      {office && (
        <World cam={cam} frame={f} defs={<SetDefs />}>
          <OfficeBack frame={f} />
          <OfficeFloor />
          <Layer d={1}>
            <Actor x={-120}>
              <Helena id="hel5" frame={f} pose={hPose} expr={hExpr} {...voice(f, 'helena')} />
            </Actor>
            {f >= S('c5_12') - 30 && (
              <Actor x={kf(f, [[S('c5_12') - 30, 700], [S('c5_12') + 6, 260]])}>
                <Julio id="jul5b" frame={f} pose={{ ...jPose, walk: f < S('c5_12') + 6 ? ((f - S('c5_12') + 30) / 36) * 2 : 0 }} expr={kfObj(f, [[S('c5_12'), X('excited')], [S('c5_13') + 10, X('deadpan', { smile: 0.3 })], [END, X('forced')]])} {...voice(f, 'julio')} prop="phone" />
              </Actor>
            )}
          </Layer>
        </World>
      )}

      {/* textos e gráficos */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <GfxDefs />
        {(take1 || take2 || take3) && (
          <g>
            <Scrim x={560} y={360} rx={560} ry={300} a={win(f, S('c5_03'), S('c5_04') - 6, 10) + win(f, S('c5_06'), S('c5_07') - 6, 10) + win(f, S('c5_08'), S('c5_09') - 6, 10)} id="sc5" />
            <PatternBadge frame={f} from={S('c5_03')} to={S('c5_04') - 6} text="HISTRIÔNICO" color="#E58FA6" />
            <KeyWord frame={f} at={wordFrame('c5_03', 'busca')} x={340} y={330} text="busca persistente de atenção" size={38} out={S('c5_04') - 8} />
            <KeyWord frame={f} at={wordFrame('c5_03', 'intensa')} x={340} y={400} text="emoção intensa que muda rápido" size={38} out={S('c5_04') - 8} />
            <KeyWord frame={f} at={wordFrame('c5_03', 'Qualquer')} x={340} y={470} text="qualquer atenção serve" size={38} color="#F6C3CF" out={S('c5_04') - 8} />
            <PatternBadge frame={f} from={S('c5_06')} to={S('c5_07') - 6} text="BORDERLINE" color="#B8A0E8" />
            <KeyWord frame={f} at={wordFrame('c5_06', 'instabilidade')} x={340} y={330} text="instabilidade: emoções, autoimagem, vínculos" size={34} out={S('c5_07') - 8} />
            <KeyWord frame={f} at={wordFrame('c5_06', 'abandono')} x={340} y={400} text="medo intenso de abandono" size={38} out={S('c5_07') - 8} />
            <KeyWord frame={f} at={wordFrame('c5_06', 'idealizar')} x={340} y={470} text="idealizar ↔ desvalorizar · impulsos" size={36} out={S('c5_07') - 8} />
            <KeyWord frame={f} at={wordFrame('c5_06', 'cuidado')} x={340} y={540} text="exige cuidado profissional" size={38} color="#F6C3CF" out={S('c5_07') - 8} />
            <PatternBadge frame={f} from={S('c5_08')} to={S('c5_09') - 6} text="NARCISISTA" color="#7FC8C0" />
            <KeyWord frame={f} at={wordFrame('c5_08', 'grandiosidade')} x={340} y={330} text="grandiosidade" size={40} out={S('c5_09') - 8} />
            <KeyWord frame={f} at={wordFrame('c5_08', 'admiração')} x={340} y={400} text="necessidade de admiração" size={40} out={S('c5_09') - 8} />
            <KeyWord frame={f} at={wordFrame('c5_08', 'empatia')} x={340} y={470} text="dificuldades de empatia" size={40} color="#F6C3CF" out={S('c5_09') - 8} />
          </g>
        )}
        {office && f < S('c5_12') - 4 && (
          <g>
            <Scrim x={1300} y={480} rx={620} ry={420} a={0.85} id="sc5b" />
            <Iceberg frame={f} at={S('c5_10') + 10} x={1300} y={420} top="o que alguém faz" bottom="o que isso significa para a pessoa" out={S('c5_11') - 6} />
            <Checklist
              frame={f}
              x={1000}
              y={300}
              out={S('c5_12') - 8}
              items={[
                { text: 'comportamento isolado', at: tIsolado, ok: false },
                { text: 'padrão duradouro', at: tDuradouro },
                { text: 'presente em vários contextos', at: tContextos },
                { text: 'sofrimento ou prejuízo', at: tSofr },
                { text: 'avaliação profissional', at: tProf },
              ]}
            />
          </g>
        )}
      </svg>

      <Clapper frame={f} at={S('c5_01') + 150} n={1} />
      <Clapper frame={f} at={S('c5_04') - 4} n={2} />
      <Clapper frame={f} at={S('c5_07') - 4} n={3} />
      <HelenaInset frame={f} from={S('c5_03')} to={E('c5_03')} side="right" />
      <HelenaInset frame={f} from={S('c5_06')} to={E('c5_06')} side="right" />
      <HelenaInset frame={f} from={S('c5_08')} to={E('c5_08')} side="right" />
      <Dip frame={f} at={S('c5_04') - 4} />
      <Dip frame={f} at={S('c5_07') - 4} />
      <Dip frame={f} at={S('c5_09') - 4} />
      <Dip frame={f} at={S('c5_10') - 4} />
      <ChapterTag text="CAPÍTULO 5 · DIAGNÓSTICO DIFERENCIAL" opacity={ramp(f, A + 80, 20)} />
    </AbsoluteFill>
  );
};
