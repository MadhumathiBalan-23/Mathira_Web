"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * InstancedMesh grass blades for high-FPS natural farm ground cover.
 */
export function InstancedGrass({ count = 220 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const bladeGeo = useMemo(() => {
    const geo = new THREE.ConeGeometry(0.035, 0.28, 4);
    geo.translate(0, 0.14, 0);
    return geo;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!meshRef.current) return;
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 17.13) * 43758.5453;
      const s2 = Math.sin(i * 91.7) * 43758.5453;
      const s3 = Math.sin(i * 43.21) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      const x = (r1 - 0.5) * 18;
      const z = (r2 - 0.5) * 26 - 6;
      const scale = 0.7 + r3 * 0.9;

      dummy.position.set(x, -1.52, z);
      dummy.rotation.set(
        (r1 - 0.5) * 0.2,
        r2 * Math.PI * 2,
        (r3 - 0.5) * 0.25
      );
      dummy.scale.set(1, scale, 1);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [count, dummy]);

  useEffect(() => () => bladeGeo.dispose(), [bladeGeo]);

  return (
    <instancedMesh ref={meshRef} args={[bladeGeo, undefined, count]}>
      <meshStandardMaterial color="#40916c" roughness={0.85} />
    </instancedMesh>
  );
}

/**
 * Soft drifting low-poly organic clouds in the morning sky.
 */
export function AnimatedClouds() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.x = Math.sin(t * 0.05) * 2.5;
  });

  const clouds: { pos: [number, number, number]; scale: number }[] = [
    { pos: [-7, 4.8, -14], scale: 1.2 },
    { pos: [2, 5.4, -18], scale: 1.5 },
    { pos: [9, 4.4, -15], scale: 1.1 },
    { pos: [-2, 4.9, -24], scale: 1.35 },
  ];

  return (
    <group ref={groupRef}>
      {clouds.map((c, idx) => (
        <group key={idx} position={c.pos} scale={c.scale}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.8, 12, 12]} />
            <meshStandardMaterial color="#ffffff" roughness={0.95} transparent opacity={0.9} />
          </mesh>
          <mesh position={[0.7, -0.1, 0]}>
            <sphereGeometry args={[0.6, 12, 12]} />
            <meshStandardMaterial color="#fffbeb" roughness={0.95} transparent opacity={0.85} />
          </mesh>
          <mesh position={[-0.65, -0.12, 0.1]}>
            <sphereGeometry args={[0.55, 12, 12]} />
            <meshStandardMaterial color="#ffffff" roughness={0.95} transparent opacity={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Simplified stylized Indian organic farmer tending the field.
 */
export function StylizedFarmer3D({
  position = [0, 0, 0],
}: {
  position?: [number, number, number];
}) {
  const armRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (armRef.current) {
      armRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 1.6) * 0.25 - 0.3;
    }
  });

  return (
    <group position={position}>
      {/* Dhoti / Lower */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 0.7, 12]} />
        <meshStandardMaterial color="#f5f5f4" roughness={0.8} />
      </mesh>
      {/* Shirt */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.21, 0.5, 12]} />
        <meshStandardMaterial color="#15803d" roughness={0.75} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.32, 0]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#c2855c" roughness={0.65} />
      </mesh>
      {/* Straw / Bamboo Farm Hat */}
      <mesh position={[0, 1.46, 0]} castShadow>
        <coneGeometry args={[0.36, 0.16, 16]} />
        <meshStandardMaterial color="#d97706" roughness={0.85} />
      </mesh>
      {/* Animated Arm holding basket */}
      <mesh ref={armRef} position={[0.28, 0.92, 0.12]} rotation={[-0.3, 0, -0.25]} castShadow>
        <cylinderGeometry args={[0.055, 0.05, 0.45, 8]} />
        <meshStandardMaterial color="#c2855c" roughness={0.65} />
      </mesh>
    </group>
  );
}

/**
 * Wood-pressed Organic Oil Glass Bottle.
 */
export function OilBottle3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.42;
    }
  });

  return (
    <Float speed={1.7} floatIntensity={0.35}>
      <group ref={ref} position={position} scale={scale}>
        <mesh castShadow>
          <cylinderGeometry args={[0.28, 0.3, 0.9, 20]} />
          <meshPhysicalMaterial color="#fef08a" transparent opacity={0.48} roughness={0.1} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.08, 0]}>
          <cylinderGeometry args={[0.24, 0.26, 0.72, 18]} />
          <meshStandardMaterial color="#eab308" roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.11, 0.24, 0.24, 18]} />
          <meshPhysicalMaterial color="#fef08a" transparent opacity={0.5} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0.74, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.12, 16]} />
          <meshStandardMaterial color="#78350f" roughness={0.7} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Woven Organic Fruit Basket with apples, bananas & oranges.
 */
export function FruitBasket3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = -state.clock.getElapsedTime() * 0.35;
    }
  });

  return (
    <Float speed={1.6} floatIntensity={0.32}>
      <group ref={ref} position={position} scale={scale}>
        <mesh position={[0, -0.1, 0]} castShadow>
          <cylinderGeometry args={[0.58, 0.42, 0.36, 18]} />
          <meshStandardMaterial color="#b45309" roughness={0.88} />
        </mesh>
        {/* Apples */}
        <mesh position={[-0.2, 0.14, 0.12]} castShadow>
          <sphereGeometry args={[0.16, 14, 14]} />
          <meshStandardMaterial color="#dc2626" roughness={0.28} />
        </mesh>
        <mesh position={[0.18, 0.16, 0.15]} castShadow>
          <sphereGeometry args={[0.15, 14, 14]} />
          <meshStandardMaterial color="#f97316" roughness={0.35} />
        </mesh>
        {/* Banana */}
        <mesh position={[0, 0.2, -0.15]} rotation={[0.3, 0.5, 0.6]} castShadow>
          <capsuleGeometry args={[0.07, 0.32, 8, 12]} />
          <meshStandardMaterial color="#facc15" roughness={0.4} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Phase 8: Farm-to-Home Delivery Journey Diorama (Packing Table, Delivery Van, Home).
 */
export function DeliveryJourney3D({
  position = [0, 0, 0],
}: {
  position?: [number, number, number];
}) {
  const vanRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (vanRef.current) {
      vanRef.current.position.x = Math.sin(state.clock.getElapsedTime() * 0.7) * 0.55;
    }
  });

  return (
    <group position={position}>
      {/* Packing Table */}
      <group position={[-2.1, -1.2, 0]}>
        <mesh position={[0, 0.3, 0]} castShadow>
          <boxGeometry args={[1.2, 0.08, 0.7]} />
          <meshStandardMaterial color="#92400e" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.48, 0]} castShadow>
          <boxGeometry args={[0.45, 0.28, 0.4]} />
          <meshStandardMaterial color="#16a34a" roughness={0.6} />
        </mesh>
      </group>

      {/* Stylized Organic Delivery Van */}
      <group ref={vanRef} position={[0, -1.15, 0]}>
        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[1.3, 0.6, 0.72]} />
          <meshStandardMaterial color="#14532d" roughness={0.4} />
        </mesh>
        <mesh position={[0.72, 0.26, 0]} castShadow>
          <boxGeometry args={[0.45, 0.42, 0.68]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
        {[
          [-0.4, 0.05, 0.36],
          [0.55, 0.05, 0.36],
          [-0.4, 0.05, -0.36],
          [0.55, 0.05, -0.36],
        ].map((w, idx) => (
          <mesh key={idx} position={w as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.08, 14]} />
            <meshStandardMaterial color="#1c1917" roughness={0.8} />
          </mesh>
        ))}
      </group>

      {/* Customer Home */}
      <group position={[2.2, -1.2, -0.3]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[1.2, 0.9, 1.0]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.15, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.05, 0.65, 4]} />
          <meshStandardMaterial color="#b45309" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}
