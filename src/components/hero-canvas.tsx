"use client";

import { Center, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useState } from "react";
import type { Group } from "three";

const heroModelUrl =
  "/objects/Meshy_AI_Moccamaster_Select_Co_0506111648_texture.glb";

type HeroModelProps = {
  isDragging: boolean;
};

function HeroModel({ isDragging }: HeroModelProps) {
  const groupRef = useRef<Group>(null);
  const gltf = useGLTF(heroModelUrl);

  useFrame((_, delta) => {
    if (!isDragging && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.11;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={gltf.scene} />
      </Center>
    </group>
  );
}

function HeroScene() {
  const groupRef = useRef<Group>(null);
  const [dragging, setDragging] = useState(false);

  useFrame((_, delta) => {
    if (!dragging && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.11;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <spotLight
        position={[6, 8, 5]}
        angle={0.42}
        penumbra={1}
        intensity={2.1}
        color="#ffe8c8"
      />
      <directionalLight
        position={[-5, 3, -4]}
        intensity={0.9}
        color="#c9a227"
      />

      <group ref={groupRef} scale={1.05} position={[0, -0.25, 0]}>
        <HeroModel isDragging={dragging} />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2}
        minAzimuthAngle={-Math.PI / 2.5}
        maxAzimuthAngle={Math.PI / 2.5}
        enableDamping
        dampingFactor={0.06}
        onStart={() => setDragging(true)}
        onEnd={() => setDragging(false)}
      />
    </>
  );
}

function CanvasFallback() {
  return (
    <div
      className="flex h-full min-h-[280px] w-full items-center justify-center rounded-2xl border border-white/10 bg-surface/80 md:min-h-[420px]"
      aria-hidden
    >
      <div className="h-10 w-10 animate-pulse rounded-full bg-bronze/25" />
    </div>
  );
}

export function HeroCanvas() {
  return (
    <section
      aria-label="Interactive 3D preview of a premium espresso machine"
      className="relative h-[min(52vh,520px)] w-full md:h-[min(58vh,620px)]"
    >
      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [2.8, 1.35, 4.1], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          dpr={[1, 2]}
          className="touch-none rounded-2xl"
        >
          <HeroScene />
        </Canvas>
      </Suspense>
      <p className="sr-only">
        Drag to rotate the 3D espresso machine preview. Keyboard users can
        explore product imagery and specifications below.
      </p>
    </section>
  );
}

useGLTF.preload(heroModelUrl);
