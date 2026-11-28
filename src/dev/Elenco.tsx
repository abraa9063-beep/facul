import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { animPose } from '../characters/arms';
import { POSE, Pose } from '../characters/types';
import { EXPR } from '../characters/parts';
import { Valentina } from '../characters/Valentina';
import { Julio } from '../characters/Julio';
import { Camila } from '../characters/Camila';
import { Rui } from '../characters/Rui';
import { Helena, Lucia, Bento, Bia, Nero } from '../characters/Cast2';
import { mouthOpen, startOf } from '../lib/anim';

/** Folha de elenco para revisão: todos os personagens, poses em sequência, gestos de fala reais. */
const SEQ: (keyof typeof POSE)[] = ['idle', 'storyOpen', 'storyBig', 'diva', 'point', 'chest', 'think', 'shrug', 'crossed', 'welcome', 'cheer', 'hug'];
export const Elenco: React.FC = () => {
  const f = useCurrentFrame();
  const keys = SEQ.map((n, i) => [i * 40, POSE[n]] as [number, Pose]);
  const pose = animPose(f, keys);
  const t0 = startOf('c2_02'); // fala real da Helena para testar gestos
  const cast = [
    { C: Valentina, x: 170, s: 'valentina' }, { C: Julio, x: 370, s: 'julio' }, { C: Camila, x: 560, s: 'camila' },
    { C: Rui, x: 760, s: 'rui' }, { C: Helena, x: 970, s: 'helena' }, { C: Lucia, x: 1180, s: 'lucia' },
    { C: Bento, x: 1390, s: 'bento' }, { C: Bia, x: 1580, s: 'bia' }, { C: Nero, x: 1770, s: 'nero' },
  ];
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#2A1036, #12051A)' }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {cast.map(({ C: Ch, x, s }, i) => (
          <g key={s} transform={`translate(${x} 1000) scale(0.62)`}>
            <Ch id={`el${i}`} frame={f + t0} pose={pose} expr={EXPR.happy} talk={mouthOpen(f + t0, 'helena')} gesture={1} speaker="helena" seed={i + 1} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
