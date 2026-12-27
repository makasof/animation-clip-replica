import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Sphere } from "./Sphere";
import { CamIcon, LogoBadge } from "./Logo";

const HERO_COLS = [-56, -48.5, -41, 41, 48.5, 56];
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  // Launch timing: copy first, logo pops in, blank curved panels unfold, then their artwork fades in.
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  useEffect(() => {
    const a = window.setTimeout(() => setPhase(1), 3300);
    const b = window.setTimeout(() => setPhase(2), 4800);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      <div
        className="absolute inset-0"
        style={{ maskImage: "linear-gradient(90deg,#000 0,#000 15%,transparent 21%,transparent 79%,#000 85%,#000 100%)" }}
      >
        <Sphere cols={HERO_COLS} radius={1000} cardW={128} cardH={258} count={24} pFactor={0.4} speed={1.6} maxRow={52} phase={phase} />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="intro-pop" style={d(0.55)}>
          <LogoBadge size={64} />
        </div>
        <div className="intro-rise mt-4 flex items-center gap-2.5" style={d(0.05)}>
          <span className="text-[15px] text-heading">floo.design</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 font-mono text-[11px] text-heading">
            <span className="live-dot h-2 w-2 rounded-full bg-live" />
            Available for work
          </span>
        </div>
        <h1 className="intro-rise mt-3 text-[clamp(2.4rem,4.35vw,3.6rem)] leading-[1.08] font-normal tracking-[-0.035em] text-heading" style={d(0.12)}>
          Product designer
          <br />& creative director
        </h1>
        <div className="intro-rise mt-7 flex flex-wrap items-center justify-center gap-3" style={d(0.2)}>
          <a
            href="#start"
            className="inline-flex h-11 items-center gap-2.5 rounded-full bg-ink px-7 text-[14px] font-medium text-paper shadow-[inset_0_0_0_1.5px_oklch(1_0_0/0.22),0_6px_16px_-6px_oklch(0_0_0/0.5)] transition-transform duration-300 hover:scale-[1.03]"
          >
            <span className="intro-pop inline-flex" style={d(0.6)}>
              <CamIcon className="h-3 w-4" />
            </span>
            Book a call
          </a>
          <a
            href="#start"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-surface px-7 text-[14px] font-medium text-heading shadow-[0_6px_16px_-10px_oklch(0.2_0.02_280/0.4)] transition-colors hover:bg-panel"
          >
            Start a project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.6} />
          </a>
        </div>
        <p className="intro-rise mt-3 font-mono text-[11px] text-heading" style={d(0.28)}>
          Designing since 2018
        </p>
      </div>
    </section>
  );
}
