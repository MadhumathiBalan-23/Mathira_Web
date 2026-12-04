"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sky, Float } from "@react-three/drei";
import * as THREE from "three";
import { useViewport3D } from "@/hooks/useViewport3D";

/**
 * Procedural rolling organic farm terrain with subtle elevation.
 */
function FarmTerrain() {
  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(36, 24, 48, 32);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      // Gentle rolling hills at the back and sides, flatter foreground for garden rows
      const hill =
        Math.sin(x * 0.28) * Math.cos(z * 0.32) * 0.65 +
        Math.sin(x * 0.12 + 1.2) * 0.4;
      const backSlope = z < -3 ? Math.abs(z + 3) * 0.14 : 0;
      pos.setY(i, hill * 0.45 + backSlope - 1.55);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial
        color="#2d6a4f"
        roughness={0.92}
        metalness={0.02}
      />
    </mesh>
  );
}

/**
 * Procedural coconut tree with curved trunk and animated swaying palm fronds.
 */
function CoconutTree({
  position,
  scale = 1,
  lean = 0.08,
  phase = 0,
}: {
  position: [number, number, number];
  scale?: number;
  lean?: number;
  phase?: number;
}) {
  const crownRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!crownRef.current) return;
    const t = state.clock.getElapsedTime() + phase;
    crownRef.current.rotation.z = Math.sin(t * 1.1) * 0.045;
    crownRef.current.rotation.x = Math.cos(t * 0.85) * 0.03;
  });

  const trunkSegments = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => ({
      y: i * 0.48,
      x: Math.sin(i * 0.22) * lean * 2.2,
      rTop: 0.14 - i * 0.011,
      rBot: 0.16 - i * 0.011,
      rotZ: -lean * (i * 0.15),
    }));
  }, [lean]);

  const fronds = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => ({
      angle: (i / 7) * Math.PI * 2,
      tilt: 0.42 + (i % 2) * 0.14,
    }));
  }, []);

  return (
    <group position={position} scale={scale}>
      {/* Segmented curved trunk */}
      {trunkSegments.map((seg, idx) => (
        <mesh
          key={idx}
          position={[seg.x, seg.y, 0]}
          rotation={[0, 0, seg.rotZ]}
          castShadow
        >
          <cylinderGeometry args={[seg.rTop, seg.rBot, 0.52, 8]} />
          <meshStandardMaterial color="#7c5338" roughness={0.9} />
        </mesh>
      ))}

      {/* Crown of coconuts + animated fronds */}
      <group
        ref={crownRef}
        position={[trunkSegments[6].x, trunkSegments[6].y + 0.25, 0]}
      >
        {/* Coconuts cluster */}
        {[
          [0.14, -0.1, 0.08],
          [-0.12, -0.12, 0.1],
          [0.02, -0.14, -0.13],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} castShadow>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial color="#3f2e1e" roughness={0.75} />
          </mesh>
        ))}

        {/* Swaying palm fronds */}
        {fronds.map((f, idx) => (
          <group key={idx} rotation={[0, f.angle, 0]}>
            <mesh
              position={[0.72, 0.05, 0]}
              rotation={[0, 0, -f.tilt]}
              castShadow
            >
              <boxGeometry args={[1.45, 0.04, 0.28]} />
              <meshStandardMaterial color="#16a34a" roughness={0.6} />
            </mesh>
            <mesh
              position={[1.45, -0.35, 0]}
              rotation={[0, 0, -f.tilt - 0.35]}
              castShadow
            >
              <boxGeometry args={[0.75, 0.035, 0.2]} />
              <meshStandardMaterial color="#15803d" roughness={0.65} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * Stylized raised organic vegetable garden rows with cabbages, tomatoes & carrots.
 */
function GardenRows() {
  const rowOffsets = [-1.8, -0.6, 0.6];

  return (
    <group position={[1.4, -1.42, -0.8]} rotation={[0, -0.25, 0]}>
      {rowOffsets.map((zOffset, rIdx) => (
        <group key={rIdx} position={[0, 0, zOffset]}>
          {/* Dark organic soil bed */}
          <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
            <boxGeometry args={[4.4, 0.22, 0.72]} />
            <meshStandardMaterial color="#4a3728" roughness={0.95} />
          </mesh>

          {/* Crops along the row */}
          {[-1.6, -0.8, 0, 0.8, 1.6].map((xPos, cIdx) => {
            if (rIdx === 0) {
              // Leafy organic cabbages
              return (
                <group key={cIdx} position={[xPos, 0.3, 0]}>
                  <mesh castShadow>
                    <dodecahedronGeometry args={[0.2, 1]} />
                    <meshStandardMaterial color="#22c55e" roughness={0.55} />
                  </mesh>
                </group>
              );
            }
            if (rIdx === 1) {
              // Tomato bushes with ripe red tomatoes
              return (
                <group key={cIdx} position={[xPos, 0.32, 0]}>
                  <mesh castShadow>
                    <sphereGeometry args={[0.18, 10, 10]} />
                    <meshStandardMaterial color="#15803d" roughness={0.7} />
                  </mesh>
                  <mesh position={[0.12, 0.06, 0.1]} castShadow>
                    <sphereGeometry args={[0.065, 10, 10]} />
                    <meshStandardMaterial color="#ef4444" roughness={0.25} />
                  </mesh>
                  <mesh position={[-0.1, 0.08, -0.08]} castShadow>
                    <sphereGeometry args={[0.055, 10, 10]} />
                    <meshStandardMaterial color="#dc2626" roughness={0.25} />
                  </mesh>
                </group>
              );
            }
            // Carrots peeking out with leafy tops
            return (
              <group key={cIdx} position={[xPos, 0.25, 0]}>
                <mesh position={[0, -0.02, 0]} rotation={[Math.PI, 0, 0]} castShadow>
                  <coneGeometry args={[0.075, 0.18, 10]} />
                  <meshStandardMaterial color="#f97316" roughness={0.45} />
                </mesh>
                <mesh position={[0, 0.14, 0]} castShadow>
                  <coneGeometry args={[0.1, 0.22, 6]} />
                  <meshStandardMaterial color="#16a34a" roughness={0.6} />
                </mesh>
              </group>
            );
          })}
        </group>
      ))}
    </group>
  );
}

/**
 * Floating stylized golden morning particles over the farm.
 */
function MorningPollen({ count = 36 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 37.719) * 43758.5453;
      arr[i * 3] = (s1 - Math.floor(s1) - 0.5) * 12;
      arr[i * 3 + 1] = (s2 - Math.floor(s2)) * 3.5 - 0.5;
      arr[i * 3 + 2] = (s3 - Math.floor(s3) - 0.5) * 6;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.position.y = Math.sin(t * 0.4) * 0.12;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color="#fbbf24"
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Subtle camera breathing + mouse parallax rig.
 */
function FarmCameraRig() {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const targetX = state.pointer.x * 0.45 + Math.sin(t * 0.25) * 0.18;
    const targetY = 1.05 + state.pointer.y * 0.22 + Math.cos(t * 0.3) * 0.08;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.04
    );
    state.camera.lookAt(0.8, -0.35, -1.5);
  });

  return null;
}

export default function FarmHeroScene() {
  const { canRenderWebGL, dpr, isDesktop } = useViewport3D();

  // Graceful static fallback on prefers-reduced-motion or before hydration
  if (!canRenderWebGL) {
    return null;
  }

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden opacity-85"
      aria-hidden="true"
    >
      <Canvas
        shadows={isDesktop}
        dpr={dpr}
        camera={{ position: [0, 1.05, 6.2], fov: 44 }}
        gl={{
          antialias: isDesktop,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <fog attach="fog" args={["#FAF9F6", 7.5, 22]} />

        <Sky
          distance={450000}
          sunPosition={[8, 2.2, -12]}
          inclination={0.48}
          azimuth={0.22}
          turbidity={4}
          rayleigh={0.8}
        />

        <hemisphereLight args={["#fef3c7", "#14532d", 0.9]} />
        <directionalLight
          position={[8, 9, 5]}
          intensity={1.5}
          color="#fffbeb"
          castShadow={isDesktop}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        <FarmCameraRig />
        <FarmTerrain />
        <GardenRows />

        {/* Stylized Coconut Trees framing the farm */}
        <CoconutTree position={[4.5, -1.3, -2.6]} scale={1.1} lean={0.12} phase={0} />
        <CoconutTree position={[2.2, -1.1, -4.4]} scale={0.92} lean={-0.09} phase={1.4} />
        {isDesktop && (
          <CoconutTree position={[-4.2, -1.2, -3.5]} scale={1.0} lean={0.1} phase={2.3} />
        )}

        {/* Subtle floating leaf accent */}
        <Float speed={1.5} floatIntensity={0.4} rotationIntensity={0.3}>
          <mesh position={[-1.4, 1.1, 0.5]} rotation={[0.4, 0.2, 0.6]}>
            <boxGeometry args={[0.28, 0.02, 0.14]} />
            <meshStandardMaterial color="#16a34a" roughness={0.4} />
          </mesh>
        </Float>

        <MorningPollen count={isDesktop ? 40 : 18} />
      </Canvas>
    </div>
  );
}
