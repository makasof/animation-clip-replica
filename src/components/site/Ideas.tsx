import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Gauge, ListChecks, Route as RouteIcon, Target } from "lucide-react";
import LAND from "@/data/land-dots.json";
import { useInView } from "./hooks";
import { Reveal } from "./Reveal";

const AUDIT = [
  { icon: Target, title: "Understand product & goals" },
  { icon: RouteIcon, title: "Review key user flows" },
  { icon: Gauge, title: "Find friction points" },
  { icon: ListChecks, title: "Prioritise what to fix first" },
];

function AuditList() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [n, setN] = useState(0); // rows shown; rows before the last are checked
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(AUDIT.length + 1);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i > AUDIT.length) window.clearInterval(id);
    }, 1300);
    return () => window.clearInterval(id);
  }, [inView]);

  return (
    <div ref={ref} className="flex h-[330px] flex-col items-center px-9 pt-7">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3.5 py-1.5 text-[13px] text-heading shadow-(--shadow-card)">
        UX audit <ChevronDown className="h-3.5 w-3.5 text-soft" />
      </span>
      <ul className="mt-6 w-full space-y-2.5">
        {AUDIT.map((a, i) => {
          const shown = n > i;
          const done = n > i + 1;
          return (
            <li
              key={a.title}
              className={`flex items-center gap-3 rounded-[16px] bg-paper p-2.5 shadow-(--shadow-card) transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${shown ? "opacity-100" : "translate-y-3 opacity-0 blur-sm"}`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-[11px] bg-surface text-heading">
                <a.icon className="h-4.5 w-4.5" strokeWidth={1.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] tracking-[0.08em] text-soft">STEP 0{i + 1}</span>
                <span className="block truncate text-[14.5px] text-heading">{a.title}</span>
              </span>
              <span className={`mr-2 flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-500 ${done ? "bg-live text-paper" : ""}`}>
                {done ? (
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                ) : (
                  <span className="h-6 w-6 rounded-full border-2 border-line border-t-soft" style={{ animation: shown ? "spin-slow 0.9s linear infinite" : "none" }} />
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const PINS: { lat: number; lng: number; flag: string; label?: string }[] = [
  { lat: 34.05, lng: -118.24, flag: "us", label: "Los Angeles" },
  { lat: 37.77, lng: -122.42, flag: "us" },
  { lat: 25.76, lng: -80.19, flag: "us", label: "Miami" },
  { lat: 40.71, lng: -74.0, flag: "us" },
  { lat: 43.65, lng: -79.38, flag: "ca" },
  { lat: 19.43, lng: -99.13, flag: "mx", label: "Mexico City" },
  { lat: -23.55, lng: -46.63, flag: "br" },
  { lat: 51.5, lng: -0.12, flag: "gb" },
  { lat: 38.72, lng: -9.14, flag: "pt" },
];

const RAD = Math.PI / 180;

function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef<(HTMLDivElement | null)[]>([]);
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, margin: "0px" });

  useEffect(() => {
    const cv = canvas.current;
    if (!cv || !inView) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const S = 380;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = S * dpr;
    cv.height = S * dpr;
    const R = S / 2 - 6;
    const tilt = 18 * RAD;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = LAND as number[];
    let raf = 0;
    const t0 = performance.now();

    const project = (lat: number, lng: number, l0: number) => {
      const f = lat * RAD;
      const l = (lng - l0) * RAD;
      const x = Math.cos(f) * Math.sin(l);
      const y = Math.sin(f);
      const z = Math.cos(f) * Math.cos(l);
      const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
      const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
      return [S / 2 + R * x, S / 2 - R * y2, z2] as const;
    };

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      const l0 = -92 + (reduce ? 0 : Math.sin(t / 7) * 16);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, S, S);
      for (let i = 0; i < dots.length; i += 2) {
        const [x, y, z] = project(dots[i] ?? 0, dots[i + 1] ?? 0, l0);
        if (z <= 0.02) continue;
        ctx.globalAlpha = 0.25 + z * 0.6;
        ctx.fillStyle = "#3b3a44";
        ctx.beginPath();
        ctx.arc(x, y, 0.75 + z * 0.55, 0, 6.283);
        ctx.fill();
      }
      PINS.forEach((p, i) => {
        const node = pins.current[i];
        if (!node) return;
        const [x, y, z] = project(p.lat, p.lng, l0);
        node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        node.style.opacity = String(Math.max(0, Math.min(1, z * 4)));
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <div ref={ref} className="flex h-[330px] items-start justify-center overflow-hidden pt-9">
      <div className="relative h-[380px] w-[380px] shrink-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,var(--paper)_55%,oklch(0.93_0.004_280)_100%)] shadow-[0_0_0_10px_oklch(1_0_0/0.55),0_30px_60px_-30px_oklch(0.2_0.02_280/0.35)]">
        <canvas ref={canvas} className="h-full w-full" />
        {PINS.map((p, i) => (
          <div
            key={i}
            ref={(n) => {
              pins.current[i] = n;
            }}
            className="absolute top-0 left-0 opacity-0"
          >
            <div className="flex -translate-x-[9px] -translate-y-[9px] items-center gap-1.5">
              <span className={`flag flag-${p.flag} shrink-0`} />
              {p.label ? <span className="rounded-full bg-ink px-2 py-0.5 text-[9.5px] whitespace-nowrap text-paper">{p.label}</span> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Ideas() {
  return (
    <section className="bg-background px-5 pt-16 pb-40">
      <Reveal>
        <h2 className="text-center text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.22] tracking-[-0.03em] text-heading">
          The ideas and experience
          <br />
          <span className="text-soft">that shape the way I design</span>
        </h2>
      </Reveal>
      <div className="mx-auto mt-11 grid max-w-[930px] gap-3 md:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-[26px] bg-surface shadow-(--shadow-card)">
            <AuditList />
            <p className="px-7 pt-12 pb-7 text-[16.5px] leading-[1.38] tracking-[-0.01em] text-heading">
              Every project begins with understanding <span className="text-soft">the product, its users, and what needs attention first</span>
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="overflow-hidden rounded-[26px] bg-surface shadow-(--shadow-card)">
            <Globe />
            <p className="px-7 pt-12 pb-7 text-[16.5px] leading-[1.38] tracking-[-0.01em] text-heading">
              50+ clients worldwide have <span className="text-soft">shaped how I adapt, communicate, and work across cultures</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
