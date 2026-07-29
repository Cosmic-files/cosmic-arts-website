"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SITE } from "@/lib/content";

export default function SignupPage() {
  const [stars, setStars] = useState<{width: string; height: string; top: string; left: string; opacity: number}[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStars([...Array(80)].map(() => ({
      width: `${Math.random() * 2 + 0.5}px`,
      height: `${Math.random() * 2 + 0.5}px`,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      opacity: Math.random() * 0.6 + 0.1,
    })));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background stars */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={star}
          />
        ))}
      </div>

      {/* Nebula glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-[#0e0e2a]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
          <div className="h-1 bg-gradient-to-r from-gold via-yellow-200 to-gold" />

          <div className="p-8 sm:p-10 flex flex-col gap-6 text-center items-center">
            {/* Logo & Title */}
            <div className="flex flex-col items-center gap-2">
              <Link href="/" className="relative w-16 h-16 rounded-full bg-[#0e0e2a] flex items-center justify-center shadow-lg shadow-gold/20 mb-1">
                <Image
                  src="/logo.png"
                  alt="Cosmic Arts Studio Logo"
                  fill
                  sizes="64px"
                  className="object-contain rounded-full p-1"
                />
              </Link>
              <h1 className="text-2xl font-extrabold text-white">Join {SITE.name}</h1>
              <p className="text-white/40 text-sm">Begin your artistic journey today</p>
            </div>

            <div className="w-full h-px bg-white/10" />

            <p className="text-white/70 text-sm leading-relaxed">
              Enrollment is currently handled directly by our team. Please contact us via email to register and reserve your spot:
            </p>

            <div className="flex flex-col gap-3 w-full">
              <a
                href="mailto:care@cosmicartsstudio.in?subject=Enrollment%20Inquiry"
                className="w-full bg-gold text-[#0a0a1a] font-bold py-3.5 rounded-xl hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/30 transition-all duration-200 text-sm flex items-center justify-center gap-2"
              >
                📧 care@cosmicartsstudio.in
              </a>
              <a
                href="mailto:vaibhav@cosmicartsstudio.in?subject=Enrollment%20Inquiry"
                className="w-full bg-white/5 border border-white/10 text-white hover:text-gold hover:border-gold/30 font-bold py-3.5 rounded-xl transition-all duration-200 text-sm flex items-center justify-center gap-2"
              >
                📧 vaibhav@cosmicartsstudio.in
              </a>
            </div>

            <Link href="/" className="text-gold hover:text-gold/80 font-semibold transition-colors text-sm mt-2">
              ← Return to Home
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
