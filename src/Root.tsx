import React from 'react';
import { Composition } from 'remotion';
import { TL } from './lib/anim';
import { ChapterPreview, Filme } from './Film';
import { Elenco } from './dev/Elenco';

/**
 * Composições do filme "Por trás dos holofotes".
 * - "Filme": o vídeo completo.
 * - "Cap1" … "Cap7": cada capítulo isolado (para revisar e renderizar por partes).
 * Todos os tempos vêm de src/data/timeline.json (gerado por scripts/gerar_vozes.py).
 */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Filme" component={Filme} durationInFrames={TL.totalFrames} fps={30} width={1920} height={1080} />
    {(TL.chapters ?? []).map((c, i) => (
      <Composition
        key={c.id}
        id={`Cap${i + 1}`}
        component={ChapterPreview}
        defaultProps={{ id: c.id }}
        durationInFrames={c.end - c.start}
        fps={30}
        width={1920}
        height={1080}
      />
    ))}
    {/* revisão: elenco completo com poses e gestos */}
    <Composition id="Elenco" component={Elenco} durationInFrames={480} fps={30} width={1920} height={1080} />
  </>
);
