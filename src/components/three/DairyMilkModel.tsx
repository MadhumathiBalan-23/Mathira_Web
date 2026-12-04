"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * Phase 2: Procedural 3D Glass Milk Bottle with LatheGeometry,
 * creamy inner milk, and animated milk splash crown & droplets.
 */
export function DairyMilkModel({
  position = [0, 0, 0],
  scale = 1,
  hovered = false,
}: {
  position?: [number, number, number];
  scale?: number;
  hovered?: boolean;
}) {
  const bottleRef = useRef<THREE.Group>(null);
  const splashRef = useRef<THREE.Group>(null);

  const bottleGeometry = useMemo(() => {
    const points = [
      new THREE.Vector2(0.0, -0.85),
      new THREE.Vector2(0.46, -0.85),
      new THREE.Vector2(0.5, -0.78),
      new THREE.Vector2(0.5, 0.18),
      new THREE.Vector2(0.44, 0.35),
      new THREE.Vector2(0.23, 0.58),
      new THREE.Vector2(0.22, 0.82),
      new THREE.Vector2(0.26, 0.87),
      new THREE.Vector2(0.22, 0.9),
    ];
    return new THREE.LatheGeometry(points, 32);
  }, []);

  const milkGeometry = useMemo(() => {
    const points = [
      new THREE.Vector2(0.0, -0.8),
      new THREE.Vector2(0.44, -0.8),
      new THREE.Vector2(0.45, 0.12),
      new THREE.Vector2(0.0, 0.12),
    ];
    return new THREE.LatheGeometry(points, 28);
  }, []);

  useEffect(() => {
    return () => {
      bottleGeometry.dispose();
      milkGeometry.dispose();
    };
  }, [bottleGeometry, milkGeometry]);

  const splashDroplets = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => {
      const angle = (i / 10) * Math.PI * 2;
      const radius = 0.62 + (i % 2) * 0.12;
      return {
        angle,
        radius,
        yBase: -0.62 + (i % 3) * 0.14,
        size: 0.055 + (i % 3) * 0.018,
      };
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (bottleRef.current) {
      const speed = hovered ? 1.1 : 0.45;
      bottleRef.current.rotation.y = t * speed;
      bottleRef.current.rotation.z = Math.sin(t * 1.2) * 0.05;
    }
    if (splashRef.current) {
      const pulse = 1 + Math.sin(t * 2.6) * 0.06;
      splashRef.current.scale.set(pulse, 1 + Math.cos(t * 2.6) * 0.08, pulse);
      splashRef.current.rotation.y = -t * 0.35;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.18} floatIntensity={0.45}>
      <group position={position} scale={scale}>
        {/* Rotating Bottle */}
        <group ref={bottleRef}>
          {/* Translucent Glass */}
          <mesh geometry={bottleGeometry} castShadow>
            <meshPhysicalMaterial
              color="#d1fae5"
              transparent
              opacity={0.45}
              roughness={0.08}
              metalness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.05}
            />
          </mesh>

          {/* Creamy A2 Milk Inside */}
          <mesh geometry={milkGeometry}>
            <meshStandardMaterial
              color="#fffdf5"
              roughness={0.22}
              metalness={0.02}
            />
          </mesh>

          {/* Organic Green Cap */}
          <mesh position={[0, 0.92, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.25, 0.14, 24]} />
            <meshStandardMaterial color="#14532d" roughness={0.35} />
          </mesh>

          {/* Minimalist Label */}
          <mesh position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.505, 0.505, 0.38, 32, 1, true]} />
            <meshStandardMaterial
              color="#dcfce7"
              roughness={0.5}
              transparent
              opacity={0.9}
            />
          </mesh>
        </group>

        {/* Animated Milk Splash Crown & Droplets */}
        <group ref={splashRef}>
          <mesh position={[0, -0.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.58, 0.055, 12, 32]} />
            <meshStandardMaterial color="#ffffff" roughness={0.18} />
          </mesh>

          {splashDroplets.map((d, idx) => (
            <mesh
              key={idx}
              position={[
                Math.cos(d.angle) * d.radius,
                d.yBase,
                Math.sin(d.angle) * d.radius,
              ]}
            >
              <sphereGeometry args={[d.size, 12, 12]} />
              <meshStandardMaterial color="#fffef9" roughness={0.15} />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}
