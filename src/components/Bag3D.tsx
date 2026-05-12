"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

function shade(hex: string, amount: number): string {
  const h = hex.replace("#", "");
  const r = Math.max(0, Math.min(255, parseInt(h.slice(0, 2), 16) + amount * 255));
  const g = Math.max(0, Math.min(255, parseInt(h.slice(2, 4), 16) + amount * 255));
  const b = Math.max(0, Math.min(255, parseInt(h.slice(4, 6), 16) + amount * 255));
  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function makeHandleCurve(span: number, lift: number): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-span, 0, 0),
      new THREE.Vector3(-span * 0.85, lift * 0.55, 0),
      new THREE.Vector3(-span * 0.45, lift * 0.95, 0),
      new THREE.Vector3(0, lift, 0),
      new THREE.Vector3(span * 0.45, lift * 0.95, 0),
      new THREE.Vector3(span * 0.85, lift * 0.55, 0),
      new THREE.Vector3(span, 0, 0),
    ],
    false,
    "catmullrom",
    0.45,
  );
  return new THREE.TubeGeometry(curve, 96, 0.038, 18, false);
}

type Props = {
  color: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
};

export function Bag3D({ color, pointerRef, scrollRef }: Props) {
  const group = useRef<THREE.Group>(null);
  const startTime = useRef<number | null>(null);

  const handleGeom = useMemo(() => makeHandleCurve(0.5, 0.55), []);
  const ringGeom = useMemo(() => new THREE.TorusGeometry(0.055, 0.014, 16, 36), []);
  const snapGeom = useMemo(() => new THREE.CylinderGeometry(0.045, 0.045, 0.01, 32), []);
  const sideShadow = useMemo(() => shade(color, -0.08), [color]);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (startTime.current === null) startTime.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - (startTime.current ?? 0);

    const intro = THREE.MathUtils.smoothstep(t, 0, 1.4);
    const idleY = Math.sin(t * 0.45) * 0.22;
    const idleX = Math.sin(t * 0.55 + 1.1) * 0.05;
    const bob = Math.sin(t * 0.9) * 0.035;

    const pX = THREE.MathUtils.clamp(pointerRef.current.y * 0.12, -0.1, 0.1);
    const pY = THREE.MathUtils.clamp(pointerRef.current.x * 0.28, -0.18, 0.18);

    const startY = -Math.PI / 3;
    const startScale = 0.72;

    const targetY = THREE.MathUtils.lerp(startY, idleY + pY, intro);
    const targetX = THREE.MathUtils.lerp(0, idleX + pX, intro);
    const targetScale = THREE.MathUtils.lerp(startScale, 1 - scrollRef.current * 0.18, intro);
    const targetPosY = THREE.MathUtils.lerp(-0.55, -0.05 + bob - scrollRef.current * 0.6, intro);

    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 5, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 5, delta);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetPosY, 5, delta);
    const ns = THREE.MathUtils.damp(group.current.scale.x, targetScale, 6, delta);
    group.current.scale.setScalar(ns);
  });

  const isLight = color.toLowerCase() === "#f8f7f4" || color.toLowerCase() === "#ffffff";
  const patchColor = isLight ? "#0a0a0f" : "#0a0a0f";

  return (
    <group ref={group} position={[0, -0.05, 0]}>
      <RoundedBox
        args={[1.55, 0.16, 0.7]}
        radius={0.07}
        smoothness={6}
        position={[0, -0.62, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0a0a0f" roughness={0.35} metalness={0.05} />
      </RoundedBox>

      <RoundedBox args={[1.42, 1.12, 0.65]} radius={0.2} smoothness={8} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={color}
          roughness={0.62}
          metalness={0.02}
          clearcoat={0.18}
          clearcoatRoughness={0.45}
          sheen={0.45}
          sheenRoughness={0.85}
          sheenColor={shade(color, 0.06)}
          envMapIntensity={0.85}
        />
      </RoundedBox>

      <RoundedBox
        args={[1.46, 0.18, 0.69]}
        radius={0.07}
        smoothness={6}
        position={[0, 0.5, 0]}
        castShadow
      >
        <meshPhysicalMaterial
          color={sideShadow}
          roughness={0.55}
          clearcoat={0.2}
          envMapIntensity={0.7}
        />
      </RoundedBox>

      <group position={[0, -0.1, 0.34]}>
        <RoundedBox args={[0.38, 0.22, 0.022]} radius={0.025} smoothness={4} castShadow>
          <meshStandardMaterial color={patchColor} roughness={0.5} metalness={0.1} />
        </RoundedBox>
        <mesh position={[0, 0.045, 0.014]}>
          <planeGeometry args={[0.26, 0.025]} />
          <meshStandardMaterial color="#D4FF3A" roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.045, 0.014]}>
          <planeGeometry args={[0.18, 0.012]} />
          <meshStandardMaterial color="#D4FF3A" roughness={0.4} opacity={0.65} transparent />
        </mesh>
      </group>

      <mesh geometry={snapGeom} position={[0, 0.42, 0.345]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#c0c4cc" metalness={0.95} roughness={0.22} envMapIntensity={1.4} />
      </mesh>

      {([
        [-0.5, 0.58, 0.22],
        [0.5, 0.58, 0.22],
        [-0.5, 0.58, -0.22],
        [0.5, 0.58, -0.22],
      ] as const).map(([x, y, z], i) => (
        <mesh
          key={i}
          geometry={ringGeom}
          position={[x, y, z]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <meshStandardMaterial
            color="#c8ccd2"
            metalness={0.95}
            roughness={0.2}
            envMapIntensity={1.6}
          />
        </mesh>
      ))}

      <mesh geometry={handleGeom} position={[0, 0.62, 0.22]} castShadow>
        <meshStandardMaterial color="#0a0a0f" roughness={0.42} metalness={0.05} envMapIntensity={1} />
      </mesh>
      <mesh geometry={handleGeom} position={[0, 0.62, -0.22]} castShadow>
        <meshStandardMaterial color="#0a0a0f" roughness={0.42} metalness={0.05} envMapIntensity={1} />
      </mesh>

      <mesh position={[0, -0.76, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.1, 48]} />
        <meshBasicMaterial color="#0a0a0f" transparent opacity={0.1} />
      </mesh>
    </group>
  );
}
