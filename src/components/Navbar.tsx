"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/content";
import MagneticButton from "./MagneticButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setActiveLink(href);
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0a1a]/90 backdrop-blur-xl border-b border-gold/20 shadow-lg shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo with spinning ring */}
        <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setActiveLink("/")}>
          <motion.div
            className="relative w-11 h-11 flex-shrink-0"
            whileHover={{ scale: 1.12, rotate: 8 }}
            transition={{ type: "spring", stiffness: 380, damping: 16 }}
          >
            {/* Dark background so the new logo blends in seamlessly */}
            <div className="absolute inset-0 rounded-full bg-[#0a0a1a] shadow-md shadow-gold/20" />
            <Image
              src="/logo.png"
              alt="Cosmic Arts Studio Logo"
              fill
              sizes="44px"
              className="object-contain rounded-full p-0.5 relative z-10"
              priority
            />
            {/* Spinning gold orbit ring */}
            <div className="absolute inset-[-4px] rounded-full border-2 border-gold/50 logo-ring pointer-events-none z-20" />
          </motion.div>
          <motion.span
            className="font-bold text-white text-[17px] tracking-tight"
            whileHover={{ color: "#D4AF37" }}
            transition={{ duration: 0.2 }}
          >
            {SITE.name}
          </motion.span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wide transition-colors duration-200 relative group py-1"
              >
                {link.label}
                {/* Underline animation */}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-px bg-gold"
                  initial={{ width: 0 }}
                  animate={{ width: activeLink === link.href ? "100%" : 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.25 }}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <MagneticButton
            as="a"
            href="/login"
            className="text-white/80 hover:text-gold text-sm font-medium transition-colors duration-200 px-3 py-1.5 rounded-lg hover:bg-white/5"
            strength={20}
          >
            Login
          </MagneticButton>

          <MagneticButton
            as="a"
            href="mailto:care@cosmicartsstudio.in?subject=Enrollment%20Inquiry"
            id="navbar-enroll-btn"
            className="bg-gold text-[#0a0a1a] text-sm font-bold px-5 py-2 rounded-full shadow-md shadow-gold/30 animate-glow-pulse"
            strength={35}
          >
            Enroll Now
          </MagneticButton>
        </div>

        {/* Mobile Hamburger */}
        <motion.button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
          whileTap={{ scale: 0.88 }}
        >
          <AnimatePresence mode="wait">
            {mobileOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X size={22} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Menu size={22} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-[#0a0a1a]/96 backdrop-blur-xl border-t border-gold/20"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block py-3 px-2 text-white/80 hover:text-gold text-sm font-medium border-b border-white/5 transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                className="pt-3 flex flex-col gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                <Link
                  href="/login"
                  className="text-center py-2.5 border border-gold/40 rounded-full text-gold text-sm font-medium hover:bg-gold/10 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Link>
                <a
                  href="mailto:care@cosmicartsstudio.in?subject=Enrollment%20Inquiry"
                  className="text-center py-2.5 bg-gold text-[#0a0a1a] rounded-full text-sm font-bold hover:bg-gold/90 transition-colors shadow-md shadow-gold/30"
                  onClick={() => setMobileOpen(false)}
                >
                  Enroll Now
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
