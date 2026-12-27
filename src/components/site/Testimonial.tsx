import { useRef } from "react";
import { clamp, useScrollFrame } from "./hooks";
import { IMG } from "./tiles";
import { Reveal } from "./Reveal";

export function Testimonial() {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  // the device tilts back upright as it travels up the screen
  useScrollFrame(() => {
    const w = wrap.current;
    const c = card.current;
    if (!w || !c) return;
    const r = w.getBoundingClientRect();
    const p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
    c.style.transform = `rotateX(${(26 - p * 34).toFixed(2)}deg) rotateY(${(-10 + p * 16).toFixed(2)}deg) rotateZ(${(-3 + p * 4).toFixed(2)}deg)`;
  });

  const tiles: [string, string][] = [
    ["left-[3%] top-[6%] w-[15%] rotate-[-6deg]", "30% 20%"],
    ["left-[4%] top-[34%] w-[18%] rotate-[4deg]", "70% 60%"],
    ["left-[32%] top-[52%] w-[13%] rotate-[-3deg]", "10% 80%"],
    ["right-[4%] top-[4%] w-[16%] rotate-[5deg]", "90% 10%"],
    ["right-[2%] top-[24%] w-[11%] rotate-[-5deg]", "50% 50%"],
    ["right-[14%] top-[48%] w-[22%] rotate-[2deg]", "60% 30%"],
  ];

  return (
    <section className="relative overflow-hidden bg-background px-6 py-44">
      <div className="halftone pointer-events-none absolute inset-0" />
      <div ref={wrap} className="relative mx-auto grid max-w-[1000px] items-center gap-12 md:grid-cols-[1fr_1fr]">
        <Reveal>
          <div style={{ perspective: 1200 }}>
            <div ref={card} className="overflow-hidden rounded-[14px] bg-paper shadow-(--shadow-soft) [container-type:inline-size] will-change-transform">
              <div className="relative aspect-[1.75] bg-mock-mint">
                <p className="pt-[7%] text-center text-[6cqw] leading-[1.05] tracking-[-0.03em] text-ink">
                  Built for every
                  <br />
                  kind of <b>venue</b>
                </p>
                <span className="mx-auto mt-[3%] block w-fit rounded-full bg-ink px-[4cqw] py-[1cqw] text-[1.6cqw] text-paper">Find your setup →</span>
                {tiles.map(([cls, pos], i) => (
                  <span
                    key={i}
                    className={`absolute aspect-[1.3] rounded-[1.2cqw] bg-cover shadow-(--shadow-card) ${cls}`}
                    style={{ backgroundImage: `url(${i % 3 === 2 ? IMG.w2 : IMG.venue})`, backgroundPosition: pos, backgroundSize: "260%" }}
                  />
                ))}
              </div>
              <div className="h-[13cqw] bg-ink" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <blockquote className="text-[clamp(1.15rem,1.75vw,1.45rem)] leading-[1.36] tracking-[-0.02em] text-heading">
            “Working with floo.design felt like adding a senior designer and a product partner at once. Fast, sharp and genuinely creative.”
          </blockquote>
          <p className="mt-6 flex items-center gap-2.5 text-[15px] text-heading">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-av-orange text-[8px] font-bold text-paper">MC</span>
            Maya Chen <span className="font-mono text-[12px] text-heading/80">Founder, Northwind</span>
          </p>
          <div className="mt-12 h-px w-full bg-line">
            <div className="h-[2px] w-10 -translate-y-px bg-heading" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
