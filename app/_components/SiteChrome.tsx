"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { BackgroundEffects } from "./BackgroundEffects";
import { EmpiFitLogo } from "./EmpiFitLogo";

export const PRIMARY_CTA_CLASSNAME =
  "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_20px_50px_-15px_rgba(203,255,0,0.5),0_10px_30px_-10px_rgba(129,140,248,0.3)] transition-all duration-300 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_25px_60px_-10px_rgba(203,255,0,0.6),0_15px_40px_-10px_rgba(129,140,248,0.4)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none";

export const SECONDARY_CTA_CLASSNAME =
  "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full border border-white/10 bg-white/[0.02] px-7 text-sm font-semibold text-white/90 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_30px_-10px_rgba(203,255,0,0.3)] focus-visible:outline-none";

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="ef-noise relative isolate min-h-dvh overflow-hidden bg-background text-foreground">
      <BackgroundEffects />
      <ScrollProgress />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:rounded-xl focus:border focus:border-white/15 focus:bg-black/70 focus:px-4 focus:py-2 focus:text-sm focus:text-white focus:backdrop-blur"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="relative">
        {children}
      </main>

      <Footer />
            </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent-2 via-accent to-teal-500"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/#engine", label: "Engine" },
    { href: "/#tracks", label: "Tracks" },
    { href: "/#science", label: "Science" },
    { href: "/#faq", label: "FAQ" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-black/60 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <EmpiFitLogo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
            >
              <Link
                href={item.href}
                className="relative px-4 py-2 text-sm text-white/60 transition-colors duration-200 hover:text-white"
              >
                <span className="relative z-10">{item.label}</span>
                <span className="absolute inset-0 rounded-lg bg-white/[0.04] opacity-0 transition-opacity duration-200 hover:opacity-100" />
              </Link>
            </motion.div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Link href="/generate" className={PRIMARY_CTA_CLASSNAME}>
              <span className="relative z-10">Generate Protocol</span>
              <ShimmerEffect />
              </Link>
          </motion.div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="relative flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] md:hidden"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1">
              <span className={`h-0.5 w-4 bg-white/70 transition-all duration-200 ${mobileMenuOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`h-0.5 w-4 bg-white/70 transition-all duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-4 bg-white/70 transition-all duration-200 ${mobileMenuOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-white/[0.06] bg-black/80 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1 p-4">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-white/70 transition-colors hover:bg-white/[0.04] hover:text-white"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function ShimmerEffect() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
    >
      <span 
        className="absolute -inset-y-full left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-sm"
        style={{ animation: 'ef-shimmer 3s ease-in-out infinite' }}
      />
    </span>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06]">
      {/* Gradient glow above footer */}
      <div 
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
      />
      
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <EmpiFitLogo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Deep Research AI that builds science-backed training protocols. 
              Evidence in. Certainty out.
            </p>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Product
            </h4>
            <ul className="mt-4 space-y-3">
              {[
                { href: "/generate", label: "Generate Protocol" },
                { href: "/#engine", label: "Deep Research Engine" },
                { href: "/#tracks", label: "Training Tracks" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Science
            </h4>
            <ul className="mt-4 space-y-3">
              {[
                { href: "/#science", label: "Methodology" },
                { href: "/#faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Tracks
            </h4>
            <ul className="mt-4 space-y-3">
              {[
                { href: "/generate", label: "Hypertrophy" },
                { href: "/generate", label: "Strength" },
                { href: "/generate", label: "Athlete" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            © {currentYear} EmpiFit. Train with scientific certainty.
          </p>
          <p className="max-w-lg text-xs leading-relaxed text-white/30">
            EmpiFit is for educational purposes and does not replace medical
            advice, diagnosis, or treatment. Always consult a qualified
            professional before changing training, nutrition, or recovery
            protocols.
          </p>
          </div>
        </div>
      </footer>
  );
}
