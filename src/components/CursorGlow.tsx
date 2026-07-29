"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const springCfg = { stiffness: 200, damping: 22 };
  const springX = useSpring(mx, springCfg);
  const springY = useSpring(my, springCfg);

  useEffect(() => {
    const update = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest("a,button,[data-magnetic]");
      setIsHovering(!!interactive);
    };

    window.addEventListener("mousemove", update);
    window.addEventListener("mousemove", checkHover);
    return () => {
      window.removeEventListener("mousemove", update);
      window.removeEventListener("mousemove", checkHover);
    };
  }, [mx, my, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Outer glow ring */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{ scale: isHovering ? 1.8 : 1, opacity: isHovering ? 0.6 : 0.25 }}
        transition={{ duration: 0.2 }}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gold/60 mix-blend-screen"
      />
      {/* Inner dot */}
      <motion.div
        style={{ x: mx, y: my }}
        animate={{ scale: isHovering ? 0 : 1 }}
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold mix-blend-screen"
      />
    </>
  );
}
