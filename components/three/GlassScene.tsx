'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { useEffect, useMemo, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { finishes } from '../content';

export type Motion = { x: number; y: number };
export type SceneProps = {
  motion: RefObject<Motion>;
  finish?: number;
  revision?: number;
  active: boolean;
  reduced: boolean;
  onReady: () => void;
  onFailure: () => void;
};

const damp = THREE.MathUtils.damp;
const front = new THREE.Vector3();
const floorHeight = -1.12;

function Studio() {
  return <Environment resolution={128} frames={1}>
    <color attach="background" args={['#22232b']} />
    <Lightformer intensity={4.2} color="#eceeff" position={[-2, 5, 1]} rotation={[Math.PI / 2, 0, -.22]} scale={[8, 2.1, 1]} />
    <Lightformer intensity={2.4} color="#a1b8ff" position={[-5, .7, 1]} rotation={[0, Math.PI / 2, 0]} scale={[2.3, 7, 1]} />
    <Lightformer intensity={5} color="#fffff3" position={[5, 1.5, -3]} rotation={[0, -Math.PI / 2.5, 0]} scale={[1.1, 7, 1]} />
    <Lightformer intensity={2.0} color="#ffd4a2" position={[1.5, .15, 4]} rotation={[0, Math.PI, 0]} scale={[5.5, .2, 1]} />
    <Lightformer intensity={3.2} color="#d3e2ff" position={[1, 1, -6]} rotation={[0, 0, -.35]} scale={[6, .3, 1]} />
  </Environment>;
}

function slabGeometry() {
  const width = 2.44;
  const height = 1.7;
  const depth = .13;
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, -height / 2);
  shape.lineTo(width / 2, -height / 2);
  shape.lineTo(width / 2, height / 2);
  shape.lineTo(-width / 2, height / 2);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 3, steps: 1,
  });
  geometry.translate(0, 0, -depth / 2);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / width + .5, position.getY(i) / height + .5);
  }
  return geometry;
}

const vertexShader = `varying vec2 vUv;
varying vec3 vPosition;
void main() { vUv = uv; vPosition = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const backdropShader = `varying vec3 vPosition;
void main() {
  vec2 p = vec2(vPosition.x * .3, (vPosition.y - 1.35) * .52);
  float pool = exp(-dot(p * vec2(.95, 1.4), p * vec2(.95, 1.4)));
  float strip = exp(-pow((p.x + .5 * p.y + .33) * 5.1, 2.0)) * exp(-p.y * p.y * 1.8);
  vec2 spillPosition = vec2(vPosition.x * .24, (vPosition.z - .45) * .38);
  float spill = exp(-dot(spillPosition, spillPosition)) * (1.0 - smoothstep(-1.1, .2, vPosition.y));
  vec3 color = vec3(.009, .010, .014) + pool * vec3(.023, .025, .034) + strip * vec3(.016, .018, .025) + spill * vec3(.010, .012, .018);
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const causticShader = `varying vec2 vUv;
uniform float uLight;
uniform float uTime;
void main() {
  vec2 p = (vUv - .5) * vec2(2.0, 2.0);
  p.x -= uLight * (.18 + abs(p.y) * .28);
  float fade = exp(-dot(p * vec2(1.05, 2.5), p * vec2(1.05, 2.5)) * 2.0);
  float streak = p.y + p.x * .23 - .07 * sin(p.x * 6.0 + uTime * .38);
  float white = exp(-abs(streak) * 118.) * .45 + exp(-abs(streak) * 22.) * .12;
  float reflected = exp(-abs(p.x + .26 * sin(p.y * 8.) - p.y * 1.9) * 31.) * .25;
  float ray = streak + p.x * .045 + .022;
  vec3 rgb = exp(-abs(ray + vec3(.016, .0, -.021)) * 97.) * .53;
  vec3 light = vec3(1.0, .96, .89) * (white + reflected) + rgb * .39;
  float mask = (1.0 - smoothstep(.68, 1.0, abs(p.x))) * (1.0 - smoothstep(.67, 1.0, abs(p.y)));
  gl_FragColor = vec4(light * fade * mask, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function studioSweep() {
  const profile = [[floorHeight, 6]];
  for (let step = 0; step <= 16; step++) {
    const angle = step * Math.PI / 32;
    profile.push([floorHeight + 1.65 * (1 - Math.cos(angle)), -2.35 - 1.65 * Math.sin(angle)]);
  }
  profile.push([6, -4]);
  const geometry = new THREE.PlaneGeometry(18, 1, 1, profile.length - 1);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const [y, z] = profile[Math.round(uv.getY(i) * (profile.length - 1))];
    position.setY(i, y);
    position.setZ(i, z);
  }
  return geometry;
}

function Caustics({ motion, reduced }: SceneProps) {
  const uniforms = useMemo(() => ({ uLight: { value: 0 }, uTime: { value: 0 } }), []);
  const liveLight = useRef<THREE.PointLight>(null);
  const backdrop = useMemo(studioSweep, []);
  useEffect(() => () => backdrop.dispose(), [backdrop]);
  useFrame(({ clock }, delta) => {
    const { x } = motion.current;
    uniforms.uLight.value = reduced ? x : damp(uniforms.uLight.value, x, 5, delta);
    uniforms.uTime.value = reduced ? 0 : clock.elapsedTime;
    if (!liveLight.current) return;
    const target = x * 2.8;
    liveLight.current.position.x = reduced ? target : damp(liveLight.current.position.x, target, 5, delta);
  });

  return <>
    <pointLight ref={liveLight} position={[0, 1.9, 1.15]} color="#fffbec" intensity={25} decay={2} distance={11} />
    <mesh geometry={backdrop}>
      <shaderMaterial vertexShader={vertexShader} fragmentShader={backdropShader} />
    </mesh>
    <mesh position={[0, floorHeight + .009, .65]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[8.5, 5.6]} />
      <shaderMaterial uniforms={uniforms} vertexShader={vertexShader} fragmentShader={causticShader}
        transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  </>;
}

function finishTexture(index: number) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  if (index === 2) {
    ctx.strokeStyle = 'rgba(220,235,228,0.75)';
    ctx.lineWidth = 2;
    for (let x = -420; x < 540; x += 15) {
      ctx.beginPath();
      ctx.moveTo(x, -12);
      ctx.bezierCurveTo(x + 380, 124, x - 36, 359, x + 356, 524);
      ctx.stroke();
    }
  } else if (index === 4) {
    for (let x = 0; x < 512; x += 23) {
      const rib = ctx.createLinearGradient(x, 0, x + 23, 0);
      rib.addColorStop(0, 'rgb(90,90,90)');
      rib.addColorStop(.32, 'rgb(196,196,196)');
      rib.addColorStop(.54, 'rgb(250,250,250)');
      rib.addColorStop(1, 'rgb(80,80,80)');
      ctx.fillStyle = rib;
      ctx.fillRect(x, 0, 23, 512);
    }
  } else {
    for (let i = 0; i < 11; i++) {
      const x = i * 48 - 20;
      ctx.strokeStyle = i % 3 === 0 ? '#9d775e' : '#84907d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 540);
      ctx.quadraticCurveTo(x + 120, 360, x + 32, 240 - (i % 4) * 60);
      ctx.stroke();
      for (let j = 0; j < 6; j++) {
        ctx.save();
        ctx.translate(x + 37 + (j % 2 ? -22 : 22), 460 - j * 35 - (i % 4) * 20);
        ctx.rotate(j % 2 ? .66 : -.66);
        ctx.fillStyle = (i + j) % 3 === 0 ? '#b4a18b' : '#748476';
        ctx.beginPath();
        ctx.ellipse(0, 0, 5 + j % 3, 23 - j * 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }
  const map = new THREE.CanvasTexture(canvas);
  if (index !== 4) map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function Panel({ motion, finish = 0, reduced }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.MeshPhysicalMaterial>(null);
  const etchedLayer = useRef<THREE.MeshStandardMaterial>(null);
  const printedLayer = useRef<THREE.MeshStandardMaterial>(null);
  const materialColor = useMemo(() => new THREE.Color(), []);
  const geometry = useMemo(slabGeometry, []);
  const maps = useMemo(() => [finishTexture(2), finishTexture(4), finishTexture(5)], []);
  useEffect(() => () => {
    geometry.dispose();
    maps.forEach((map) => map.dispose());
  }, [geometry, maps]);

  useFrame((_, delta) => {
    if (!group.current || !material.current || !etchedLayer.current || !printedLayer.current) return;
    const settings = finishes[finish];
    const { x, y } = motion.current;
    const glass = material.current;
    const approach = reduced ? 1 : 1 - Math.exp(-7 * delta);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -.26 + x, approach);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -.12 + y, approach);
    glass.color.lerp(materialColor.set(settings.color), approach);
    glass.transmission = THREE.MathUtils.lerp(glass.transmission, settings.transmission, approach);
    glass.roughness = THREE.MathUtils.lerp(glass.roughness, settings.roughness, approach);
    glass.metalness = THREE.MathUtils.lerp(glass.metalness, settings.metalness, approach);
    glass.dispersion = THREE.MathUtils.lerp(glass.dispersion, settings.dispersion, approach);
    glass.bumpScale = THREE.MathUtils.lerp(glass.bumpScale, finish === 4 ? .025 : 0, approach);
    etchedLayer.current.opacity = THREE.MathUtils.lerp(etchedLayer.current.opacity, finish === 2 ? .6 : 0, approach);
    printedLayer.current.opacity = THREE.MathUtils.lerp(printedLayer.current.opacity, finish === 5 ? .9 : 0, approach);
  });

  return <group ref={group} position={[0, -.08, 0]} rotation={[-.12, -.26, -.045]}>
    <mesh geometry={geometry}>
      <meshPhysicalMaterial ref={material} transmission={1} ior={1.49} roughness={.09} thickness={.44} envMapIntensity={1.5} bumpMap={maps[1]} bumpScale={0} />
    </mesh>
    <mesh position={[0, 0, .067]}>
      <planeGeometry args={[2.42, 1.69]} />
      <meshStandardMaterial ref={etchedLayer} map={maps[0]} transparent opacity={0} roughness={.68} depthWrite={false} />
    </mesh>
    <mesh position={[0, 0, .072]}>
      <planeGeometry args={[2.42, 1.69]} />
      <meshStandardMaterial ref={printedLayer} map={maps[2]} transparent opacity={0} roughness={.48} depthWrite={false} />
    </mesh>
  </group>;
}

function Camera({ onReady, finish, revision }: SceneProps) {
  const { camera, size, invalidate } = useThree();
  const ready = useRef(false);
  useEffect(() => {
    camera.position.set(0, .34, 4.5 * Math.max(1, 1.1 / (size.width / size.height)));
    camera.lookAt(front.set(0, -.05, 0));
    invalidate();
  }, [camera, size.width, size.height, invalidate]);
  useEffect(() => { invalidate(); }, [invalidate, finish, revision]);
  useFrame(() => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });
  return null;
}

export default function GlassScene(props: SceneProps) {
  const { active, reduced, onFailure } = props;
  return <Canvas dpr={[1, 1.45]} frameloop={active && !reduced ? 'always' : 'demand'}
    gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}
    onCreated={({ gl }) => {
      let failed = false;
      gl.debug.onShaderError = () => {
        if (failed) return;
        failed = true;
        queueMicrotask(onFailure);
      };
    }}
    camera={{ position: [0, .34, 4.5], fov: 36, near: .1, far: 35 }}
    fallback={null}>
    <color attach="background" args={['#181820']} />
    <fog attach="fog" args={['#181820', 5.5, 12]} />
    <Studio />
    <ambientLight intensity={.55} />
    <Caustics {...props} />
    <Panel {...props} />
    <Camera {...props} />
  </Canvas>;
}
