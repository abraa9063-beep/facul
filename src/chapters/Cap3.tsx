import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { chEnd, chStart, endOf, startOf, wordFrame, wobble } from '../lib/anim';
import { Layer, toScreen } from '../scene/Camera';
import { SetDefs, StageBack } from '../scene/Sets';
import { Valentina } from '../characters/Valentina';
import { Camila } from '../characters/Camila';
import { Rui } from '../characters/Rui';
import { Guest } from '../characters/Guest';
import { Spotlight } from '../components/Lighting';
import { Actor, ChapterTag, HelenaInset, KeyWord, P, Shot, World, X, animPose, camAt, kf, kfObj, mime, ramp, voice, win } from '../kit';
import { GfxDefs, Scrim, Timeline, TraitCard, ValueMeter, pop } from '../kit/graphics';

/** Máscaras de teatro (comédia e tragédia). */
const Masks: React.FC<{ x: number; y: number; s?: number; frame: number; a: number }> = ({ x, y, s = 1, frame, a }) =>
  a <= 0 ? null : (
    <g transform={`translate(${x} ${y + wobble(frame, 7, 1) * 8}) scale(${s})`} opacity={a}>
      <g transform="rotate(-14) translate(-60 0)">
        <path d="M -60 -70 Q 0 -90 60 -70 Q 70 20 0 80 Q -70 20 -60 -70 Z" fill="#F5E9D8" stroke="#C9A15A" strokeWidth={4} />
        <path d="M -36 -24 q 12 -12 24 0 M 12 -24 q 12 -12 24 0" stroke="#2A1036" strokeWidth={6} fill="none" />
        <path d="M -30 26 Q 0 56 30 26" stroke="#9A2F4E" strokeWidth={7} fill="none" />
      </g>
      <g transform="rotate(14) translate(60 10)">
        <path d="M -60 -70 Q 0 -90 60 -70 Q 70 20 0 80 Q -70 20 -60 -70 Z" fill="#C9A15A" stroke="#8E6A2C" strokeWidth={4} />
        <path d="M -36 -14 q 12 12 24 0 M 12 -14 q 12 12 24 0" stroke="#2A1036" strokeWidth={6} fill="none" />
        <path d="M -30 46 Q 0 20 30 46" stroke="#5A1028" strokeWidth={7} fill="none" />
      </g>
    </g>
  );

/** Ícones dos três cartões. */
const IconSpot = () => (
  <g>
    <path d="M -20 -70 L 20 -70 L 70 50 L -70 50 Z" fill="rgba(255,230,184,0.35)" />
    <circle cx={0} cy={50} r={22} fill="#F6C3CF" />
  </g>
);
const IconWave = () => (
  <g stroke="#E8CC8E" strokeWidth={6} fill="none" strokeLinecap="round">
    <path d="M -80 0 q 20 -60 40 0 t 40 0 t 40 0 t 40 0" />
    <circle cx={-40} cy={-60} r={10} fill="#F6C3CF" stroke="none" />
    <circle cx={40} cy={60} r={10} fill="#9A7AD0" stroke="none" />
  </g>
);
const IconClose = () => (
  <g>
    <circle cx={-30} cy={0} r={40} fill="none" stroke="#E8CC8E" strokeWidth={5} />
    <circle cx={30} cy={0} r={40} fill="none" stroke="#F6C3CF" strokeWidth={5} />
    <path d="M 0 -14 C -16 -30 -30 -8 0 16 C 30 -8 16 -30 0 -14 Z" fill="#C2416A" />
  </g>
);

export const Cap3: React.FC = () => {
  const f = useCurrentFrame();
  const S = startOf;
  const E = endOf;
  const A = chStart('c3');
  const END = chEnd('c3');

  const shots: Shot[] = [
    { from: A, to: S('c3_02') - 4, a: { x: 0, y: -60, z: 0.95 }, b: { x: 0, y: -90, z: 1.2 } },
    { from: S('c3_02') - 4, to: S('c3_05') - 4, a: { x: 900, y: -60, z: 0.9 }, b: { x: 1200, y: -60, z: 0.9 } },
    { from: S('c3_05') - 4, to: S('c3_07') - 4, a: { x: 380, y: -80, z: 1.15 }, b: { x: 400, y: -90, z: 1.22 } },
    { from: S('c3_07') - 4, to: S('c3_10') - 4, a: { x: 300, y: -90, z: 1.05 }, b: { x: 320, y: -90, z: 1.1 } },
    { from: S('c3_10') - 4, to: END + 1, a: { x: 0, y: -40, z: 0.85 }, b: { x: 0, y: -50, z: 0.9 } },
  ];
  const cam = camAt(f, shots);

  // ---------- marcos ----------
  const tEmoc = wordFrame('c3_01', 'emocionalidade');
  const tBusca = wordFrame('c3_01', 'busca');
  const tInicio = wordFrame('c3_01', 'início');
  const tContextos = wordFrame('c3_01', 'contextos');
  const tHisteria = wordFrame('c3_02', 'histeria');
  const tUtero = wordFrame('c3_02', 'útero');
  const tMulheres = wordFrame('c3_02', 'mulheres');
  const t1968 = wordFrame('c3_03', '1968');
  const t1980 = wordFrame('c3_03', '1980');
  const tHistrio = wordFrame('c3_03', 'histrio');
  const tExcl = wordFrame('c3_04', 'exclusivo');
  const tEster = wordFrame('c3_04', 'Estereótipos');
  const tQualquer = wordFrame('c3_04', 'qualquer');
  const tLugar = wordFrame('c3_05', 'lugar');
  const tCondicao = wordFrame('c3_05', 'condição');
  const tIsol = wordFrame('c3_06', 'isoladamente');
  const tPadrao6 = wordFrame('c3_06', 'padrão');
  const tDiminui = wordFrame('c3_07', 'diminui');
  const tIntensa = wordFrame('c3_08', 'intensa');
  const tRapida = wordFrame('c3_08', 'rapidamente');
  const tImpress = wordFrame('c3_08', 'impressão');
  const tOpiniao = wordFrame('c3_08', 'opinião');
  const tSedut = wordFrame('c3_09', 'sedutora');
  const tVinc = wordFrame('c3_09', 'vínculos');
  const tCombin = wordFrame('c3_10', 'combinam');
  const tTempo = wordFrame('c3_10', 'tempo');

  const seg = (a: string, b: string) => f >= S(a) - 4 && f < S(b) - 4;
  const inDef = f < S('c3_02') - 4;
  const inHist = seg('c3_02', 'c3_05');
  const inPlace = seg('c3_05', 'c3_07');
  const inCards = seg('c3_07', 'c3_10');
  const inFinal = f >= S('c3_10') - 4;

  // ---------- Valentina ----------
  const vx = inCards ? 120 : inFinal ? 0 : 0;
  const vPose = animPose(f, [
    [A, P('diva', { lookX: 0.1, lookY: -0.4 })],
    [tEmoc, P('storyBig', { lookX: 0.2 })],
    [tBusca, P('cheer', { lookY: -0.4 })],
    [tContextos, P('handsHip', { lookX: 0.3 })],
    [S('c3_05'), P('diva', { lookY: -0.5 })],
    [tCondicao, P('hug', { lookX: -0.4, lookY: 0.3 })],
    [S('c3_06'), P('idle', { lookX: 0.2 })],
    [S('c3_07'), P('storyOpen', { lookX: 0.7 })],
    [tDiminui, P('hug', { lookX: 0.8, lookY: 0.2 })],
    [S('c3_08'), P('storyBig', { lookX: 0.3 })],
    [tIntensa, P('cheer', { lookY: -0.3 })],
    [tRapida, P('swoon')],
    [tImpress, P('storyBig', { lookX: 0.5 })],
    [tOpiniao, P('shrug', { lookX: -0.6 })],
    [S('c3_09'), P('idle', { lookX: 0.6 })],
    [tSedut, P('diva', { lookX: 0.8, head: -8 })],
    [tVinc, P('welcome', { lookX: 0.9 })],
    [S('c3_10'), P('idle', { lookX: 0 })],
    [END, P('chest', { lookX: 0 })],
  ]);
  const vExpr = kfObj(f, [
    [A, X('proud')],
    [tBusca, X('excited')],
    [S('c3_05'), X('happy')],
    [tCondicao, X('worried')],
    [S('c3_06'), X('neutral')],
    [S('c3_07'), X('happy')],
    [tDiminui, X('worried')],
    [S('c3_08'), X('excited')],
    [tIntensa + 10, X('dramatic')],
    [tRapida, X('sad')],
    [tRapida + 18, X('excited')],
    [tOpiniao, X('surprised')],
    [S('c3_09'), X('happy')],
    [tSedut, X('proud', { eye: 0.55 })],
    [tVinc, X('excited')],
    [S('c3_10'), X('warm')],
    [END, X('warm')],
  ]);

  // luz: no palco, segue Valentina; na cena do "Um", passa para o Rui
  const spotWX = inCards && f < S('c3_08') ? kf(f, [[S('c3_07'), 120], [tDiminui - 10, 120], [tDiminui + 20, 640]]) : vx;
  const spot = toScreen(cam, spotWX, -120);
  const placeLight = inPlace ? kf(f, [[S('c3_05'), 1], [tCondicao - 20, 1], [tCondicao + 20, 0.25], [S('c3_06'), 0.25], [S('c3_06') + 30, 0.7]]) : 1;
  const meter = inPlace ? kf(f, [[S('c3_05'), 0.85], [tCondicao, 0.85], [tCondicao + 40, 0.2], [S('c3_06'), 0.2], [S('c3_06') + 40, 0.55]]) : kf(f, [[S('c3_07'), 0.85], [tDiminui, 0.85], [tDiminui + 40, 0.25]]);

  return (
    <AbsoluteFill>
      <World cam={cam} frame={f} defs={<SetDefs />} filter={inHist ? 'saturate(0.85) brightness(0.8)' : undefined}>
        <StageBack frame={f} />
        <Layer d={1}>
          {(inDef || inPlace || inFinal) && (
            <Actor x={0}>
              <Valentina id="val3" frame={f} pose={vPose} expr={vExpr} {...voice(f, 'valentina')} />
            </Actor>
          )}
          {inCards && (
            <>
              {f < S('c3_08') - 4 && (
                <Actor x={640}>
                  <Rui id="rui3" frame={f} pose={animPose(f, [[S('c3_07'), P('idle', { lookX: -0.5 })], [tDiminui + 10, P('storyOpen', { lookX: 0.4 })]])} expr={X('happy')} talk={f > tDiminui + 10 ? mime(f, 2) * 0.6 : 0} gesture={f > tDiminui + 10 ? 0.6 : 0} />
                </Actor>
              )}
              {f >= S('c3_08') - 4 && f < S('c3_09') - 4 && (
                <>
                  {[520, 760].map((gx, i) => (
                    <g key={gx} transform={`translate(${gx} 440) scale(${-0.85} 0.85)`} opacity={ramp(f, tOpiniao - 10, 14)}>
                      <Guest kind={i ? 'raposa' : 'coelho'} frame={f} seed={70 + i} color="#4A2A5E" />
                    </g>
                  ))}
                </>
              )}
              {f >= S('c3_09') - 4 && (
                <Actor x={kf(f, [[tVinc - 20, 680], [tVinc + 10, 560]])}>
                  <Camila id="cam3" frame={f} pose={animPose(f, [[S('c3_09'), P('idle', { lookX: -0.5 })], [tVinc + 10, P('hug', { lookX: -0.6 })]])} expr={kfObj(f, [[S('c3_09'), X('neutral')], [tVinc + 10, X('surprised', { smile: 0.2 })]])} talk={0} prop="none" />
                </Actor>
              )}
              <Actor x={kf(f, [[tVinc - 20, vx], [tVinc + 10, 300]])}>
                <Valentina id="val3c" frame={f} pose={vPose} expr={vExpr} {...voice(f, 'valentina')} />
              </Actor>
            </>
          )}
        </Layer>
        <Spotlight x={spot.x} y={spot.y} r={360 * spot.s} dark={inHist ? 0.2 : 0.6 * placeLight + 0.15} cone={placeLight} id="sp3" />
      </World>

      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
        <GfxDefs />
        {/* c3_01: definição */}
        {inDef && (
          <g>
            <Masks x={420} y={330} frame={f} a={ramp(f, A + 60, 20)} s={1.1} />
            <Scrim x={1450} y={520} rx={560} ry={360} a={ramp(f, tEmoc - 10, 10) * 0.8} id="sc3a" />
            <KeyWord frame={f} at={tEmoc} x={1180} y={380} text="emocionalidade excessiva" />
            <KeyWord frame={f} at={tBusca} x={1180} y={470} text="busca de atenção" />
            <KeyWord frame={f} at={tInicio} x={1180} y={560} text="desde o início da vida adulta" size={40} />
            <KeyWord frame={f} at={tContextos} x={1180} y={640} text="em vários contextos" size={40} />
          </g>
        )}
        {/* c3_02: histeria */}
        {f >= S('c3_02') - 4 && f < S('c3_03') + 4 && (
          <g opacity={1 - ramp(f, S('c3_03') - 6, 10)}>
            <Scrim x={1000} y={480} rx={760} ry={380} a={0.85} id="sc3b" />
            <g opacity={ramp(f, tHisteria - 6, 12)}>
              <text x={1000} y={360} textAnchor="middle" fontFamily={serif} fontSize={96} fill={C.goldLight}>histeria</text>
            </g>
            <g opacity={ramp(f, tUtero - 6, 12)}>
              <text x={1000} y={460} textAnchor="middle" fontFamily={serifItalic} fontSize={46} fill={C.cream}>do grego hystéra, “útero”</text>
            </g>
            <g opacity={ramp(f, tMulheres - 6, 12)}>
              {[-2, -1, 0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${1000 + i * 120} 640)`}>
                  <circle cx={0} cy={-60} r={24} fill="#9A2F4E" />
                  <path d="M -30 40 L -20 -30 L 20 -30 L 30 40 Z" fill="#9A2F4E" />
                  <rect x={-34} y={50} width={68} height={24} rx={4} fill="#F5E9D8" transform={`rotate(${i * 4} 0 62)`} />
                  <text x={0} y={68} textAnchor="middle" fontFamily={sans} fontSize={14} fill="#6E1630" transform={`rotate(${i * 4} 0 62)`}>histeria</text>
                </g>
              ))}
              <text x={1000} y={790} textAnchor="middle" fontFamily={serifItalic} fontSize={36} fill="#F6C3CF">uma ideia preconceituosa</text>
            </g>
          </g>
        )}
        {/* c3_03: linha do tempo */}
        {f >= S('c3_03') - 8 && f < S('c3_04') + 4 && (
          <g opacity={1 - ramp(f, S('c3_04') - 6, 10)}>
            <Scrim x={960} y={460} rx={900} ry={360} a={0.85} id="sc3c" />
            <Timeline
              frame={f}
              at={S('c3_03') - 6}
              x={960}
              y={470}
              w={1300}
              items={[
                { year: '1968', label: 'DSM-II', sub: 'PERSONALIDADE HISTÉRICA', at: t1968 },
                { year: '1980', label: 'DSM-III', sub: 'TRANSTORNO DE PERSONALIDADE HISTRIÔNICA', at: t1980 },
              ]}
            />
            <g opacity={ramp(f, tHistrio - 6, 12)}>
              <Masks x={960} y={250} frame={f} a={1} s={0.55} />
              <text x={960} y={720} textAnchor="middle" fontFamily={serifItalic} fontSize={44} fill={C.goldLight}>histrio (latim) = ator</text>
            </g>
          </g>
        )}
        {/* c3_04: gênero */}
        {f >= S('c3_04') - 6 && f < S('c3_05') && (
          <g opacity={1 - ramp(f, S('c3_05') - 8, 10)}>
            <Scrim x={1000} y={500} rx={700} ry={380} a={0.85} id="sc3d" />
            {[-1, 1].map((s) => (
              <g key={s} transform={`translate(${1000 + s * 200} 620)`} opacity={ramp(f, tExcl - 4, 14)}>
                <path d={`M -60 -360 L 60 -360 L 150 100 L -150 100 Z`} fill="#FFE6B8" opacity={0.12} />
                <circle cx={0} cy={-120} r={40} fill={s < 0 ? '#9A2F4E' : '#4A2160'} />
                {s < 0 ? <path d="M -50 60 L -30 -70 L 30 -70 L 50 60 Z" fill="#9A2F4E" /> : <rect x={-40} y={-70} width={80} height={130} rx={10} fill="#4A2160" />}
              </g>
            ))}
            {/* balança equilibrada */}
            <g transform="translate(1000 300)" opacity={ramp(f, tEster - 4, 14)}>
              <line x1={0} y1={-60} x2={0} y2={60} stroke="#C9A15A" strokeWidth={6} />
              <line x1={-140} y1={-50} x2={140} y2={-50} stroke="#C9A15A" strokeWidth={6} transform={`rotate(${Math.sin(f * 0.08) * 3 * (1 - ramp(f, tQualquer, 30))})`} />
              <path d="M -170 -50 l 30 50 l -60 0 z M 170 -50 l 30 50 l -60 0 z" fill="none" stroke="#C9A15A" strokeWidth={4} />
            </g>
            <KeyWord frame={f} at={tQualquer} x={1000} y={800} text="os critérios valem para qualquer pessoa" anchor="middle" size={40} />
          </g>
        )}
        {/* c3_05 – c3_06: o lugar da atenção */}
        {inPlace && (
          <g>
            <Scrim x={1450} y={480} rx={520} ry={380} a={0.7} id="sc3e" />
            <ValueMeter frame={f} x={1450} y={420} level={meter} a={ramp(f, tLugar - 6, 14) * (1 - ramp(f, S('c3_06') - 4, 10))} />
            <KeyWord frame={f} at={tCondicao - 4} x={1450} y={640} text="ser vista = condição para se sentir segura" anchor="middle" size={34} out={S('c3_06') - 6} />
            {/* c3_06: as peças se juntam num padrão */}
            {f >= S('c3_06') - 4 &&
              [
                { x: 1250, y: 300, l: 'festas' },
                { x: 1650, y: 330, l: 'trabalho' },
                { x: 1450, y: 650, l: 'relações' },
              ].map((p, i) => {
                const a = pop(f, tIsol + i * 6);
                const link = ramp(f, tPadrao6, 24);
                return (
                  <g key={p.l}>
                    {link > 0 && <line x1={p.x} y1={p.y} x2={[1650, 1450, 1250][i]} y2={[330, 650, 300][i]} stroke="#C9A15A" strokeWidth={4} strokeDasharray={`${link * 500} 500`} />}
                    <g transform={`translate(${p.x} ${p.y}) scale(${Math.min(1, a)})`}>
                      <circle r={70} fill="url(#g-glass)" stroke="url(#g-gold)" strokeWidth={4} />
                      <text y={10} textAnchor="middle" fontFamily={serifItalic} fontSize={28} fill={C.cream}>{p.l}</text>
                    </g>
                  </g>
                );
              })}
            <KeyWord frame={f} at={tPadrao6 + 10} x={1450} y={830} text="um padrão" anchor="middle" size={50} color={C.goldLight} />
          </g>
        )}
        {/* c3_07 – c3_09: as três características */}
        {inCards && (
          <g>
            <TraitCard frame={f} at={S('c3_07')} x={330} y={470} n="1" title={'desconforto fora\ndo centro'} icon={<IconSpot />} out={S('c3_08') - 6} s={0.95} />
            <TraitCard frame={f} at={S('c3_08')} x={330} y={470} n="2" title={'emoções intensas\nque mudam rápido'} icon={<IconWave />} out={S('c3_09') - 6} s={0.95} />
            <TraitCard frame={f} at={S('c3_09')} x={330} y={470} n="3" title={'jeito de se\napresentar e relacionar'} icon={<IconClose />} out={S('c3_10') - 6} s={0.95} />
            {/* 1: coração esvaziando quando a luz sai */}
            {f < S('c3_08') - 4 && <ValueMeter frame={f} x={1180} y={180} level={meter} label="" a={ramp(f, S('c3_07') + 20, 14)} />}
            {/* 2: fala impressionista e influência */}
            {f >= S('c3_08') - 4 && f < S('c3_09') - 4 && (
              <g>
                <g transform="translate(1260 200)" opacity={win(f, tImpress - 10, tOpiniao, 10)}>
                  <path d="M -230 -70 Q -230 -110 -190 -110 L 190 -110 Q 230 -110 230 -70 L 230 40 Q 230 80 190 80 L -60 80 L -110 130 L -100 80 L -190 80 Q -230 80 -230 40 Z" fill="#F5E9D8" />
                  <text x={0} y={-30} textAnchor="middle" fontFamily={serif} fontSize={44} fill="#9A2F4E">Foi INCRÍVEL!!!</text>
                  <rect x={-160} y={10} width={320} height={10} rx={5} fill="#E2CDB0" />
                  <rect x={-160} y={34} width={200} height={10} rx={5} fill="#E2CDB0" />
                  <text x={190} y={60} textAnchor="end" fontFamily={sans} fontSize={18} fill="#8E6A2C">(detalhes?)</text>
                </g>
                {[0, 1].map((i) => {
                  const a = ramp(f, tOpiniao + i * 8, 12);
                  const sx = toScreen(cam, [520, 760][i], -150);
                  const vxs = toScreen(cam, 120, -160);
                  return a > 0 ? <line key={i} x1={sx.x} y1={sx.y} x2={sx.x + (vxs.x - sx.x) * a * 0.8} y2={sx.y + (vxs.y - sx.y) * a * 0.8} stroke="#C9A15A" strokeWidth={4} strokeDasharray="12 8" /> : null;
                })}
              </g>
            )}
            {/* 3: intimidade percebida x real */}
            {f >= S('c3_09') - 4 && (
              <g transform="translate(1260 160)" opacity={ramp(f, tVinc, 14)}>
                <text x={-260} y={0} fontFamily={sans} fontSize={22} letterSpacing={2} fill={C.roseLight}>PARA VALENTINA</text>
                <rect x={-260} y={16} width={520} height={18} rx={9} fill="rgba(255,255,255,0.15)" />
                <rect x={-260} y={16} width={520 * 0.95 * ramp(f, tVinc + 6, 30)} height={18} rx={9} fill="#C2416A" />
                <text x={270} y={0} textAnchor="end" fontFamily={serifItalic} fontSize={26} fill={C.cream}>“melhor amiga!”</text>
                <text x={-260} y={80} fontFamily={sans} fontSize={22} letterSpacing={2} fill="#F3D49A">PARA CAMILA</text>
                <rect x={-260} y={96} width={520} height={18} rx={9} fill="rgba(255,255,255,0.15)" />
                <rect x={-260} y={96} width={520 * 0.3 * ramp(f, tVinc + 12, 30)} height={18} rx={9} fill="#C9A15A" />
                <text x={270} y={80} textAnchor="end" fontFamily={serifItalic} fontSize={26} fill={C.cream}>“colega”</text>
              </g>
            )}
          </g>
        )}
        {/* c3_10: as três se combinam ao longo do tempo */}
        {inFinal && (
          <g>
            <Scrim x={960} y={430} rx={820} ry={320} a={0.85} id="sc3f" />
            {[0, 1, 2].map((i) => {
              const a = pop(f, S('c3_10') + i * 6);
              const join = ramp(f, tCombin, 30);
              const x = 960 + (i - 1) * (360 - join * 220);
              return (
                <g key={i} transform={`translate(${x} 380) scale(${Math.min(1, a) * 0.8})`}>
                  <circle r={130} fill={['#E58FA6', '#9A7AD0', '#C9A15A'][i]} opacity={0.35} style={{ mixBlendMode: 'screen' }} />
                  <circle r={130} fill="none" stroke={['#E58FA6', '#9A7AD0', '#C9A15A'][i]} strokeWidth={4} />
                  <text y={20} textAnchor="middle" fontFamily={serif} fontSize={72} fill={C.cream}>{i + 1}</text>
                </g>
              );
            })}
            <g opacity={ramp(f, tTempo - 6, 14)}>
              <line x1={420} y1={650} x2={1500} y2={650} stroke="#C9A15A" strokeWidth={4} />
              <path d="M 1500 650 l -20 -12 l 0 24 z" fill="#C9A15A" />
              <text x={960} y={710} textAnchor="middle" fontFamily={serifItalic} fontSize={38} fill={C.cream}>ao longo do tempo · na vida · nas relações</text>
            </g>
          </g>
        )}
      </svg>

      {/* Dra. Helena comenta em medalhão */}
      <HelenaInset frame={f} from={S('c3_02')} to={E('c3_02')} side="left" cx={250} cy={250} r={170} />
      <HelenaInset frame={f} from={S('c3_04')} to={E('c3_04')} side="left" cx={250} cy={250} r={170} />
      <HelenaInset frame={f} from={S('c3_07')} to={E('c3_09')} side="right" cx={1745} cy={560} r={140} />
      <HelenaInset frame={f} from={S('c3_10')} to={E('c3_10')} side="right" cx={1700} cy={250} r={170} />
      <ChapterTag text="CAPÍTULO 3 · TRANSTORNO DE PERSONALIDADE HISTRIÔNICA" opacity={ramp(f, A + 80, 20)} />
    </AbsoluteFill>
  );
};
