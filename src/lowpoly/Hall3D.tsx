import React, { useMemo } from 'react';
import * as THREE from 'three';
import { wobble } from '../lib/anim';
import { Gold, M, Mat } from './parts3d';
import { Guest3D, Guest3DKind } from './chars3d';

const Window3D: React.FC<{ x: number; moon?: boolean }> = ({ x, moon }) => (
  <group position={[x, 0, -4.82]}>
    <mesh position={[0, 2.5, 0]}>
      <planeGeometry args={[1.6, 3]} />
      <meshBasicMaterial color="#20164A" />
    </mesh>
    <mesh position={[0, 4, 0]}>
      <circleGeometry args={[0.8, 8, 0, Math.PI]} />
      <meshBasicMaterial color="#1A1240" />
    </mesh>
    {moon && (
      <mesh position={[0.35, 3.7, 0.01]}>
        <circleGeometry args={[0.2, 9]} />
        <meshBasicMaterial color="#F6E7C6" />
      </mesh>
    )}
    {Array.from({ length: 12 }).map((_, i) => (
      <mesh key={i} position={[-0.7 + ((i * 0.37) % 1.4), 1.1 + ((i * 0.23) % 0.5), 0.01]}>
        <planeGeometry args={[0.04, 0.06]} />
        <meshBasicMaterial color="#F0C477" transparent opacity={0.5} />
      </mesh>
    ))}
    {/* caixilhos dourados */}
    {[-0.82, 0.82].map((dx) => (
      <M key={dx} p={[dx, 2.5, 0.03]}><boxGeometry args={[0.08, 3.1, 0.08]} /><Gold /></M>
    ))}
    <M p={[0, 1.0, 0.03]}><boxGeometry args={[1.72, 0.08, 0.1]} /><Gold /></M>
    <M p={[0, 2.6, 0.02]}><boxGeometry args={[0.04, 3, 0.04]} /><Gold /></M>
    <M p={[0, 4, 0.03]} r={[0, 0, 0]}><torusGeometry args={[0.8, 0.04, 3, 8, Math.PI]} /><Gold /></M>
    {/* cortinas com dobras facetadas */}
    {[-1, 1].map((s) => (
      <group key={s} position={[s * 1.15, 2.6, 0.15]}>
        {[0, 1, 2].map((k) => (
          <M key={k} p={[s * k * 0.12, 0, 0]}><cylinderGeometry args={[0.08, 0.1, 4.4, 6]} /><Mat c={k % 2 ? '#8E2244' : '#6E1630'} rough={0.6} /></M>
        ))}
      </group>
    ))}
  </group>
);

const Chandelier3D: React.FC<{ p: [number, number, number]; frame: number }> = ({ p, frame }) => (
  <group position={p} rotation={[0, frame * 0.002, Math.sin(frame * 0.02 + p[0]) * 0.015]}>
    <M p={[0, 1.2, 0]}><cylinderGeometry args={[0.012, 0.012, 2.4, 4]} /><Gold /></M>
    <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.55, 0.035, 4, 10]} /><Gold /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.25, 0]}><torusGeometry args={[0.32, 0.03, 4, 8]} /><Gold /></mesh>
    <M p={[0, 0.1, 0]}><octahedronGeometry args={[0.12, 0]} /><Gold /></M>
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return (
        <group key={i} position={[Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55]}>
          <mesh position={[0, 0.08, 0]}><cylinderGeometry args={[0.02, 0.02, 0.13, 5]} /><Mat c="#F5E9D8" /></mesh>
          <mesh position={[0, 0.18, 0]}><octahedronGeometry args={[0.025 + Math.sin(frame * 0.3 + i) * 0.004, 0]} /><meshBasicMaterial color="#FFE3A8" /></mesh>
          <mesh position={[0, -0.12, 0]}><octahedronGeometry args={[0.03, 0]} /><Mat c="#FFF6EA" rough={0.05} metal={0.3} opacity={0.75} /></mesh>
        </group>
      );
    })}
    <pointLight position={[0, 0.1, 0]} color="#FFD79A" intensity={1.1} distance={9} decay={0} />
  </group>
);

const Column3D: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <group position={[x, 0, z]}>
    <M p={[0, 3, 0]}><cylinderGeometry args={[0.26, 0.28, 6, 8]} /><Mat c="#E8DCC8" rough={0.5} /></M>
    <M p={[0, 6.05, 0]}><boxGeometry args={[0.75, 0.2, 0.75]} /><Gold /></M>
    <M p={[0, 0.1, 0]}><boxGeometry args={[0.72, 0.2, 0.72]} /><Gold /></M>
  </group>
);

export const GUESTS3D: { p: [number, number, number]; kind: Guest3DKind; seed: number; color: string; ry: number }[] = [
  { p: [-3.6, 0, -2.4], kind: 'cervo', seed: 11, color: '#4A2A5E', ry: 0.6 },
  { p: [-2.9, 0, -2.9], kind: 'coelho', seed: 12, color: '#3E2050', ry: -0.4 },
  { p: [-4.4, 0, -1.4], kind: 'raposa', seed: 13, color: '#55305E', ry: 0.9 },
  { p: [3.2, 0, -2.6], kind: 'cao', seed: 14, color: '#4A2A5E', ry: -0.7 },
  { p: [4.0, 0, -2.0], kind: 'coelho', seed: 15, color: '#3E2050', ry: 0.5 },
  { p: [4.8, 0, -1.0], kind: 'raposa', seed: 16, color: '#55305E', ry: -1.1 },
];

/** Salão de festa low poly completo (sem personagens principais). */
export const Hall3D: React.FC<{ frame: number; laugh: number }> = ({ frame, laugh }) => {
  const dust = useMemo(() => Array.from({ length: 40 }).map((_, i) => [((i * 1.37) % 9) - 4.5, ((i * 0.73) % 4) + 0.5, ((i * 0.91) % 5) - 3] as const), []);
  return (
    <group>
      {/* piso encerado e tapete */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#3A0F26" roughness={0.28} metalness={0.25} />
      </mesh>
      <M p={[-0.1, 0.012, 0.3]}><cylinderGeometry args={[3.3, 3.3, 0.02, 14]} /><Mat c="#4A1858" rough={0.9} /></M>
      <mesh position={[-0.1, 0.026, 0.3]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[3.15, 0.03, 3, 14]} /><Gold /></mesh>
      <mesh position={[-0.1, 0.026, 0.3]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.95, 0.012, 3, 14]} /><Gold /></mesh>
      {/* parede do fundo e laterais */}
      <M p={[0, 4, -5]}><boxGeometry args={[30, 8, 0.3]} /><Mat c="#2A1036" rough={0.9} /></M>
      <M p={[0, 0.5, -4.82]}><boxGeometry args={[30, 1, 0.1]} /><Mat c="#3A1440" /></M>
      <M p={[0, 1.03, -4.78]}><boxGeometry args={[30, 0.05, 0.08]} /><Gold /></M>
      {[-6, -3, 0, 3, 6].map((x, i) => <Window3D key={x} x={x} moon={i === 3} />)}
      {[-4.5, -1.5, 1.5, 4.5].map((x) => (
        <group key={x} position={[x, 2.9, -4.75]}>
          <M><coneGeometry args={[0.1, 0.18, 5]} /><Gold /></M>
          <mesh position={[0, 0.16, 0]}><octahedronGeometry args={[0.04, 0]} /><meshBasicMaterial color="#FFE3A8" /></mesh>
          <pointLight position={[0, 0.3, 0.3]} color="#FFC98A" intensity={0.35} distance={3} decay={0} />
        </group>
      ))}
      <Column3D x={-2.7} z={-3.7} />
      <Column3D x={2.7} z={-3.7} />
      <Column3D x={-5.6} z={-2.6} />
      <Column3D x={5.6} z={-2.6} />
      <Chandelier3D p={[-1.7, 3.6, -1.2]} frame={frame} />
      <Chandelier3D p={[1.9, 3.7, -1.0]} frame={frame} />
      {/* sofá de veludo */}
      <group position={[-2.3, 0, -0.7]} rotation={[0, 0.45, 0]}>
        <M p={[0, 0.3, 0]}><boxGeometry args={[1.3, 0.3, 0.6]} /><Mat c="#7A1736" rough={0.7} /></M>
        <M p={[-0.15, 0.62, -0.25]} r={[0, 0, 0.12]}><boxGeometry args={[1.1, 0.4, 0.12]} /><Mat c="#5A1028" rough={0.7} /></M>
        <M p={[-0.62, 0.55, 0]} r={[0, 0, 0.25]}><cylinderGeometry args={[0.12, 0.14, 0.62, 6]} /><Mat c="#6E1630" rough={0.7} /></M>
        {[[-0.55, -0.22], [0.55, -0.22], [-0.55, 0.22], [0.55, 0.22]].map(([x, z]) => (
          <M key={`${x}${z}`} p={[x, 0.08, z]}><cylinderGeometry args={[0.025, 0.02, 0.16, 5]} /><Gold /></M>
        ))}
      </group>
      {/* mesa com torre de taças */}
      <group position={[3.5, 0, -1.9]}>
        <M p={[0, 0.45, 0]}><cylinderGeometry args={[0.6, 0.6, 0.9, 9]} /><Mat c="#F5E9D8" rough={0.8} /></M>
        {[0, 1, 2].map((row) =>
          Array.from({ length: 3 - row }).map((_, i) => (
            <mesh key={`${row}${i}`} position={[(i - (2 - row) / 2) * 0.16, 1.0 + row * 0.15, 0]}>
              <coneGeometry args={[0.065, 0.12, 6, 1, true]} />
              <Mat c="#F3E2B8" opacity={0.6} rough={0.1} side={THREE.DoubleSide} />
            </mesh>
          )),
        )}
      </group>
      {GUESTS3D.map((g) => (
        <group key={g.seed} position={g.p} rotation={[0, g.ry, 0]}>
          <Guest3D kind={g.kind} frame={frame} seed={g.seed} color={g.color} laugh={laugh} />
        </group>
      ))}
      {/* poeira dourada no ar */}
      {dust.map(([x, y, z], i) => (
        <mesh key={i} position={[x + wobble(frame, i, 0.6) * 0.3, y + ((frame * 0.002 + i * 0.13) % 1) * 0.6, z]}>
          <octahedronGeometry args={[0.012, 0]} />
          <meshBasicMaterial color={i % 3 ? '#F0C477' : '#F6C3CF'} transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
};

/** Textura da tela do celular (desenhada em canvas, sem arquivos externos). */
export const usePhoneTexture = () =>
  useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 360;
    c.height = 720;
    const g = c.getContext('2d')!;
    const bg = g.createLinearGradient(0, 0, 0, 720);
    bg.addColorStop(0, '#2A1036');
    bg.addColorStop(1, '#6E1630');
    g.fillStyle = bg;
    g.fillRect(0, 0, 360, 720);
    for (let i = 0; i < 70; i++) {
      g.fillStyle = ['#E8CC8E', '#F6C3CF', '#F5E9D8'][i % 3];
      g.save();
      g.translate((i * 97) % 360, (i * 53) % 720);
      g.rotate(i);
      g.fillRect(-5, -2, 10, 4);
      g.restore();
    }
    g.textAlign = 'center';
    g.fillStyle = '#F5E9D8';
    g.font = '600 22px Georgia, serif';
    g.fillText('RESULTADO DA SELEÇÃO', 180, 210);
    g.fillStyle = '#E8CC8E';
    g.font = 'bold 66px Georgia, serif';
    g.fillText('Aprovada!', 180, 330);
    g.strokeStyle = '#C9A15A';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(90, 370);
    g.lineTo(270, 370);
    g.stroke();
    g.fillStyle = '#F6C3CF';
    g.font = 'italic 34px Georgia, serif';
    g.fillText('Mestrado', 180, 430);
    g.fillText('Lisboa', 180, 475);
    g.fillStyle = 'rgba(245,233,216,0.6)';
    g.font = '18px Georgia, serif';
    g.fillText('Parabéns, Camila!', 180, 560);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
