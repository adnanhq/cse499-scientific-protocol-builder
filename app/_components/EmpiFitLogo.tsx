import Link from "next/link";

export function EmpiFitLogo({
  href = "/",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="EmpiFit Home"
      className={["inline-flex focus-visible:outline-none", className].join(" ")}
    >
      <svg
        aria-hidden="true"
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
      >
        <defs>
          <linearGradient
            id="logoGradient"
            x1="5"
            y1="6"
            x2="19"
            y2="18"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#818CF8" />
            <stop offset="0.5" stopColor="#CBFF00" />
            <stop offset="1" stopColor="#2DD4BF" />
          </linearGradient>
        </defs>

        {/* Outer circle */}
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="url(#logoGradient)"
          strokeWidth="1.5"
          opacity="0.4"
        />

        {/* Data lines */}
        <path
          d="M7 8h10"
          stroke="url(#logoGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M7 12h7"
          stroke="url(#logoGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M7 16h10"
          stroke="url(#logoGradient)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Accent dot */}
        <circle cx="17" cy="12" r="1.5" fill="url(#logoGradient)" />
      </svg>
    </Link>
  );
}
