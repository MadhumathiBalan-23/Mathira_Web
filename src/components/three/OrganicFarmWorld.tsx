"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sky } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useViewport3D } from "@/hooks/useViewport3D";
import { DairyMilkModel } from "./DairyMilkModel";
import {
  Tomato3D,
  Carrot3D,
  Cucumber3D,
  Brinjal3D,
  LeafyGreens3D,
  GreenChilli3D,
  Pumpkin3D,
} from "./VegetableModels";
import {
  InstancedGrass,
  AnimatedClouds,
  StylizedFarmer3D,
  DeliveryJourney3D,
} from "./FarmExtras3D";
import {
  Farmhouse3D,
  WoodenFence3D,
  IrrigationCanal3D,
  BananaPlant3D,
  MangoTree3D,
  DistantHills3D,
  Butterflies3D,
  Birds3D,
} from "./SouthIndianFarmEnv";
import {
  FruitGardenShowcase3D,
  PantryShowcase3D,
} from "./FruitAndPantryModels";

gsap.registerPlugin(ScrollTrigger);

/**
 * Wide South Indian farmland + continuous brown soil pathway.
 */
function ConnectedFarmTerrain() {
  const terrainGeo = useMemo(() => {
    const geom = new THREE.PlaneGeometry(54, 60, 48, 48);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const hill =
        Math.sin(x * 0.2) * Math.cos(z * 0.18) * 0.45 +
        Math.sin(x * 0.08 + 1.1) * 0.3;
      const sideLift = Math.abs(x) > 10 ? (Math.abs(x) - 10) * 0.14 : 0;
      pos.setY(i, hill * 0.35 + sideLift - 1.6);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  useEffect(() => () => terrainGeo.dispose(), [terrainGeo]);

  return (
    <group>
      <mesh geometry={terrainGeo} receiveShadow>
        <meshStandardMaterial color="#27834a" roughness={0.92} metalness={0.02} />
      </mesh>
      {/* Continuous brown soil pathway from Hero through Closing Meadow */}
      <mesh position={[0, -1.53, -12]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.3, 44]} />
        <meshStandardMaterial color="#8b603e" roughness={0.95} />
      </mesh>
    </group>
  );
}

/**
 * Detailed Coconut Tree with curved segmented trunk, coconuts & gentle wind sway.
 */
function CoconutPalm({
  position,
  scale = 1,
  phase = 0,
}: {
  position: [number, number, number];
  scale?: number;
  phase?: number;
}) {
  const crownRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!crownRef.current) return;
    const t = state.clock.getElapsedTime() + phase;
    crownRef.current.rotation.z = Math.sin(t * 1.1) * 0.04;
  });

  return (
    <group position={position} scale={scale}>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[Math.sin(i * 0.25) * 0.18, i * 0.48, 0]} castShadow>
          <cylinderGeometry args={[0.13 - i * 0.01, 0.15 - i * 0.01, 0.5, 7]} />
          <meshStandardMaterial color="#8b603e" roughness={0.9} />
        </mesh>
      ))}
      <group ref={crownRef} position={[0.16, 2.75, 0]}>
        {[
          [0.12, -0.08, 0.08],
          [-0.1, -0.1, 0.08],
          [0.02, -0.12, -0.1],
        ].map((cPos, idx) => (
          <mesh key={idx} position={cPos as [number, number, number]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial color="#4a3728" roughness={0.8} />
          </mesh>
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <group key={i} rotation={[0, (i / 7) * Math.PI * 2, 0]}>
            <mesh position={[0.7, 0.04, 0]} rotation={[0, 0, -0.45]} castShadow>
              <boxGeometry args={[1.45, 0.04, 0.26]} />
              <meshStandardMaterial color="#174f32" roughness={0.6} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * Synchronized 6-Zone Scroll-Driven Camera along the continuous farm pathway.
 */
function ScrollCameraJourney({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const cameraCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.4, 1.35, 7.2),   // Scene 1: Farm Entrance Hero (clean left negative space)
        new THREE.Vector3(-0.7, 1.0, 1.6),   // Scene 2: Cultivation & Farm Story
        new THREE.Vector3(-1.3, 0.9, -4.5),  // Scene 3: Vegetable & Fruit Harvest
        new THREE.Vector3(1.5, 0.85, -10.5), // Scene 4: Dairy Milk & Pantry Showcase
        new THREE.Vector3(0, 1.15, -16.8),   // Scene 5: Farm-to-Home Delivery Journey
        new THREE.Vector3(0, 1.65, -23.5),   // Scene 6: Calm Nature Closing Horizon
      ]),
    []
  );

  const lookCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.8, -0.2, -2.0),
        new THREE.Vector3(-1.2, -0.3, -3.5),
        new THREE.Vector3(-1.8, -0.35, -9.0),
        new THREE.Vector3(1.9, -0.35, -14.5),
        new THREE.Vector3(0, -0.65, -21.0),
        new THREE.Vector3(0, -0.1, -30.0),
      ]),
    []
  );

  const camPos = useMemo(() => new THREE.Vector3(), []);
  const lookPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    cameraCurve.getPointAt(p, camPos);
    lookCurve.getPointAt(p, lookPos);

    // Subtle mouse parallax (no shaking or sudden zooming)
    camPos.x += state.pointer.x * 0.28;
    camPos.y += state.pointer.y * 0.14;

    state.camera.position.lerp(camPos, 0.055);
    state.camera.lookAt(lookPos);
  });

  return null;
}

export default function OrganicFarmWorld() {
  const { canRenderWebGL, dpr, isDesktop, tier } = useViewport3D();
  const [mounted, setMounted] = useState(false);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    setMounted(true);
    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });
    return () => {
      trigger.kill();
    };
  }, []);

  if (!mounted || !canRenderWebGL) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none opacity-65 md:opacity-75"
      aria-hidden="true"
    >
      <Canvas
        shadows={isDesktop}
        dpr={dpr}
        camera={{ position: [0.4, 1.35, 7.2], fov: 44 }}
        gl={{
          antialias: isDesktop,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <fog attach="fog" args={["#FFF8E9", 10, 34]} />
        <Sky
          distance={450000}
          sunPosition={[9, 2.6, -16]}
          inclination={0.48}
          azimuth={0.22}
          turbidity={4}
          rayleigh={0.85}
        />

        <hemisphereLight args={["#F8D58B", "#174F32", 0.95]} />
        <directionalLight
          position={[9, 11, 5]}
          intensity={1.55}
          color="#F8D58B"
          castShadow={isDesktop}
        />

        <ScrollCameraJourney scrollProgressRef={scrollProgressRef} />
        <ConnectedFarmTerrain />
        <DistantHills3D />
        <InstancedGrass count={tier === "mobile" ? 80 : 240} />
        <AnimatedClouds />
        <Butterflies3D count={tier === "mobile" ? 3 : 6} />
        {isDesktop && <Birds3D />}

        {/* Scene 1: Hero Farm Entrance — Coconut Trees, Fence, Canal & Distant Farmhouse */}
        <CoconutPalm position={[3.4, -1.4, 1.2]} scale={1.1} phase={0} />
        <CoconutPalm position={[-3.2, -1.4, 0.6]} scale={1.0} phase={1.2} />
        <CoconutPalm position={[4.2, -1.4, -4.5]} scale={1.05} phase={2.1} />
        <WoodenFence3D position={[1.55, -1.52, 0.5]} length={9} rotationY={Math.PI / 2} />
        <WoodenFence3D position={[-1.55, -1.52, 0.5]} length={9} rotationY={Math.PI / 2} />
        <IrrigationCanal3D position={[2.6, -1.54, -5.0]} length={18} />
        <Farmhouse3D position={[4.6, -1.52, -7.2]} rotation={[0, -0.45, 0]} />

        {/* Scene 2: Cultivation Journey — Farmer, Banana Plants & Mango Trees */}
        <StylizedFarmer3D position={[-2.1, -1.52, -3.2]} />
        <BananaPlant3D position={[-3.4, -1.52, -4.2]} scale={1.05} phase={0.5} />
        <BananaPlant3D position={[-3.9, -1.52, -5.8]} scale={0.95} phase={1.4} />
        <MangoTree3D position={[4.8, -1.52, -11.2]} scale={1.05} />

        {/* Scene 3: Fresh Vegetables (7 types) & Fruit Garden Showcase */}
        <group position={[-2.1, -0.45, -8.8]}>
          <Tomato3D position={[-0.95, 0.25, 0.2]} scale={0.72} />
          <Carrot3D position={[-0.25, 0.0, 0.4]} scale={0.76} />
          <Cucumber3D position={[0.42, 0.15, -0.1]} scale={0.76} />
          <Brinjal3D position={[1.0, -0.05, 0.2]} scale={0.72} />
          <GreenChilli3D position={[-0.55, -0.25, -0.3]} scale={0.85} />
          <Pumpkin3D position={[0.25, -0.35, 0.5]} scale={0.78} />
          <LeafyGreens3D position={[0.75, 0.45, -0.2]} scale={0.82} />
        </group>
        <FruitGardenShowcase3D position={[-3.6, -0.85, -9.8]} scale={0.95} />

        {/* Scene 4: Dairy Milk Bottle + Splash & Other Farm Products (Eggs, Honey, Oil) */}
        <DairyMilkModel position={[2.3, -0.35, -13.2]} scale={0.98} />
        <PantryShowcase3D position={[1.7, -1.02, -15.4]} />

        {/* Scene 5: Farm-to-Home Delivery Journey Diorama */}
        <DeliveryJourney3D position={[0, 0, -21.0]} />

        {/* Scene 6: Calm Nature Closing Palms */}
        <CoconutPalm position={[-3.8, -1.4, -24.5]} scale={1.05} phase={0.9} />
        <CoconutPalm position={[3.8, -1.4, -25.0]} scale={1.1} phase={2.0} />
      </Canvas>
    </div>
  );
}
