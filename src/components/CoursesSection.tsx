"use client";

import { motion, type Variants } from "framer-motion";
import { COURSES } from "@/lib/content";
import TiltCard from "./TiltCard";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

// Icon accent colours per course
const ACCENTS: Record<string, { bg: string; border: string; glow: string; text: string }> = {
  "fine-arts": {
    bg: "from-pink-500/10 to-transparent",
    border: "border-pink-400/20 hover:border-pink-400/50",
    glow: "bg-pink-500/10",
    text: "text-pink-300",
  },
  sculpture: {
    bg: "from-amber-500/10 to-transparent",
    border: "border-amber-400/20 hover:border-amber-400/50",
    glow: "bg-amber-500/10",
    text: "text-amber-300",
  },
  engraving: {
    bg: "from-cyan-500/10 to-transparent",
    border: "border-cyan-400/20 hover:border-cyan-400/50",
    glow: "bg-cyan-500/10",
    text: "text-cyan-300",
  },
};

export default function CoursesSection() {
  return (
    <section id="courses" className="relative bg-[#070714] py-24 sm:py-32 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-gold/4 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-purple-800/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-6"
        >
          <span className="inline-block text-gold text-sm font-semibold uppercase tracking-widest mb-4">
            Our Programs
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            What You&apos;ll Learn
          </h2>
          <p className="mt-4 text-white/50 max-w-2xl mx-auto text-base sm:text-lg">
            Three timeless art disciplines — bundled into one complete creative package,
            guided personally by <span className="text-gold font-semibold">P Siddanth</span>,
            Founder &amp; CEO of Cosmic Arts Studio.
          </p>
        </motion.div>

        {/* ── Quick-Info Badges ── */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-16 flex flex-wrap justify-center gap-3"
        >
          {[
            { icon: "🎓", label: "Duration",       value: "2.5-Year Course" },
            { icon: "📜", label: "Certification",  value: "Certified" },
            { icon: "🗓️", label: "Schedule",       value: "Flexible Hours" },
            { icon: "👤", label: "Instruction",    value: "Personal Mentorship" },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="flex flex-col items-center bg-white/5 border border-white/10 hover:border-gold/30 rounded-2xl px-5 py-3 cursor-default select-none min-w-[110px] transition-colors duration-200"
            >
              <span className="text-xl mb-0.5">{item.icon}</span>
              <span className="text-[10px] text-white/30 uppercase tracking-widest">{item.label}</span>
              <span className="text-sm font-bold text-gold">{item.value}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Course Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6 max-w-5xl mx-auto">
          {COURSES.map((course, i) => {
            const accent = ACCENTS[course.id] ?? ACCENTS["fine-arts"];
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.13, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard intensity={8} glare className={`rounded-2xl h-full border ${accent.border} transition-colors duration-300`}>
                  <div className={`relative rounded-2xl p-7 flex flex-col gap-5 h-full bg-gradient-to-b ${accent.bg} bg-white/[0.02]`}>
                    {/* Glow blob */}
                    <div className={`absolute top-0 right-0 w-24 h-24 ${accent.glow} blur-2xl rounded-full -z-10`} />

                    {/* Number badge */}
                    <div className="flex items-start justify-between">
                      <motion.div
                        className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl shadow-lg"
                        whileHover={{ scale: 1.2, rotate: 8 }}
                        transition={{ type: "spring", stiffness: 350, damping: 15 }}
                        style={{ transform: "translateZ(20px)" }}
                      >
                        {course.icon}
                      </motion.div>
                      <span className={`text-5xl font-black ${accent.text} opacity-20 leading-none select-none`}>
                        0{i + 1}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2" style={{ transform: "translateZ(12px)" }}>
                        {course.title}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    {/* Bottom accent line */}
                    <div className={`mt-auto h-0.5 w-12 rounded-full ${accent.glow.replace("bg-", "bg-").replace("/10", "/60")}`} />
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* ── Enrollment Contact Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-4xl mx-auto"
        >
          <TiltCard intensity={4} glare className="rounded-3xl border-2 border-gold/50 shadow-2xl shadow-gold/15">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1a1230] via-[#0e0e2a] to-[#0a0a1a] p-8 sm:p-12 text-center flex flex-col items-center gap-6">
              {/* Gold inner glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-gold/6 blur-[60px] pointer-events-none" />

              <span className="inline-flex items-center gap-2 bg-gold/10 border border-gold/40 text-gold text-xs font-bold px-5 py-2 rounded-full uppercase tracking-widest shadow-lg shadow-gold/10">
                ✉️ Enrollment Details
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
                Ready to Begin Your <span className="text-gold">Artistic Journey</span>?
              </h3>
              <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
                Join our comprehensive programs in Fine Arts, Sculpture, and Engraving. 
                Our enrollment is open. For inquiries and to reserve your spot, please contact us directly:
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mt-2">
                <a
                  href="mailto:care@cosmicartsstudio.in?subject=Enrollment%20Inquiry"
                  className="flex items-center justify-center gap-2 bg-gold text-[#0a0a1a] font-bold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-lg shadow-gold/20 hover:shadow-gold/30 hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto"
                >
                  📧 care@cosmicartsstudio.in
                </a>
                <a
                  href="mailto:vaibhav@cosmicartsstudio.in?subject=Enrollment%20Inquiry"
                  className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:border-gold/30 text-white hover:text-gold font-bold text-sm sm:text-base px-8 py-3.5 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto"
                >
                  📧 vaibhav@cosmicartsstudio.in
                </a>
              </div>
            </div>
          </TiltCard>
        </motion.div>

      </div>
    </section>
  );
}
