"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MENTOR } from "@/lib/content";
import TiltCard from "./TiltCard";
import MagneticButton from "./MagneticButton";

export default function TeamSection() {
  return (
    <section
      id="team"
      className="relative bg-[#0a0a1a] py-24 sm:py-32 overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-purple-900/8 blur-[80px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-gold text-sm font-semibold uppercase tracking-widest mb-4">
            The People Behind the Studio
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Our Team
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto text-base">
            Passionate educators dedicated to nurturing creativity in every student.
          </p>
        </motion.div>

        {/* Founder card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto"
        >
          <TiltCard
            intensity={7}
            glare
            className="rounded-3xl border border-white/10 hover:border-gold/30 shadow-2xl shadow-black/50 transition-colors duration-300"
          >
            <div className="flex flex-col sm:flex-row bg-white/[0.03] rounded-3xl overflow-hidden">
              {/* Photo panel */}
              <div className="relative sm:w-72 sm:flex-shrink-0 bg-gradient-to-br from-[#12123a] via-[#1a1a40] to-[#0a0a1a] flex items-center justify-center min-h-[300px] sm:min-h-[360px]">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-48 h-48 rounded-full bg-gold/8 blur-3xl" />
                </div>
                <Image
                  src={MENTOR.photo}
                  alt={MENTOR.name}
                  width={300}
                  height={360}
                  className="relative z-10 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700 p-4"
                  style={{ width: "100%", height: "100%", maxHeight: "360px" }}
                />
              </div>

              {/* Info */}
              <div className="flex-1 p-8 flex flex-col justify-center gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-gold/70 text-xs font-semibold uppercase tracking-widest mb-2">
                    🎨 Founder &amp; CEO
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {MENTOR.name}
                  </h3>
                  <p className="text-gold/80 text-sm font-medium mt-1">
                    {MENTOR.title}
                  </p>
                </div>

                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: MENTOR.rating }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0, rotate: -30 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: i * 0.09,
                        type: "spring",
                        stiffness: 350,
                        damping: 18,
                      }}
                      className="text-gold text-xl"
                    >
                      ⭐
                    </motion.span>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-white/60 text-sm sm:text-base leading-relaxed">
                  {MENTOR.bio}
                </p>

                {/* Badges */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.span
                    whileHover={{ scale: 1.06, y: -2 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white/70 text-xs font-medium cursor-default"
                  >
                    🏆 {MENTOR.experience}
                  </motion.span>

                  <MagneticButton
                    as="a"
                    href={MENTOR.superprof}
                    strength={20}
                    className="flex items-center gap-2 bg-[#1dbf73]/10 border border-[#1dbf73]/30 rounded-full px-4 py-2 text-[#1dbf73] text-xs font-semibold hover:bg-[#1dbf73]/20 transition-colors"
                  >
                    🎓 Verified on Superprof.com
                  </MagneticButton>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
