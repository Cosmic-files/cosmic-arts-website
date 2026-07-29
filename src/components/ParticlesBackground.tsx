"use client";

import { useCallback, useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

const particleOptions: ISourceOptions = {
  background: { color: { value: "transparent" } },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      resize: { enable: true },
    },
    modes: { repulse: { distance: 80, duration: 0.4 } },
  },
  particles: {
    color: { value: ["#ffffff", "#D4AF37", "#a0c4ff", "#ffd6e7"] },
    links: { enable: false },
    move: {
      enable: true,
      speed: 0.35,
      direction: "none",
      random: true,
      straight: false,
      outModes: { default: "out" },
    },
    number: { density: { enable: true, width: 900 }, value: 200 },
    opacity: {
      value: { min: 0.05, max: 0.75 },
      animation: { enable: true, speed: 0.6, startValue: "random" },
    },
    shape: { type: "circle" },
    size: {
      value: { min: 0.3, max: 2.2 },
      animation: { enable: true, speed: 1.2, startValue: "random" },
    },
  },
  detectRetina: true,
};

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = useCallback(async () => {
    // optional: can inspect the container here
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="absolute inset-0 z-0"
      particlesLoaded={particlesLoaded}
      options={particleOptions}
    />
  );
}
