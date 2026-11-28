import React from 'react';
import { interpolate, spring } from 'remotion';
import { C, serif, serifItalic, sans } from '../theme';
import { FPS, wobble } from '../lib/anim';
import { ramp } from './index';

/* Todos os gráficos são desenhados em coordenadas de tela (1920x1080) dentro de um <svg>. */

export const GfxDefs: React.FC = () => (
  <defs>
    <linearGradient id="g-gold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#F1D89B" />
      <stop offset="0.5" stopColor="#C9A15A" />
      <stop offset="1" stopColor="#8E6A2C" />
    </linearGradient>
    <radialGradient id="g-glass" cx="0.4" cy="0.3" r="0.9">
      <stop offset="0" stopColor="#4A2160" stopOpacity="0.92" />
      <stop offset="1" stopColor="#1A0822" stopOpacity="0.92" />
    </radialGradient>
    <linearGradient id="g-page" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#FBF3E6" />
      <stop offset="1" stopColor="#EADBC2" />
    </linearGradient>
    <filter id="g-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000" floodOpacity="0.45" />
    </filter>
  </defs>
);

/** Entrada com mola (escala 0→1 com leve passagem do ponto). */
export const pop = (f: number, at: number) => spring({ frame: f - at, fps: FPS, config: { damping: 12, stiffness: 140, mass: 0.7 } });

/** Livro de classificação que flutua e abre. */
export const Book: React.FC<{
  frame: number; at: number; x: number; y: number; s?: number; color: string; title: string; sub: string; open?: number; page?: React.ReactNode; out?: number;
}> = ({ frame, at, x, y, s = 1, color, title, sub, open = 0, page, out }) => {
  const p = pop(frame, at) * (out ? 1 - ramp(frame, out, 14) : 1);
  if (p <= 0.01) return null;
  const fl = wobble(frame, x, 1.2) * 6;
  const o = Math.max(0, Math.min(1, open));
  return (
    <g transform={`translate(${x} ${y + fl}) scale(${s * p}) rotate(${(1 - o) * -4})`} filter="url(#g-shadow)">
      {o > 0.02 && (
        <g>
          {/* páginas abertas */}
          <path d={`M 0 -190 L ${-300 * o} -196 L ${-300 * o} 196 L 0 190 Z`} fill="url(#g-page)" />
          <path d="M 0 -190 L 300 -196 L 300 196 L 0 190 Z" fill="url(#g-page)" opacity={o} />
          <line x1={0} y1={-190} x2={0} y2={190} stroke="#C9B08A" strokeWidth={3} />
          <g opacity={ramp(o * 30, 18, 10)}>{page}</g>
        </g>
      )}
      {/* capa (gira para a esquerda ao abrir) */}
      <g transform={`scale(${1 - o * 2} 1)`} opacity={o > 0.5 ? 0 : 1}>
        <rect x={0} y={-200} width={300} height={400} rx={10} fill={color} />
        <rect x={0} y={-200} width={26} height={400} fill="rgba(0,0,0,0.25)" />
        <rect x={40} y={-170} width={230} height={340} rx={6} fill="none" stroke="url(#g-gold)" strokeWidth={4} />
        <text x={155} y={-40} textAnchor="middle" fontFamily={serif} fontSize={60} fontWeight={700} fill="#F1D89B">
          {title}
        </text>
        <line x1={90} y1={-10} x2={220} y2={-10} stroke="#C9A15A" strokeWidth={2} />
        <text x={155} y={30} textAnchor="middle" fontFamily={sans} fontSize={22} letterSpacing={3} fill="#F5E9D8">
          {sub}
        </text>
      </g>
    </g>
  );
};

/** Página do F60 com destaque no F60.4. */
export const PageF60: React.FC<{ frame: number; hi: number }> = ({ frame, hi }) => {
  const items = ['F60.0 Paranoide', 'F60.1 Esquizoide', 'F60.2 Dissocial', 'F60.3 Emocionalmente instável', 'F60.4 Histriônica', 'F60.5 Anancástica', 'F60.6 Ansiosa', 'F60.7 Dependente'];
  const h = ramp(frame, hi, 12);
  return (
    <g>
      <text x={-150} y={-150} textAnchor="middle" fontFamily={serif} fontSize={22} fill="#6E1630">CAPÍTULO V</text>
      <text x={-150} y={-118} textAnchor="middle" fontFamily={sans} fontSize={15} fill="#5A3A2A">Transtornos mentais e</text>
      <text x={-150} y={-98} textAnchor="middle" fontFamily={sans} fontSize={15} fill="#5A3A2A">comportamentais</text>
      <text x={-150} y={-40} textAnchor="middle" fontFamily={serif} fontSize={26} fill="#6E1630">F60</text>
      <text x={-150} y={-14} textAnchor="middle" fontFamily={sans} fontSize={14} fill="#5A3A2A">Transtornos específicos</text>
      <text x={-150} y={6} textAnchor="middle" fontFamily={sans} fontSize={14} fill="#5A3A2A">da personalidade</text>
      {items.map((t, i) => {
        const isH = i === 4;
        return (
          <g key={t} transform={`translate(30 ${-150 + i * 40})`}>
            {isH && <rect x={-10} y={-24} width={262} height={34} rx={6} fill="#F6C3CF" opacity={h} />}
            <text x={0} y={0} fontFamily={sans} fontSize={isH ? 19 : 17} fontWeight={isH ? 700 : 400} fill={isH ? '#6E1630' : '#5A3A2A'}>
              {t}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Espectro de traços (tímida ↔ expansiva). */
export const Spectrum: React.FC<{ frame: number; at: number; x: number; y: number; w?: number; left: string; right: string; marker: number; out?: number }> = ({
  frame, at, x, y, w = 700, left, right, marker, out,
}) => {
  const a = ramp(frame, at, 16) * (out ? 1 - ramp(frame, out, 12) : 1);
  if (a <= 0) return null;
  const mx = -w / 2 + w * marker;
  return (
    <g transform={`translate(${x} ${y})`} opacity={a}>
      <line x1={-w / 2} y1={0} x2={-w / 2 + w * a} y2={0} stroke="#C9A15A" strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={-w / 2 + (w * i) / 8} cy={0} r={4} fill="#C9A15A" />
      ))}
      <text x={-w / 2} y={56} fontFamily={serifItalic} fontSize={38} fill={C.cream}>{left}</text>
      <text x={w / 2} y={56} textAnchor="end" fontFamily={serifItalic} fontSize={38} fill={C.cream}>{right}</text>
      <g transform={`translate(${mx} 0)`}>
        <circle r={20} fill="#F6C3CF" stroke="#fff" strokeWidth={3} />
        <circle r={36} fill="none" stroke="#F6C3CF" strokeWidth={2} opacity={0.5 + Math.sin(frame * 0.15) * 0.3} />
      </g>
    </g>
  );
};

/** Linha da vida: infância → adolescência → vida adulta, com o padrão surgindo. */
export const LifeLine: React.FC<{ frame: number; at: number; x: number; y: number; mark: number; out?: number }> = ({ frame, at, x, y, mark, out }) => {
  const a = ramp(frame, at, 18) * (out ? 1 - ramp(frame, out, 12) : 1);
  if (a <= 0) return null;
  const labels = ['infância', 'adolescência', 'vida adulta'];
  const m = ramp(frame, mark, 30);
  return (
    <g transform={`translate(${x} ${y})`} opacity={a}>
      <line x1={-380} y1={0} x2={-380 + 780 * a} y2={0} stroke="#C9A15A" strokeWidth={4} />
      <path d={`M ${400 * a + 8} 0 l -18 -10 l 0 20 z`} fill="#C9A15A" />
      {labels.map((l, i) => (
        <g key={l} transform={`translate(${-300 + i * 300} 0)`}>
          <circle r={9} fill="#C9A15A" />
          <text y={48} textAnchor="middle" fontFamily={sans} fontSize={26} letterSpacing={2} fill={C.cream}>{l}</text>
        </g>
      ))}
      {/* faixa do padrão persistente a partir da adolescência */}
      <rect x={-20} y={-34} width={420 * m} height={18} rx={9} fill="#9A2F4E" />
      <text x={-20} y={-48} fontFamily={serifItalic} fontSize={26} fill="#F6C3CF" opacity={m}>padrão persistente</text>
    </g>
  );
};

/** Caixas (categorias) — algumas balançam: "nem todo mundo se encaixa". */
export const Boxes: React.FC<{ frame: number; at: number; x: number; y: number; labels: string[]; jiggle?: number; out?: number }> = ({ frame, at, x, y, labels, jiggle = 0, out }) => {
  const outA = out ? 1 - ramp(frame, out, 14) : 1;
  return (
    <g transform={`translate(${x} ${y})`} opacity={outA}>
      {labels.map((l, i) => {
        const p = pop(frame, at + i * 6);
        const j = jiggle > 0 && i === 1 ? Math.sin(frame * 0.9) * 6 * ramp(frame, jiggle, 6) : 0;
        return (
          <g key={l} transform={`translate(${(i - (labels.length - 1) / 2) * 230} ${j}) scale(${p}) rotate(${j * 0.6})`}>
            <path d="M -90 -60 L 0 -100 L 90 -60 L 0 -20 Z" fill="#8E6A2C" />
            <path d="M -90 -60 L 0 -20 L 0 90 L -90 50 Z" fill="#C9A15A" />
            <path d="M 90 -60 L 0 -20 L 0 90 L 90 50 Z" fill="#A9813E" />
            <text x={0} y={140} textAnchor="middle" fontFamily={sans} fontSize={22} letterSpacing={2} fill={C.cream}>{l}</text>
          </g>
        );
      })}
    </g>
  );
};

/** CID-11: barra de gravidade + domínios de traços (abordagem dimensional). */
export const Dimensional: React.FC<{ frame: number; at: number; x: number; y: number; level: number; traitsAt: number; out?: number }> = ({ frame, at, x, y, level, traitsAt, out }) => {
  const a = ramp(frame, at, 16) * (out ? 1 - ramp(frame, out, 14) : 1);
  if (a <= 0) return null;
  const traits = ['Afetividade negativa', 'Distanciamento', 'Dissocialidade', 'Desinibição', 'Anancastia'];
  const vals = [0.7, 0.25, 0.3, 0.6, 0.2];
  return (
    <g transform={`translate(${x} ${y})`} opacity={a}>
      <text x={0} y={-150} textAnchor="middle" fontFamily={serif} fontSize={40} fill={C.goldLight}>CID-11</text>
      <defs>
        <linearGradient id="g-sev" x1="0" x2="1">
          <stop offset="0" stopColor="#F6C3CF" />
          <stop offset="0.5" stopColor="#C2416A" />
          <stop offset="1" stopColor="#5A1028" />
        </linearGradient>
      </defs>
      <rect x={-320} y={-110} width={640} height={30} rx={15} fill="url(#g-sev)" />
      {['leve', 'moderado', 'grave'].map((t, i) => (
        <text key={t} x={-260 + i * 260} y={-50} textAnchor="middle" fontFamily={sans} fontSize={22} letterSpacing={2} fill={C.cream}>{t}</text>
      ))}
      <path d={`M ${-320 + 640 * level * ramp(frame, at + 10, 30)} -122 l -12 -18 l 24 0 z`} fill="#fff" />
      {traits.map((t, i) => {
        const p = ramp(frame, traitsAt + i * 6, 12);
        return (
          <g key={t} transform={`translate(-320 ${10 + i * 52})`} opacity={p}>
            <text x={0} y={8} fontFamily={sans} fontSize={22} fill={C.cream}>{t}</text>
            <rect x={300} y={-8} width={340} height={14} rx={7} fill="rgba(255,255,255,0.12)" />
            <rect x={300} y={-8} width={340 * vals[i] * p} height={14} rx={7} fill="#C9A15A" />
          </g>
        );
      })}
    </g>
  );
};

/** Linha do tempo histórica com marcos. */
export const Timeline: React.FC<{ frame: number; at: number; x: number; y: number; items: { year: string; label: string; at: number; sub?: string }[]; w?: number; out?: number }> = ({
  frame, at, x, y, items, w = 1400, out,
}) => {
  const a = ramp(frame, at, 20) * (out ? 1 - ramp(frame, out, 14) : 1);
  if (a <= 0) return null;
  return (
    <g transform={`translate(${x} ${y})`} opacity={a}>
      <line x1={-w / 2} y1={0} x2={-w / 2 + w * a} y2={0} stroke="#C9A15A" strokeWidth={5} />
      {items.map((it, i) => {
        const p = pop(frame, it.at);
        const ix = -w / 2 + (w * (i + 0.5)) / items.length;
        return (
          <g key={it.year} transform={`translate(${ix} 0)`}>
            <circle r={14 * Math.min(1, p)} fill="#C9A15A" />
            <circle r={26} fill="none" stroke="#C9A15A" strokeWidth={2} opacity={0.5 * Math.min(1, p)} />
            <g transform={`translate(0 ${-40}) scale(${Math.min(1.05, p)})`}>
              <text y={-30} textAnchor="middle" fontFamily={serif} fontSize={58} fontWeight={700} fill={C.goldLight}>{it.year}</text>
            </g>
            <g opacity={ramp(frame, it.at + 8, 12)}>
              <text y={58} textAnchor="middle" fontFamily={serifItalic} fontSize={34} fill={C.cream}>{it.label}</text>
              {it.sub && <text y={98} textAnchor="middle" fontFamily={sans} fontSize={22} letterSpacing={2} fill="#F6C3CF">{it.sub}</text>}
            </g>
          </g>
        );
      })}
    </g>
  );
};

/** Cartão de característica (número grande + título + ilustração). */
export const TraitCard: React.FC<{ frame: number; at: number; x: number; y: number; n: string; title: string; icon: React.ReactNode; dim?: number; out?: number; s?: number }> = ({
  frame, at, x, y, n, title, icon, dim = 0, out, s = 1,
}) => {
  const p = pop(frame, at) * (out ? 1 - ramp(frame, out, 14) : 1);
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y + wobble(frame, x, 1) * 5}) scale(${p * s})`} opacity={1 - dim * 0.55} filter="url(#g-shadow)">
      <rect x={-180} y={-230} width={360} height={460} rx={26} fill="url(#g-glass)" stroke="url(#g-gold)" strokeWidth={4} />
      <text x={0} y={-150} textAnchor="middle" fontFamily={serif} fontSize={84} fontWeight={700} fill={C.goldLight}>{n}</text>
      <g transform="translate(0 -10)">{icon}</g>
      {title.split('\n').map((t, i) => (
        <text key={i} x={0} y={140 + i * 40} textAnchor="middle" fontFamily={serifItalic} fontSize={32} fill={C.cream}>{t}</text>
      ))}
    </g>
  );
};

/** Diagrama de Venn de três círculos. */
export const Venn3: React.FC<{ frame: number; at: number; x: number; y: number; labels: [string, string, string]; colors?: [string, string, string]; r?: number; out?: number; children?: React.ReactNode }> = ({
  frame, at, x, y, labels, colors = ['#E58FA6', '#9A7AD0', '#4FA0A0'], r = 190, out, children,
}) => {
  const a = out ? 1 - ramp(frame, out, 14) : 1;
  const pos = [
    [-r * 0.62, -r * 0.35],
    [r * 0.62, -r * 0.35],
    [0, r * 0.62],
  ];
  return (
    <g transform={`translate(${x} ${y})`} opacity={a}>
      {pos.map(([cx, cy], i) => {
        const p = pop(frame, at + i * 8);
        const sp = interpolate(p, [0, 1], [1.6, 1]);
        return (
          <g key={i}>
            <circle cx={cx * sp} cy={cy * sp} r={r * Math.min(1, p)} fill={colors[i]} opacity={0.32} style={{ mixBlendMode: 'screen' }} />
            <circle cx={cx * sp} cy={cy * sp} r={r * Math.min(1, p)} fill="none" stroke={colors[i]} strokeWidth={3} />
            <text x={[-r * 1.15, r * 1.15, 0][i]} y={[-r * 1.32, -r * 1.32, r * 1.78][i]} textAnchor="middle" fontFamily={serif} fontSize={40} fill={C.cream} opacity={ramp(frame, at + i * 8 + 10, 10)}>
              {labels[i]}
            </text>
          </g>
        );
      })}
      {children}
    </g>
  );
};

/** Iceberg: comportamento visível x significado escondido. */
export const Iceberg: React.FC<{ frame: number; at: number; x: number; y: number; top: string; bottom: string; out?: number }> = ({ frame, at, x, y, top, bottom, out }) => {
  const a = ramp(frame, at, 18) * (out ? 1 - ramp(frame, out, 14) : 1);
  if (a <= 0) return null;
  const rise = (1 - a) * 80;
  const deep = ramp(frame, at + 40, 30);
  return (
    <g transform={`translate(${x} ${y + rise})`} opacity={a}>
      <rect x={-460} y={0} width={920} height={360} fill="#1E2A5A" opacity={0.45} />
      <path d="M -460 0 Q -230 -12 0 0 T 460 0" stroke="#9FD8F0" strokeWidth={3} fill="none" opacity={0.7} />
      <path d="M -90 0 L -30 -140 L 20 -110 L 80 -170 L 130 0 Z" fill="#EAF4FA" />
      <path d="M -260 0 L 300 0 L 200 300 L -160 330 Z" fill="#9FC8E0" opacity={0.35 + deep * 0.35} />
      <text x={20} y={-190} textAnchor="middle" fontFamily={serifItalic} fontSize={36} fill={C.cream}>{top}</text>
      <text x={20} y={170} textAnchor="middle" fontFamily={serifItalic} fontSize={36} fill="#F6C3CF" opacity={deep}>{bottom}</text>
    </g>
  );
};

/** Lista de verificação com itens surgindo. */
export const Checklist: React.FC<{ frame: number; x: number; y: number; items: { text: string; at: number; ok?: boolean }[]; out?: number }> = ({ frame, x, y, items, out }) => {
  const outA = out ? 1 - ramp(frame, out, 14) : 1;
  return (
    <g transform={`translate(${x} ${y})`} opacity={outA}>
      {items.map((it, i) => {
        const p = ramp(frame, it.at, 12);
        const ok = it.ok ?? true;
        return (
          <g key={it.text} transform={`translate(${(1 - p) * -30} ${i * 74})`} opacity={p}>
            <circle cx={0} cy={-12} r={22} fill={ok ? '#C9A15A' : '#9A2F4E'} />
            {ok ? (
              <path d="M -10 -12 l 7 8 l 14 -16" stroke="#1B0A14" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M -9 -21 l 18 18 M 9 -21 l -18 18" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
            )}
            <text x={42} y={0} fontFamily={serifItalic} fontSize={38} fill={C.cream}>{it.text}</text>
          </g>
        );
      })}
    </g>
  );
};

/** Balão de pensamento (TCC): texto que pode ser riscado e reescrito. */
export const Thought: React.FC<{ frame: number; at: number; x: number; y: number; text: string; strike?: number; reframe?: string; reframeAt?: number; out?: number }> = ({
  frame, at, x, y, text, strike, reframe, reframeAt, out,
}) => {
  const p = pop(frame, at) * (out ? 1 - ramp(frame, out, 14) : 1);
  if (p <= 0.01) return null;
  const st = strike ? ramp(frame, strike, 16) : 0;
  const rf = reframeAt ? ramp(frame, reframeAt, 16) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} filter="url(#g-shadow)">
      <circle cx={-250} cy={170} r={14} fill="#F5E9D8" />
      <circle cx={-210} cy={130} r={22} fill="#F5E9D8" />
      <path d="M -330 -10 Q -360 -110 -240 -120 Q -200 -190 -60 -170 Q 40 -230 160 -170 Q 300 -180 320 -80 Q 380 10 290 60 Q 260 130 120 110 Q 0 160 -120 110 Q -300 130 -330 -10 Z" fill="#F5E9D8" />
      <text x={0} y={-40} textAnchor="middle" fontFamily={serifItalic} fontSize={31} fill="#5A1028">“{text}”</text>
      {st > 0 && <line x1={-270} y1={-52} x2={-270 + 540 * st} y2={-52} stroke="#C2416A" strokeWidth={5} strokeLinecap="round" />}
      {reframe && <text x={0} y={40} textAnchor="middle" fontFamily={serifItalic} fontSize={31} fill="#4A2160" opacity={rf}>{reframe}</text>}
    </g>
  );
};

/** Frasco de comprimidos: o núcleo do transtorno x condições associadas. */
export const PillBottle: React.FC<{ frame: number; at: number; x: number; y: number; coreAt: number; assocAt: number; out?: number }> = ({ frame, at, x, y, coreAt, assocAt, out }) => {
  const p = pop(frame, at) * (out ? 1 - ramp(frame, out, 14) : 1);
  if (p <= 0.01) return null;
  const core = ramp(frame, coreAt, 14);
  const assoc = ramp(frame, assocAt, 14);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <g filter="url(#g-shadow)">
        <rect x={-70} y={-120} width={140} height={200} rx={20} fill="#E8A86A" opacity={0.9} />
        <rect x={-80} y={-160} width={160} height={50} rx={10} fill="#F5E9D8" />
        <rect x={-60} y={-60} width={120} height={80} rx={6} fill="#F5E9D8" />
        <path d="M -40 -30 h 80 M -40 -10 h 60" stroke="#8E6A2C" strokeWidth={5} />
      </g>
      {/* núcleo do transtorno: o comprimido não alcança */}
      <g transform="translate(-330 -20)" opacity={core}>
        <circle r={86} fill="none" stroke="#C9A15A" strokeWidth={3} strokeDasharray="8 8" />
        <circle r={46} fill="#9A2F4E" />
        <text y={10} textAnchor="middle" fontFamily={sans} fontSize={20} fill="#fff">núcleo</text>
        <path d="M 96 -10 l 40 0" stroke="#C2416A" strokeWidth={4} />
        <path d="M 110 -26 l 28 32 M 138 -26 l -28 32" stroke="#C2416A" strokeWidth={5} strokeLinecap="round" />
        <text y={130} textAnchor="middle" fontFamily={serifItalic} fontSize={30} fill={C.cream}>sem remédio comprovado</text>
      </g>
      {/* condições associadas: podem ser tratadas */}
      <g transform="translate(330 -20)" opacity={assoc}>
        <circle cx={-40} cy={-30} r={52} fill="#4A2160" stroke="#C9A15A" strokeWidth={3} />
        <circle cx={40} cy={30} r={52} fill="#4A2160" stroke="#C9A15A" strokeWidth={3} />
        <text x={-40} y={-24} textAnchor="middle" fontFamily={sans} fontSize={18} fill="#fff">depressão</text>
        <text x={40} y={36} textAnchor="middle" fontFamily={sans} fontSize={18} fill="#fff">ansiedade</text>
        <path d="M -136 -10 l -40 0" stroke="#C9A15A" strokeWidth={4} />
        <path d="M -176 -10 l 12 -10 M -176 -10 l 12 10" stroke="#C9A15A" strokeWidth={4} />
        <text y={130} textAnchor="middle" fontFamily={serifItalic} fontSize={30} fill={C.cream}>condições associadas</text>
      </g>
    </g>
  );
};

/** Ícones das quatro frentes do tratamento. */
export const FrontIcon: React.FC<{ kind: 'mirror' | 'wave' | 'heart' | 'link' }> = ({ kind }) => {
  if (kind === 'mirror')
    return (
      <g stroke="#E8CC8E" strokeWidth={5} fill="none">
        <ellipse cx={0} cy={-6} rx={44} ry={58} fill="rgba(232,204,142,0.15)" />
        <path d="M -20 -30 l 16 -16" stroke="#fff" />
        <path d="M 0 52 l 0 28 M -26 82 l 52 0" />
      </g>
    );
  if (kind === 'wave')
    return (
      <g stroke="#E8CC8E" strokeWidth={5} fill="none" strokeLinecap="round">
        <path d="M -60 -20 q 15 -30 30 0 t 30 0 t 30 0 t 30 0" />
        <path d="M -60 20 q 15 -12 30 0 t 30 0 t 30 0 t 30 0" opacity={0.7} />
        <path d="M -60 52 l 120 0" opacity={0.5} />
      </g>
    );
  if (kind === 'heart')
    return <path d="M 0 50 C -80 0 -60 -60 -20 -60 C 0 -60 0 -40 0 -36 C 0 -40 0 -60 20 -60 C 60 -60 80 0 0 50 Z" fill="rgba(232,204,142,0.25)" stroke="#E8CC8E" strokeWidth={5} />;
  return (
    <g stroke="#E8CC8E" strokeWidth={6} fill="none">
      <rect x={-62} y={-22} width={70} height={44} rx={22} transform="rotate(-20)" />
      <rect x={-8} y={-22} width={70} height={44} rx={22} transform="rotate(-20)" />
    </g>
  );
};

/** Tela de conversa no celular (mensagens surgindo). */
export const PhoneChat: React.FC<{ frame: number; x: number; y: number; s?: number; msgs: { text: string; at: number; mine?: boolean; kind?: 'audio' | 'photo' | 'text' }[]; seenAt?: number; contact: string }> = ({
  frame, x, y, s = 1, msgs, contact,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#g-shadow)">
    <rect x={-230} y={-440} width={460} height={880} rx={50} fill="#1B0A14" />
    <rect x={-210} y={-410} width={420} height={820} rx={34} fill="#2A1036" />
    <rect x={-210} y={-410} width={420} height={90} rx={34} fill="#3E1A4E" />
    <circle cx={-150} cy={-366} r={26} fill="#D9A15C" />
    <text x={-110} y={-370} fontFamily={sans} fontSize={26} fill={C.cream}>{contact}</text>
    <text x={-110} y={-342} fontFamily={sans} fontSize={17} fill="#B8A8C8">visto por último ontem</text>
    {msgs.map((m, i) => {
      const p = pop(frame, m.at);
      if (p <= 0.01) return null;
      const yy = -270 + i * 150;
      const mx = m.mine ? 190 : -190;
      return (
        <g key={i} transform={`translate(${mx} ${yy}) scale(${Math.min(1, p)})`}>
          <g transform={`translate(${m.mine ? -330 : 0} 0)`}>
            <rect x={0} y={0} width={330} height={m.kind === 'photo' ? 130 : 96} rx={22} fill={m.mine ? '#9A2F4E' : '#4A2A5E'} />
            {m.kind === 'audio' && (
              <g transform="translate(30 48)">
                <path d="M 0 -14 l 22 14 l -22 14 z" fill="#F5E9D8" />
                {Array.from({ length: 20 }).map((_, k) => (
                  <rect key={k} x={40 + k * 12} y={-4 - Math.abs(Math.sin(k * 1.7)) * 14} width={6} height={8 + Math.abs(Math.sin(k * 1.7)) * 28} rx={3} fill="#F6C3CF" />
                ))}
              </g>
            )}
            {m.kind === 'photo' && (
              <g>
                <rect x={14} y={14} width={150} height={102} rx={12} fill="#F4AFC0" />
                <circle cx={89} cy={56} r={22} fill="#F5E9D8" />
                <text x={180} y={74} fontFamily={sans} fontSize={22} fill="#F5E9D8">♡ 0 curtidas</text>
              </g>
            )}
            {(m.kind ?? 'text') === 'text' && (
              <foreignObject x={16} y={10} width={300} height={80}>
                <div style={{ fontFamily: sans, fontSize: 24, color: '#F5E9D8', lineHeight: 1.25 }}>{m.text}</div>
              </foreignObject>
            )}
            <text x={300} y={m.kind === 'photo' ? 122 : 88} textAnchor="end" fontFamily={sans} fontSize={15} fill="rgba(245,233,216,0.6)">
              {m.mine ? '✓✓' : ''}
            </text>
          </g>
        </g>
      );
    })}
  </g>
);

/** Medidor de autoestima ligado aos holofotes (cap. 3). */
export const ValueMeter: React.FC<{ frame: number; x: number; y: number; level: number; label?: string; a?: number }> = ({ frame, x, y, level, label = 'sentir-se valorizada', a = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={a}>
    <path d="M 0 60 C -90 0 -70 -70 -24 -70 C 0 -70 0 -46 0 -42 C 0 -46 0 -70 24 -70 C 70 -70 90 0 0 60 Z" fill="none" stroke="#E8CC8E" strokeWidth={5} />
    <clipPath id="vm-clip">
      <path d="M 0 60 C -90 0 -70 -70 -24 -70 C 0 -70 0 -46 0 -42 C 0 -46 0 -70 24 -70 C 70 -70 90 0 0 60 Z" />
    </clipPath>
    <rect x={-90} y={60 - 130 * level} width={180} height={140} fill="#C2416A" clipPath="url(#vm-clip)" opacity={0.85 + Math.sin(frame * 0.2) * 0.1} />
    <text y={110} textAnchor="middle" fontFamily={serifItalic} fontSize={30} fill={C.cream}>{label}</text>
  </g>
);

/** Etiqueta/rótulo pendurado (cap. 7) que pode cair. */
export const LabelTag: React.FC<{ frame: number; x: number; y: number; text: string; fallAt?: number }> = ({ frame, x, y, text, fallAt }) => {
  const fall = fallAt ? Math.max(0, frame - fallAt) : 0;
  const dy = fall * fall * 0.6;
  const rot = Math.min(60, fall * 2.5);
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${rot})`} opacity={Math.max(0, 1 - fall / 40)}>
      <line x1={0} y1={-60} x2={0} y2={0} stroke="#C9A15A" strokeWidth={2} />
      <path d="M -110 0 L 90 0 L 120 40 L 90 80 L -110 80 Z" fill="#F5E9D8" stroke="#8E6A2C" strokeWidth={3} />
      <circle cx={95} cy={40} r={8} fill="#8E6A2C" />
      <text x={-10} y={52} textAnchor="middle" fontFamily={serif} fontSize={34} fontWeight={700} fill="#6E1630">{text}</text>
    </g>
  );
};

/** Sombra suave atrás de gráficos (dá leitura sem desenhar caixas). */
export const Scrim: React.FC<{ x: number; y: number; rx: number; ry: number; a: number; id?: string }> = ({ x, y, rx, ry, a, id = 'scrim' }) =>
  a <= 0 ? null : (
    <g opacity={a}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#12051A" stopOpacity={0.78} />
          <stop offset="0.6" stopColor="#12051A" stopOpacity={0.55} />
          <stop offset="1" stopColor="#12051A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} />
    </g>
  );
