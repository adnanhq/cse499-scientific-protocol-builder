"use client";

import { useEffect, useState } from "react";

export function BackgroundEffects() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base gradient backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(203,255,0,0.15),transparent_60%)]" />
      
      {/* Large floating orbs */}
      <div 
        className={`absolute -top-[300px] left-1/4 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(203,255,0,0.25),transparent_55%)] blur-3xl transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{ animation: 'ef-orb-drift 25s ease-in-out infinite' }}
      />
      <div 
        className={`absolute -top-[200px] right-[10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(129,140,248,0.2),transparent_55%)] blur-3xl transition-opacity duration-1000 delay-200 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{ animation: 'ef-orb-drift-2 30s ease-in-out infinite' }}
      />
      <div 
        className={`absolute top-[40%] -left-[200px] h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(129,140,248,0.12),transparent_50%)] blur-3xl transition-opacity duration-1000 delay-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{ animation: 'ef-orb-drift 35s ease-in-out infinite reverse' }}
      />
      <div 
        className={`absolute bottom-[-200px] right-[-150px] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.12),transparent_55%)] blur-3xl transition-opacity duration-1000 delay-500 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{ animation: 'ef-orb-drift-2 28s ease-in-out infinite' }}
      />

      {/* Secondary accent orbs */}
      <div 
        className={`absolute top-[60%] left-[60%] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(203,255,0,0.15),transparent_50%)] blur-3xl transition-opacity duration-1000 delay-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{ animation: 'ef-orb-drift 20s ease-in-out infinite' }}
      />

      {/* Animated grid pattern */}
      <div 
        className={`absolute inset-0 transition-opacity duration-1000 delay-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{ animation: 'ef-grid-fade 8s ease-in-out infinite' }}
      >
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, black 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 50% at 50% 0%, black 20%, transparent 70%)'
          }}
        />
      </div>

      {/* Secondary grid - diagonal */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 100px,
            rgba(203, 255, 0, 0.1) 100px,
            rgba(203, 255, 0, 0.1) 101px
          )`,
          maskImage: 'radial-gradient(ellipse 60% 40% at 50% 30%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 40% at 50% 30%, black, transparent)'
        }}
      />

      {/* Top ambient glow */}
      <div className="absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_100%_100%_at_50%_-50%,rgba(255,255,255,0.06),transparent_70%)]" />

      {/* Scanline effect */}
      <div 
        className={`absolute inset-x-0 h-[200px] bg-[linear-gradient(180deg,transparent,rgba(129,140,248,0.03),transparent)] blur-sm transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}
        style={{ animation: 'ef-scan 8s ease-in-out infinite' }}
      />

      {/* Particle dots */}
      <ParticleField mounted={mounted} />

      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,5,0.4)_70%,rgba(5,5,5,0.8)_100%)]" />

      {/* Bottom fade for footer */}
      <div className="absolute inset-x-0 bottom-0 h-[300px] bg-gradient-to-t from-background via-background/50 to-transparent" />
    </div>
  );
}

function ParticleField({ mounted }: { mounted: boolean }) {
  // Generate deterministic particles
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${(i * 17 + 5) % 100}%`,
    top: `${(i * 23 + 10) % 100}%`,
    size: 1 + (i % 3),
    delay: (i * 0.3) % 5,
    duration: 15 + (i % 10),
    opacity: 0.15 + (i % 5) * 0.05,
  }));

  return (
    <div className={`absolute inset-0 transition-opacity duration-2000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `ef-float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

// Reusable aurora effect for sections
export function AuroraGlow({ className = "" }: { className?: string }) {
  return (
    <div 
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div 
        className="absolute -inset-[100px] opacity-30"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, rgba(129, 140, 248, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 80% 80%, rgba(203, 255, 0, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 40% 60%, rgba(45, 212, 191, 0.1) 0%, transparent 35%)
          `,
          animation: 'ef-orb-drift 20s ease-in-out infinite',
        }}
      />
    </div>
  );
}

// Floating nodes visualization
export function FloatingNodes({ className = "" }: { className?: string }) {
  const nodes = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    cx: 50 + Math.cos((i / 12) * Math.PI * 2) * 40,
    cy: 50 + Math.sin((i / 12) * Math.PI * 2) * 35,
    r: 2 + (i % 3),
    delay: i * 0.2,
  }));

  return (
    <svg 
      className={`absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818CF8" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#CBFF00" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      
      {/* Connection lines */}
      {nodes.map((node, i) => {
        const nextNode = nodes[(i + 1) % nodes.length];
        return (
          <line
            key={`line-${i}`}
            x1={node.cx}
            y1={node.cy}
            x2={nextNode.cx}
            y2={nextNode.cy}
            stroke="url(#nodeGrad)"
            strokeWidth="0.3"
            strokeDasharray="2 4"
            opacity="0.3"
            style={{
              animation: `ef-dash 10s linear infinite`,
              animationDelay: `${node.delay}s`,
            }}
          />
        );
      })}
      
      {/* Nodes */}
      {nodes.map((node) => (
        <g key={node.id}>
          <circle
            cx={node.cx}
            cy={node.cy}
            r={node.r + 2}
            fill="none"
            stroke="url(#nodeGrad)"
            strokeWidth="0.2"
            opacity="0.2"
          />
          <circle
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill="url(#nodeGrad)"
            style={{
              animation: `ef-pulse 3s ease-in-out infinite`,
              animationDelay: `${node.delay}s`,
            }}
          />
        </g>
      ))}
    </svg>
  );
}
