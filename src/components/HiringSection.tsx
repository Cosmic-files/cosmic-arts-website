"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ROLES = [
  {
    id: "animator",
    icon: "🎬",
    title: "Motion Animator",
    type: "Part-time / Freelance",
    description:
      "We're looking for creative animators to produce short art explainer videos, course promos, and social media reels for Cosmic Arts Studio. Experience with 2D animation, After Effects, or motion graphics is a plus.",
    skills: ["2D / 3D Animation", "After Effects", "Motion Graphics", "Storyboarding"],
    accent: "from-purple-500/10 to-indigo-500/5",
    border: "border-purple-500/20 hover:border-purple-400/40",
    tag: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  },
  {
    id: "art-teacher",
    icon: "🖌️",
    title: "Art Instructor",
    type: "Part-time / Full-time",
    description:
      "Passionate about teaching? Join our team as an Art Instructor. You'll guide students through fine arts, sculpture, or engraving — either in-person at the studio or online. All skill levels of teachers welcome to apply.",
    skills: ["Fine Arts / Drawing", "Sculpture / Clay", "Engraving", "Patience & Communication"],
    accent: "from-gold/10 to-amber-500/5",
    border: "border-gold/20 hover:border-gold/50",
    tag: "bg-gold/10 text-gold border-gold/20",
  },
];

export default function HiringSection() {
  return (
    <section id="hiring" className="relative bg-[#070714] py-24 sm:py-32 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-purple-700/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-gold/4 blur-[80px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-gold text-sm font-semibold uppercase tracking-widest mb-4">
            We&apos;re Hiring
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Join Our Creative Team
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto text-base sm:text-lg">
            Cosmic Arts Studio is growing — and we&apos;re looking for talented people who share our passion for art.
          </p>
        </motion.div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {ROLES.map((role, i) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className={`relative flex flex-col gap-5 bg-gradient-to-br ${role.accent} border ${role.border} rounded-2xl p-7 transition-all duration-300`}
            >
              {/* Title row */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{role.icon}</span>
                  <div>
                    <h3 className="text-white font-bold text-lg leading-tight">{role.title}</h3>
                    <span className={`inline-block text-[11px] font-semibold uppercase tracking-wider border px-2 py-0.5 rounded-full mt-1 ${role.tag}`}>
                      {role.type}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest bg-green-500/10 border border-green-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
                  Open
                </span>
              </div>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed">
                {role.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] text-white/50 bg-white/5 border border-white/10 px-3 py-1 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Apply CTA */}
              <Link
                href={`/apply?role=${role.id}`}
                id={`apply-${role.id}`}
                className="mt-auto inline-flex items-center justify-center gap-2 border border-gold/40 text-gold font-semibold text-sm px-6 py-2.5 rounded-full hover:bg-gold hover:text-[#0a0a1a] transition-all duration-200"
              >
                Apply Now — Get Resume Format →
              </Link>
            </motion.div>
          ))}
        </div>

        {/* General note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center text-white/30 text-xs mt-10"
        >
          Don&apos;t see your role?{" "}
          <Link href="/apply" className="text-gold/60 hover:text-gold underline underline-offset-2 transition-colors">
            Download the resume format
          </Link>
          {" "}and send it to{" "}
          <a href="mailto:care@cosmicartsstudio.in" className="text-gold/60 hover:text-gold underline underline-offset-2 transition-colors">
            care@cosmicartsstudio.in
          </a>
        </motion.p>
      </div>
    </section>
  );
}
