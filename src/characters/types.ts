import type { Expr } from './parts';

/** Pose corporal; todos os campos são numéricos para permitir interpolação. */
export type Pose = {
  aL1: number; // ombro do braço à esquerda da tela: abertura para fora, graus (0 = pendente)
  aL2: number; // cotovelo (negativo = dobra para dentro/para cima; nunca positivo além de ~6)
  wL: number; // pulso
  hL: number; // forma da mão: 0 relaxada, 1 aberta, 2 apontando, 3 fechada, 4 segurando
  aR1: number;
  aR2: number;
  wR: number;
  hR: number;
  tilt: number; // inclinação do corpo, graus
  head: number; // inclinação da cabeça, graus
  lookX: number; // -1..1
  lookY: number;
  walk: number; // fase do passo (0 = parado)
};

const base = { wL: 0, hL: 0, wR: 0, hR: 0, tilt: 0, head: 0, lookX: 0, lookY: 0, walk: 0 };

export const POSE: Record<string, Pose> = {
  // braços pendentes, levemente afastados do corpo, cotovelos soltos
  idle: { ...base, aL1: 9, aL2: -12, aR1: 9, aR2: -12, wL: 6, wR: 6 },
  // mãos na cintura: cotovelo bem aberto, punho fechado apoiado no quadril
  handsHip: { ...base, aL1: 42, aL2: -100, aR1: 42, aR2: -100, wL: -20, wR: -20, hL: 3, hR: 3 },
  // contando história: um braço alto aberto, o outro à frente explicando
  storyBig: { ...base, aL1: 118, aL2: -28, aR1: 52, aR2: -78, wL: -18, wR: -12, hL: 1, hR: 1, tilt: -3, head: -6, lookX: 0.3, lookY: -0.2 },
  // explicando com as duas mãos abertas à frente do corpo, palmas para cima
  storyOpen: { ...base, aL1: 36, aL2: -78, aR1: 40, aR2: -82, wL: -24, wR: -24, hL: 1, hR: 1, tilt: 2, head: 4, lookX: 0.5 },
  // diva: mão alta sobre a cabeça, outra apoiada no quadril
  diva: { ...base, aL1: 148, aL2: -58, aR1: 40, aR2: -96, wL: -30, wR: -20, hL: 1, hR: 3, tilt: -4, head: -10, lookX: 0.2, lookY: -0.5 },
  // desmaio teatral: dorso da mão na testa, outro braço caído para o lado
  swoon: { ...base, aL1: 150, aL2: -112, aR1: 58, aR2: -22, wL: 40, wR: 10, hL: 1, hR: 1, tilt: -8, head: -16, lookX: -0.2, lookY: -0.6 },
  // abraçando o próprio corpo (insegurança): antebraços cruzando à frente
  hug: { ...base, aL1: 16, aL2: -96, aR1: 16, aR2: -96, wL: 14, wR: 14, tilt: 0, head: 6, lookY: 0.2 },
  // encolher de ombros: cotovelos junto ao corpo, palmas para cima
  shrug: { ...base, aL1: 26, aL2: -82, aR1: 26, aR2: -82, wL: -42, wR: -42, hL: 1, hR: 1, head: 8 },
  // segurando taça na mão direita (da tela) à altura do peito
  glass: { ...base, aL1: 10, aL2: -14, aR1: 16, aR2: -122, wL: 6, wR: -6, hR: 4 },
  // celular erguido na mão direita (da tela)
  phoneUp: { ...base, aL1: 9, aL2: -14, aR1: 30, aR2: -118, wL: 6, wR: -10, hR: 4, tilt: 2 },
  // comemorando: dois braços para cima, mãos abertas
  cheer: { ...base, aL1: 152, aL2: -18, aR1: 152, aR2: -18, wL: -8, wR: -8, hL: 1, hR: 1, lookY: -0.3 },
  // apontando para a frente/lado com a mão direita (da tela)
  point: { ...base, aL1: 10, aL2: -14, aR1: 78, aR2: -14, wL: 6, wR: -6, hR: 2 },
  // mão no peito ("eu?") com a mão esquerda (da tela)
  chest: { ...base, aL1: 14, aL2: -128, aR1: 9, aR2: -12, wL: 30, wR: 6, hL: 1, lookY: 0.1 },
  // pensativa: mão no queixo
  think: { ...base, aL1: 8, aL2: -150, aR1: 22, aR2: -96, wL: 20, wR: 10, hL: 3, hR: 0, head: 6 },
  // segurando prancheta/caderno junto ao corpo com as duas mãos
  notebook: { ...base, aL1: 12, aL2: -88, aR1: 12, aR2: -92, wL: 10, wR: 10, hL: 4, hR: 4 },
  // acolhimento: braços abertos, palmas à frente, baixos
  welcome: { ...base, aL1: 44, aL2: -36, aR1: 44, aR2: -36, wL: -20, wR: -20, hL: 1, hR: 1, head: 4 },
  // braços cruzados (desconfiança / defesa)
  crossed: { ...base, aL1: 20, aL2: -112, aR1: 20, aR2: -108, wL: 0, wR: 0, hL: 3, hR: 3 },
  // sentada com mãos no colo
  lap: { ...base, aL1: 6, aL2: -70, aR1: 6, aR2: -70, wL: 10, wR: 10 },
};

export type CharProps = {
  id: string;
  frame: number;
  pose: Pose;
  expr: Expr;
  talk: number; // 0..1 abertura da boca
  gesture?: number; // 0..1 intensidade dos gestos de fala
  speaker?: string; // id do personagem no roteiro, para gestos sincronizados às palavras
  seed?: number;
  prop?: 'glass' | 'phone' | 'trophy' | 'none';
};
