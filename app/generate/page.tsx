"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type ReactNode, useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRIMARY_CTA_CLASSNAME, SiteChrome } from "../_components/SiteChrome";

function first(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function GeneratePageContent() {
  const searchParams = useSearchParams();
  
  const submitted = first(searchParams.get("submitted") ?? undefined) === "1";
  const [focus, setFocus] = useState(first(searchParams.get("focus") ?? undefined) ?? "Hypertrophy");
  const [sport, setSport] = useState(first(searchParams.get("sport") ?? undefined) ?? "None");
  const [days, setDays] = useState(first(searchParams.get("days") ?? undefined) ?? "4");
  const [equipment, setEquipment] = useState(first(searchParams.get("equipment") ?? undefined) ?? "Full gym");
  const [level, setLevel] = useState(first(searchParams.get("level") ?? undefined) ?? "Intermediate");
  const [email, setEmail] = useState(first(searchParams.get("email") ?? undefined) ?? "");
  
  const [activeField, setActiveField] = useState<string | null>(null);

  return (
    <SiteChrome>
      <section className="relative py-12 sm:py-16 lg:py-20">
        {/* Background effects */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/4 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(129,140,248,0.12),transparent_55%)] blur-3xl" />
          <div className="absolute top-1/3 right-0 h-[500px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(203,255,0,0.10),transparent_55%)] blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
            {/* Left Column - Form */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              {/* Badge */}
              <motion.div
                variants={staggerItem}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs backdrop-blur-sm"
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-gradient-to-r from-indigo-400 to-lime-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-gradient-to-r from-indigo-300 to-lime-300" />
                </span>
                <span className="text-white/70">
                  <span className="font-medium text-white/90">Protocol Builder</span> — Deep Research Mode
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={staggerItem}
                className="mt-6 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
              >
                Build Your{" "}
                <span className="ef-gradient-text">Perfect Protocol</span>
              </motion.h1>

              <motion.p
                variants={staggerItem}
                className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/60"
              >
                Tell us about your goals. Our AI analyzes peer-reviewed research 
                to build a protocol that's scientifically optimal for{" "}
                <span className="text-white/80">your specific situation</span>.
              </motion.p>

              {/* Success Message */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-6 overflow-hidden rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex size-5 items-center justify-center rounded-full bg-emerald-500/20">
                        <svg className="size-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-emerald-300">
                          Deep Research Queued
                        </div>
                        <div className="mt-1 text-sm text-emerald-200/70">
                          Your protocol is being generated. Preview the structure below.
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form */}
              <motion.form
                variants={staggerItem}
                method="get"
                action="/generate"
                className="mt-8"
              >
                <input type="hidden" name="submitted" value="1" />

                <div className="space-y-5">
                  {/* Primary Focus - Featured Field */}
                  <motion.div
                    className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                      activeField === "focus" 
                        ? "border-indigo-500/40 bg-indigo-500/5 shadow-[0_0_30px_-10px_rgba(129,140,248,0.3)]" 
                        : "border-white/10 bg-white/[0.02]"
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex items-center gap-2">
                        <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-lime-500/20">
                          <svg className="size-4 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <span className="text-sm font-semibold text-white">What's your primary goal?</span>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        {["Hypertrophy", "Strength", "Conditioning", "Sport Performance"].map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setFocus(option)}
                            onFocus={() => setActiveField("focus")}
                            onBlur={() => setActiveField(null)}
                            className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                              focus === option
                                ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-300 shadow-[0_0_15px_-5px_rgba(129,140,248,0.4)]"
                                : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/20 hover:bg-white/[0.04]"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                      <input type="hidden" name="focus" value={focus} />
                    </div>
                  </motion.div>

                  {/* Sport Selection */}
                  <AnimatePresence>
                    {focus === "Sport Performance" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`rounded-2xl border p-5 transition-all duration-300 ${
                            activeField === "sport"
                              ? "border-lime-500/40 bg-lime-500/5"
                              : "border-white/10 bg-white/[0.02]"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-lime-500/20 to-teal-500/20">
                              <svg className="size-4 text-lime-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-sm font-semibold text-white">Which sport?</span>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {["Boxing", "MMA", "Wrestling", "Sprinting", "Swimming"].map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setSport(option)}
                                onFocus={() => setActiveField("sport")}
                                onBlur={() => setActiveField(null)}
                                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                                  sport === option
                                    ? "border-lime-500/50 bg-lime-500/10 text-lime-300"
                                    : "border-white/10 bg-white/[0.02] text-white/70 hover:border-white/20"
                                }`}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                          <input type="hidden" name="sport" value={sport} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Days & Level Grid */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Training days / week"
                      icon={
                        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      }
                      isActive={activeField === "days"}
                    >
                      <select
                        name="days"
                        value={days}
                        onChange={(e) => setDays(e.target.value)}
                        onFocus={() => setActiveField("days")}
                        onBlur={() => setActiveField(null)}
                        className={INPUT_CLASS}
                      >
                        <option value="3">3 days</option>
                        <option value="4">4 days</option>
                        <option value="5">5 days</option>
                        <option value="6">6 days</option>
                      </select>
                    </Field>

                    <Field
                      label="Experience level"
                      icon={
                        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      }
                      isActive={activeField === "level"}
                    >
                      <select
                        name="level"
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        onFocus={() => setActiveField("level")}
                        onBlur={() => setActiveField(null)}
                        className={INPUT_CLASS}
                      >
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                        <option>Professional</option>
                      </select>
                    </Field>
                  </div>

                  {/* Equipment */}
                  <Field
                    label="Available equipment"
                    icon={
                      <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    }
                    isActive={activeField === "equipment"}
                  >
                    <select
                      name="equipment"
                      value={equipment}
                      onChange={(e) => setEquipment(e.target.value)}
                      onFocus={() => setActiveField("equipment")}
                      onBlur={() => setActiveField(null)}
                      className={INPUT_CLASS}
                    >
                      <option>Full gym</option>
                      <option>Home gym</option>
                      <option>Minimal equipment</option>
                    </select>
                  </Field>

                  {/* Email */}
                  <Field
                    label="Email"
                    hint="Optional — for early access"
                    icon={
                      <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    }
                    isActive={activeField === "email"}
                  >
                    <input
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setActiveField("email")}
                      onBlur={() => setActiveField(null)}
                      type="email"
                      placeholder="you@example.com"
                      className={INPUT_CLASS}
                    />
                  </Field>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`${PRIMARY_CTA_CLASSNAME} w-full justify-center`}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Run Deep Research
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
                    >
                      <span 
                        className="absolute -inset-y-full left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-sm"
                        style={{ animation: 'ef-shimmer 3s ease-in-out infinite' }}
                      />
                    </span>
                  </motion.button>

                  <p className="text-center text-xs leading-relaxed text-white/40">
                    By continuing, you agree EmpiFit is for educational purposes
                    and does not replace medical advice.
                  </p>
                </div>
              </motion.form>

              {/* Link */}
              <motion.div variants={staggerItem} className="mt-6 text-center text-sm text-white/50">
                Want to understand the pipeline first?{" "}
                <Link
                  href="/#engine"
                  className="font-medium text-white/70 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/40"
                >
                  See the Deep Research Engine
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Column - Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="lg:sticky lg:top-24"
            >
              <ProtocolPreview
                focus={focus}
                sport={sport}
                days={days}
                level={level}
                equipment={equipment}
                submitted={submitted}
              />
            </motion.div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

export default function GeneratePage() {
  return (
    <Suspense fallback={
      <SiteChrome>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="size-8 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />
        </div>
      </SiteChrome>
    }>
      <GeneratePageContent />
    </Suspense>
  );
}

const INPUT_CLASS =
  "mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/90 outline-none transition placeholder:text-white/30 focus:border-white/25 focus:bg-black/50 focus:ring-1 focus:ring-white/10";

function Field({
  label,
  hint,
  icon,
  isActive,
  children,
}: {
  label: string;
  hint?: string;
  icon?: ReactNode;
  isActive?: boolean;
  children: ReactNode;
}) {
  return (
    <label
      className={`block rounded-2xl border p-4 transition-all duration-300 ${
        isActive
          ? "border-white/20 bg-white/[0.03]"
          : "border-white/[0.06] bg-white/[0.01] hover:border-white/10"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {icon && <span className="text-white/40">{icon}</span>}
          <span className="text-sm font-medium text-white/80">{label}</span>
        </div>
        {hint && <span className="text-xs text-white/40">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

function ProtocolPreview({
  focus,
  sport,
  days,
  level,
  equipment,
  submitted,
}: {
  focus: string;
  sport: string;
  days: string;
  level: string;
  equipment: string;
  submitted: boolean;
}) {
  const title = submitted ? "Your Protocol Preview" : "Live Preview";
  const trackLine = sport !== "None" ? `${focus} · ${sport}` : `${focus} · General`;
  const blocks = buildBlocks({ focus, sport });

  return (
    <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] shadow-[0_40px_140px_-50px_rgba(129,140,248,0.4)]">
      {/* Animated border glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(129,140,248,0.12),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_70%_30%,rgba(203,255,0,0.08),transparent_60%)]" />
      </div>

      <div className="relative p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-lime-500/20 backdrop-blur">
                <svg className="size-5 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              {submitted && (
                <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white">
                  ✓
                </span>
              )}
            </div>
            <div>
              <div className="text-sm font-semibold text-white">{title}</div>
              <div className="text-xs text-white/50">Updates as you configure</div>
            </div>
          </div>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/70">
            {trackLine}
          </span>
        </div>

        {/* Config Summary */}
        <motion.div
          layout
          className="mt-6 grid grid-cols-2 gap-2"
        >
          <MetaCard label="Days / Week" value={days} icon="📅" />
          <MetaCard label="Level" value={level} icon="📊" />
          <MetaCard label="Equipment" value={equipment} icon="🏋️" />
          <MetaCard label="Citations" value="Included" icon="📚" accent />
        </motion.div>

        {/* Week Structure */}
        <motion.div
          layout
          className="mt-6 rounded-2xl border border-white/[0.08] bg-black/30 p-5"
        >
          <div className="flex items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-lg bg-indigo-500/20">
              <svg className="size-3.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Week Structure
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.ul
              key={`${focus}-${sport}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 space-y-3"
            >
              {blocks.map((block, i) => (
                <motion.li
                  key={block}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 flex size-2 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-lime-400" />
                  <span className="text-sm leading-relaxed text-white/70">{block}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </motion.div>

        {/* Citation Layer */}
        <motion.div
          layout
          className="mt-4 rounded-2xl border border-white/[0.08] bg-black/30 p-5"
        >
          <div className="flex items-center gap-2">
            <div className="flex size-6 items-center justify-center rounded-lg bg-lime-500/20">
              <svg className="size-3.5 text-lime-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Citation Layer
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            Every recommendation links to peer-reviewed research. Verify the science yourself.
          </p>
          <div className="mt-4 space-y-2">
            <CitationChip icon="🔬">Method rationale → citations</CitationChip>
            <CitationChip icon="📈">Volume & effort → citations</CitationChip>
            <CitationChip icon="❤️">Conditioning prescription → citations</CitationChip>
          </div>
        </motion.div>

        {/* Footer Note */}
        <div className="mt-5 flex items-start gap-2 rounded-xl bg-white/[0.02] p-3">
          <svg className="mt-0.5 size-4 shrink-0 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs leading-relaxed text-white/40">
            This preview shows structure and format. Full protocols include 
            detailed prescriptions with specific citations per decision.
          </p>
        </div>
      </div>
    </div>
  );
}

function MetaCard({ label, value, icon, accent }: { label: string; value: string; icon: string; accent?: boolean }) {
  return (
    <motion.div
      layout
      className={`rounded-xl border p-3 transition-all ${
        accent 
          ? "border-indigo-500/20 bg-indigo-500/5" 
          : "border-white/[0.06] bg-black/30"
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="text-base">{icon}</span>
        <span className="text-[10px] uppercase tracking-wider text-white/40">{label}</span>
      </div>
      <div className={`mt-1 text-sm font-semibold ${accent ? "text-indigo-300" : "text-white/80"}`}>
        {value}
      </div>
    </motion.div>
  );
}

function CitationChip({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-sm text-white/60">
      <span>{icon}</span>
      <span>{children}</span>
    </div>
  );
}

function buildBlocks({ focus, sport }: { focus: string; sport: string }) {
  const isCombat = sport === "Boxing" || sport === "MMA" || sport === "Wrestling";
  const isSpeed = sport === "Sprinting";
  const isSwim = sport === "Swimming";

  if (focus === "Sport Performance" && sport !== "None") {
    if (isCombat) {
      return [
        "Strength work: compound lifts with fatigue management for sparring",
        "Conditioning: round-specific intervals + aerobic base building",
        "Durability focus: neck, grip, and joint resilience work",
        "Skill work protected: gym sessions support — never sabotage",
      ];
    }

    if (isSpeed) {
      return [
        "Sprint sessions prioritized with full CNS recovery",
        "Strength: explosive force development, minimal volume",
        "Conditioning: carefully dosed to avoid interference",
        "Smart progression: exposure management + deload timing",
      ];
    }

    if (isSwim) {
      return [
        "Aerobic foundation + race-pace intensity blocks",
        "Dryland strength for power transfer and durability",
        "Shoulder and core resilience programming",
        "Progression synced to competition calendar",
      ];
    }
  }

  if (focus === "Strength") {
    return [
      "Main lifts: skill practice with intelligent load management",
      "Accessories: targeted hypertrophy to support main lifts",
      "Fatigue control: explicit deload rules and effort guidelines",
      "Conditioning: minimal dose to maintain health without interference",
    ];
  }

  if (focus === "Conditioning") {
    return [
      "Aerobic base: Zone 2 work + threshold development",
      "Intervals: progressive intensity and density increases",
      "Strength support: minimum effective dose for robustness",
      "Recovery protocols: volume caps and restoration guidelines",
    ];
  }

  // Default: Hypertrophy
  return [
    "Intelligent split design based on your days and equipment",
    "Volume and effort targets with clear week-to-week progression",
    "Advanced methods (lengthened partials, rest-pause) when warranted",
    "Conditioning that complements — never compromises — recovery",
  ];
}
