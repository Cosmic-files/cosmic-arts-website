"use client";

import { useRef, useCallback, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  as?: "button" | "a" | "div";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  id?: string;
  type?: "button" | "submit";
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function MagneticButton({
  children,
  className = "",
  strength = 30,
  as: Tag = "button",
  href,
  target,
  rel,
  onClick,
  id,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 20 });
  const springY = useSpring(y, { stiffness: 350, damping: 20 });

  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * (strength / 100));
    y.set((e.clientY - cy) * (strength / 100));
  }, [x, y, strength]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const addRipple = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const rippleX = e.clientX - rect.left;
    const rippleY = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x: rippleX, y: rippleY }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 700);
    onClick?.();
  }, [onClick]);

  const props = {
    ref: ref as React.RefObject<HTMLElement & HTMLAnchorElement & HTMLButtonElement>,
    id,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick: addRipple,
    href: Tag === "a" ? href : undefined,
    target: Tag === "a" ? target : undefined,
    rel: Tag === "a" ? rel : undefined,
    type: Tag === "button" ? type : undefined,
  };

  return (
    <motion.div
      style={{ x: springX, y: springY, display: "inline-block" }}
      className="relative"
    >
      {/* @ts-expect-error dynamic tag */}
      <Tag
        {...props}
        className={`relative overflow-hidden ${className}`}
      >
        {children}
        {/* Ripples */}
        {ripples.map((r) => (
          <span
            key={r.id}
            className="pointer-events-none absolute rounded-full bg-white/25 animate-ripple"
            style={{
              left: r.x,
              top: r.y,
              width: 10,
              height: 10,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </Tag>
    </motion.div>
  );
}
