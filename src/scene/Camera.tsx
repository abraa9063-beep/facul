import React, { createContext, useContext } from 'react';

export type Cam = { x: number; y: number; z: number };
const CamCtx = createContext<Cam>({ x: 0, y: 0, z: 1 });

export const CameraProvider: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => (
  <CamCtx.Provider value={cam}>{children}</CamCtx.Provider>
);
export const useCam = () => useContext(CamCtx);

const layerScale = (z: number, d: number) => Math.pow(z, d);

/** Camada de paralaxe: d=1 é o plano dos personagens; d<1 fica ao fundo; d>1 à frente. */
export const Layer: React.FC<{ d: number; children: React.ReactNode; style?: React.CSSProperties; filter?: string }> = ({ d, children, style, filter }) => {
  const cam = useCam();
  const s = layerScale(cam.z, d);
  return (
    <g style={style} filter={filter} transform={`translate(960 540) scale(${s}) translate(${-cam.x * d} ${-cam.y * d})`}>
      {children}
    </g>
  );
};

/** Converte coordenadas de uma camada para a tela (1920x1080). */
export const toScreen = (cam: Cam, x: number, y: number, d = 1) => {
  const s = layerScale(cam.z, d);
  return { x: 960 + s * (x - cam.x * d), y: 540 + s * (y - cam.y * d), s };
};
