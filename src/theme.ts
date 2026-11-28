import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadLato } from '@remotion/google-fonts/Lato';

export const serif = loadPlayfair('normal', { weights: ['400', '600', '700'], subsets: ['latin', 'latin-ext'] }).fontFamily;
export const serifItalic = loadPlayfair('italic', { weights: ['400', '600'], subsets: ['latin', 'latin-ext'] }).fontFamily;
export const sans = loadLato('normal', { weights: ['400', '700'], subsets: ['latin', 'latin-ext'] }).fontFamily;

/** Paleta: vinho, rosa, creme, roxo profundo e dourado discreto. */
export const C = {
  wine: '#6E1630',
  wineDeep: '#3E0A1D',
  wineLight: '#9A2F4E',
  rose: '#E58FA6',
  roseLight: '#F6C3CF',
  cream: '#F5E9D8',
  creamDark: '#E2CDB0',
  purple: '#2A1036',
  purpleDeep: '#160719',
  purpleMid: '#4A2160',
  gold: '#C9A15A',
  goldLight: '#E8CC8E',
  goldDark: '#8E6A2C',
  ink: '#1B0A14',
};

/** Cores das legendas por personagem. */
export const SPEAKER: Record<string, { nome: string; cor: string }> = {
  narrador: { nome: 'Narrador', cor: C.goldLight },
  valentina: { nome: 'Valentina', cor: C.roseLight },
  julio: { nome: 'Júlio', cor: '#B9DB9E' },
  lucia: { nome: 'Lúcia', cor: '#E7C3A0' },
  bento: { nome: 'Bento', cor: '#B8D4F0' },
  bia: { nome: 'Bia', cor: '#F0B8D8' },
  nero: { nome: 'Nero', cor: '#9FD8D0' },
  camila: { nome: 'Camila', cor: '#F3D49A' },
  rui: { nome: 'Rui', cor: '#D9B79A' },
  helena: { nome: 'Dra. Helena', cor: '#CDB8F0' },
};
