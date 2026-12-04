"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "desktop" | "tablet" | "mobile";

export interface Viewport3DConfig {
  tier: DeviceTier;
  dpr: [number, number];
  reducedMotion: boolean;
  canRenderWebGL: boolean;
  isDesktop: boolean;
}

/**
 * Responsive 3D performance & accessibility hook.
 * Adjusts DPR, disables heavy effects on mobile/tablet, and respects prefers-reduced-motion.
 */
export function useViewport3D(): Viewport3DConfig {
  const [config, setConfig] = useState<Viewport3DConfig>({
    tier: "desktop",
    dpr: [1, 1.5],
    reducedMotion: false,
    canRenderWebGL: false,
    isDesktop: false,
  });

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqTablet = window.matchMedia("(min-width: 768px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const reducedMotion = mqReduced.matches;
      const tier: DeviceTier = mqDesktop.matches
        ? "desktop"
        : mqTablet.matches
          ? "tablet"
          : "mobile";

      const dpr: [number, number] =
        tier === "desktop" ? [1, 1.5] : tier === "tablet" ? [1, 1.25] : [1, 1];

      setConfig({
        tier,
        dpr,
        reducedMotion,
        canRenderWebGL: !reducedMotion,
        isDesktop: tier === "desktop",
      });
    };

    update();
    mqDesktop.addEventListener("change", update);
    mqTablet.addEventListener("change", update);
    mqReduced.addEventListener("change", update);

    return () => {
      mqDesktop.removeEventListener("change", update);
      mqTablet.removeEventListener("change", update);
      mqReduced.removeEventListener("change", update);
    };
  }, []);

  return config;
}
