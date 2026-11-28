import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { chEnd, chStart, endOf, startOf, wordFrame, wobble } from '../lib/anim';
import { Layer, toScreen } from '../scene/Camera';
import { HallDefs, PartyBack, PartyFloor, PartyFront } from '../scene/PartyHall';
import { ArmchairBack, ArmchairFront, OfficeBack, OfficeDesk, OfficeFloor, SetDefs } from '../scene/Sets';
import { Valentina } from '../characters/Valentina';
import { Julio } from '../characters/Julio';
import { Rui } from '../characters/Rui';
import { Helena } from '../characters/Cast2';
import { Spotlight } from '../components/Lighting';
import { Actor, ChapterTag, Dip, HelenaInset, KeyWord, P, Shot, World, X, animPose, camAt, kf, kfObj, mime, ramp, voice, walkPhase, win } from '../kit';
import { FrontIcon, GfxDefs, PillBottle, Scrim, Thought, pop } from '../kit/graphics';

const Seated: React.FC<{ id: string; floor?: number; children: React.ReactNode }> = ({ id, floor = 392, children }) => (
  <g>
    <defs>
      <clipPath id={id}>
        <rect x={-5000} y={-5000} width={10000} height={5000 + floor} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

/** Porta-retrato de memória (psicodinâmica). */
const Memory: React.FC<{ frame: number; at: number; x: number; y: number; kind: number; out: number }> = ({ frame, at, x, y, kind, out }) => {
  const p = pop(frame, at) * (1 - ramp(frame, out, 12));
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y + wobble(frame, x, 1) * 8}) scale(${p}) rotate(${kind * 5 - 5})`}>
      <rect x={-110} y={-90} width={220} height={180} fill="#F5E9D8" stroke="#C9A15A" strokeWidth={8} />
      <rect x={-96} y={-76} width={192} height={140} fill={kind === 0 ? '#2A1036' : kind === 1 ? '#5A2A3E' : '#3A1446'} />
      {kind === 0 && (
        <g>
          <path d="M -30 -76 L 30 -76 L 70 64 L -70 64 Z" fill="#FFE6B8" opacity={0.3} />
          <circle cx={0} cy={10} r={18} fill="#F4AFC0" />
          <path d="M -16 60 Q 0 24 16 60 Z" fill="#9A2F4E" />
          {[-70, -50, 50, 70].map((hx) => (
            <path key={hx} d={`M ${hx} 50 l -6 -10 m 6 10 l 6 -10`} stroke="#E8CC8E" strokeWidth={2} />
          ))}
        </g>
      )}
      {kind === 1 && (
        <g>
          <rect x={-80} y={20} width={160} height={30} fill="#7A4A32" />
          {[-50, 0, 50].map((hx, i) => (
            <g key={hx}>
              <circle cx={hx} cy={-10} r={16} fill={['#C9A15A', '#F4AFC0', '#9A7AD0'][i]} />
              <rect x={hx - 14} y={6} width={28} height={20} fill={['#C9A15A', '#F4AFC0', '#9A7AD0'][i]} />
            </g>
          ))}
        </g>
      )}
      {kind === 2 && (
        <g stroke="#E8CC8E" strokeWidth={5} fill="none">
          <path d="M -40 -10 A 40 40 0 1 1 -20 30" />
          <path d="M -26 36 l 8 -10 l -12 -4" />
        </g>
      )}
      <text x={0} y={128} textAnchor="middle" fontFamily={serifItalic} fontSize={28} fill={C.cream}>{['ser vista no palco', 'a família', 'padrões que se repetem'][kind]}</text>
    </g>
  );
};

export const Cap6: React.FC = () => {
  const f = useCurrentFrame();
  const S = startOf;
  const E = endOf;
  const A = chStart('c6');
  const END = chEnd('c6');

  const party = f >= S('c6_14') - 4;
  const shots: Shot[] = [
    { from: A, to: S('c6_02') - 4, a: { x: -200, y: -60, z: 0.88 }, b: { x: -120, y: -40, z: 0.95 } },
    { from: S('c6_02') - 4, to: S('c6_03') - 4, a: { x: -360, y: 40, z: 1.65 }, b: { x: -360, y: 40, z: 1.8 } },
    { from: S('c6_03') - 4, to: S('c6_04') - 4, a: { x: 360, y: 40, z: 1.6 }, b: { x: 360, y: 40, z: 1.7 } },
    { from: S('c6_04') - 4, to: S('c6_05') - 4, a: { x: 0, y: -20, z: 0.95 }, b: { x: 0, y: -30, z: 1.0 } },
    { from: S('c6_05') - 4, to: S('c6_08') - 4, a: { x: 640, y: 30, z: 1.15 }, b: { x: 660, y: 30, z: 1.2 } },
    { from: S('c6_08') - 4, to: S('c6_10') - 4, a: { x: 0, y: -260, z: 1.0 }, b: { x: 0, y: -260, z: 1.0 } },
    { from: S('c6_10') - 4, to: S('c6_12') - 4, a: { x: 0, y: 20, z: 1.15 }, b: { x: 0, y: 10, z: 1.25 } },
    { from: S('c6_12') - 4, to: S('c6_14') - 4, a: { x: 0, y: 60, z: 0.9 }, b: { x: 0, y: 40, z: 0.95 } },
    { from: S('c6_14') - 4, to: END + 1, a: { x: -60, y: -100, z: 1.3 }, b: { x: -20, y: -90, z: 1.2 } },
  ];
  const cam = camAt(f, shots);

  // ---------- Valentina chega e senta ----------
  const walkA = A + 20;
  const walkB = S('c6_01') + 70;
  const sitA = walkB - 4;
  const sitB = walkB + 14;
  const vx = kf(f, [[walkA, -1100], [walkB, -360]]);
  const vSit = kf(f, [[sitA, 0], [sitB, 1]]);
  const tPalco = wordFrame('c6_10', 'espontânea');
  const vPose = animPose(f, [
    [A, P('idle', { lookX: 0.8 })],
    [walkB, P('hug', { lookX: 0.7 })],
    [S('c6_02'), P('lap', { lookX: 0.6, lookY: 0.3 })],
    [wordFrame('c6_02', 'falei'), P('chest', { lookX: 0.5 })],
    [wordFrame('c6_02', 'desapareço'), P('hug', { lookX: 0.4, lookY: 0.3, head: 8 })],
    [S('c6_03') + 30, P('lap', { lookX: 0.8 })],
    [S('c6_05'), P('lap', { lookX: 0.5, lookY: -0.2 })],
    [S('c6_06'), P('think', { lookX: 0.6 })],
    [S('c6_07'), P('lap', { lookX: 0.8 })],
    [S('c6_10'), P('lap', { lookX: 0.8 })],
    [tPalco, P('chest', { lookX: 0.7 })],
    [S('c6_11') + 60, P('lap', { lookX: 0.8 })],
    [S('c6_13'), P('lap', { lookX: 0.2, lookY: -0.2 })],
    [S('c6_14'), P('think', { lookX: 0.8 })],
  ]);
  const vExpr = kfObj(f, [
    [A, X('worried')],
    [S('c6_02'), X('sad')],
    [S('c6_03') + 20, X('warm', { smile: 0.3 })],
    [S('c6_05'), X('neutral')],
    [S('c6_06') + 100, X('warm')],
    [S('c6_10'), X('surprised', { smile: 0.4 })],
    [tPalco, X('happy')],
    [S('c6_11'), X('warm')],
    [S('c6_14'), X('warm')],
  ]);
  const hPose = animPose(f, [
    [A, P('notebook', { lookX: -0.6 })],
    [S('c6_03'), P('welcome', { aL1: 30, aR1: 30, lookX: -0.8, head: -6 })],
    [S('c6_04'), P('notebook', { lookX: -0.6 })],
    [S('c6_05') + 10, P('storyOpen', { lookX: 0.2 })],
    [S('c6_06'), P('think', { lookX: 0.2 })],
    [wordFrame('c6_06', 'treinamos'), P('storyOpen', { lookX: 0.2 })],
    [S('c6_07'), P('shrug', { lookX: 0.1 })],
    [wordFrame('c6_07', 'individualizada'), P('chest', { lookX: 0 })],
    [S('c6_10'), P('storyOpen', { lookX: -0.8 })],
    [S('c6_11'), P('welcome', { lookX: -0.8 })],
    [S('c6_12'), P('notebook', { lookX: -0.6 })],
    [S('c6_14'), P('notebook', { lookX: -0.6 })],
  ]);
  const hExpr = kfObj(f, [[A, X('warm')], [S('c6_07'), X('neutral')], [S('c6_10'), X('warm')], [S('c6_11'), X('happy')], [S('c6_14'), X('warm')]]);

  // ---------- festa: Valentina escuta o Rui ----------
  const pv = animPose(f, [
    [S('c6_14') - 4, P('storyOpen', { lookX: 0.8 })],
    [E('c6_14') + 10, P('think', { lookX: 0.9 })],
    [END, P('chest', { lookX: 0.9 })],
  ]);
  const pr = animPose(f, [
    [S('c6_14') - 4, P('idle', { lookX: -0.7 })],
    [E('c6_14') + 6, P('storyBig', { lookX: -0.6 })],
    [E('c6_14') + 60, P('storyOpen', { lookX: -0.7 })],
    [END, P('storyBig', { lookX: -0.6 })],
  ]);

  // gráficos
  const tPsico = wordFrame('c6_05', 'psicodinâmica');
  const tPassadas = wordFrame('c6_05', 'passadas');
  const tRepetem = wordFrame('c6_05', 'repetem');
  const tCog = wordFrame('c6_06', 'cognitivo');
  const tTrein = wordFrame('c6_06', 'treinamos');
  const tPoucos = wordFrame('c6_07', 'poucos');
  const tOutros = wordFrame('c6_07', 'outros');
  const tIndiv = wordFrame('c6_07', 'individualizada');
  const fronts: { k: 'mirror' | 'wave' | 'heart' | 'link'; l: string; w: string }[] = [
    { k: 'mirror', l: 'Autoconhecimento', w: 'Autoconhecimento' },
    { k: 'wave', l: 'Regulação emocional', w: 'Regulação' },
    { k: 'heart', l: 'Autoestima', w: 'Autoestima' },
    { k: 'link', l: 'Relações', w: 'interpessoais' },
  ];

  return (
    <AbsoluteFill>
      {!party && (
        <World cam={cam} frame={f} defs={<SetDefs />}>
          <OfficeBack frame={f} />
          <OfficeFloor />
          <Layer d={1}>
            <OfficeDesk x={900} frame={f} />
            <ArmchairBack x={-360} color="#4A2160" />
            <ArmchairBack x={360} />
            <Seated id="seat6">
              <Actor x={vx} y={440 + 150 * vSit}>
                <Valentina id="val6" frame={f} pose={{ ...vPose, walk: walkPhase(f, walkA, walkB) }} expr={vExpr} {...voice(f, 'valentina')} />
              </Actor>
              <Actor x={360} y={590}>
                <Helena id="hel6" frame={f} pose={hPose} expr={hExpr} {...voice(f, 'helena')} />
              </Actor>
            </Seated>
            {vSit > 0.5 && <ArmchairFront x={-360} color="#5A2A6E" />}
            <ArmchairFront x={360} />
            {/* mesinha com plantinha e lenços entre as poltronas */}
            <g transform="translate(0 440)">
              <rect x={-60} y={-160} width={120} height={14} fill="#7A4A32" />
              <rect x={-8} y={-146} width={16} height={146} fill="#5A3022" />
              <rect x={-36} y={-200} width={44} height={40} rx={6} fill="#F5E9D8" />
              <path d="M 20 -160 q 10 -50 30 -60 q -4 30 -10 60 z" fill="#3E6A4A" />
            </g>
          </Layer>
        </World>
      )}
      {party && (
        <World cam={cam} frame={f} defs={<><HallDefs /><SetDefs /></>}>
          <PartyBack frame={f} laugh={ramp(f, E('c6_14') + 30, 10) * (1 - ramp(f, E('c6_14') + 80, 20)) * 0.6} />
          <PartyFloor />
          <Layer d={1}>
            <Actor x={-560}>
              <Julio id="jul6" frame={f} pose={animPose(f, [[S('c6_14'), P('glass', { lookX: 0.8 })]])} expr={X('happy')} talk={0} />
            </Actor>
            <Actor x={-260}>
              <Valentina id="val6p" frame={f} pose={pv} expr={kfObj(f, [[S('c6_14'), X('warm')], [E('c6_14') + 40, X('happy')], [END, X('happy')]])} {...voice(f, 'valentina')} />
            </Actor>
            <Actor x={160}>
              <Rui id="rui6" frame={f} pose={pr} expr={X('excited')} talk={f > E('c6_14') + 4 ? mime(f, 9) * 0.8 : 0} gesture={f > E('c6_14') + 4 ? 1 : 0} speaker="rui" />
            </Actor>
          </Layer>
          <PartyFront frame={f} />
          <Spotlight x={toScreen(cam, -50, -120).x} y={toScreen(cam, -50, -120).y} r={520} dark={0.35} cone={0.8} id="sp6" />
        </World>
      )}

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <GfxDefs />
        {/* psicoterapia */}
        <g opacity={win(f, S('c6_04') - 4, S('c6_05') - 4, 10)}>
          <Scrim x={960} y={180} rx={600} ry={140} a={0.8} id="sc6a" />
          <text x={960} y={190} textAnchor="middle" fontFamily={serif} fontSize={66} fill={C.goldLight}>psicoterapia</text>
          <text x={960} y={250} textAnchor="middle" fontFamily={sans} fontSize={24} letterSpacing={6} fill={C.cream}>PRINCIPAL FORMA DE TRATAMENTO</text>
        </g>
        {/* psicodinâmica */}
        {f >= S('c6_05') - 4 && f < S('c6_06') && (
          <g>
            <Scrim x={1300} y={460} rx={640} ry={420} a={0.85} id="sc6b" />
            <text x={1300} y={150} textAnchor="middle" fontFamily={sans} fontSize={26} letterSpacing={6} fill={C.goldLight} opacity={ramp(f, tPsico - 4, 10)}>ABORDAGEM PSICODINÂMICA</text>
            <Memory frame={f} at={tPassadas - 10} x={1060} y={380} kind={0} out={S('c6_06') - 8} />
            <Memory frame={f} at={tPassadas + 4} x={1520} y={380} kind={1} out={S('c6_06') - 8} />
            <Memory frame={f} at={tRepetem - 6} x={1300} y={680} kind={2} out={S('c6_06') - 8} />
          </g>
        )}
        {/* TCC */}
        {f >= S('c6_06') - 4 && f < S('c6_07') && (
          <g>
            <Scrim x={1300} y={480} rx={640} ry={420} a={0.85} id="sc6c" />
            <text x={1300} y={150} textAnchor="middle" fontFamily={sans} fontSize={26} letterSpacing={6} fill={C.goldLight} opacity={ramp(f, tCog - 4, 10)}>TERAPIA COGNITIVO-COMPORTAMENTAL</text>
            <Thought frame={f} at={wordFrame('c6_06', 'pensamentos')} x={1300} y={420} text="se não me notarem, eu não valho nada" strike={tTrein - 4} reframe="meu valor não depende de aplausos" reframeAt={tTrein + 10} out={S('c6_07') - 6} />
            <g opacity={ramp(f, tTrein + 30, 14) * (1 - ramp(f, S('c6_07') - 6, 8))} transform="translate(1300 760)">
              {['pensamento', 'emoção', 'comportamento'].map((t, i) => (
                <g key={t} transform={`translate(${(i - 1) * 260} 0)`}>
                  <circle r={58} fill="#4A2160" stroke="#C9A15A" strokeWidth={3} />
                  <text y={8} textAnchor="middle" fontFamily={sans} fontSize={20} fill={C.cream}>{t}</text>
                  {i < 2 && <path d="M 70 0 l 110 0 m -14 -10 l 14 10 l -14 10" stroke="#C9A15A" strokeWidth={4} fill="none" />}
                </g>
              ))}
            </g>
          </g>
        )}
        {/* evidências */}
        {f >= S('c6_07') - 4 && f < S('c6_08') && (
          <g>
            <Scrim x={1300} y={480} rx={640} ry={420} a={0.85} id="sc6d" />
            <g transform="translate(1300 420)">
              {Array.from({ length: 3 }).map((_, i) => {
                const p = pop(f, tPoucos + i * 4);
                return <rect key={i} x={-280 + i * 10} y={-i * 14} width={160} height={200} rx={6} fill="#F5E9D8" stroke="#8E6A2C" strokeWidth={2} transform={`scale(${Math.min(1, p)})`} />;
              })}
              <text x={-200} y={250} textAnchor="middle" fontFamily={sans} fontSize={22} fill={C.cream}>estudos sobre TPH</text>
              {Array.from({ length: 12 }).map((_, i) => {
                const p = pop(f, tOutros + i * 2);
                return <rect key={i} x={60 + (i % 3) * 16} y={-Math.floor(i / 3) * 40 - (i % 3) * 10} width={170} height={210} rx={6} fill="#E2CDB0" stroke="#8E6A2C" strokeWidth={2} opacity={Math.min(1, p)} />;
              })}
              <text x={160} y={250} textAnchor="middle" fontFamily={sans} fontSize={22} fill={C.cream}>outros transtornos + clínica</text>
            </g>
            <KeyWord frame={f} at={tIndiv} x={1300} y={800} text="sempre individualizado" anchor="middle" size={46} color={C.goldLight} />
          </g>
        )}
        {/* remédios */}
        {f >= S('c6_08') - 4 && f < S('c6_10') - 4 && (
          <g>
            <Scrim x={960} y={440} rx={900} ry={380} a={0.8} id="sc6e" />
            <PillBottle frame={f} at={S('c6_08')} x={960} y={420} coreAt={wordFrame('c6_09', 'núcleo') - 6} assocAt={wordFrame('c6_09', 'associadas') - 6} out={S('c6_10') - 8} />
            <g opacity={ramp(f, wordFrame('c6_09', 'psiquiatra'), 12)}>
              <text x={1290} y={700} textAnchor="middle" fontFamily={serifItalic} fontSize={32} fill={C.goldLight}>indicação do psiquiatra</text>
            </g>
          </g>
        )}
        {/* objetivo da terapia */}
        {f >= S('c6_10') - 4 && f < S('c6_12') - 4 && (
          <g>
            <Scrim x={960} y={185} rx={820} ry={150} a={0.85} id="sc6h" />
            <KeyWord frame={f} at={tPalco} x={960} y={150} text="espontânea · expressiva · gosta de reconhecimento" anchor="middle" size={40} color={C.cream} out={S('c6_11') - 6} />
            <KeyWord frame={f} at={wordFrame('c6_10', 'fazem')} x={960} y={220} text="faz parte de quem você é" anchor="middle" size={44} color={C.goldLight} out={S('c6_11') - 6} />
            <KeyWord frame={f} at={wordFrame('c6_11', 'valorizada')} x={960} y={150} text="valor fora do centro das atenções" anchor="middle" size={44} color={C.goldLight} out={S('c6_12') - 6} />
            <KeyWord frame={f} at={wordFrame('c6_11', 'espaço')} x={960} y={220} text="espaço para você e para os outros" anchor="middle" size={44} color="#F6C3CF" out={S('c6_12') - 6} />
          </g>
        )}
        {/* quatro frentes */}
        {f >= S('c6_12') - 4 && f < S('c6_14') - 4 && (
          <g>
            <Scrim x={960} y={200} rx={980} ry={220} a={0.85} id="sc6f" />
            {fronts.map((fr, i) => {
              const at = i === 0 ? S('c6_12') + 40 + 0 : wordFrame('c6_13', fr.w);
              const at2 = i === 0 ? Math.min(at, wordFrame('c6_13', fr.w)) : at;
              const p = pop(f, at2);
              const x = 300 + i * 440;
              return (
                <g key={fr.k} transform={`translate(${x} 170) scale(${0.78 * Math.min(1.05, p)})`} opacity={Math.min(1, p)}>
                  <circle r={110} fill="url(#g-glass)" stroke="url(#g-gold)" strokeWidth={4} />
                  <FrontIcon kind={fr.k} />
                  <text y={170} textAnchor="middle" fontFamily={serifItalic} fontSize={34} fill={C.cream}>{fr.l}</text>
                </g>
              );
            })}
          </g>
        )}
        {/* progresso com altos e baixos */}
        {party && (
          <g opacity={ramp(f, S('c6_15'), 14)}>
            <Scrim x={560} y={260} rx={560} ry={200} a={0.85} id="sc6g" />
            <path
              d={`M 140 360 C 260 340 300 260 380 280 C 450 300 470 360 540 320 C 620 270 650 200 720 230 C 780 255 800 300 860 210 C 900 160 940 150 980 140`}
              stroke="#C9A15A"
              strokeWidth={5}
              fill="none"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - ramp(f, S('c6_15') + 6, 60)}
            />
            <KeyWord frame={f} at={wordFrame('c6_15', 'recaídas')} x={150} y={190} text="recaídas fazem parte" size={40} />
            <KeyWord frame={f} at={wordFrame('c6_15', 'contínuo')} x={150} y={440} text="acompanhamento contínuo" size={40} color={C.goldLight} />
          </g>
        )}
      </svg>

      <HelenaInset frame={f} from={S('c6_15')} to={E('c6_15')} side="right" />
      <Dip frame={f} at={S('c6_14') - 4} />
      <ChapterTag text="CAPÍTULO 6 · TRATAMENTO" opacity={ramp(f, A + 80, 20)} />
      {party && (
        <div style={{ position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: sans, letterSpacing: 8, fontSize: 22, color: C.goldLight, opacity: win(f, S('c6_14') - 4, S('c6_14') + 70, 10) }}>
          MESES DEPOIS
        </div>
      )}
    </AbsoluteFill>
  );
};
