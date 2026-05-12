"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Bag3D } from "./Bag3D";

type Props = {
  color: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
};

function CameraDolly({
  pointerRef,
  scrollRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}) {
  useFrame((state, delta) => {
    const target = {
      z: 3.1 + scrollRef.current * 0.6,
      y: 0.25 - pointerRef.current.y * 0.05 - scrollRef.current * 0.15,
      x: pointerRef.current.x * 0.08,
    };
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, target.z, 3, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, target.y, 3, delta);
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, target.x, 3, delta);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene({ color, pointerRef, scrollRef }: Props) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.25, 3.1], fov: 32 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0005}
        shadow-camera-near={0.5}
        shadow-camera-far={12}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2}
        shadow-camera-bottom={-2}
      />
      <directionalLight position={[-3, 2.5, 3]} intensity={0.35} color="#aac8ff" />
      <directionalLight position={[0, 2, -4]} intensity={0.55} color="#D4FF3A" />

      <Bag3D color={color} pointerRef={pointerRef} scrollRef={scrollRef} />

      <ContactShadows
        opacity={0.42}
        scale={6}
        blur={2.6}
        far={2}
        resolution={1024}
        position={[0, -0.78, 0]}
        color="#0a0a0f"
      />

      <Environment preset="studio" />

      <CameraDolly pointerRef={pointerRef} scrollRef={scrollRef} />
    </Canvas>
  );
}
