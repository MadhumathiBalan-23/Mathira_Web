"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Traditional South Indian Farmhouse with cream walls, terracotta roof & veranda.
 */
export function Farmhouse3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Raised stone plinth */}
      <mesh position={[0, 0.12, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.4, 0.24, 2.8]} />
        <meshStandardMaterial color="#8b603e" roughness={0.9} />
      </mesh>
      {/* Cream walls */}
      <mesh position={[0, 0.95, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.0, 1.45, 2.2]} />
        <meshStandardMaterial color="#fff8e9" roughness={0.85} />
      </mesh>
      {/* Wooden door */}
      <mesh position={[0, 0.78, 1.11]}>
        <boxGeometry args={[0.55, 1.05, 0.05]} />
        <meshStandardMaterial color="#6b4423" roughness={0.75} />
      </mesh>
      {/* Veranda wooden pillars */}
      {[-1.25, -0.5, 0.5, 1.25].map((x, idx) => (
        <mesh key={idx} position={[x, 0.9, 1.32]} castShadow>
          <cylinderGeometry args={[0.06, 0.07, 1.35, 8]} />
          <meshStandardMaterial color="#784b2a" roughness={0.8} />
        </mesh>
      ))}
      {/* Terracotta tiled roof */}
      <mesh position={[0, 2.02, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.55, 1.05, 4]} />
        <meshStandardMaterial color="#b45309" roughness={0.72} />
      </mesh>
    </group>
  );
}

/**
 * Wooden farm fence segment along pathways and fields.
 */
export function WoodenFence3D({
  position = [0, 0, 0],
  length = 8,
  rotationY = 0,
}: {
  position?: [number, number, number];
  length?: number;
  rotationY?: number;
}) {
  const posts = Math.max(2, Math.floor(length / 1.4) + 1);
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {Array.from({ length: posts }, (_, i) => {
        const x = -length / 2 + (i / (posts - 1)) * length;
        return (
          <mesh key={i} position={[x, 0.32, 0]} castShadow>
            <cylinderGeometry args={[0.045, 0.05, 0.65, 6]} />
            <meshStandardMaterial color="#8b603e" roughness={0.9} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[length, 0.05, 0.04]} />
        <meshStandardMaterial color="#9c6b43" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.22, 0]} castShadow>
        <boxGeometry args={[length, 0.05, 0.04]} />
        <meshStandardMaterial color="#9c6b43" roughness={0.85} />
      </mesh>
    </group>
  );
}

/**
 * Small irrigation water canal with subtle shimmering water surface.
 */
export function IrrigationCanal3D({
  position = [0, 0, 0],
  length = 18,
}: {
  position?: [number, number, number];
  length?: number;
}) {
  const waterRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!waterRef.current) return;
    waterRef.current.position.y =
      0.04 + Math.sin(state.clock.getElapsedTime() * 1.8) * 0.008;
  });

  return (
    <group position={position}>
      {/* Earthy canal banks */}
      <mesh position={[-0.45, 0.06, 0]} receiveShadow>
        <boxGeometry args={[0.18, 0.16, length]} />
        <meshStandardMaterial color="#8b603e" roughness={0.95} />
      </mesh>
      <mesh position={[0.45, 0.06, 0]} receiveShadow>
        <boxGeometry args={[0.18, 0.16, length]} />
        <meshStandardMaterial color="#8b603e" roughness={0.95} />
      </mesh>
      {/* Reflective water stream */}
      <mesh ref={waterRef} position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.74, length]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          roughness={0.12}
          metalness={0.15}
          clearcoat={1}
          transparent
          opacity={0.82}
        />
      </mesh>
    </group>
  );
}

/**
 * South Indian Banana Plant with broad arched fresh-green leaves & banana bunch.
 */
export function BananaPlant3D({
  position = [0, 0, 0],
  scale = 1,
  phase = 0,
}: {
  position?: [number, number, number];
  scale?: number;
  phase?: number;
}) {
  const leavesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!leavesRef.current) return;
    const t = state.clock.getElapsedTime() + phase;
    leavesRef.current.rotation.z = Math.sin(t * 1.2) * 0.035;
  });

  return (
    <group position={position} scale={scale}>
      {/* Pseudostem */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 1.5, 10]} />
        <meshStandardMaterial color="#78b957" roughness={0.7} />
      </mesh>

      {/* Broad arching banana leaves */}
      <group ref={leavesRef} position={[0, 1.45, 0]}>
        {Array.from({ length: 6 }, (_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, angle, 0]}>
              <mesh position={[0.55, 0.15, 0]} rotation={[0, 0, -0.35]} castShadow>
                <boxGeometry args={[1.15, 0.025, 0.34]} />
                <meshStandardMaterial color="#27834a" roughness={0.55} />
              </mesh>
            </group>
          );
        })}
        {/* Hanging banana bunch */}
        <mesh position={[0.2, -0.25, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.06, 0.42, 8]} />
          <meshStandardMaterial color="#eab308" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Lush Mango Tree with rounded organic canopy & golden mangoes.
 */
export function MangoTree3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.28, 1.8, 10]} />
        <meshStandardMaterial color="#6b4423" roughness={0.9} />
      </mesh>
      <group position={[0, 2.15, 0]}>
        <mesh castShadow>
          <dodecahedronGeometry args={[1.1, 1]} />
          <meshStandardMaterial color="#174f32" roughness={0.75} />
        </mesh>
        <mesh position={[0.55, -0.1, 0.35]} castShadow>
          <dodecahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial color="#27834a" roughness={0.72} />
        </mesh>
        <mesh position={[-0.55, 0.05, -0.25]} castShadow>
          <dodecahedronGeometry args={[0.76, 1]} />
          <meshStandardMaterial color="#27834a" roughness={0.72} />
        </mesh>
        {/* Golden mangoes */}
        {[
          [0.5, -0.45, 0.72],
          [-0.45, -0.5, 0.6],
          [0.15, -0.55, -0.68],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} scale={[0.8, 1.15, 0.8]}>
            <sphereGeometry args={[0.09, 10, 10]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Distant green hills ringing the farm horizon.
 */
export function DistantHills3D() {
  const hills: { pos: [number, number, number]; scale: [number, number, number]; color: string }[] = [
    { pos: [-14, -1.6, -28], scale: [14, 4.2, 8], color: "#174f32" },
    { pos: [0, -1.6, -32], scale: [18, 5.2, 9], color: "#27834a" },
    { pos: [15, -1.6, -27], scale: [14, 4.0, 8], color: "#174f32" },
  ];

  return (
    <group>
      {hills.map((h, idx) => (
        <mesh key={idx} position={h.pos} scale={h.scale}>
          <sphereGeometry args={[1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={h.color} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Gently fluttering butterflies over the flower & vegetable beds.
 */
export function Butterflies3D({ count = 5 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: Math.sin(i * 2.1) * 3.5,
        y: 0.2 + (i % 3) * 0.35,
        z: -i * 3.2 - 1,
        speed: 1.4 + (i % 2) * 0.5,
        color: i % 2 === 0 ? "#f8d58b" : "#fb923c",
      })),
    [count]
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      const item = items[i];
      if (!item) return;
      child.position.x = item.x + Math.sin(t * 0.9 + i) * 0.6;
      child.position.y = item.y + Math.sin(t * 2.2 + i) * 0.18;
      const wingScale = 0.4 + Math.abs(Math.sin(t * 9 + i)) * 0.6;
      child.scale.x = wingScale;
    });
  });

  return (
    <group ref={groupRef}>
      {items.map((b, idx) => (
        <mesh key={idx} position={[b.x, b.y, b.z]} rotation={[0.4, 0, 0]}>
          <planeGeometry args={[0.18, 0.12]} />
          <meshStandardMaterial color={b.color} side={THREE.DoubleSide} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Small birds gliding peacefully high in the morning sky.
 */
export function Birds3D() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.x = Math.sin(t * 0.15) * 6;
    ref.current.position.y = 4.2 + Math.cos(t * 0.4) * 0.25;
  });

  return (
    <group ref={ref} position={[0, 4.2, -16]}>
      {[
        [0, 0, 0],
        [-0.7, 0.25, -0.4],
        [0.8, 0.15, -0.5],
      ].map((pos, idx) => (
        <group key={idx} position={pos as [number, number, number]}>
          <mesh position={[-0.12, 0.04, 0]} rotation={[0, 0, 0.35]}>
            <boxGeometry args={[0.24, 0.02, 0.08]} />
            <meshStandardMaterial color="#334155" roughness={0.8} />
          </mesh>
          <mesh position={[0.12, 0.04, 0]} rotation={[0, 0, -0.35]}>
            <boxGeometry args={[0.24, 0.02, 0.08]} />
            <meshStandardMaterial color="#334155" roughness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
