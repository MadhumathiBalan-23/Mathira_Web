"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * Section 6: Fruit Garden Showcase (Mango, Banana, Papaya, Guava in harvest basket).
 */
export function FruitGardenShowcase3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.32;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={0.28}>
      <group ref={ref} position={position} scale={scale}>
        {/* Woven Harvest Basket */}
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.68, 0.48, 0.42, 20]} />
          <meshStandardMaterial color="#8b603e" roughness={0.88} />
        </mesh>
        {/* Golden Mango */}
        <mesh position={[-0.24, 0.16, 0.18]} scale={[0.85, 1.15, 0.85]} castShadow>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.32} />
        </mesh>
        {/* Green Guava */}
        <mesh position={[0.22, 0.14, 0.2]} castShadow>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="#78b957" roughness={0.42} />
        </mesh>
        {/* Ripe Papaya */}
        <mesh position={[0.12, 0.22, -0.22]} scale={[0.82, 1.35, 0.82]} rotation={[0.3, 0, 0.2]} castShadow>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#ea580c" roughness={0.38} />
        </mesh>
        {/* Yellow Banana */}
        <mesh position={[-0.18, 0.24, -0.14]} rotation={[0.35, 0.4, 0.65]} castShadow>
          <capsuleGeometry args={[0.075, 0.34, 8, 12]} />
          <meshStandardMaterial color="#facc15" roughness={0.38} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Section 8: Other Farm Products (Eggs Tray, Honey Jar, Oil Bottles, Produce Basket).
 */
export function PantryShowcase3D({
  position = [0, 0, 0],
}: {
  position?: [number, number, number];
}) {
  const honeyRef = useRef<THREE.Group>(null);
  const oilRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (honeyRef.current) honeyRef.current.rotation.y = t * 0.4;
    if (oilRef.current) oilRef.current.rotation.y = -t * 0.35;
  });

  return (
    <group position={position}>
      {/* Natural Wooden Display Platform */}
      <mesh position={[0, -0.45, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.4, 0.16, 1.6]} />
        <meshStandardMaterial color="#8b603e" roughness={0.85} />
      </mesh>

      {/* Country Eggs in Natural Tray */}
      <group position={[-1.05, -0.24, 0.1]}>
        <mesh castShadow>
          <boxGeometry args={[0.72, 0.12, 0.52]} />
          <meshStandardMaterial color="#a16207" roughness={0.85} />
        </mesh>
        {[
          [-0.18, 0.1, -0.1],
          [0.0, 0.1, -0.1],
          [0.18, 0.1, -0.1],
          [-0.18, 0.1, 0.1],
          [0.0, 0.1, 0.1],
          [0.18, 0.1, 0.1],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} scale={[0.8, 1.1, 0.8]} castShadow>
            <sphereGeometry args={[0.085, 12, 12]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#fff8e9" : "#fde68a"} roughness={0.42} />
          </mesh>
        ))}
      </group>

      {/* Golden Forest Honey Jar */}
      <group ref={honeyRef} position={[0, 0.02, -0.05]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.68, 6]} />
          <meshPhysicalMaterial color="#fef3c7" transparent opacity={0.42} roughness={0.08} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.54, 6]} />
          <meshStandardMaterial color="#d97706" roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.1, 16]} />
          <meshStandardMaterial color="#174f32" roughness={0.35} />
        </mesh>
      </group>

      {/* Amber Wood-Pressed Oil Bottle */}
      <group ref={oilRef} position={[1.0, 0.1, 0.1]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.22, 0.24, 0.8, 18]} />
          <meshPhysicalMaterial color="#fef08a" transparent opacity={0.48} roughness={0.1} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <cylinderGeometry args={[0.19, 0.2, 0.64, 16]} />
          <meshStandardMaterial color="#eab308" roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[0.09, 0.19, 0.2, 16]} />
          <meshPhysicalMaterial color="#fef08a" transparent opacity={0.5} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.1, 14]} />
          <meshStandardMaterial color="#6b4423" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}
