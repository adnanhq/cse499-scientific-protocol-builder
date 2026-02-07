"use client";

import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

type StageId = "retrieve" | "screen" | "extract" | "synthesize" | "verify";

type Stage = {
  id: StageId;
  label: string;
  sublabel: string;
  hint: string;
};

type LogKind = "query" | "search" | "filter" | "paper" | "extract" | "compose";

type LogLine = {
  id: string;
  t: string;
  kind: LogKind;
  msg: string;
};

const STAGES: Stage[] = [
  {
    id: "retrieve",
    label: "Retrieving",
    sublabel: "sources",
    hint: "Search credible literature and reviews",
  },
  {
    id: "screen",
    label: "Screening",
    sublabel: "results",
    hint: "Rank and filter for relevance + quality",
  },
  {
    id: "extract",
    label: "Extracting",
    sublabel: "prescriptions",
    hint: "Pull sets/reps/rest/effort targets",
  },
  {
    id: "synthesize",
    label: "Synthesizing",
    sublabel: "protocol",
    hint: "Assemble structure + progression rules",
  },
  {
    id: "verify",
    label: "Attaching",
    sublabel: "citations",
    hint: "Traceability and sanity checks",
  },
];

const QUERIES = [
  "hypertrophy · long‑length partials · practical programming",
  "myo‑reps / rest‑pause · volume efficiency · fatigue",
  "RIR vs RPE · proximity to failure · hypertrophy outcomes",
  "boxing conditioning · repeated high outputs · recovery",
  "sprint performance · exposure management · strength interference",
  "swimming dryland training · shoulder durability · performance",
  "aerobic base · Zone 2 · threshold development",
];

const PAPER_BANK = [
  "Muscle length and hypertrophy stimulus distribution",
  "Resistance training proximity to failure and hypertrophy",
  "Rest‑pause and cluster strategies for volume efficiency",
  "Set volume, frequency, and hypertrophy dose-response",
  "Aerobic conditioning adaptations and intensity domains",
  "Sport performance: fatigue management and training density",
  "Strength training transfer under sport-specific constraints",
  "Energy system development: intervals vs continuous work",
  "Tendon stiffness and sprint performance assistance",
];

function nowStamp(d = new Date()) {
  return d.toLocaleTimeString([], { hour12: false });
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mql.matches);
    update();
    mql.addEventListener?.("change", update);
    return () => mql.removeEventListener?.("change", update);
  }, []);

  return reduced;
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function stageIndexFor(progress: number) {
  if (progress < 28) return 0;
  if (progress < 52) return 1;
  if (progress < 76) return 2;
  if (progress < 92) return 3;
  return 4;
}

function kindDot(kind: LogKind) {
  switch (kind) {
    case "query":
      return "bg-white/40";
    case "search":
      return "bg-indigo-400";
    case "filter":
      return "bg-lime-400";
    case "paper":
      return "bg-lime-400";
    case "extract":
      return "bg-emerald-400";
    case "compose":
      return "bg-amber-400";
    default:
      return "bg-white/40";
  }
}

function nextLogFor(stage: StageId, n: number) {
  const nMod = n % 6;
  if (stage === "retrieve") {
    return [
      { kind: "search" as const, msg: "Searching PubMed + review databases…" },
      {
        kind: "query" as const,
        msg: "Query expansion: lengthened work · partial ROM · hypertrophy",
      },
      { kind: "filter" as const, msg: "Ranking by study type and recency…" },
      { kind: "paper" as const, msg: "Opening abstracts for relevance scan…" },
      { kind: "filter" as const, msg: "Removing duplicates + low-signal hits…" },
      { kind: "search" as const, msg: "Following citations / forward search…" },
    ][nMod];
  }

  if (stage === "screen") {
    return [
      { kind: "filter" as const, msg: "Filtering by outcome + population…" },
      { kind: "paper" as const, msg: "Shortlisting high-relevance papers…" },
      { kind: "filter" as const, msg: "Bias check: sample size · controls · design" },
      { kind: "paper" as const, msg: "Extracting key claims & limitations…" },
      { kind: "filter" as const, msg: "Resolving contradictory findings…" },
      { kind: "paper" as const, msg: "Selecting evidence for actionable translation…" },
    ][nMod];
  }

  if (stage === "extract") {
    return [
      { kind: "extract" as const, msg: "Extract: sets · reps · rest · effort targets" },
      { kind: "extract" as const, msg: "Extract: method cues (partials, rest‑pause, tempo)" },
      { kind: "extract" as const, msg: "Estimating stimulus-to-fatigue trade-offs…" },
      { kind: "extract" as const, msg: "Mapping prescriptions to constraints (days/equipment)…" },
      { kind: "extract" as const, msg: "Resolving intensity vs volume for your goal…" },
      { kind: "extract" as const, msg: "Preparing progression rules and deload logic…" },
    ][nMod];
  }

  if (stage === "synthesize") {
    return [
      { kind: "compose" as const, msg: "Composing weekly split + priorities…" },
      { kind: "compose" as const, msg: "Allocating volume across movement patterns…" },
      { kind: "compose" as const, msg: "Selecting exercises for biomechanics & setup…" },
      { kind: "compose" as const, msg: "Integrating conditioning without interference…" },
      { kind: "compose" as const, msg: "Adding guardrails: fatigue caps and swaps…" },
      { kind: "compose" as const, msg: "Generating session-by-session execution cues…" },
    ][nMod];
  }

  return [
    { kind: "filter" as const, msg: "Sanity check: volume, effort, and recovery budget" },
    { kind: "paper" as const, msg: "Linking citations to each major prescription…" },
    { kind: "compose" as const, msg: "Summarizing rationale in plain language…" },
    { kind: "filter" as const, msg: "Checking assumptions + constraints list…" },
    { kind: "paper" as const, msg: "Formatting citation layer for auditability…" },
    { kind: "compose" as const, msg: "Finalizing protocol output package…" },
  ][nMod];
}

export function DeepResearchLiveCard() {
  const reduceMotion = usePrefersReducedMotion();
  const [progress, setProgress] = useState(12);
  const [tick, setTick] = useState(0);
  const [logs, setLogs] = useState<LogLine[]>([
    {
      id: "boot-1",
      t: "--:--:--",
      kind: "query",
      msg: "Deep Research mode initialized",
    },
    {
      id: "boot-2",
      t: "--:--:--",
      kind: "search",
      msg: "Starting evidence retrieval…",
    },
  ]);
  const [mounted, setMounted] = useState(false);

  // Initialize timestamps on client only to avoid hydration mismatch
  useEffect(() => {
    if (!mounted) {
      setMounted(true);
      const now = nowStamp();
      setLogs([
        { id: "boot-1", t: now, kind: "query", msg: "Deep Research mode initialized" },
        { id: "boot-2", t: now, kind: "search", msg: "Starting evidence retrieval…" },
      ]);
    }
  }, [mounted]);

  const resettingRef = useRef(false);
  const logCounterRef = useRef(0);
  const progressRef = useRef(progress);
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stageIdx = stageIndexFor(progress);
  const stage = STAGES[stageIdx];

  const query = useMemo(() => {
    const idx = (Math.floor(tick / 6) + stageIdx) % QUERIES.length;
    return QUERIES[idx];
  }, [tick, stageIdx]);

  const activePaper = useMemo(() => {
    const idx = Math.floor(tick / 9) % PAPER_BANK.length;
    return PAPER_BANK[idx];
  }, [tick]);

  const feed = useMemo(() => {
    const tail = logs.slice(-5);
    const pad = Array.from(
      { length: Math.max(0, 5 - tail.length) },
      () => null as LogLine | null,
    );
    return [...pad, ...tail];
  }, [logs]);

  useEffect(() => {
    if (reduceMotion) return;

    const progressInterval = setInterval(() => {
      setTick((t) => t + 1);
      setProgress((p) => {
        if (p >= 100) return 100;
        const inc = 0.65 + Math.random() * 1.45;
        const next = clamp(p + inc, 0, 100);
        progressRef.current = next;
        return next;
      });
    }, 170);

    const logInterval = setInterval(() => {
      setLogs((prev) => {
        const stageId = STAGES[stageIndexFor(progressRef.current)].id;
        const next = nextLogFor(stageId, logCounterRef.current++);
        const line: LogLine = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          t: nowStamp(),
          kind: next.kind,
          msg: next.msg,
        };
        const out = [...prev, line].slice(-5);
        return out;
      });
    }, 820);

    const resetInterval = setInterval(() => {
      if (resettingRef.current) return;
      if (progressRef.current < 100) return;

      resettingRef.current = true;
      resetTimeoutRef.current = setTimeout(() => {
        setProgress(10);
        progressRef.current = 10;
        setLogs([
          {
            id: "boot-r1",
            t: nowStamp(),
            kind: "query",
            msg: "New run: generating another protocol…",
          },
          {
            id: "boot-r2",
            t: nowStamp(),
            kind: "search",
            msg: "Retrieving sources and screening evidence…",
          },
        ]);
        logCounterRef.current = 0;
        resettingRef.current = false;
      }, 1100);
    }, 400);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
      clearInterval(resetInterval);
      if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
    };
  }, [reduceMotion]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 backdrop-blur-sm"
    >
      {/* Animated background effects */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Scanning line */}
        <div 
          className="absolute -inset-x-10 h-24 bg-[linear-gradient(180deg,transparent,rgba(129,140,248,0.08),transparent)] blur-xl"
          style={{ animation: 'ef-scan 4s ease-in-out infinite' }}
        />
        {/* Ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_55%_0%,rgba(203,255,0,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_80%_80%,rgba(129,140,248,0.08),transparent_60%)]" />
      </div>

      {/* Top prismatic edge */}
      <div 
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
      />

      <div className="relative flex flex-1 flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
              </span>
              <h3 className="text-sm font-semibold text-white">
                Deep Research — Live
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-white/50">
              Searching · screening · extracting · composing
            </p>
          </div>

          <motion.span 
            key={stage.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white/70"
          >
            {stage.label} {stage.sublabel} · {Math.round(progress)}%
          </motion.span>
        </div>

        {/* Progress section */}
        <div className="mt-6">
          <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.16em] text-white/40">
            <span>Progress</span>
            <span className="text-white/50">Deep Research run</span>
          </div>

          {/* Enhanced progress bar */}
          <div className="relative mt-3">
            <div className="overflow-hidden rounded-full border border-white/[0.06] bg-white/[0.02]">
              <motion.div
                className="relative h-3 rounded-full bg-gradient-to-r from-indigo-400 via-lime-400 to-teal-400"
                style={{ width: `${Math.round(progress)}%` }}
                initial={false}
                animate={{ width: `${Math.round(progress)}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {/* Shimmer effect */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 overflow-hidden rounded-full"
                >
                  <div 
                    className="absolute -inset-y-full left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent blur-sm"
                    style={{ animation: 'ef-shimmer 2s ease-in-out infinite' }}
                  />
                </div>
                {/* Glow effect */}
                <div 
                  className="absolute inset-0 rounded-full opacity-50"
                  style={{ boxShadow: '0 0 20px rgba(34, 211, 238, 0.4), 0 0 40px rgba(139, 92, 246, 0.3)' }}
                />
              </motion.div>
            </div>
            {/* Progress glow underneath */}
            <div 
              className="absolute -bottom-2 left-0 h-4 rounded-full bg-gradient-to-r from-indigo-400/20 via-lime-400/20 to-transparent blur-md"
              style={{ width: `${Math.round(progress)}%` }}
            />
          </div>

          {/* Stage indicators */}
          <div className="mt-4 flex justify-between gap-1">
            {STAGES.map((s, i) => (
              <div
                key={s.id}
                className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                  i <= stageIdx 
                    ? 'bg-gradient-to-r from-indigo-400/60 to-lime-400/60' 
                    : 'bg-white/[0.06]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Live research panel */}
        <div className="mt-6 flex-1 rounded-2xl border border-white/[0.06] bg-black/30 p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90">
              Live research
            </div>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] text-white/60">
              {reduceMotion ? "Static" : "Streaming"}
            </span>
          </div>

          {/* Query and paper display */}
          <div className="mt-4 grid gap-3">
            <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-xs">
              <div className="flex min-w-0 items-center">
                <span className="shrink-0 font-semibold text-white/90">Query:</span>
                <span className="ml-2 min-w-0 flex-1 truncate text-white/70">{query}</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-4 w-[5px] shrink-0 rounded-sm bg-indigo-400/80"
                  style={{ animation: 'ef-caret 1s steps(2, end) infinite' }}
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-xs">
              <div className="flex min-w-0 items-center">
                <span className="shrink-0 font-semibold text-white/90">Paper:</span>
                <span className="ml-2 min-w-0 flex-1 truncate text-white/70">{activePaper}</span>
              </div>
            </div>
          </div>

          {/* Activity feed */}
          <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90">
              Activity
            </div>
            <div className="mt-3 h-[110px] overflow-hidden text-xs text-white/70">
              <div className="space-y-2">
                {feed.map((l, idx) =>
                  l ? (
                    <FeedRow key={l.id} t={l.t} kind={l.kind} msg={l.msg} />
                  ) : (
                    <FeedRow
                      key={`pad-${idx}`}
                      t="--:--:--"
                      kind="query"
                      msg=""
                      isPlaceholder
                    />
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            <Chip active={stageIdx >= 1}>Bias check</Chip>
            <Chip active={stageIdx >= 4}>Citations</Chip>
            <Chip active={stageIdx >= 2}>Quality weighting</Chip>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span 
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] transition-all duration-300 ${
        active 
          ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300' 
          : 'border-white/[0.06] bg-white/[0.02] text-white/50'
      }`}
    >
      {active && (
        <span className="mr-1.5 size-1.5 rounded-full bg-indigo-400" />
      )}
      {children}
    </span>
  );
}

function FeedRow({
  t,
  kind,
  msg,
  isPlaceholder,
}: {
  t: string;
  kind: LogKind;
  msg: string;
  isPlaceholder?: boolean;
}) {
  return (
    <div
      className={`flex h-[18px] items-center gap-2.5 ${isPlaceholder ? "invisible" : ""}`}
    >
      <span className="shrink-0 text-white/30">{t}</span>
      <span
        aria-hidden="true"
        className={`size-1.5 shrink-0 rounded-full shadow-[0_0_6px_currentColor] ${kindDot(kind)}`}
      />
      <span className="min-w-0 flex-1 truncate text-white/70">{msg}</span>
    </div>
  );
}
