"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { CONTACT } from "@/lib/content";

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ComingSoonModal({ isOpen, onClose }: ComingSoonModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="fixed inset-0 z-[101] flex items-center justify-center px-4"
          >
            <div className="relative w-full max-w-md bg-[#0e0e2a] border border-gold/30 rounded-2xl shadow-2xl shadow-black/60 overflow-hidden">
              {/* Gold shimmer top bar */}
              <div className="h-1 w-full bg-gradient-to-r from-gold via-yellow-300 to-gold" />

              {/* Close */}
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="absolute top-4 right-4 text-white/50 hover:text-gold transition-colors"
              >
                <X size={20} />
              </button>

              <div className="p-8 flex flex-col items-center text-center gap-5">
                {/* Rocket emoji */}
                <motion.span
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="text-6xl"
                >
                  🚀
                </motion.span>

                <h2 className="text-2xl font-bold text-white">Coming Soon!</h2>
                <p className="text-white/60 text-sm leading-relaxed">
                  The portal is under construction. We&apos;re launching very soon!
                  <br />
                  In the meantime, reach out to us directly.
                </p>

                {/* Contact options */}
                <div className="w-full flex flex-col gap-3 mt-2">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 text-sm transition-colors"
                  >
                    📧 {CONTACT.email}
                  </a>
                  <a
                    href={CONTACT.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5c] text-white font-semibold text-sm transition-colors"
                  >
                    💬 WhatsApp Us — {CONTACT.whatsapp}
                  </a>
                </div>

                <button
                  onClick={onClose}
                  className="mt-2 text-gold/60 hover:text-gold text-xs underline underline-offset-2 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
