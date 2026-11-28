import React from 'react';
import * as THREE from 'three';
import type { Expr } from '../characters/parts';

export const D2R = Math.PI / 180;
type V3 = [number, number, number];

/** Material facetado (low poly): flatShading é o que dá o aspecto "lapidado". */
export const Mat: React.FC<{ c: string; rough?: number; metal?: number; emissive?: string; ei?: number; opacity?: number; side?: THREE.Side }> = ({
  c, rough = 0.75, metal = 0.02, emissive, ei = 0, opacity, side,
}) => (
  <meshStandardMaterial
    color={c}
    flatShading
    roughness={rough}
    metalness={metal}
    emissive={emissive ?? '#000000'}
    emissiveIntensity={ei}
    transparent={opacity !== undefined}
    opacity={opacity ?? 1}
    side={side ?? THREE.FrontSide}
  />
);
export const Gold: React.FC = () => <Mat c="#D4AA5E" rough={0.32} metal={0.75} />;

/** Malha com sombra projetada e recebida. */
export const M: React.FC<{ p?: V3; r?: V3; s?: V3 | number; children: React.ReactNode }> = ({ p, r, s, children }) => (
  <mesh position={p} rotation={r} scale={s as never} castShadow receiveShadow>
    {children}
  </mesh>
);

/** Olho com pálpebra superior real (calota esférica que desce conforme fecha). */
export const Eye3D: React.FC<{ p: V3; r: number; open: number; lookX: number; lookY: number; iris: string; lid: string; lashes?: boolean; outer?: -1 | 1 }> = ({
  p, r, open, lookX, lookY, iris, lid, lashes, outer = 1,
}) => {
  const o = Math.max(0, Math.min(1.25, open));
  const cover = o >= 1 ? 0.2 - (o - 1) * 0.3 : 0.2 + (1 - o) * 0.8; // fração do globo coberta, de cima
  const ix = lookX * 0.45;
  const iy = lookY * 0.35;
  return (
    <group position={p}>
      <mesh>
        <icosahedronGeometry args={[r, 1]} />
        <Mat c="#FFF8EE" rough={0.4} />
      </mesh>
      <group rotation={[-iy, ix, 0]}>
        <mesh position={[0, 0, r * 0.86]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[r * 0.56, r * 0.56, r * 0.14, 9]} />
          <Mat c={iris} rough={0.35} />
        </mesh>
        <mesh position={[0, 0, r * 0.95]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[r * 0.28, r * 0.28, r * 0.08, 7]} />
          <Mat c="#120610" rough={0.3} />
        </mesh>
        <mesh position={[-r * 0.22, r * 0.24, r * 1.0]}>
          <icosahedronGeometry args={[r * 0.12, 0]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
      {/* pálpebra superior */}
      <mesh rotation={[0.3, 0, 0]}>
        <sphereGeometry args={[r * 1.08, 10, 6, 0, Math.PI * 2, 0, Math.PI * Math.max(0.06, Math.min(1, cover))]} />
        <Mat c={lid} side={THREE.DoubleSide} />
      </mesh>
      {lashes && (
        <mesh position={[outer * r * 0.78, r * 0.55, r * 0.4]} rotation={[0, 0, -0.7 * outer]}>
          <coneGeometry args={[r * 0.22, r * 0.55, 3]} />
          <Mat c="#2A0716" />
        </mesh>
      )}
    </group>
  );
};

/** Sobrancelha; side -1 = esquerda da tela. */
export const Brow3D: React.FC<{ p: V3; w: number; side: -1 | 1; e: Expr; color: string; t?: number }> = ({ p, w, side, e, color, t = 0.025 }) => (
  <mesh position={[p[0], p[1] + e.raise * 0.035, p[2]]} rotation={[0, side * -0.25, -side * e.worry * 0.38 + side * e.raise * 0.08]}>
    <boxGeometry args={[w, t, t * 1.2]} />
    <Mat c={color} />
  </mesh>
);

/** Boca: arco (sorriso/tristeza) + abertura escura controlada pelo áudio. */
export const Mouth3D: React.FC<{ p: V3; w: number; e: Expr; open: number; lip: string; inner?: string; thick?: number }> = ({
  p, w, e, open, lip, inner = '#3A0A18', thick = 0.014,
}) => {
  const curve = Math.max(0.18, Math.abs(e.smile)) * (e.smile >= 0 ? 1 : -1);
  return (
    <group position={p}>
      {open > 0.04 && (
        <mesh scale={[w * (0.5 - open * 0.08), 0.006 + open * w * 0.32, w * 0.12]} position={[0, -open * w * 0.1, 0]}>
          <icosahedronGeometry args={[1, 1]} />
          <Mat c={inner} rough={0.9} />
        </mesh>
      )}
      <mesh rotation={[0, 0, Math.PI]} scale={[1, curve * 0.55, 1]} position={[0, e.smile * w * 0.06 + open * w * 0.04, 0.004]}>
        <torusGeometry args={[w / 2, thick, 3, 10, Math.PI]} />
        <Mat c={lip} rough={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

/** Braço de dois segmentos. Ângulos em graus, convenção igual à versão 2D. side -1 = braço à esquerda da tela. */
export const Arm3D: React.FC<{
  p: V3; side: -1 | 1; a1: number; a2: number; l1: number; l2: number; r: number;
  upper: string; lower: string; hand: React.ReactNode; cuff?: React.ReactNode;
}> = ({ p, side, a1, a2, l1, l2, r, upper, lower, hand, cuff }) => (
  <group position={p} rotation={[-0.12, 0, side * a1 * D2R]}>
    <M p={[0, 0, 0]}>
      <icosahedronGeometry args={[r * 1.1, 0]} />
      <Mat c={upper} />
    </M>
    <M p={[0, -l1 / 2, 0]}>
      <cylinderGeometry args={[r, r * 0.85, l1, 6]} />
      <Mat c={upper} />
    </M>
    <group position={[0, -l1, 0]} rotation={[-Math.abs(a2) * D2R * 0.55, 0, side * a2 * D2R * 0.8]}>
      <M>
        <icosahedronGeometry args={[r * 0.9, 0]} />
        <Mat c={lower} />
      </M>
      <M p={[0, -l2 / 2, 0]}>
        <cylinderGeometry args={[r * 0.85, r * 0.7, l2, 6]} />
        <Mat c={lower} />
      </M>
      {cuff && <group position={[0, -l2 * 0.85, 0]}>{cuff}</group>}
      <group position={[0, -l2 - r * 0.6, 0]}>{hand}</group>
    </group>
  </group>
);

/** Perna com sapato; walk = fase do passo. */
export const Leg3D: React.FC<{ p: V3; len: number; r: number; color: string; shoe: string; swing: number }> = ({ p, len, r, color, shoe, swing }) => (
  <group position={p} rotation={[swing, 0, 0]}>
    <M p={[0, -len / 2, 0]}>
      <cylinderGeometry args={[r, r * 0.8, len, 6]} />
      <Mat c={color} />
    </M>
    <M p={[0, -len - 0.02, 0.05]}>
      <boxGeometry args={[r * 2.1, r * 1.1, r * 3.2]} />
      <Mat c={shoe} rough={0.4} />
    </M>
  </group>
);

/** Sombra suave de contato no chão (barata e estável). */
export const ContactShadow: React.FC<{ r: number }> = ({ r }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
    <circleGeometry args={[r, 12]} />
    <meshBasicMaterial color="#000000" transparent opacity={0.32} depthWrite={false} />
  </mesh>
);
