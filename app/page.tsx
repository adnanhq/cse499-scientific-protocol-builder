"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  PRIMARY_CTA_CLASSNAME,
  SECONDARY_CTA_CLASSNAME,
  SiteChrome,
} from "./_components/SiteChrome";
import { DeepResearchLiveCard } from "./_components/DeepResearchLiveCard";
import {
  IconBolt,
  IconBook,
  IconChecklist,
  IconDumbbell,
  IconNetwork,
  IconQuote,
  IconSpark,
  IconSpeed,
  IconTarget,
  IconWaves,
} from "./_components/Icons";

// Animation variants
const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const scaleUpVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
  },
};

export default function Home() {
  return (
    <SiteChrome>
      <Hero />
      <SectionDivider />
      <Authority />
      <SectionDivider />
      <DeepResearch />
      <SectionDivider />
      <Tracks />
      <SectionDivider />
      <ScienceLayer />
      <SectionDivider />
      <FAQ />
      <FinalCTA />
    </SiteChrome>
  );
}

function SectionDivider() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <div ref={ref} className="relative py-8">
      <motion.div 
        className="h-px w-full"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(203,255,0,0.3), rgba(129,140,248,0.3), rgba(203,255,0,0.3), transparent)',
        }}
      />
    </div>
  );
}

function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.6, 0.95], [1, 1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[90vh] pb-20 pt-8 sm:pt-16 lg:pb-28 lg:pt-20">
      {/* Hero background gradient */}
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-[600px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(203,255,0,0.15),transparent_60%)] blur-3xl" />
      </div>

      <motion.div 
        className="mx-auto max-w-6xl px-6"
        style={{ y, opacity }}
      >
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
          {/* Left column - Text content */}
          <div className="pt-4 sm:pt-8">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs backdrop-blur-sm"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-gradient-to-r from-indigo-400 to-lime-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-gradient-to-r from-indigo-300 to-lime-300" />
              </span>
              <span className="text-white/70">
                <span className="font-medium text-white/90">2026 Strategy:</span>{" "}
                Replace Motivation With Engineering.
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="mt-8 text-4xl tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="block"
              >
                Create The Most <span className="ef-gradient-text">Scientifically Optimal</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-1 block"
              >
                Routine Possible <br /><span className="ef-gradient-text">For You</span>
              </motion.span>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-white/80"
            >
              Constructed directly from peer-reviewed literature. No opinions. No guessing.
              Just proven science.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Link href="/generate" className={PRIMARY_CTA_CLASSNAME}>
                <span className="relative z-10">Generate Your Protocol</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
                >
                  <span 
                    className="absolute -inset-y-full left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-sm"
                    style={{ animation: 'ef-shimmer 3s ease-in-out infinite' }}
                  />
                </span>
              </Link>
              <Link href="/#engine" className={SECONDARY_CTA_CLASSNAME}>
                See The Science
              </Link>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {["Hypertrophy", "Strength", "Conditioning", "Combat Sports", "Sprinting", "Swimming"].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 1.2 + i * 0.05 }}
                  className="inline-flex rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs text-white/50 transition-colors hover:border-white/20 hover:text-white/70"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            {/* Value props */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="mt-14 pb-16"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="h-px w-12 bg-gradient-to-r from-white/[0.15] to-transparent" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/30">Why EmpiFit</span>
                <div className="h-px w-12 bg-gradient-to-l from-white/[0.15] to-transparent" />
              </div>
              
              <div className="space-y-3">
                <ValueProp number="01" title="Pure Science" description="Every prescription backed by peer-reviewed research. No bro-science." accent="lime" />
                <ValueProp number="02" title="Zero Wasted Effort" description="Stop improvising your way back to the same plateau year after year." accent="indigo" />
                <ValueProp number="03" title="Hyper-Personalized" description="Sport demands, recovery windows, and equipment — all factored in." accent="teal" />
              </div>
            </motion.div>
          </div>

          {/* Right column - Hero Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotateY: -5 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-28"
          >
            <HeroPanel />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function ValueProp({ 
  number, 
  title, 
  description,
  accent = "lime"
}: { 
  number: string;
  title: string; 
  description: string;
  accent?: "lime" | "indigo" | "teal";
}) {
  const accentColors = {
    lime: "from-lime-400 to-lime-500",
    indigo: "from-indigo-400 to-indigo-500",
    teal: "from-teal-400 to-teal-500",
  };
  
  const glowColors = {
    lime: "rgba(203, 255, 0, 0.15)",
    indigo: "rgba(129, 140, 248, 0.15)",
    teal: "rgba(45, 212, 191, 0.15)",
  };

  return (
    <motion.div
      whileHover={{ x: 4, transition: { duration: 0.2 } }}
      className="group relative flex items-start gap-4 rounded-xl border border-white/[0.04] bg-white/[0.01] p-4 transition-all duration-300 hover:border-white/[0.08] hover:bg-white/[0.02]"
    >
      <div className={`absolute left-0 top-4 bottom-4 w-[2px] rounded-full bg-gradient-to-b ${accentColors[accent]} opacity-40 transition-opacity duration-300 group-hover:opacity-80`} />
      <span className={`shrink-0 bg-gradient-to-br ${accentColors[accent]} bg-clip-text text-lg font-bold text-transparent`}>
        {number}
      </span>
      <div className="min-w-0 flex-1">
        <h4 className="text-sm font-semibold text-white/90 transition-colors group-hover:text-white">{title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-white/45">{description}</p>
      </div>
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at 0% 50%, ${glowColors[accent]}, transparent 50%)` }}
      />
    </motion.div>
  );
}

function HeroPanel() {
  return (
    <div className="grid gap-5">
      <DeepResearchLiveCard />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.03] to-white/[0.01] backdrop-blur-sm"
      >
        <div aria-hidden="true" className="absolute inset-0 rounded-3xl p-px">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.12] via-transparent to-white/[0.04]" />
        </div>
        <div className="relative p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400/20 to-lime-400/20 ring-1 ring-white/10">
                <svg className="size-4 text-white/80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <path d="M9 12h6" />
                  <path d="M9 16h6" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Protocol Blueprint</div>
                <div className="text-[11px] text-white/40">AI-generated sample</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-400/80 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
              <span className="text-[11px] font-medium text-emerald-400/90">Week 1</span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <ScheduleDay day="Mon" label="Upper A" type="hypertrophy" />
            <ScheduleDay day="Tue" label="Lower A" type="hypertrophy" />
            <ScheduleDay day="Thu" label="Upper B" type="strength" />
            <ScheduleDay day="Fri" label="Lower B" type="conditioning" />
          </div>
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-black/20 p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium uppercase tracking-wider text-white/40">Sample Prescription</span>
              <span className="text-[10px] text-white/30">Mon · Upper A</span>
            </div>
            <div className="mt-3 space-y-2">
              <PrescriptionRow exercise="Incline DB Press" sets="3×8-12" note="RIR 1-2" />
              <PrescriptionRow exercise="Cable Row" sets="3×10-12" note="2s pause" />
              <PrescriptionRow exercise="Lateral Raise" sets="3×12-15" note="lengthened" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="size-3.5 text-indigo-400/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4" />
                <circle cx="12" cy="12" r="10" />
              </svg>
              <span className="text-[11px] text-white/50">Citations attached</span>
            </div>
            <Link href="/#science" className="text-[11px] font-medium text-white/60 transition hover:text-white">
              Learn more →
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ScheduleDay({ day, label, type }: { day: string; label: string; type: "hypertrophy" | "strength" | "conditioning" }) {
  const typeColors = {
    hypertrophy: "from-lime-400/20 to-lime-400/5 text-lime-300/80",
    strength: "from-indigo-400/20 to-indigo-400/5 text-indigo-300/80",
    conditioning: "from-amber-400/20 to-amber-400/5 text-amber-300/80",
  };
  return (
    <div className={`rounded-lg bg-gradient-to-br ${typeColors[type]} p-3 ring-1 ring-white/[0.06]`}>
      <div className="text-[10px] font-bold uppercase tracking-wider text-white/50">{day}</div>
      <div className="mt-0.5 text-xs font-medium">{label}</div>
    </div>
  );
}

function PrescriptionRow({ exercise, sets, note }: { exercise: string; sets: string; note: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-white/70">{exercise}</span>
      <div className="flex items-center gap-3">
        <span className="font-mono text-white/50">{sets}</span>
        <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-white/40">{note}</span>
      </div>
    </div>
  );
}

function Authority() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="why" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeUpVariants} transition={{ duration: 0.6 }}>
          <SectionIntro eyebrow="The Scientific Advantage" title="The difference between 'working out' and TRAINING." description="Most apps give you a generic list of exercises. EmpiFit reads the research to give you a competitive advantage. Every rep is justified." />
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? "visible" : "hidden"} className="mt-16 grid gap-6 lg:grid-cols-3">
          <FeatureCard icon={<IconNetwork />} title="The World's Smartest Coach" description="A research pipeline that turns peer‑reviewed findings into an executable protocol for your goal, sport, and schedule." bullets={["Retrieve & rank credible sources", "Extract prescriptions (sets/reps/rest/effort)", "Synthesize sessions + progression rules"]} />
          <FeatureCard icon={<IconBook />} title="Verify, Don't Trust" description="Every major decision is traceable. You can audit the reasoning — not just trust a vibe." bullets={["Citations where it matters", "Human‑readable rationale", "Constraints & assumptions listed"]} />
          <FeatureCard icon={<IconTarget />} title="Performance Engineering" description="Programming that protects skill work and performance. Strength and conditioning fit the calendar — not the other way around." bullets={["Sport demand aware", "Fatigue & recovery budgeted", "Strength + conditioning integrated"]} />
        </motion.div>
      </div>
    </section>
  );
}

function DeepResearchSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="engine" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeUpVariants} transition={{ duration: 0.6 }}>
          <SectionIntro eyebrow="Deep Research visualization" title="Watch us engineer your results." description="EmpiFit doesn't output 'a workout.' It outputs a protocol — prescriptions, progression rules, and citations — built from evidence." />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-16">
          <DeepResearchViz />
        </motion.div>
      </div>
    </section>
  );
}

// Use the correct name for the export
function DeepResearch() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="engine" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeUpVariants} transition={{ duration: 0.6 }}>
          <SectionIntro eyebrow="Deep Research visualization" title="Watch us engineer your results." description="EmpiFit doesn't output 'a workout.' It outputs a protocol — prescriptions, progression rules, and citations — built from evidence." />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-16">
          <DeepResearchViz />
        </motion.div>
      </div>
    </section>
  );
}

function Tracks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="tracks" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeUpVariants} transition={{ duration: 0.6 }}>
          <SectionIntro eyebrow="Choose your lane" title="Elite programming for every goal." description="Pick your outcome. EmpiFit adapts the protocol to your schedule, equipment, recovery, and sport demands." />
        </motion.div>
        <div className="mt-16 grid gap-8">
          {/* General Protocols */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ duration: 0.6, delay: 0.2 }} className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-semibold text-white">General Protocols</h3>
                <p className="mt-1 text-sm text-white/50">Hypertrophy · Strength · Conditioning</p>
              </div>
              <Link href="/generate" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white/80 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_20px_-5px_rgba(203,255,0,0.3)]">
                Generate <span className="text-white/40">→</span>
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              <TrackCard icon={<IconDumbbell />} title="Hypertrophy" desc="Volume + effort targets, smart methods, and clean progression." tags={["Volume/effort", "Methods (when needed)"]} />
              <TrackCard icon={<IconTarget />} title="Strength" desc="Practice‑specific loading with fatigue controls that keep you sharp." tags={["Practice", "Fatigue control"]} />
              <TrackCard icon={<IconBolt />} title="Conditioning" desc="Aerobic base + intervals, progressed systematically for your goal." tags={["Zone 2 + intervals", "Progressions"]} />
            </div>
          </motion.div>
          {/* Athlete Protocols */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ duration: 0.6, delay: 0.4 }} className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-semibold text-white">Athlete Protocols</h3>
                <p className="mt-1 text-sm text-white/50">Built around sport demands — and protected recovery.</p>
              </div>
              <Link href="/generate" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white/80 transition-all hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_0_20px_-5px_rgba(129,140,248,0.3)]">
                Build for my sport <span className="text-white/40">→</span>
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              <TrackCard icon={<IconNetwork />} title="Combat Sports" desc="Strength + conditioning aligned to rounds, pacing, and repeat outputs." tags={["Boxing / MMA / Wrestling", "Rounds + capacity"]} accentColor="indigo" />
              <TrackCard icon={<IconSpeed />} title="Sprinting" desc="Speed exposures prioritized; assistance work stays low‑noise." tags={["Speed first", "Low interference"]} accentColor="indigo" />
              <TrackCard icon={<IconWaves />} title="Swimming" desc="Race‑specific intensity with dryland strength and durability." tags={["Race pace", "Shoulder durability"]} accentColor="indigo" />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Boxing", "MMA", "Wrestling", "Sprinting", "Swimming"].map((sport) => (
                <span key={sport} className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs text-white/50">{sport}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ScienceLayer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id="science" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-[500px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(203,255,0,0.08),transparent_60%)] blur-3xl" />
        <div className="absolute right-1/4 top-1/2 h-[400px] w-[500px] translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(129,140,248,0.06),transparent_60%)] blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-6">
        <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeUpVariants} transition={{ duration: 0.6 }} className="text-center">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-transparent via-indigo-400/60 to-lime-400/60" />
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">The science layer</div>
            <span aria-hidden="true" className="h-px w-12 bg-gradient-to-l from-transparent via-indigo-400/60 to-lime-400/60" />
          </div>
          <h2 className="mx-auto mt-4 max-w-2xl font-headline text-3xl font-normal italic tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Not just a plan — an explainable protocol.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/55">
            Get the plan and the reasoning: prescriptions, progression, fatigue controls, and citations — in plain language.
          </p>
        </motion.div>
        <div className="mt-16 grid items-center gap-10 sm:mt-20 lg:grid-cols-[1fr_340px] lg:gap-12">
          <MacBookFrame><ProtocolPreview /></MacBookFrame>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-col gap-4">
            <ScienceFeatureCard icon={<svg className="size-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>} title="Actionable Prescriptions" description="Sets, reps, rest, and effort targets — plus what to change week to week." accent="indigo" />
            <ScienceFeatureCard icon={<svg className="size-5 text-lime-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>} title="Methods That Matter" description="Rest-pause, lengthened partials, and overload — only when they fit your context." accent="lime" />
            <ScienceFeatureCard icon={<svg className="size-5 text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>} title="Citations + Rationale" description="Readable citations where it matters, so you can verify every major decision." accent="teal" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const faqs = [
    { q: "Is this just another 'AI workout generator'?", a: "No. EmpiFit is a Deep Research agent that retrieves sources, extracts prescriptions, and synthesizes a protocol with traceable reasoning." },
    { q: "Do you really include citations?", a: "Yes. Citations are attached to major decisions and methods so you can verify the rationale." },
    { q: "Is it for athletes or general trainees?", a: "Both. EmpiFit supports hypertrophy/strength/conditioning and athlete programming for sports like Boxing, MMA/Wrestling, Sprinting, and Swimming." },
  ];
  return (
    <section id="faq" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={fadeUpVariants} transition={{ duration: 0.6 }}>
          <SectionIntro eyebrow="FAQ" title="Answers — short, honest, and useful." description="Quick answers before you generate your protocol." />
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? "visible" : "hidden"} className="mt-12 grid gap-4">
          {faqs.map((faq, i) => (<FaqItem key={i} q={faq.q} a={faq.a} />))}
        </motion.div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }} transition={{ duration: 0.8 }} className="relative overflow-hidden rounded-[32px] border border-white/[0.08]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_20%_0%,rgba(129,140,248,0.15),transparent_55%),radial-gradient(80%_80%_at_80%_0%,rgba(203,255,0,0.15),transparent_55%)]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -inset-x-10 top-0 h-32 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)] blur-xl" style={{ animation: 'ef-scan 6s ease-in-out infinite' }} />
          </div>
          <div className="relative p-12 sm:p-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-2xl">
              <div className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">New year. New baseline.</div>
              <h2 className="mt-4 font-headline text-3xl font-normal italic tracking-tight text-white sm:text-4xl lg:text-5xl">Stop leaving gains on the table.</h2>
              <p className="mt-6 text-base leading-relaxed text-white/60">You have one body. Don't waste it on guesswork. Get the protocol that science proves will work best for you.</p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/generate" className={PRIMARY_CTA_CLASSNAME}>
                  <span className="relative z-10">Build My Protocol Now</span>
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
                    <span className="absolute -inset-y-full left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-sm" style={{ animation: 'ef-shimmer 3s ease-in-out infinite' }} />
                  </span>
                </Link>
                <Link href="/#engine" className={SECONDARY_CTA_CLASSNAME}>See how it works</Link>
              </div>
              <p className="mt-6 text-xs text-white/40">No bro‑science. No fluff. Just evidence, engineering, and execution.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================
// Shared Components
// ============================================

function DeepResearchViz() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.02] p-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(129,140,248,0.1),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_60%_40%,rgba(203,255,0,0.08),transparent_72%)]" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-2/50 to-transparent" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_1.3fr_1fr]">
        {/* Inputs */}
        <div className="rounded-2xl border border-white/[0.06] bg-black/20 p-6">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">Inputs</div>
          <div className="mt-5 space-y-4">
            <PaperCard title="Peer‑reviewed studies" meta="Hypertrophy · muscle length · effort" delay={0} />
            <PaperCard title="Sport performance literature" meta="Energy systems · pacing · recovery" delay={0.1} />
            <PaperCard title="Constraints" meta="Schedule · equipment · fatigue" delay={0.2} />
          </div>
        </div>
        {/* Agent */}
        <div className="rounded-2xl border border-white/[0.06] bg-black/20 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">Deep Research Agent</div>
              <div className="mt-2 text-base font-semibold text-white">Retrieve → rank → extract → synthesize</div>
              <div className="mt-1 text-sm text-white/55">Evidence in. Prescriptions out. Protocol assembled.</div>
            </div>
            <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">Traceability: on</span>
          </div>
          <div className="mt-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-semibold text-white/60">Research graph</div>
              <div className="text-[11px] text-white/40">citations ↔ methods ↔ outcomes</div>
            </div>
            <div className="mt-5"><ResearchGraph /></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <SmallMetric label="Evidence strength" value="Weighted" />
              <SmallMetric label="Method selection" value="Contextual" />
              <SmallMetric label="Fatigue cost" value="Constrained" />
              <SmallMetric label="Output clarity" value="Executable" />
            </div>
          </div>
        </div>
        {/* Output */}
        <div className="rounded-2xl border border-white/[0.06] bg-black/20 p-6">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">Output</div>
          <div className="mt-2 text-base font-semibold text-white">Your protocol, with citations</div>
          <div className="mt-5 space-y-3">
            <OutputRow title="Plan structure" desc="Weekly split + priorities" />
            <OutputRow title="Prescriptions" desc="sets · reps · rest · effort" />
            <OutputRow title="Progression" desc="clear week‑to‑week rules" />
            <OutputRow title="Conditioning" desc="energy systems matched" />
            <OutputRow title="Citations" desc="verify every decision" />
          </div>
          <div className="mt-6 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
            <div className="text-xs font-semibold text-white/70">The payoff</div>
            <div className="mt-2 text-sm leading-relaxed text-white/55">Stop negotiating with uncertainty. Execute a protocol that is justified, constraint-aware, and built to compound.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResearchGraph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 180" className="h-[180px] w-full">
      <defs>
        <linearGradient id="efLine" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#818CF8" stopOpacity="0.8" />
          <stop offset="0.5" stopColor="#CBFF00" stopOpacity="0.7" />
          <stop offset="1" stopColor="#2DD4BF" stopOpacity="0.6" />
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="2" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <path d="M40 120 C 120 40, 200 40, 260 88 S 390 160, 480 70" stroke="url(#efLine)" className="fill-none [stroke-width:2.5] [stroke-linecap:round] [stroke-dasharray:8_12]" style={{ animation: 'ef-dash 12s linear infinite' }} filter="url(#glow)" />
      <path d="M60 40 C 120 120, 210 140, 270 98 S 380 30, 460 120" className="fill-none stroke-white/15 [stroke-width:2] [stroke-linecap:round] [stroke-dasharray:6_12]" style={{ animation: 'ef-dash 16s linear infinite' }} />
      <GraphNode x={70} y={42} />
      <GraphNode x={120} y={110} />
      <GraphNode x={190} y={58} />
      <GraphNode x={260} y={92} primary />
      <GraphNode x={340} y={150} />
      <GraphNode x={410} y={52} />
      <GraphNode x={470} y={118} />
    </svg>
  );
}

function GraphNode({ x, y, primary }: { x: number; y: number; primary?: boolean }) {
  const size = primary ? 8 : 6;
  const innerSize = primary ? 4 : 3;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={size} className="fill-white/5 stroke-white/20" strokeWidth="1" />
      <circle r={innerSize} className="fill-[rgba(203,255,0,0.8)]" style={{ animation: 'ef-pulse 3s ease-in-out infinite' }} />
      {primary && (<circle r={size + 4} className="fill-none stroke-lime-400/30" strokeWidth="1" style={{ animation: 'ef-pulse 3s ease-in-out infinite' }} />)}
    </g>
  );
}

function PaperCard({ title, meta, delay }: { title: string; meta: string; delay: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay }} className="group relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.04]" style={{ animation: `ef-float 7s ease-in-out ${delay}s infinite` }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-lime-500/5 to-transparent opacity-60" />
      <div className="relative">
        <div className="text-sm font-medium text-white">{title}</div>
        <div className="mt-1 text-xs text-white/50">{meta}</div>
      </div>
    </motion.div>
  );
}

function OutputRow({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
      <span className="mt-1.5 grid size-5 shrink-0 place-items-center rounded-full border border-white/[0.08] bg-white/[0.03]">
        <span className="size-2 rounded-full bg-gradient-to-r from-indigo-400 to-lime-400" style={{ animation: 'ef-pulse 3s ease-in-out infinite' }} />
      </span>
      <div>
        <div className="text-sm font-medium text-white">{title}</div>
        <div className="text-xs text-white/50">{desc}</div>
      </div>
    </div>
  );
}

function SmallMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3">
      <div className="text-[10px] uppercase tracking-[0.16em] text-white/40">{label}</div>
      <div className="mt-1 text-sm font-semibold text-white/75">{value}</div>
    </div>
  );
}

function SectionIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="inline-flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-transparent via-indigo-400/60 to-lime-400/60" />
        <div className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">{eyebrow}</div>
        <span aria-hidden="true" className="h-px w-12 bg-gradient-to-l from-transparent via-indigo-400/60 to-lime-400/60" />
      </div>
      <h2 className="mt-4 font-headline text-3xl font-normal italic tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      <p className="mt-5 text-base leading-relaxed text-white/55">{description}</p>
    </div>
  );
}

function FeatureCard({ icon, title, description, bullets }: { icon?: ReactNode; title: string; description: string; bullets: string[] }) {
  return (
    <motion.div variants={staggerItem} whileHover={{ y: -6, transition: { duration: 0.3 } }} className="group relative h-full">
      <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-white/[0.08] opacity-100 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.06] bg-[#08090c] p-7">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(129,140,248,0.12),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_30%,rgba(203,255,0,0.1),transparent_62%)]" />
        </div>
        <div className="relative flex h-full flex-col">
          <div className="flex items-start gap-4">
            {icon && (
              <div className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_30%_20%,rgba(129,140,248,0.15),transparent_60%),radial-gradient(70%_70%_at_70%_80%,rgba(203,255,0,0.12),transparent_60%)]" />
                <span className="relative text-white/80">{icon}</span>
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{description}</p>
            </div>
          </div>
          <ul className="mt-auto space-y-2.5 pt-6">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-white/60">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-lime-400" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function TrackCard({ icon, title, desc, tags, accentColor = "lime" }: { icon?: ReactNode; title: string; desc: string; tags: string[]; accentColor?: "lime" | "indigo" }) {
  const glowColor = accentColor === "indigo" ? "rgba(129,140,248,0.15)" : "rgba(203,255,0,0.15)";
  return (
    <motion.div whileHover={{ y: -4, transition: { duration: 0.2 } }} className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.03]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(70% 60% at 50% 0%, ${glowColor}, transparent 60%)` }} />
      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {icon && (<span className="grid size-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/70">{icon}</span>)}
            <h4 className="text-sm font-semibold text-white">{title}</h4>
          </div>
          <span className="text-white/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">→</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-white/50">{desc}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {tags.map((t) => (<span key={t} className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-[11px] text-white/55">{t}</span>))}
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// Science Layer Showcase Components
// ============================================

function MacBookFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <div className="relative" style={{ perspective: '1200px', perspectiveOrigin: 'center 40%' }}>
        <motion.div initial={{ opacity: 0, rotateX: 8, y: 40 }} whileInView={{ opacity: 1, rotateX: 2, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} viewport={{ once: true }} className="relative" style={{ transformStyle: 'preserve-3d' }}>
          <div className="relative rounded-t-2xl bg-[#1a1a1c] p-[10px] pb-0 shadow-[0_-2px_30px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)]">
            <div className="absolute left-1/2 top-[3px] z-10 flex -translate-x-1/2 items-center gap-2">
              <div className="h-[6px] w-[6px] rounded-full bg-[#0a0a0a] ring-1 ring-[#2a2a2c]">
                <div className="h-[2px] w-[2px] translate-x-[2px] translate-y-[1.5px] rounded-full bg-[#1e3a5f]/60" />
              </div>
            </div>
            <div className="relative overflow-hidden rounded-t-lg bg-[#0a0b0d]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent" />
              <div className="relative">{children}</div>
            </div>
          </div>
          <div className="relative h-4 rounded-b-xl bg-gradient-to-b from-[#2a2a2c] to-[#1a1a1c] shadow-[0_4px_20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]">
            <div className="absolute left-1/2 top-0 h-[3px] w-16 -translate-x-1/2 rounded-b-sm bg-[#0f0f10]" />
          </div>
          <div aria-hidden="true" className="absolute -bottom-8 left-1/2 h-8 w-[90%] -translate-x-1/2 rounded-full bg-black/40 blur-xl" />
        </motion.div>
      </div>
    </div>
  );
}

function ProtocolPreview() {
  return (
    <div className="relative min-h-[360px] p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1" />
        <div className="rounded-md bg-white/5 px-3 py-1 text-[10px] font-medium text-white/40">protocol_hypertrophy_wk1.json</div>
      </div>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400/80">Generated Protocol</div>
            <div className="mt-1 text-lg font-semibold text-white">Hypertrophy · Week 1 of 8</div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
            <span className="text-[11px] font-medium text-emerald-400">Validated</span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
            const isActive = [0, 1, 3, 4].includes(i);
            const types = ['Upper A', 'Lower A', '', 'Upper B', 'Lower B', '', ''];
            return (
              <div key={day} className={`rounded-lg px-2 py-2.5 text-center transition-all ${isActive ? 'bg-gradient-to-b from-lime-500/20 to-lime-500/5 ring-1 ring-lime-500/30' : 'bg-white/[0.02]'}`}>
                <div className="text-[9px] font-bold uppercase tracking-wider text-white/50">{day}</div>
                {isActive && (<div className="mt-1 text-[10px] font-medium text-lime-300">{types[i]}</div>)}
              </div>
            );
          })}
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">Monday · Upper A</span>
            <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[9px] font-medium text-indigo-400">4 exercises</span>
          </div>
          <div className="space-y-2">
            <ProtocolExerciseRow exercise="Incline DB Press" prescription="3 × 8-12" note="RIR 1-2" highlight />
            <ProtocolExerciseRow exercise="Cable Row (neutral)" prescription="3 × 10-12" note="2s pause" />
            <ProtocolExerciseRow exercise="Lateral Raise" prescription="3 × 12-15" note="lengthened" />
            <ProtocolExerciseRow exercise="Tricep Pushdown" prescription="2 × 12-15" note="RIR 1" />
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-white/40">
          <svg className="size-3.5 text-indigo-400/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M9 12l2 2 4-4" />
            <circle cx="12" cy="12" r="10" />
          </svg>
          <span>12 citations attached · <span className="text-white/60">Schoenfeld et al., 2017</span></span>
        </div>
      </div>
    </div>
  );
}

function ProtocolExerciseRow({ exercise, prescription, note, highlight }: { exercise: string; prescription: string; note: string; highlight?: boolean }) {
  return (
    <div className={`flex items-center justify-between rounded-lg px-3 py-2 transition-all ${highlight ? 'bg-lime-500/10 ring-1 ring-lime-500/20' : 'hover:bg-white/[0.02]'}`}>
      <span className={`text-sm ${highlight ? 'font-medium text-white' : 'text-white/70'}`}>{exercise}</span>
      <div className="flex items-center gap-3">
        <span className="text-sm text-white/50">{prescription}</span>
        <span className={`rounded px-2 py-0.5 text-[10px] ${highlight ? 'bg-lime-500/20 text-lime-300' : 'bg-white/[0.04] text-white/40'}`}>{note}</span>
      </div>
    </div>
  );
}

function ScienceFeatureCard({ icon, title, description, accent = "indigo" }: { icon: ReactNode; title: string; description: string; accent?: "indigo" | "lime" | "teal" }) {
  const accentColors = {
    indigo: { border: "hover:border-indigo-500/30", glow: "group-hover:shadow-[0_0_30px_-10px_rgba(129,140,248,0.3)]", iconBg: "from-indigo-500/20 to-indigo-500/5", line: "from-indigo-400/50" },
    lime: { border: "hover:border-lime-500/30", glow: "group-hover:shadow-[0_0_30px_-10px_rgba(203,255,0,0.3)]", iconBg: "from-lime-500/20 to-lime-500/5", line: "from-lime-400/50" },
    teal: { border: "hover:border-teal-500/30", glow: "group-hover:shadow-[0_0_30px_-10px_rgba(45,212,191,0.3)]", iconBg: "from-teal-500/20 to-teal-500/5", line: "from-teal-400/50" },
  };
  const colors = accentColors[accent];
  return (
    <div className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-all duration-300 ${colors.border} ${colors.glow}`}>
      <div aria-hidden="true" className={`absolute left-0 top-5 bottom-5 w-[2px] rounded-full bg-gradient-to-b ${colors.line} to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-100`} />
      <div className="flex items-start gap-4">
        <div className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${colors.iconBg} ring-1 ring-white/[0.08]`}>{icon}</div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-white">{title}</div>
          <div className="mt-1.5 text-sm leading-relaxed text-white/50">{description}</div>
        </div>
      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <motion.details variants={staggerItem} className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-300 open:border-white/[0.12] open:bg-white/[0.03] hover:border-white/[0.1]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
        <span className="text-sm font-semibold text-white">{q}</span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/[0.08] bg-white/[0.03] text-white/60 transition-transform duration-300 group-open:rotate-45">
          <span className="text-lg leading-none">+</span>
        </span>
      </summary>
      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-4 text-sm leading-relaxed text-white/55">{a}</motion.div>
    </motion.details>
  );
}
