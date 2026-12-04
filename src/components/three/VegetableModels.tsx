"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * Phase 3: Programmatic 3D Organic Vegetables
 * (Tomato, Carrot, Cucumber, Brinjal, Leafy Spinach)
 */

export function Tomato3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <Float speed={2} floatIntensity={0.35} rotationIntensity={0.2}>
      <group ref={ref} position={position} scale={scale}>
        <mesh scale={[1, 0.85, 1]} castShadow>
          <sphereGeometry args={[0.38, 24, 24]} />
          <meshStandardMaterial color="#dc2626" roughness={0.22} metalness={0.04} />
        </mesh>
        {/* Stem & Calyx */}
        <mesh position={[0, 0.34, 0]}>
          <cylinderGeometry args={[0.025, 0.035, 0.14, 8]} />
          <meshStandardMaterial color="#15803d" roughness={0.6} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            position={[
              Math.cos((i / 5) * Math.PI * 2) * 0.1,
              0.31,
              Math.sin((i / 5) * Math.PI * 2) * 0.1,
            ]}
            rotation={[0.3, (i / 5) * Math.PI * 2, 0]}
          >
            <boxGeometry args={[0.16, 0.02, 0.04]} />
            <meshStandardMaterial color="#16a34a" roughness={0.5} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export function Carrot3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = -state.clock.getElapsedTime() * 0.45;
    }
  });

  return (
    <Float speed={1.7} floatIntensity={0.4} rotationIntensity={0.25}>
      <group ref={ref} position={position} scale={scale} rotation={[0.18, 0, -0.22]}>
        <mesh rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.2, 0.95, 20]} />
          <meshStandardMaterial color="#f97316" roughness={0.42} />
        </mesh>
        {/* Leafy Green Tops */}
        {[-0.2, 0, 0.2].map((ang, i) => (
          <mesh key={i} position={[ang * 0.15, 0.56, 0]} rotation={[0, 0, ang]}>
            <coneGeometry args={[0.06, 0.32, 8]} />
            <meshStandardMaterial color="#16a34a" roughness={0.55} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export function Cucumber3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });

  return (
    <Float speed={1.9} floatIntensity={0.3} rotationIntensity={0.2}>
      <group ref={ref} position={position} scale={scale} rotation={[0.25, 0.3, 0.45]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.14, 0.65, 12, 20]} />
          <meshStandardMaterial color="#15803d" roughness={0.38} />
        </mesh>
      </group>
    </Float>
  );
}

export function Brinjal3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -0.45),
      new THREE.Vector2(0.22, -0.35),
      new THREE.Vector2(0.28, -0.1),
      new THREE.Vector2(0.2, 0.25),
      new THREE.Vector2(0.11, 0.42),
      new THREE.Vector2(0, 0.44),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = -state.clock.getElapsedTime() * 0.5;
    }
  });

  return (
    <Float speed={1.6} floatIntensity={0.35} rotationIntensity={0.2}>
      <group ref={ref} position={position} scale={scale}>
        <mesh geometry={geometry} castShadow>
          <meshStandardMaterial color="#581c87" roughness={0.2} metalness={0.08} />
        </mesh>
        {/* Green Cap & Stem */}
        <mesh position={[0, 0.42, 0]}>
          <coneGeometry args={[0.13, 0.18, 6]} />
          <meshStandardMaterial color="#166534" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.54, 0]}>
          <cylinderGeometry args={[0.025, 0.03, 0.14, 8]} />
          <meshStandardMaterial color="#15803d" roughness={0.65} />
        </mesh>
      </group>
    </Float>
  );
}

export function LeafyGreens3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const leafGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.35);
    shape.bezierCurveTo(0.24, -0.15, 0.28, 0.18, 0, 0.42);
    shape.bezierCurveTo(-0.28, 0.18, -0.24, -0.15, 0, -0.35);
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelSize: 0.01,
      bevelThickness: 0.01,
    });
    g.center();
    return g;
  }, []);

  useEffect(() => () => leafGeo.dispose(), [leafGeo]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.42;
    }
  });

  return (
    <Float speed={2.1} floatIntensity={0.4} rotationIntensity={0.25}>
      <group ref={ref} position={position} scale={scale}>
        {[
          { rot: [0.3, 0, 0.25], pos: [-0.14, 0.05, 0.05], color: "#16a34a" },
          { rot: [-0.25, 0.4, -0.2], pos: [0.14, 0.08, -0.05], color: "#22c55e" },
          { rot: [0.1, -0.3, 0], pos: [0, 0.14, 0.1], color: "#15803d" },
        ].map((l, idx) => (
          <mesh
            key={idx}
            geometry={leafGeo}
            position={l.pos as [number, number, number]}
            rotation={l.rot as [number, number, number]}
            castShadow
          >
            <meshStandardMaterial color={l.color} roughness={0.45} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

/**
 * Curved tapered Green Chilli using TubeGeometry along a CatmullRomCurve3.
 */
export function GreenChilli3D({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const chilliGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.35, 0),
      new THREE.Vector3(0.06, 0.12, 0.02),
      new THREE.Vector3(0.04, -0.15, 0.04),
      new THREE.Vector3(-0.08, -0.38, 0.02),
    ]);
    const geo = new THREE.TubeGeometry(curve, 20, 0.065, 12, false);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const t = Math.max(0.18, (y + 0.4) / 0.8);
      pos.setX(i, pos.getX(i) * t);
      pos.setZ(i, pos.getZ(i) * t);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => () => chilliGeo.dispose(), [chilliGeo]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.55;
    }
  });

  return (
    <Float speed={2.2} floatIntensity={0.35} rotationIntensity={0.22}>
      <group ref={ref} position={position} scale={scale}>
        <mesh geometry={chilliGeo} castShadow>
          <meshStandardMaterial color="#15803d" roughness={0.28} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0.4, 0]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.02, 0.035, 0.12, 8]} />
          <meshStandardMaterial color="#166534" roughness={0.65} />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Ribbed organic Pumpkin using multiple radial lobes + curled stem.
 */
export function Pumpkin3D({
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
    <Float speed={1.5} floatIntensity={0.3} rotationIntensity={0.15}>
      <group ref={ref} position={position} scale={scale}>
        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.08, 0, Math.sin(angle) * 0.08]}
              scale={[0.88, 0.72, 0.88]}
              castShadow
            >
              <sphereGeometry args={[0.32, 16, 16]} />
              <meshStandardMaterial color="#ea580c" roughness={0.45} />
            </mesh>
          );
        })}
        {/* Stem */}
        <mesh position={[0, 0.28, 0]} rotation={[0.12, 0, 0.15]}>
          <cylinderGeometry args={[0.035, 0.06, 0.16, 8]} />
          <meshStandardMaterial color="#3f6212" roughness={0.85} />
        </mesh>
      </group>
    </Float>
  );
}
