# Por trás dos holofotes — Transtorno de Personalidade Histriônica

Filme educativo animado em **Remotion + React + TypeScript** (1920x1080, 30 fps, cerca de 14 min).
Sete capítulos com personagens SVG, gestos e braços realistas, câmera com paralaxe, legendas sincronizadas e vozes-guia.

## Gerar o vídeo

Pré-requisitos: Node 18+, Python 3.10+, ffmpeg no PATH e internet (para as vozes-guia).

```powershell
npm install
pip install edge-tts
python scripts/gerar_vozes.py
npx remotion studio
npx remotion render Filme out/filme.mp4
```

- Composições: **Filme** (completo) e **Cap1** … **Cap7** (cada capítulo isolado).
- Um capítulo só, por exemplo: `npx remotion render Cap4 out/cap4.mp4`.
- Pouca RAM: acrescente `--concurrency=2`.

## Trocar as vozes-guia pela narração de vocês

1. Abra `gravacoes/LISTA_DE_GRAVACAO.txt`: são 86 falas numeradas (c1_01, c2_05…), com quem fala e o texto.
2. Grave uma fala por arquivo e salve em `gravacoes/` com o nome da fala (`c2_05.mp3`, `.wav` ou `.m4a`).
3. Rode `python scripts/gerar_vozes.py`. Ele:
   - usa a gravação no lugar da voz-guia daquela fala (as que faltarem continuam com a guia);
   - mede a duração real e reposiciona todas as cenas, entradas e textos;
   - recalcula a boca dos personagens a partir do volume da gravação.
4. Renderize de novo.

Para o tempo de cada palavra (legendas palavra a palavra e gestos) ficar mais preciso nas gravações, instale o Whisper local: `pip install faster-whisper`. Sem ele, o tempo é estimado pelo tamanho das palavras.

## Estrutura
```
scripts/roteiro_completo.json   roteiro (falas, vozes, pausas, capítulos, créditos)
scripts/gerar_vozes.py          vozes-guia ou gravações → src/data/timeline.json
src/Film.tsx                    filme completo: áudio, capítulos, vinhetas e legendas
src/chapters/Cap1..Cap7.tsx     coreografia de cada capítulo (planos, poses, expressões)
src/characters/arms.tsx         braços: molas, ação sobreposta, gestos nas palavras e mãos
src/characters/*.tsx            Valentina, Júlio, Camila, Rui, Dra. Helena, Lúcia, Bento, Bia, Nero, Caio
src/scene/                      salão de festa, consultório, sala de reunião, casa, palco
src/kit/                        câmera por planos, inserto da Dra. Helena, gráficos animados
```

## Referências
- American Psychiatric Association. *DSM-5-TR*. 2022.
- Organização Mundial da Saúde. *CID-10*, F60.4.
- Organização Mundial da Saúde. *CID-11*.
- Novais F., Araújo A., Godinho P. Historical roots of histrionic personality disorder. *Frontiers in Psychology*, 2015. DOI: 10.3389/fpsyg.2015.01463.
- Manual MSD — Transtorno de personalidade histriônica.
- StatPearls — Histrionic Personality Disorder.

> Conteúdo educativo, com personagens e situações fictícios. Não substitui avaliação profissional.
