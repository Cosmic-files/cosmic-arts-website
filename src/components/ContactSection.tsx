"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CONTACT, SITE, NAV_LINKS } from "@/lib/content";

export default function ContactSection() {
  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="relative bg-[#0a0a1a] py-24 sm:py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/5 blur-[80px] rounded-full" />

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
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Contact Us
            </h2>
            <p className="mt-4 text-white/50 max-w-xl mx-auto text-base">
              Have questions about enrollment? We&apos;re here to help.
            </p>
          </motion.div>

          {/* Contact Cards — 2 emails + WhatsApp + Instagram + Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {/* Email */}
            <motion.a
              href={`mailto:${CONTACT.email}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="flex flex-col items-center gap-3 bg-white/[0.03] border border-white/10 hover:border-gold/30 rounded-2xl p-6 text-center transition-all duration-200 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                📧
              </div>
              <p className="text-white/50 text-xs uppercase tracking-widest font-medium">Support</p>
              <p className="text-white/80 text-sm font-medium break-all">{CONTACT.email}</p>
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              href={CONTACT.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="flex flex-col items-center gap-3 bg-[#25D366]/5 border border-[#25D366]/25 hover:border-[#25D366]/50 rounded-2xl p-6 text-center transition-all duration-200 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                💬
              </div>
              <p className="text-white/50 text-xs uppercase tracking-widest font-medium">WhatsApp</p>
              <p className="text-white/80 text-sm font-medium">{CONTACT.whatsapp}</p>
            </motion.a>

            {/* Instagram */}
            <motion.a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="flex flex-col items-center gap-3 bg-gradient-to-br from-[#f09433]/5 via-[#e6683c]/5 to-[#dc2743]/5 border border-[#e6683c]/20 hover:border-[#e6683c]/50 rounded-2xl p-6 text-center transition-all duration-200 group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#e6683c]/10 border border-[#e6683c]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 fill-none stroke-[#e6683c] stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </div>
              <p className="text-white/50 text-xs uppercase tracking-widest font-medium">Instagram</p>
              <p className="text-white/80 text-sm font-medium">@made_by_cosmicarts</p>
            </motion.a>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="flex flex-col items-center gap-3 bg-white/[0.03] border border-white/10 hover:border-gold/30 rounded-2xl p-6 text-center transition-all duration-200 group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                📍
              </div>
              <p className="text-white/50 text-xs uppercase tracking-widest font-medium">Address</p>
              <p className="text-white/80 text-sm font-medium leading-relaxed whitespace-pre-line">
                {CONTACT.address}
              </p>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-14 text-center flex flex-col items-center gap-4"
          >
            <p className="text-white/40 text-xs sm:text-sm uppercase tracking-widest font-semibold">For Enrollment & Inquiries</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="mailto:care@cosmicartsstudio.in?subject=Enrollment%20Inquiry"
                className="inline-flex items-center gap-2 bg-gold text-[#0a0a1a] font-bold px-8 py-3.5 rounded-full shadow-lg shadow-gold/30 hover:shadow-gold/50 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                📧 care@cosmicartsstudio.in
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050510] border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full bg-[#050510] flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="Cosmic Arts Studio Logo"
                  fill
                  sizes="32px"
                  className="object-contain rounded-full p-0.5"
                />
              </div>
              <span className="font-bold text-white tracking-tight">{SITE.name}</span>
            </div>
            <span className="text-white/30 text-xs mt-1">{SITE.tagline}</span>
          </div>

          {/* Quick Links + Social */}
          <div className="flex flex-col items-center gap-3">
            <nav className="flex gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/40 hover:text-gold text-xs transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            {/* Social icon */}
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cosmic Arts Studio Instagram"
              className="flex items-center gap-1.5 text-white/30 hover:text-[#e6683c] text-xs transition-colors duration-200"
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
              <span>@made_by_cosmicarts</span>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-white/25 text-xs text-center sm:text-right">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>

        {/* Agency credit */}
        <div className="mt-6 border-t border-white/[0.04] pt-4">
          <p className="text-center text-white/20 text-[11px] tracking-wide">
            Managed and hosted by{" "}
            <a
              href="https://www.novazex.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/50 font-semibold hover:text-gold transition-colors duration-200"
            >
              Novazex
            </a>
            <span className="mx-1.5 text-white/10">·</span>
            A brand of{" "}
            <span className="text-white/30 font-medium">Kamala Sysforge Corp</span>
            <span className="mx-1.5 text-white/10">·</span>
            <a
              href="https://www.novazex.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-gold/60 underline underline-offset-2 transition-colors duration-200"
            >
              For more info click on the link
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
