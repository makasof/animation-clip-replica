import type { CSSProperties } from "react";

export function LogoGlyph({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="8 8 32 32" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeLinejoin="round">
        <path d="M18.9 25.9H24" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M24 32.1V20.2a2.35 2.35 0 0 1 4.7 0V32.1" strokeWidth="3.6" />
      </g>
    </svg>
  );
}

export function LogoBadge({ size = 64, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-full bg-ink text-paper ${className}`} style={{ width: size, height: size }}>
      <LogoGlyph className="h-[68%] w-[68%]" />
    </span>
  );
}

export function CamIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 16" className={`text-cam ${className}`} aria-hidden="true">
      <rect x="0.5" y="2" width="13" height="12" rx="3.2" fill="currentColor" />
      <path d="M13 6.2 18.6 3.4c.5-.25 1 .1 1 .65v7.9c0 .55-.5.9-1 .65L13 9.8z" fill="currentColor" />
    </svg>
  );
}
