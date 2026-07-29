"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import ComingSoonModal from "@/components/ComingSoonModal";
import { SITE } from "@/lib/content";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setModalOpen(true);
  };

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

      {/* Gold glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-[#0e0e2a]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
          {/* Top gold bar */}
          <div className="h-1 bg-gradient-to-r from-gold via-yellow-200 to-gold" />

          <div className="p-8 sm:p-10 flex flex-col gap-6">
            {/* Logo & Title */}
            <div className="text-center flex flex-col items-center gap-2">
              <Link href="/" className="relative w-16 h-16 rounded-full bg-[#0e0e2a] flex items-center justify-center shadow-lg shadow-gold/20 mb-1">
                <Image
                  src="/logo.png"
                  alt="Cosmic Arts Studio Logo"
                  fill
                  sizes="64px"
                  className="object-contain rounded-full p-1"
                />
              </Link>
              <h1 className="text-2xl font-extrabold text-white">{SITE.name}</h1>
              <p className="text-white/40 text-sm">Welcome back, Artist</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="login-email" className="text-white/60 text-xs font-medium uppercase tracking-widest">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-white/10 focus:border-gold/50 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 outline-none transition-colors focus:bg-white/8"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="login-password" className="text-white/60 text-xs font-medium uppercase tracking-widest">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 focus:border-gold/50 rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 outline-none transition-colors pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-gold transition-colors"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                id="login-submit-btn"
                type="submit"
                className="w-full mt-2 bg-gold text-[#0a0a1a] font-bold py-3.5 rounded-xl hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
              >
                Log In
              </button>
            </form>

            <p className="text-center text-white/40 text-sm">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-gold hover:text-gold/80 font-semibold transition-colors">
                Sign Up
              </Link>
            </p>
          </div>
        </div>

        {/* Back to home */}
        <div className="mt-6 text-center">
          <Link href="/" className="text-white/30 hover:text-gold text-xs transition-colors">
            ← Back to Home
          </Link>
        </div>
      </motion.div>

      <ComingSoonModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
