"use client";

import { useEffect, useState } from "react";
import { HERO } from "@/lib/content";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(HERO.countdownTarget).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

interface UnitProps {
  value: number;
  label: string;
}

function Unit({ value, label }: UnitProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-xl bg-white/5 border border-gold/30 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-black/40">
          {/* suppressHydrationWarning prevents the server/client mismatch warning
              since seconds will always differ by 1 between SSR and hydration */}
          <span
            className="font-bold text-2xl sm:text-3xl text-white tabular-nums"
            suppressHydrationWarning
          >
            {pad(value)}
          </span>
        </div>
        {/* Gold glow */}
        <div className="absolute inset-0 rounded-xl bg-gold/5 blur-sm" />
      </div>
      <span className="text-[10px] sm:text-xs uppercase tracking-widest text-gold/70 font-medium">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer() {
  // Start with null to avoid SSR/client mismatch — only render after mount
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    // Set immediately on mount (client only)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  // During SSR and before hydration, show skeleton placeholders
  if (!timeLeft) {
    return (
      <div className="flex flex-col items-center gap-3">
        <p className="text-gold/90 text-xs sm:text-sm uppercase tracking-widest font-semibold">
          ⏰ Enrollment closes in
        </p>
        <div className="flex items-end gap-3 sm:gap-4">
          {["Days", "Hours", "Minutes", "Seconds"].map((label) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-xl bg-white/5 border border-gold/30 flex items-center justify-center">
                <span className="font-bold text-2xl sm:text-3xl text-white tabular-nums">--</span>
              </div>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-gold/70 font-medium">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-gold/90 text-xs sm:text-sm uppercase tracking-widest font-semibold">
        ⏰ Enrollment closes in
      </p>
      <div className="flex items-end gap-3 sm:gap-4">
        <Unit value={timeLeft.days} label="Days" />
        <span className="text-gold text-2xl font-bold mb-5 leading-none">:</span>
        <Unit value={timeLeft.hours} label="Hours" />
        <span className="text-gold text-2xl font-bold mb-5 leading-none">:</span>
        <Unit value={timeLeft.minutes} label="Minutes" />
        <span className="text-gold text-2xl font-bold mb-5 leading-none">:</span>
        <Unit value={timeLeft.seconds} label="Seconds" />
      </div>
    </div>
  );
}
