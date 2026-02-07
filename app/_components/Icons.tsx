type IconProps = {
  className?: string;
};

function baseSvgProps(className?: string) {
  return {
    className: ["h-5 w-5 transition-transform duration-300 group-hover:scale-110", className ?? ""].join(" ").trim(),
    viewBox: "0 0 24 24",
    fill: "none" as const,
    xmlns: "http://www.w3.org/2000/svg",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
}

export function IconNetwork({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.2 10.8l7.3-3.6" className="opacity-60" />
      <path d="M8.2 13.2l7.3 3.6" className="opacity-60" />
    </svg>
  );
}

export function IconBook({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <path d="M8 7h8" className="opacity-60" />
      <path d="M8 11h5" className="opacity-60" />
    </svg>
  );
}

export function IconTarget({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" className="opacity-70" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconChecklist({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M9 6h11" />
      <path d="M9 12h11" />
      <path d="M9 18h11" />
      <path d="M4.5 6l1.2 1.2L8 4.9" className="opacity-80" />
      <path d="M4.5 12l1.2 1.2L8 10.9" className="opacity-80" />
      <path d="M4.5 18l1.2 1.2L8 16.9" className="opacity-80" />
    </svg>
  );
}

export function IconSpark({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
      <path d="M18 14l.8 2.5L21.5 18l-2.7.8L18 21.5l-.8-2.7-2.7-.8 2.7-.8.8-2.7z" className="opacity-70" />
    </svg>
  );
}

export function IconQuote({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21z" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v4z" />
    </svg>
  );
}

export function IconDumbbell({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M6.5 6.5a2 2 0 0 0-3 0l0 11a2 2 0 0 0 3 0" />
      <path d="M17.5 6.5a2 2 0 0 1 3 0l0 11a2 2 0 0 1-3 0" />
      <path d="M6.5 12h11" strokeWidth="3" />
      <path d="M3 9v6" strokeWidth="2" className="opacity-60" />
      <path d="M21 9v6" strokeWidth="2" className="opacity-60" />
    </svg>
  );
}

export function IconBolt({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="currentColor" fillOpacity="0.1" />
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
    </svg>
  );
}

export function IconSwap({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M7 7h10l-3-3" />
      <path d="M17 17H7l3 3" />
    </svg>
  );
}

export function IconSpeed({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M4 12h12" />
      <path d="M13 7l5 5-5 5" />
      <path d="M4 7h6" className="opacity-50" />
      <path d="M4 17h6" className="opacity-50" />
    </svg>
  );
}

export function IconWaves({ className = "text-white/80" }: IconProps) {
  return (
    <svg {...baseSvgProps(className)}>
      <path d="M2 12c1.5-1.5 3-2 4.5-2s3 .5 4.5 2 3 2 4.5 2 3-.5 4.5-2" />
      <path d="M2 17c1.5-1.5 3-2 4.5-2s3 .5 4.5 2 3 2 4.5 2 3-.5 4.5-2" className="opacity-70" />
      <path d="M2 7c1.5-1.5 3-2 4.5-2s3 .5 4.5 2 3 2 4.5 2 3-.5 4.5-2" className="opacity-40" />
    </svg>
  );
}
