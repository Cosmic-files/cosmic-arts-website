import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/content";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import CursorGlow from "@/components/CursorGlow";
import PageTransitionWrapper from "@/components/PageTransitionWrapper";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  keywords: [
    "art school",
    "cosmic arts studio",
    "fine arts classes",
    "sculpture classes",
    "engraving",
    "art classes India",
    "P Siddanth",
    "Superprof tutor",
  ],
  icons: {
    icon: [
      { url: "/favicon.png",  sizes: "32x32",   type: "image/png" },
      { url: "/icon-64.png",  sizes: "64x64",   type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple:   { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    shortcut: "/favicon.png",
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Cosmic Arts Studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body suppressHydrationWarning className="antialiased bg-[#0a0a1a] text-white selection:bg-gold/30 selection:text-gold">
        {/* Global 3D interaction layers */}
        <CursorGlow />
        <Navbar />
        {/* Page fade-in transition */}
        <PageTransitionWrapper>
          {children}
        </PageTransitionWrapper>
        <WhatsAppButton />
      </body>
    </html>
  );
}
