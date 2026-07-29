"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERO } from "@/lib/content";
import MagneticButton from "./MagneticButton";

const ParticlesBackground = dynamic(() => import("./ParticlesBackground"), {
  ssr: false,
});

export default function HeroSection() {
  const { scrollY } = useScroll();

  // Parallax layers — text drifts up slightly as user scrolls
  const y1 = useTransform(scrollY, [0, 600], [0, -60]);
  const y2 = useTransform(scrollY, [0, 600], [0, -30]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const handleLearnMore = () => {
    document.querySelector("#courses")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a1a]">
      {/* Star field */}
      <ParticlesBackground />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-radial-gradient z-[1]" />

      {/* Layered nebula glows — each moves at different parallax speed */}
      <motion.div
        style={{ y: useTransform(scrollY, [0, 600], [0, -90]) }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/4 blur-[140px] z-[1] pointer-events-none"
      />
      <motion.div
        style={{ y: useTransform(scrollY, [0, 600], [0, -50]) }}
        className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-purple-700/8 blur-[80px] z-[1] pointer-events-none"
      />

      {/* Content — floats up on scroll */}
      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center gap-8 py-32 sm:py-40"
      >
        {/* Seat badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 bg-gold/10 border border-gold/40 text-gold text-xs sm:text-sm font-semibold px-5 py-2 rounded-full shadow-lg shadow-gold/15"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
            </span>
            {HERO.badge}
          </motion.div>
        </motion.div>

        {/* Headline — letter-by-letter stagger */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight"
        >
          Unlock Your{" "}
          <span className="relative inline-block">
            <span className="text-gold animate-shimmer">Inner Artist</span>
            <motion.span
              className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.1, duration: 0.9 }}
            />
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          style={{ y: y2 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-white/70 text-lg sm:text-xl max-w-2xl leading-relaxed"
        >
          {HERO.subheadline}
        </motion.p>

        {/* CTA Buttons — Magnetic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          {/* Primary — Magnetic + Glow Pulse */}
          <MagneticButton
            as="a"
            href="mailto:care@cosmicartsstudio.in?subject=Enrollment%20Inquiry"
            id="hero-enroll-btn"
            strength={40}
            className="group relative inline-flex items-center justify-center gap-2 bg-gold text-[#0a0a1a] font-bold text-base px-9 py-4 rounded-full shadow-lg shadow-gold/40 animate-glow-pulse"
          >
            {/* Shimmer sweep on hover */}
            <span className="relative z-10">{HERO.ctaPrimary}</span>
            <span className="absolute inset-0 rounded-full bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12 pointer-events-none" />
          </MagneticButton>

          {/* Secondary — Magnetic */}
          <MagneticButton
            as="button"
            id="hero-learn-more-btn"
            strength={25}
            onClick={handleLearnMore}
            className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-semibold text-base px-9 py-4 rounded-full hover:border-gold/50 hover:bg-white/5 transition-all duration-200 backdrop-blur-sm"
          >
            {HERO.ctaSecondary}
          </MagneticButton>
        </motion.div>

      </motion.div>



      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a1a] to-transparent z-[2]" />
    </section>
  );
}
