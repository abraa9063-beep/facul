import React, { useMemo } from 'react';
import * as THREE from 'three';
import { blink, wobble } from '../lib/anim';
import type { CharProps } from '../characters/types';
import { Arm3D, Brow3D, ContactShadow, D2R, Eye3D, Gold, Leg3D, M, Mat, Mouth3D } from './parts3d';

const lathe = (pts: [number, number][], seg: number) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);

/** Movimentos comuns: respiração, gestos de fala, piscadas, inclinação de cabeça. */
const useLife = (p: CharProps, s0: number) => {
  const { frame, pose, gesture = 0 } = p;
  const seed = p.seed ?? s0;
  const gw = (s: number, amp = 14) => wobble(frame, seed + s, 2.4) * amp * gesture;
  return {
    seed,
    breathe: 1 + Math.sin(frame * 0.07 + seed) * 0.008,
    lid: 1 - blink(frame, seed),
    aL1: pose.aL1 + gw(1) + wobble(frame, seed + 9) * 3,
    aL2: pose.aL2 + gw(2),
    aR1: pose.aR1 + gw(3) + wobble(frame, seed + 11) * 3,
    aR2: pose.aR2 + gw(4),
    head: [
      pose.lookY * 0.18 + wobble(frame, seed + 13) * 0.03,
      pose.lookX * 0.32 + wobble(frame, seed + 15) * 0.05,
      -(pose.head + wobble(frame, seed + 5) * 2.5 + gesture * wobble(frame, seed + 7, 3) * 3) * D2R,
    ] as [number, number, number],
    tilt: -pose.tilt * D2R,
    step: Math.sin(pose.walk * Math.PI * 2),
  };
};

// ---------------------------------------------------------------- Valentina
const V_SKIN = '#F4AFC0';
const V_HAIR = '#5A1530';
export const Valentina3D: React.FC<CharProps> = (p) => {
  const L = useLife(p, 1);
  const { expr, talk, pose } = p;
  const dress = useMemo(
    () => lathe([[0.001, 0], [0.36, 0], [0.31, 0.06], [0.19, 0.3], [0.15, 0.43], [0.19, 0.62], [0.21, 0.76], [0.15, 0.95], [0.155, 1.06], [0.18, 1.15], [0.12, 1.23], [0.001, 1.23]], 9),
    [],
  );
  const droop = Math.max(0, expr.worry * 0.6 - expr.smile * 0.2) * 0.55;
  const hand = <M><icosahedronGeometry args={[0.05, 0]} /><Mat c={V_SKIN} /></M>;
  const cuff = <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.042, 0.012, 3, 8]} /><Gold /></mesh>;
  return (
    <group rotation={[0, 0, L.tilt]} scale={[1, L.breathe, 1]}>
      <ContactShadow r={0.42} />
      <mesh geometry={dress} castShadow receiveShadow>
        <Mat c="#7A1736" rough={0.42} metal={0.12} />
      </mesh>
      <mesh position={[0, 0.97, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.152, 0.018, 4, 9]} />
        <Gold />
      </mesh>
      <M p={[0, 0.39, 0]} r={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.165, 0.014, 3, 9]} /><Gold /></M>
      {/* colo, pescoço e pérolas */}
      <M p={[0, 1.24, 0.01]} s={[1.05, 0.62, 0.78]}><icosahedronGeometry args={[0.17, 1]} /><Mat c={V_SKIN} /></M>
      <M p={[0, 1.36, 0]}><cylinderGeometry args={[0.06, 0.07, 0.14, 6]} /><Mat c={V_SKIN} /></M>
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (-0.5 + (i / 8)) * Math.PI * 0.95;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.1, 1.3 - Math.cos(a) * 0.012, Math.cos(a) * 0.1]}>
            <icosahedronGeometry args={[0.017, 0]} />
            <Mat c="#FFF6EA" rough={0.25} metal={0.1} />
          </mesh>
        );
      })}
      <Arm3D p={[-0.17, 1.27, 0]} side={-1} a1={L.aL1} a2={L.aL2} l1={0.3} l2={0.28} r={0.04} upper={V_SKIN} lower={V_SKIN} hand={hand} cuff={cuff} />
      <Arm3D p={[0.17, 1.27, 0]} side={1} a1={L.aR1} a2={L.aR2} l1={0.3} l2={0.28} r={0.04} upper={V_SKIN} lower={V_SKIN} hand={hand} cuff={cuff} />
      {/* cabeça */}
      <group position={[0, 1.62, 0]} rotation={L.head}>
        <M s={[1, 0.94, 0.92]}><icosahedronGeometry args={[0.3, 1]} /><Mat c={V_SKIN} /></M>
        {/* cabelo */}
        <M p={[0, 0.035, -0.075]} s={[1.07, 0.98, 0.92]}><icosahedronGeometry args={[0.33, 1]} /><Mat c={V_HAIR} rough={0.5} /></M>
        <M p={[-0.25, -0.1, -0.02]} s={[0.7, 1.25, 1]}><icosahedronGeometry args={[0.16, 0]} /><Mat c={V_HAIR} rough={0.5} /></M>
        <M p={[0.25, -0.1, -0.02]} s={[0.7, 1.25, 1]}><icosahedronGeometry args={[0.16, 0]} /><Mat c={V_HAIR} rough={0.5} /></M>
        <M p={[-0.07, 0.205, 0.15]} r={[0.3, 0, 0.32]} s={[1.6, 0.5, 0.75]}><icosahedronGeometry args={[0.2, 0]} /><Mat c={V_HAIR} rough={0.5} /></M>
        <M p={[0.15, 0.245, 0.17]} r={[0, 0, -0.5]}><boxGeometry args={[0.13, 0.035, 0.035]} /><Gold /></M>
        {/* orelhas de porquinha, caídas para a frente */}
        {([-1, 1] as const).map((s) => (
          <group key={s} position={[s * 0.19, 0.2, 0.02]} rotation={[0.55 + droop * 0.6, 0, -s * (0.75 + droop)]}>
            <M p={[0, 0.09, 0]} s={[1, 1, 0.45]}><coneGeometry args={[0.1, 0.2, 4]} /><Mat c={V_SKIN} /></M>
            <M p={[0, 0.08, 0.03]} s={[0.7, 0.8, 0.3]}><coneGeometry args={[0.1, 0.2, 4]} /><Mat c="#E7889F" /></M>
          </group>
        ))}
        {/* rosto */}
        <M p={[-0.19, -0.07, 0.2]} s={[1, 0.6, 0.4]}><icosahedronGeometry args={[0.055, 0]} /><Mat c="#EB7C98" /></M>
        <M p={[0.19, -0.07, 0.2]} s={[1, 0.6, 0.4]}><icosahedronGeometry args={[0.055, 0]} /><Mat c="#EB7C98" /></M>
        <Eye3D p={[-0.11, 0.07, 0.225]} r={0.064} open={expr.eye * L.lid} lookX={pose.lookX} lookY={pose.lookY} iris="#6B3FA0" lid="#C98AD0" lashes outer={-1} />
        <Eye3D p={[0.11, 0.07, 0.225]} r={0.064} open={expr.eye * L.lid} lookX={pose.lookX} lookY={pose.lookY} iris="#6B3FA0" lid="#C98AD0" lashes outer={1} />
        <Brow3D p={[-0.115, 0.165, 0.265]} w={0.1} side={-1} e={expr} color="#3E0A1D" />
        <Brow3D p={[0.115, 0.165, 0.265]} w={0.1} side={1} e={expr} color="#3E0A1D" />
        <M p={[0, -0.05, 0.27]} r={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.115, 0.12, 8]} /><Mat c="#F592AC" /></M>
        <M p={[-0.038, -0.05, 0.333]}><boxGeometry args={[0.026, 0.044, 0.01]} /><Mat c="#8E2F50" /></M>
        <M p={[0.038, -0.05, 0.333]}><boxGeometry args={[0.026, 0.044, 0.01]} /><Mat c="#8E2F50" /></M>
        <Mouth3D p={[0, -0.18, 0.252]} w={0.13} e={expr} open={talk} lip="#B0123F" thick={0.016} />
        <M p={[0.15, -0.17, 0.235]}><icosahedronGeometry args={[0.008, 0]} /><Mat c="#4A1028" /></M>
        {([-1, 1] as const).map((s) => (
          <M key={s} p={[s * 0.28, -0.2, 0.02]}><octahedronGeometry args={[0.03, 0]} /><Gold /></M>
        ))}
      </group>
    </group>
  );
};

// ---------------------------------------------------------------- Otávio
const O_SKIN = '#7DB565';
const O_BLAZER = '#4A2160';
export const Otavio3D: React.FC<CharProps> = (p) => {
  const L = useLife(p, 2);
  const { expr, talk, pose, prop = 'glass' } = p;
  const hand = (
    <group>
      <M><icosahedronGeometry args={[0.045, 0]} /><Mat c={O_SKIN} /></M>
      {[-0.03, -0.01, 0.01, 0.03].map((x) => (
        <M key={x} p={[x, -0.05, 0.01]}><icosahedronGeometry args={[0.014, 0]} /><Mat c="#A6D58B" /></M>
      ))}
    </group>
  );
  const glassHand = (
    <group>
      {hand}
      {prop === 'glass' && (
        <group position={[0, 0.02, 0.05]} rotation={[-0.2, 0, 0]}>
          <mesh position={[0, 0.12, 0]}><coneGeometry args={[0.045, 0.09, 6, 1, true]} /><Mat c="#F3E2B8" opacity={0.55} rough={0.1} side={THREE.DoubleSide} /></mesh>
          <mesh position={[0, 0.13, 0]}><cylinderGeometry args={[0.035, 0.001, 0.05, 6]} /><Mat c="#E0B85A" rough={0.2} metal={0.2} /></mesh>
          <mesh position={[0, 0.04, 0]}><cylinderGeometry args={[0.005, 0.005, 0.08, 4]} /><Mat c="#F3E2B8" opacity={0.6} /></mesh>
        </group>
      )}
    </group>
  );
  return (
    <group position={[0, Math.abs(L.step) * 0.02, 0]} rotation={[0, 0, L.tilt]} scale={[1, L.breathe, 1]}>
      <ContactShadow r={0.32} />
      <Leg3D p={[-0.1, 0.64, 0]} len={0.6} r={0.055} color="#2A1036" shoe="#5A2A1A" swing={L.step * 0.45} />
      <Leg3D p={[0.1, 0.64, 0]} len={0.6} r={0.055} color="#2A1036" shoe="#5A2A1A" swing={-L.step * 0.45} />
      <M p={[0, 0.95, 0]}><cylinderGeometry args={[0.24, 0.21, 0.62, 8]} /><Mat c={O_BLAZER} rough={0.65} /></M>
      <M p={[0, 1.0, 0.205]}><boxGeometry args={[0.15, 0.48, 0.02]} /><Mat c="#F2E6D2" /></M>
      <M p={[-0.07, 1.09, 0.215]} r={[0, 0, -0.35]}><boxGeometry args={[0.05, 0.3, 0.02]} /><Mat c="#6B3485" /></M>
      <M p={[0.07, 1.09, 0.215]} r={[0, 0, 0.35]}><boxGeometry args={[0.05, 0.3, 0.02]} /><Mat c="#6B3485" /></M>
      <M p={[-0.045, 1.22, 0.225]} r={[0, 0, Math.PI / 2]}><coneGeometry args={[0.04, 0.08, 4]} /><Mat c="#8E1F3F" /></M>
      <M p={[0.045, 1.22, 0.225]} r={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.04, 0.08, 4]} /><Mat c="#8E1F3F" /></M>
      {[0.88, 0.97].map((y) => (
        <M key={y} p={[0, y, 0.218]}><icosahedronGeometry args={[0.013, 0]} /><Gold /></M>
      ))}
      <Arm3D p={[-0.25, 1.18, 0]} side={-1} a1={L.aL1} a2={L.aL2} l1={0.28} l2={0.26} r={0.05} upper={O_BLAZER} lower={O_BLAZER} hand={hand} />
      <Arm3D p={[0.25, 1.18, 0]} side={1} a1={L.aR1} a2={L.aR2} l1={0.28} l2={0.26} r={0.05} upper={O_BLAZER} lower={O_BLAZER} hand={glassHand} />
      <group position={[0, 1.42, 0]} rotation={L.head}>
        <M s={[1.35, 0.72, 1.0]}><icosahedronGeometry args={[0.26, 1]} /><Mat c={O_SKIN} /></M>
        {([-1, 1] as const).map((s) => (
          <M key={s} p={[s * 0.16, 0.13, 0.06]}><icosahedronGeometry args={[0.105, 1]} /><Mat c={O_SKIN} /></M>
        ))}
        {[[-0.24, -0.02, 0.18], [0.27, 0.04, 0.14], [0.2, -0.08, 0.2]].map((q, i) => (
          <M key={i} p={q as [number, number, number]}><icosahedronGeometry args={[0.022, 0]} /><Mat c="#A6D58B" /></M>
        ))}
        <Eye3D p={[-0.16, 0.15, 0.13]} r={0.078} open={expr.eye * L.lid} lookX={pose.lookX} lookY={pose.lookY} iris="#B07A2A" lid={O_SKIN} />
        <Eye3D p={[0.16, 0.15, 0.13]} r={0.078} open={expr.eye * L.lid} lookX={pose.lookX} lookY={pose.lookY} iris="#B07A2A" lid={O_SKIN} />
        <Brow3D p={[-0.16, 0.255, 0.14]} w={0.08} side={-1} e={expr} color="#2F5A2A" t={0.02} />
        <Brow3D p={[0.16, 0.255, 0.14]} w={0.08} side={1} e={expr} color="#2F5A2A" t={0.02} />
        <M p={[-0.035, 0.03, 0.245]}><icosahedronGeometry args={[0.01, 0]} /><Mat c="#2F5A2A" /></M>
        <M p={[0.035, 0.03, 0.245]}><icosahedronGeometry args={[0.01, 0]} /><Mat c="#2F5A2A" /></M>
        <Mouth3D p={[0, -0.06, 0.235]} w={0.3} e={expr} open={talk * 0.7} lip="#2F5A2A" thick={0.012} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------- Camila
const C_FUR = '#E9B98A';
export const Camila3D: React.FC<CharProps & { phone?: React.ReactNode }> = (p) => {
  const L = useLife(p, 3);
  const { expr, talk, pose } = p;
  const dress = useMemo(() => lathe([[0.001, 0.45], [0.25, 0.45], [0.2, 0.7], [0.15, 0.92], [0.17, 1.08], [0.12, 1.21], [0.001, 1.21]], 9), []);
  const paw = <M><icosahedronGeometry args={[0.042, 0]} /><Mat c={C_FUR} /></M>;
  return (
    <group position={[0, Math.abs(L.step) * 0.025, 0]} rotation={[0, 0, L.tilt]} scale={[1, L.breathe, 1]}>
      <ContactShadow r={0.3} />
      <Leg3D p={[-0.07, 0.6, 0]} len={0.56} r={0.04} color={C_FUR} shoe="#8E6A2C" swing={L.step * 0.5} />
      <Leg3D p={[0.07, 0.6, 0]} len={0.56} r={0.04} color={C_FUR} shoe="#8E6A2C" swing={-L.step * 0.5} />
      <mesh geometry={dress} castShadow receiveShadow>
        <Mat c="#D9B46A" rough={0.3} metal={0.55} />
      </mesh>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = i * 2.4;
        const y = 0.55 + ((i * 0.37) % 0.6);
        const rr = y > 0.9 ? 0.16 : 0.2 - (y - 0.45) * 0.15;
        return (
          <mesh key={i} position={[Math.sin(a) * rr, y, Math.cos(a) * rr]}>
            <octahedronGeometry args={[0.012, 0]} />
            <meshBasicMaterial color="#FFF3C8" transparent opacity={0.4 + 0.6 * Math.abs(Math.sin(p.frame * 0.12 + i))} />
          </mesh>
        );
      })}
      <M p={[0, 1.25, 0]} s={[1, 0.6, 0.8]}><icosahedronGeometry args={[0.13, 1]} /><Mat c={C_FUR} /></M>
      <M p={[0, 1.34, 0]}><cylinderGeometry args={[0.05, 0.06, 0.12, 6]} /><Mat c="#D9A070" /></M>
      <Arm3D p={[-0.13, 1.24, 0]} side={-1} a1={L.aL1} a2={L.aL2} l1={0.27} l2={0.25} r={0.032} upper={C_FUR} lower={C_FUR} hand={paw} />
      <Arm3D p={[0.13, 1.24, 0]} side={1} a1={L.aR1} a2={L.aR2} l1={0.27} l2={0.25} r={0.032} upper={C_FUR} lower={C_FUR} hand={paw} />
      {p.phone}
      <group position={[0, 1.57, 0]} rotation={L.head}>
        <M s={[1.05, 0.95, 0.95]}><icosahedronGeometry args={[0.25, 1]} /><Mat c={C_FUR} /></M>
        {([-1, 1] as const).map((s) => (
          <group key={s} position={[s * 0.15, 0.2, 0]} rotation={[0, 0, -s * 0.38]}>
            <M p={[0, 0.06, 0]} s={[1, 1, 0.5]}><coneGeometry args={[0.095, 0.18, 3]} /><Mat c={C_FUR} /></M>
            <M p={[0, 0.05, 0.03]} s={[0.6, 0.7, 0.3]}><coneGeometry args={[0.095, 0.18, 3]} /><Mat c="#F0A6B4" /></M>
          </group>
        ))}
        {[-0.045, 0, 0.045].map((x) => (
          <M key={x} p={[x, 0.18, 0.15]} r={[0.6, 0, 0]}><boxGeometry args={[0.018, 0.09, 0.01]} /><Mat c="#C98A55" /></M>
        ))}
        <M p={[0, -0.085, 0.19]} s={[1.15, 0.75, 0.6]}><icosahedronGeometry args={[0.1, 1]} /><Mat c="#FBEBDD" /></M>
        <M p={[0, -0.035, 0.265]} r={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.022, 0.03, 3]} /><Mat c="#D9707F" /></M>
        {([-1, 1] as const).map((s) =>
          [0, 1].map((k) => (
            <mesh key={`${s}${k}`} position={[s * 0.15, -0.075 - k * 0.025, 0.2]} rotation={[0, 0, s * (0.08 - k * 0.12)]}>
              <boxGeometry args={[0.14, 0.003, 0.003]} />
              <meshBasicMaterial color="#FFFFFF" transparent opacity={0.7} />
            </mesh>
          )),
        )}
        <Eye3D p={[-0.095, 0.045, 0.195]} r={0.056} open={expr.eye * L.lid} lookX={pose.lookX} lookY={pose.lookY} iris="#4F9A62" lid="#D9A070" lashes outer={-1} />
        <Eye3D p={[0.095, 0.045, 0.195]} r={0.056} open={expr.eye * L.lid} lookX={pose.lookX} lookY={pose.lookY} iris="#4F9A62" lid="#D9A070" lashes outer={1} />
        <Brow3D p={[-0.095, 0.13, 0.225]} w={0.075} side={-1} e={expr} color="#8A5A30" t={0.016} />
        <Brow3D p={[0.095, 0.13, 0.225]} w={0.075} side={1} e={expr} color="#8A5A30" t={0.016} />
        <Mouth3D p={[0, -0.13, 0.235]} w={0.08} e={expr} open={talk} lip="#8A4A3A" thick={0.009} />
        {([-1, 1] as const).map((s) => (
          <M key={s} p={[s * 0.24, -0.08, 0.02]}><icosahedronGeometry args={[0.018, 0]} /><Gold /></M>
        ))}
      </group>
    </group>
  );
};

// ---------------------------------------------------------------- Rui
const R_FUR = '#8A5A3B';
export const Rui3D: React.FC<CharProps> = (p) => {
  const L = useLife(p, 4);
  const { expr, talk, pose } = p;
  const paw = <M><icosahedronGeometry args={[0.06, 0]} /><Mat c={R_FUR} /></M>;
  return (
    <group rotation={[0, 0, L.tilt]} scale={[1, L.breathe, 1]}>
      <ContactShadow r={0.4} />
      <Leg3D p={[-0.13, 0.66, 0]} len={0.62} r={0.08} color="#1E0B22" shoe="#120610" swing={0} />
      <Leg3D p={[0.13, 0.66, 0]} len={0.62} r={0.08} color="#1E0B22" shoe="#120610" swing={0} />
      <M p={[0, 1.0, 0]}><cylinderGeometry args={[0.33, 0.3, 0.66, 8]} /><Mat c="#2E1240" rough={0.6} /></M>
      <M p={[0, 1.18, 0.29]} r={[0.12, 0, 0]}><coneGeometry args={[0.1, 0.3, 3]} /><Mat c="#F2E6D2" /></M>
      <M p={[0, 1.13, 0.31]} r={[0.1, 0, 0]}><boxGeometry args={[0.04, 0.26, 0.02]} /><Gold /></M>
      <Arm3D p={[-0.34, 1.24, 0]} side={-1} a1={L.aL1} a2={L.aL2} l1={0.3} l2={0.28} r={0.065} upper="#2E1240" lower="#2E1240" hand={paw} />
      <Arm3D p={[0.34, 1.24, 0]} side={1} a1={L.aR1} a2={L.aR2} l1={0.3} l2={0.28} r={0.065} upper="#2E1240" lower="#2E1240" hand={paw} />
      <group position={[0, 1.58, 0]} rotation={L.head}>
        <M><icosahedronGeometry args={[0.28, 1]} /><Mat c={R_FUR} /></M>
        {([-1, 1] as const).map((s) => (
          <group key={s} position={[s * 0.21, 0.22, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
            <M><cylinderGeometry args={[0.09, 0.09, 0.05, 7]} /><Mat c={R_FUR} /></M>
            <M p={[0, -0.02, 0]}><cylinderGeometry args={[0.05, 0.05, 0.02, 7]} /><Mat c="#C79A78" /></M>
          </group>
        ))}
        <M p={[0, -0.07, 0.21]} s={[1.1, 0.8, 0.7]}><icosahedronGeometry args={[0.13, 1]} /><Mat c="#E2C2A0" /></M>
        <M p={[0, -0.02, 0.3]} s={[1.3, 0.8, 0.8]}><icosahedronGeometry args={[0.045, 0]} /><Mat c="#1B0A0A" rough={0.3} /></M>
        <Eye3D p={[-0.1, 0.07, 0.225]} r={0.045} open={expr.eye * L.lid} lookX={pose.lookX} lookY={pose.lookY} iris="#3A1E10" lid={R_FUR} />
        <Eye3D p={[0.1, 0.07, 0.225]} r={0.045} open={expr.eye * L.lid} lookX={pose.lookX} lookY={pose.lookY} iris="#3A1E10" lid={R_FUR} />
        <Brow3D p={[-0.1, 0.145, 0.25]} w={0.09} side={-1} e={expr} color="#3A2214" t={0.03} />
        <Brow3D p={[0.1, 0.145, 0.25]} w={0.09} side={1} e={expr} color="#3A2214" t={0.03} />
        <Mouth3D p={[0, -0.15, 0.285]} w={0.1} e={expr} open={talk} lip="#3A1E10" thick={0.011} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------- convidados
export type Guest3DKind = 'coelho' | 'raposa' | 'cervo' | 'cao';
export const Guest3D: React.FC<{ kind: Guest3DKind; frame: number; seed: number; color: string; laugh?: number }> = ({ kind, frame, seed, color, laugh = 0 }) => {
  const bob = wobble(frame, seed, 1.5) * 0.015 + laugh * Math.abs(Math.sin(frame * 0.5 + seed)) * 0.04;
  const head = wobble(frame, seed + 2, 1.2) * 0.12;
  const arm = 0.25 + wobble(frame, seed + 4, 1.8) * 0.25;
  return (
    <group position={[0, bob, 0]}>
      <ContactShadow r={0.3} />
      <M p={[0, 0.65, 0]}><cylinderGeometry args={[0.2, 0.26, 1.3, 7]} /><Mat c={color} /></M>
      <M p={[-0.24, 1.05, 0]} r={[0, 0, -arm]}><cylinderGeometry args={[0.045, 0.04, 0.5, 5]} /><Mat c={color} /></M>
      <M p={[0.24, 1.15, 0.1]} r={[-0.9, 0, 0.3]}><cylinderGeometry args={[0.045, 0.04, 0.45, 5]} /><Mat c={color} /></M>
      <group position={[0, 1.52, 0]} rotation={[0, head, head * 0.3]}>
        <M><icosahedronGeometry args={[0.21, 0]} /><Mat c={color} /></M>
        {kind === 'coelho' && ([-1, 1] as const).map((s) => <M key={s} p={[s * 0.08, 0.28, 0]} r={[0, 0, -s * 0.15]} s={[1, 1, 0.4]}><coneGeometry args={[0.05, 0.36, 4]} /><Mat c={color} /></M>)}
        {kind === 'raposa' && ([-1, 1] as const).map((s) => <M key={s} p={[s * 0.13, 0.2, 0]} r={[0, 0, -s * 0.4]}><coneGeometry args={[0.07, 0.16, 3]} /><Mat c={color} /></M>)}
        {kind === 'cervo' && ([-1, 1] as const).map((s) => <M key={s} p={[s * 0.12, 0.3, 0]} r={[0, 0, -s * 0.5]}><cylinderGeometry args={[0.015, 0.02, 0.3, 4]} /><Mat c="#C9B08A" /></M>)}
        {kind === 'cao' && ([-1, 1] as const).map((s) => <M key={s} p={[s * 0.2, -0.02, 0]} s={[0.5, 1.2, 0.8]}><icosahedronGeometry args={[0.1, 0]} /><Mat c={color} /></M>)}
        <M p={[0, -0.04, 0.17]} s={[1, 0.7, 0.8]}><icosahedronGeometry args={[0.09, 0]} /><Mat c={color} /></M>
      </group>
    </group>
  );
};
