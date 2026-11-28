import React from 'react';
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { TL, Chapter } from './lib/anim';
import { C, serif, serifItalic, sans } from './theme';
import { Subtitles } from './components/Subtitles';
import { Cap1 } from './chapters/Cap1';
import { Cap2 } from './chapters/Cap2';
import { Cap3 } from './chapters/Cap3';
import { Cap4 } from './chapters/Cap4';
import { Cap5 } from './chapters/Cap5';
import { Cap6 } from './chapters/Cap6';
import { Cap7 } from './chapters/Cap7';

const CHAPTERS: Record<string, React.FC> = { c1: Cap1, c2: Cap2, c3: Cap3, c4: Cap4, c5: Cap5, c6: Cap6, c7: Cap7 };
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

/** Vinheta de abertura de capítulo (sobre os primeiros ~2,5 s de cada capítulo). */
const ChapterCard: React.FC<{ ch: Chapter; frame: number }> = ({ ch, frame }) => {
  const n = Number(ch.id.slice(1));
  const t = frame - ch.start;
  if (n === 1 || t > 90) return null;
  const op = interpolate(t, [0, 8, 62, 84], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rise = interpolate(t, [0, 30], [24, 0], { extrapolateRight: 'clamp' });
  const line = interpolate(t, [6, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill
      style={{
        opacity: op,
        background: 'radial-gradient(ellipse at center, #3A1446 0%, #1A0820 60%, #0E0312 100%)',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', transform: `translateY(${rise}px)` }}>
        <div style={{ fontFamily: sans, color: C.goldLight, letterSpacing: 16, fontSize: 26 }}>CAPÍTULO {ROMAN[n]}</div>
        <div style={{ width: 520 * line, height: 2, margin: '28px auto', background: 'linear-gradient(90deg, transparent, #C9A15A, transparent)' }} />
        <div style={{ fontFamily: serif, fontSize: 84, fontWeight: 600, color: C.cream, lineHeight: 1.1, maxWidth: 1500 }}>{ch.titulo}</div>
        <div style={{ fontFamily: serifItalic, fontSize: 30, color: C.roseLight, marginTop: 26, opacity: 0.85 }}>Por trás dos holofotes</div>
      </div>
    </AbsoluteFill>
  );
};

const Placeholder: React.FC<{ ch: Chapter }> = ({ ch }) => (
  <AbsoluteFill style={{ background: C.purpleDeep, alignItems: 'center', justifyContent: 'center', color: C.cream, fontFamily: serif, fontSize: 60 }}>
    {ch.titulo}
  </AbsoluteFill>
);

/** O filme completo: todas as falas, trilha, capítulos, vinhetas e legendas. */
export const Filme: React.FC = () => {
  const f = useCurrentFrame();
  const chs = TL.chapters ?? [{ id: 'c1', titulo: 'Abertura', start: 0, end: TL.totalFrames }];
  const ch = chs.find((c) => f >= c.start && f < c.end) ?? chs[chs.length - 1];
  const Comp = CHAPTERS[ch.id];
  return (
    <AbsoluteFill style={{ backgroundColor: C.purpleDeep }}>
      {TL.lines.map((l) => (
        <Sequence key={l.id} from={l.startFrame} durationInFrames={l.env.length + 6} layout="none">
          <Html5Audio src={staticFile(`audio/${l.id}.mp3`)} />
        </Sequence>
      ))}
      <Html5Audio
        src={staticFile('audio/ambiente.mp3')}
        loop
        volume={(fr) => interpolate(fr, [0, 30, TL.totalFrames - 60, TL.totalFrames], [0, 0.2, 0.2, 0], { extrapolateRight: 'clamp' })}
      />
      {Comp ? <Comp /> : <Placeholder ch={ch} />}
      <ChapterCard ch={ch} frame={f} />
      <Subtitles frame={f} />
    </AbsoluteFill>
  );
};

/** Prévia de um capítulo isolado: desloca o tempo do filme para começar no capítulo. */
export const ChapterPreview: React.FC<{ id: string }> = ({ id }) => {
  const ch = (TL.chapters ?? []).find((c) => c.id === id);
  return (
    <Sequence from={-(ch?.start ?? 0)} layout="none">
      <Filme />
    </Sequence>
  );
};
