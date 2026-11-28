import React, { useMemo } from 'react';
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { TL, endOf, kf, kfObj, mouthOpen, speaking, startOf, wordFrame, clamp } from '../lib/anim';
import { EXPR, Expr } from '../characters/parts';
import { POSE, Pose } from '../characters/types';
import { Subtitles } from '../components/Subtitles';
import { Vignette } from '../components/Lighting';
import { C, sans } from '../theme';
import { Camila3D, Otavio3D, Rui3D, Valentina3D } from './chars3d';
import { Hall3D, usePhoneTexture } from './Hall3D';
import { Mat } from './parts3d';

type V3 = [number, number, number];
const P = (n: keyof typeof POSE, o: Partial<Pose> = {}): Pose => ({ ...POSE[n], ...o });
const X = (n: keyof typeof EXPR, o: Partial<Expr> = {}): Expr => ({ ...EXPR[n], ...o });

/** Trecho do Capítulo 1 usado no teste: da história da Valentina até a reação do Rui. */
export const LP_OFF = startOf('c1_02') - 20;
export const LP_END = endOf('c1_06') + 24;
export const LP_DURATION = LP_END - LP_OFF;

const walkPhase = (f: number, s: number, e: number) => {
  if (f <= s || f >= e) return 0;
  const cycles = Math.max(1, Math.round((e - s) / 17));
  return ((f - s) / (e - s)) * cycles;
};

/** Câmera: planos com cortes secos; dentro do plano, posição/alvo/fov interpolados. */
type CamKey = { f: number; pos: V3; at: V3; fov: number };
type Shot = { from: number; to: number; keys: CamKey[] };
const camAt = (f: number, shots: Shot[]) => {
  const s = shots.find((x) => f >= x.from && f < x.to) ?? shots[shots.length - 1];
  const k = (sel: (c: CamKey) => number) => kf(f, s.keys.map((c) => [c.f, sel(c)] as [number, number]));
  return {
    pos: [k((c) => c.pos[0]), k((c) => c.pos[1]), k((c) => c.pos[2])] as V3,
    at: [k((c) => c.at[0]), k((c) => c.at[1]), k((c) => c.at[2])] as V3,
    fov: k((c) => c.fov),
  };
};

const CameraRig: React.FC<{ pos: V3; at: V3; fov: number }> = ({ pos, at, fov }) => {
  const { camera } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.set(...pos);
  cam.lookAt(...at);
  cam.fov = fov;
  cam.updateProjectionMatrix();
  return null;
};

/** Gira um deslocamento local em torno do eixo Y e soma à posição. */
const local = (base: V3, ry: number, o: V3): V3 => [
  base[0] + o[0] * Math.cos(ry) + o[2] * Math.sin(ry),
  base[1] + o[1],
  base[2] - o[0] * Math.sin(ry) + o[2] * Math.cos(ry),
];

const Scene: React.FC<{ f: number }> = ({ f }) => {
  const S = startOf;
  const E = endOf;
  const phoneTex = usePhoneTexture();
  const target = useMemo(() => new THREE.Object3D(), []);

  // marcos do áudio real
  const tTerceiro = wordFrame('c1_02', 'terceiro');
  const tDespencou = wordFrame('c1_02', 'despencou');
  const tContinuei = wordFrame('c1_02', 'Continuei');
  const tSozinha = wordFrame('c1_02', 'Sozinha');
  const tAplausos = wordFrame('c1_02', 'aplausos');
  const tAprovada = wordFrame('c1_04', 'aprovada');
  const camilaIn = S('c1_04') - 55;
  const camilaStop = S('c1_04') + 6;

  // ---------- posições e orientações ----------
  const vPos: V3 = [-0.85, 0, 0];
  const vRy = kf(f, [[LP_OFF, 0.35], [S('c1_03'), 0.45], [S('c1_04') + 10, 0.45], [S('c1_04') + 30, 0.75]]);
  const oPos: V3 = [0.3, 0, 0.25];
  const oRy = kf(f, [[LP_OFF, -0.45], [S('c1_03') - 4, -0.45], [S('c1_03') + 10, 0.05], [E('c1_03') + 4, -0.3], [S('c1_04') + 4, -0.3], [S('c1_04') + 22, 0.7]]);
  const rPos: V3 = [1.15, 0, -0.1];
  const rRy = kf(f, [[LP_OFF, -0.5], [S('c1_04') + 6, -0.5], [S('c1_04') + 26, 0.75]]);
  const cx = kf(f, [[camilaIn, 4.6], [camilaStop, 1.95]]);
  const cz = kf(f, [[camilaIn, 1.1], [camilaStop, 0.6]]);
  const cPos: V3 = [cx, 0, cz];
  const cRy = kf(f, [[camilaIn, -Math.PI / 2], [camilaStop - 8, -Math.PI / 2 + 0.2], [camilaStop + 10, -0.6]]);

  // ---------- Valentina ----------
  const vPose = kfObj(f, [
    [LP_OFF, P('storyOpen', { lookX: 0.3 })],
    [tTerceiro, P('storyBig', { lookX: 0.2 })],
    [tDespencou, P('diva', { lookX: 0.1, lookY: -0.6 })],
    [tContinuei, P('storyOpen', { lookX: 0.4 })],
    [tSozinha, P('hug', { lookX: 0.2, head: -4 })],
    [tAplausos, P('cheer', { lookX: 0.1, lookY: -0.4 })],
    [E('c1_02') + 10, P('handsHip', { lookX: 0.6, head: 6 })],
    [S('c1_04') + 6, P('handsHip', { lookX: 0.6, head: 4 })],
    [S('c1_04') + 24, P('idle', { lookX: 0.5, head: -4 })],
    [S('c1_05'), P('hug', { lookX: 0.5, head: -2 })],
    [S('c1_06') + 20, P('hug', { lookX: 0.5, lookY: 0.1, head: 4 })],
    [S('c1_06') + 110, P('idle', { lookX: 0.1, lookY: 0.45, head: 10 })],
    [LP_END, P('hug', { lookX: -0.1, lookY: 0.5, head: 12 })],
  ]);
  const vExpr = kfObj(f, [
    [LP_OFF, X('proud')],
    [tDespencou, X('surprised')],
    [tContinuei, X('proud')],
    [tAplausos, X('excited')],
    [E('c1_02') + 10, X('proud')],
    [S('c1_04') + 8, X('proud')],
    [S('c1_04') + 24, X('surprised')],
    [S('c1_05') - 4, X('forced')],
    [E('c1_05') + 5, X('forced')],
    [S('c1_06') + 40, X('worried')],
    [S('c1_06') + 130, X('sad')],
    [LP_END, X('sad')],
  ]);

  // ---------- Otávio, Rui, Camila ----------
  const oPose = kfObj(f, [
    [LP_OFF, P('glass', { lookX: -0.5 })],
    [S('c1_03') + 6, P('glass', { lookX: 0, lookY: 0.05, head: 6 })],
    [E('c1_03') + 4, P('glass', { lookX: -0.5 })],
    [S('c1_04') + 22, P('glass', { lookX: 0.4 })],
    [LP_END, P('glass', { lookX: 0.4 })],
  ]);
  const oExpr = kfObj(f, [
    [LP_OFF, X('happy')],
    [S('c1_03'), X('warm')],
    [S('c1_03') + 50, X('deadpan', { smile: 0.25 })],
    [S('c1_04') + 18, X('surprised')],
    [S('c1_05'), X('happy')],
    [LP_END, X('happy')],
  ]);
  const rPose = kfObj(f, [
    [LP_OFF, P('idle', { lookX: -0.4 })],
    [S('c1_04') + 10, P('idle', { lookX: 0.4 })],
    [S('c1_05'), P('cheer', { lookX: 0.3, lookY: -0.2 })],
    [E('c1_05') + 10, P('storyOpen', { lookX: 0.4 })],
    [LP_END, P('storyOpen', { lookX: 0.4 })],
  ]);
  const rExpr = kfObj(f, [[LP_OFF, X('happy')], [S('c1_04') + 12, X('surprised')], [S('c1_05'), X('excited')], [LP_END, X('happy')]]);
  const cPose = kfObj(f, [
    [camilaIn, P('idle', { lookX: 0 })],
    [camilaStop, P('idle', { lookX: -0.2, tilt: 0 })],
    [S('c1_04') + 14, P('phoneUp', { aR1: 28, aR2: -120, lookX: -0.1, lookY: 0.1, tilt: 0 })],
    [E('c1_05') - 10, P('phoneUp', { aR1: 28, aR2: -120, lookX: -0.3, tilt: 0 })],
    [LP_END, P('storyOpen', { lookX: -0.4 })],
  ]);
  const cExpr = kfObj(f, [[camilaIn, X('excited')], [LP_END, X('happy')]]);
  const show = kf(f, [[camilaStop - 4, 0], [S('c1_04') + 14, 1], [E('c1_05') - 6, 1], [E('c1_05') + 16, 0]]);

  // celular: na mão (abaixado) -> erguido à frente do peito, tela para frente
  const phoneLocal: V3 = [0.2 - show * 0.1, 0.92 + show * 0.36, 0.12 + show * 0.2];
  const phoneWorld = local(cPos, cRy, phoneLocal);
  const phoneNormal: V3 = [Math.sin(cRy), 0, Math.cos(cRy)];

  const laugh = Math.max(
    kf(f, [[tAplausos, 0], [tAplausos + 10, 1], [tAplausos + 50, 0]]),
    kf(f, [[E('c1_03') - 10, 0], [E('c1_03') + 4, 1], [E('c1_03') + 40, 0]]),
  );

  // ---------- câmera ----------
  const vHead: V3 = [-0.85, 1.6, 0];
  const shots: Shot[] = [
    {
      from: LP_OFF, to: S('c1_03') - 6, keys: [
        { f: LP_OFF, pos: [3.4, 0.9, 4.4], at: [-0.3, 1.25, 0], fov: 36 },
        { f: tDespencou, pos: [0.9, 1.5, 3.2], at: [-0.6, 1.45, 0], fov: 34 },
        { f: S('c1_03') - 6, pos: [-0.2, 1.75, 2.35], at: [-0.75, 1.55, 0], fov: 32 },
      ],
    },
    {
      from: S('c1_03') - 6, to: camilaIn, keys: [
        { f: S('c1_03') - 6, pos: [0.35, 1.45, 1.55], at: [0.1, 1.42, 0.2], fov: 30 },
        { f: camilaIn, pos: [0.5, 1.5, 2.3], at: [0.1, 1.4, 0.2], fov: 32 },
      ],
    },
    {
      from: camilaIn, to: tAprovada - 10, keys: [
        { f: camilaIn, pos: [2.2, 1.55, 4.6], at: [3.6, 1.2, 0.9], fov: 34 },
        { f: camilaStop, pos: [1.4, 1.55, 4.0], at: [1.4, 1.25, 0.5], fov: 34 },
        { f: tAprovada - 10, pos: [1.5, 1.5, 3.3], at: [1.7, 1.4, 0.5], fov: 32 },
      ],
    },
    {
      // zoom na tela do celular
      from: tAprovada - 10, to: S('c1_05') + 4, keys: [
        { f: tAprovada - 10, pos: local(phoneWorld, cRy, [0.25, 0.12, 1.1]), at: phoneWorld, fov: 30 },
        { f: E('c1_04') - 6, pos: local(phoneWorld, cRy, [0.02, 0.02, 0.36]), at: phoneWorld, fov: 26 },
        { f: S('c1_05') + 4, pos: local(phoneWorld, cRy, [0.0, 0.02, 0.3]), at: phoneWorld, fov: 25 },
      ],
    },
    {
      // contraplano: por cima do ombro da Camila até o rosto da Valentina
      from: S('c1_05') + 4, to: LP_END + 1, keys: [
        { f: S('c1_05') + 4, pos: [2.6, 1.75, 1.6], at: [0.7, 1.45, 0], fov: 34 },
        { f: E('c1_05') + 6, pos: [1.4, 1.7, 2.4], at: [-0.2, 1.5, 0], fov: 32 },
        { f: LP_END, pos: [-0.25, 1.72, 1.75], at: vHead, fov: 30 },
      ],
    },
  ];
  const cam = camAt(f, shots);
  void phoneNormal;

  // ---------- luz principal (holofote com sombra) ----------
  const spotX = kf(f, [[LP_OFF, -0.85], [S('c1_04') + 8, -0.85], [S('c1_04') + 50, 1.95], [E('c1_05') + 10, 1.95], [LP_END, 1.4]]);
  target.position.set(spotX, 0.9, 0.2);

  return (
    <>
      <CameraRig pos={cam.pos} at={cam.at} fov={cam.fov} />
      <color attach="background" args={['#12051A']} />
      <fog attach="fog" args={['#1A0822', 7, 20]} />
      <ambientLight color="#8A6AAA" intensity={0.6} />
      <hemisphereLight args={['#C9A0E0', '#3A0F26', 0.55]} />
      <primitive object={target} />
      <spotLight
        position={[spotX + 1.4, 6.5, 3.6]}
        target={target}
        angle={0.36}
        penumbra={0.65}
        intensity={3.2}
        decay={0}
        color="#FFE6C0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-4, 3, 6]} intensity={0.45} color="#F6C3CF" />
      <pointLight position={[-0.6, 2.2, 1.6]} intensity={0.35} distance={4} decay={0} color="#C9A0E0" />
      <directionalLight position={[1, 4, -6]} intensity={1.0} color="#E8C27A" />

      <Hall3D frame={f} laugh={laugh} />

      <group position={vPos} rotation={[0, vRy, 0]}>
        <Valentina3D id="v" frame={f} pose={vPose} expr={vExpr} talk={mouthOpen(f, 'valentina')} gesture={speaking(f, 'valentina')} />
      </group>
      <group position={[oPos[0], laugh * Math.abs(Math.sin(f * 0.5)) * 0.02, oPos[2]]} rotation={[0, oRy, 0]}>
        <Otavio3D id="o" frame={f} pose={oPose} expr={oExpr} talk={mouthOpen(f, 'otavio')} gesture={speaking(f, 'otavio') * 0.6} />
      </group>
      <group position={[rPos[0], laugh * Math.abs(Math.sin(f * 0.5 + 1)) * 0.035, rPos[2]]} rotation={[0, rRy, 0]}>
        <Rui3D id="r" frame={f} pose={rPose} expr={rExpr} talk={mouthOpen(f, 'rui')} gesture={speaking(f, 'rui')} />
      </group>
      <group position={cPos} rotation={[0, cRy, 0]}>
        <Camila3D
          id="c"
          frame={f}
          pose={{ ...cPose, walk: walkPhase(f, camilaIn, camilaStop) }}
          expr={cExpr}
          talk={mouthOpen(f, 'camila')}
          gesture={speaking(f, 'camila') * 0.5}
          phone={
            <group position={phoneLocal} rotation={[-0.15 * show, 0, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.085, 0.17, 0.012]} />
                <Mat c="#1B0A14" rough={0.3} metal={0.4} />
              </mesh>
              <mesh position={[0, 0, 0.0065]}>
                <planeGeometry args={[0.075, 0.15]} />
                <meshBasicMaterial map={phoneTex} toneMapped={false} />
              </mesh>
              <pointLight position={[0, 0, 0.12]} color="#FFE3B0" intensity={0.25 * show} distance={0.8} decay={0} />
            </group>
          }
        />
      </group>
    </>
  );
};

export const TesteLowPoly: React.FC = () => {
  const lf = useCurrentFrame();
  const f = lf + LP_OFF;
  const lines = TL.lines.filter((l) => l.startFrame >= LP_OFF && l.startFrame < LP_END);
  const fadeIn = interpolate(lf, [0, 12], [1, 0], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(lf, [LP_DURATION - 14, LP_DURATION - 1], [0, 1], { extrapolateLeft: 'clamp' });
  return (
    <AbsoluteFill style={{ backgroundColor: '#12051A' }}>
      {lines.map((l) => (
        <Sequence key={l.id} from={l.startFrame - LP_OFF} durationInFrames={l.env.length + 6} layout="none">
          <Html5Audio src={staticFile(`audio/${l.id}.mp3`)} />
        </Sequence>
      ))}
      <Html5Audio src={staticFile('audio/ambiente.mp3')} trimBefore={LP_OFF} volume={(fr) => interpolate(fr, [0, 20, LP_DURATION - 20, LP_DURATION], [0, 0.22, 0.22, 0], { extrapolateRight: 'clamp' })} />
      <ThreeCanvas width={1920} height={1080} shadows gl={{ antialias: true, toneMappingExposure: 1.15 }}>
        <Scene f={f} />
      </ThreeCanvas>
      <Vignette strength={1.1} />
      <Subtitles frame={f} />
      <div style={{ position: 'absolute', top: 36, left: 48, fontFamily: sans, fontSize: 16, letterSpacing: 6, color: C.goldLight, opacity: 0.6 }}>
        TESTE LOW POLY · CAPÍTULO 1
      </div>
      <AbsoluteFill style={{ backgroundColor: '#000', opacity: clamp(Math.max(fadeIn, fadeOut)) }} />
    </AbsoluteFill>
  );
};
