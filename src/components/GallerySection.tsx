"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface ArtworkItem {
  src: string;
  title: string;
  medium: string;
  category: "painting" | "engraving" | "sculpture";
  /** Set true for hero/landmark pieces that deserve a wider card */
  wide?: boolean;
}

/* ─────────────────────────────────────────────────────────────
   VERIFIED ARTWORK LIST — all files confirmed visually
   Excluded: sculpture-4.jpg (award ceremony photo)
             painting-8.jpg  (artist selfie in front of artwork)
   ───────────────────────────────────────────────────────────── */
const ARTWORKS: ArtworkItem[] = [

  /* ── FINE ARTS ──────────────────────────────────────────── */
  {
    src: "/artwork/painting-9.jpg",
    title: "The Golden Lattice",
    medium: "Oil & Gold Leaf on Canvas",
    category: "painting",
    wide: true,                   // large diptych — ram skull + gold lattice
  },
  {
    src: "/artwork/painting-1.jpg",
    title: "Twin Souls",
    medium: "Oil on Canvas",
    category: "painting",         // two faces, flowing golden hair
  },
  {
    src: "/artwork/painting-10.jpg",
    title: "Ember Portrait",
    medium: "Acrylic on Canvas",
    category: "painting",         // deep crimson profile portrait
  },
  {
    src: "/artwork/painting-4.jpg",
    title: "Lady in the Blue Saree",
    medium: "Mixed Media on Board",
    category: "painting",         // woman in dark blue saree, mosaic tile border
  },
  {
    src: "/artwork/painting-3.jpg",
    title: "The Sacred Baba",
    medium: "Watercolour & Ink",
    category: "painting",         // white-bearded Guru/Baba, ethereal washes
  },
  {
    src: "/artwork/painting-11.jpg",
    title: "Aghori in Cosmic Fire",
    medium: "Acrylic on Canvas",
    category: "painting",         // meditating Aghori, blazing teal aura, skulls
  },
  {
    src: "/artwork/painting-14.jpg",
    title: "Mahadev Among Lotuses",
    medium: "Acrylic on Canvas",
    category: "painting",         // Shiva with trishul & marigold, framed, teal aura
  },
  {
    src: "/artwork/painting-13.jpg",
    title: "Shiva in Bloom",
    medium: "Oil on Canvas",
    category: "painting",         // Shiva with trishul & lotuses, unframed study
  },
  {
    src: "/artwork/painting-12.jpg",
    title: "The Sage & His Companion",
    medium: "Acrylic on Wood Panel",
    category: "painting",         // old sage with white hair, small monkey on shoulder
  },
  {
    src: "/artwork/painting-6.jpg",
    title: "The Nightfall Dancer",
    medium: "Oil on Canvas",
    category: "painting",         // dark scene: dancer balanced on water pot, lamp glow
  },
  {
    src: "/artwork/painting-5.jpg",
    title: "Many Eyes, One Mind",
    medium: "Acrylic & Mixed Media",
    category: "painting",         // surreal split face: multi-eye mosaic + abstract blue side
  },
  {
    src: "/artwork/painting-7.jpg",
    title: "Cosmic Web — Studio Detail",
    medium: "Acrylic on Canvas",
    category: "painting",         // close-up of the large teal lattice canvas
  },
  {
    src: "/artwork/sculpture-2.jpg",
    title: "Bengal Tiger Duo",
    medium: "Acrylic on Canvas",
    category: "painting",         // two tigers resting, teal swirl & gold pattern background
  },
  {
    src: "/artwork/sculpture-6.jpg",
    title: "Krishna — Kaliya Nartana",
    medium: "Acrylic on Canvas",
    category: "painting",         // blue Krishna dancing on the serpent Kaliya
  },

  /* ── ENGRAVING ──────────────────────────────────────────── */
  {
    src: "/artwork/painting-2.jpg",
    title: "The Cosmic Dancer",
    medium: "Ink Engraving on Acrylic",
    category: "painting",        // Nataraja-style deity engraved in purple ink on wood
  },
  {
    src: "/artwork/engraving-1.jpg",
    title: "Ram Skull & the Golden Web",
    medium: "Oil & Gold Leaf on Canvas",
    category: "painting",        // wide-angle view of the diptych engraving
  },

  /* ── SCULPTURE ──────────────────────────────────────────── */
  {
    src: "/artwork/sculpture-1.jpg",
    title: "Mahakaal — The Destroyer",
    medium: "Hand-sculpted Clay & Acrylic",
    category: "sculpture",        // Shiva seated on rocks, skull garland, red-striped body
  },
  {
    src: "/artwork/sculpture-3.jpg",
    title: "Shiva — The Benevolent",
    medium: "Hand-sculpted Clay & Acrylic",
    category: "sculpture",        // same Shiva sculpture, front view, smiling expression
  },
  {
    src: "/artwork/sculpture-5.jpg",
    title: "The Roaring Tiger",
    medium: "Clay Sculpture & Metallic Paint",
    category: "sculpture",        // small roaring tiger, dark metallic finish on teal base
  },
];

const CATEGORIES = ["all", "painting", "sculpture"] as const;
type Category = (typeof CATEGORIES)[number];

const CATEGORY_META: Record<Category, { label: string; icon: string; count: number }> = {
  all:        { label: "All Works",   icon: "🎨", count: ARTWORKS.length },
  painting:   { label: "Fine Arts & Engraving",   icon: "🖌️", count: ARTWORKS.filter(a => a.category === "painting").length },
  sculpture:  { label: "Sculpture",   icon: "🗿", count: ARTWORKS.filter(a => a.category === "sculpture").length },
};

export default function GallerySection() {
  const [filter, setFilter]   = useState<Category>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = ARTWORKS.filter(a => filter === "all" || a.category === filter);

  const openLightbox  = useCallback((idx: number) => setLightbox(idx), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const prev = useCallback(() => {
    setLightbox(i => i !== null ? (i - 1 + filtered.length) % filtered.length : null);
  }, [filtered.length]);

  const next = useCallback(() => {
    setLightbox(i => i !== null ? (i + 1) % filtered.length : null);
  }, [filtered.length]);

  // Keyboard nav in lightbox
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft")  prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape")     closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, prev, next, closeLightbox]);

  return (
    <>
      <section id="gallery" className="relative bg-[#07070f] py-24 sm:py-32 overflow-hidden">
        {/* Ambient glows */}
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-gold/4 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-purple-700/5 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Header ───────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <span className="inline-block text-gold text-sm font-semibold uppercase tracking-widest mb-4">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Artwork Gallery
            </h2>
            <p className="mt-4 text-white/50 max-w-xl mx-auto text-base sm:text-lg">
              Original works by P Siddanth — fine arts, engraving & sculpture.
            </p>
          </motion.div>

          {/* ── Filter Tabs ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {CATEGORIES.map((cat) => {
              const { label, icon, count } = CATEGORY_META[cat];
              return (
                <button
                  key={cat}
                  id={`gallery-filter-${cat}`}
                  onClick={() => setFilter(cat)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    filter === cat
                      ? "bg-gold text-[#0a0a1a] shadow-lg shadow-gold/30 scale-105"
                      : "bg-white/5 border border-white/10 text-white/60 hover:border-gold/30 hover:text-gold"
                  }`}
                >
                  <span>{icon} {label}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    filter === cat ? "bg-[#0a0a1a]/20" : "bg-white/10"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* ── Uniform Grid ─────────────────────────────────── */}
          {/* 
            Layout: 2 columns on mobile, 3 on tablet, 4 on desktop.
            "wide" artworks span 2 columns on ≥tablet.
            All cards share the same 3:4 portrait aspect ratio
            so nothing jumps around — clean, professional, organised.
          */}
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((art, idx) => (
                <motion.div
                  key={art.src}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  onClick={() => openLightbox(idx)}
                  className={`group relative cursor-pointer rounded-xl overflow-hidden border border-white/8 hover:border-gold/40 shadow-md hover:shadow-gold/15 transition-all duration-300 ${
                    art.wide ? "col-span-2" : ""
                  }`}
                >
                  {/* Fixed aspect ratio wrapper */}
                  <div className={`relative w-full ${art.wide ? "aspect-[16/9]" : "aspect-[3/4]"}`}>
                    <Image
                      src={art.src}
                      alt={art.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />

                    {/* Category pill */}
                    <div className="absolute top-2 left-2 z-10">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-black/60 text-gold/90 px-2 py-0.5 rounded-full backdrop-blur-sm border border-gold/20">
                        {art.category === "painting" ? "🖌️ Fine Arts" : art.category === "engraving" ? "✏️ Engraving" : "🗿 Sculpture"}
                      </span>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end items-end p-3 sm:p-4 z-10">
                      <ZoomIn size={20} className="text-gold flex-shrink-0" />
                    </div>
                  </div>


                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* ── CTA ──────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-white/40 text-sm mb-4">
              Learn to create art like this — your first class is free.
            </p>
            <a
              href="/signup"
              id="gallery-enroll-btn"
              className="inline-flex items-center gap-2 bg-gold text-[#0a0a1a] font-bold px-8 py-4 rounded-full shadow-lg shadow-gold/30 hover:shadow-gold/50 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              🎨 Start Learning Today
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── Lightbox ─────────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox !== null && (
          <>
            {/* Backdrop */}
            <motion.div
              key="lb-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-sm"
              onClick={closeLightbox}
            />

            {/* Content */}
            <motion.div
              key="lb-content"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="fixed inset-0 z-[201] flex items-center justify-center px-4"
            >
              <div className="relative max-w-3xl w-full">
                <Image
                  src={filtered[lightbox].src}
                  alt={filtered[lightbox].title}
                  width={900}
                  height={1200}
                  className="w-full h-auto max-h-[78vh] object-contain rounded-xl shadow-2xl"
                />
                <div className="mt-4 text-center">
                  <p className="text-white font-bold text-lg">{filtered[lightbox].title}</p>
                  <p className="text-gold/70 text-sm">{filtered[lightbox].medium} · P Siddanth</p>
                </div>
              </div>

              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white/60 hover:text-gold transition-colors bg-black/50 p-2 rounded-full"
              >
                <X size={22} />
              </button>

              {/* Prev */}
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-gold transition-colors bg-black/50 p-3 rounded-full"
              >
                <ChevronLeft size={26} />
              </button>

              {/* Next */}
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-gold transition-colors bg-black/50 p-3 rounded-full"
              >
                <ChevronRight size={26} />
              </button>

              {/* Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white/60 text-xs px-4 py-1.5 rounded-full">
                {lightbox + 1} / {filtered.length}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
