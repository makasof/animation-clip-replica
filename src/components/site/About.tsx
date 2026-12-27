import { useRef } from "react";
import { clamp, useScrollFrame } from "./hooks";
import { Reveal } from "./Reveal";

type Mark = "yellow" | "pink" | "cyan" | "underline";
type Seg = { t: string; mark?: Mark };

const PARAS: Seg[][] = [
  [{ t: "For" }, { t: "7+ years", mark: "yellow" }, { t: "I’ve designed products across my own agency, startups and product teams." }],
  [
    { t: "Over the years I’ve worked on" },
    { t: "100+ projects", mark: "pink" },
    { t: "across AI, fintech, Web3, SaaS, B2B platforms and web and mobile apps. Founders, CTOs and design leaders recommend my work, including a former VP of Design at Orbit Ventures & Kite, and an AI & Ventures lead at Parcel." },
  ],
  [
    { t: "Now I’m an independent product designer. I do" },
    { t: "UX audits,", mark: "cyan" },
    { t: "landing pages, website redesigns, mobile apps, MVPs, design systems, motion, branding and product strategy, with my own AI methodology, so you get senior quality at startup speed." },
  ],
  [{ t: "Let’s connect.", mark: "underline" }],
];

const SOCIAL: { name: string; cls: string; glyph: string }[] = [
  { name: "Dribbble", cls: "bg-so-dribbble text-mark-pink", glyph: "◍" },
  { name: "Behance", cls: "bg-so-behance text-paper", glyph: "Bē" },
  { name: "Telegram", cls: "bg-so-telegram text-paper", glyph: "➤" },
  { name: "Email", cls: "bg-so-mail text-paper", glyph: "✉" },
  { name: "LinkedIn", cls: "bg-so-linkedin text-paper", glyph: "in" },
  { name: "X", cls: "bg-ink text-paper", glyph: "𝕏" },
];

export function About() {
  const box = useRef<HTMLDivElement>(null);

  // Words sharpen one after another as the block scrolls up the screen.
  useScrollFrame(() => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh * 0.92 - r.top) / (r.height + vh * 0.42));
    const words = el.querySelectorAll<HTMLElement>("[data-w]");
    const n = words.length;
    const head = p * (n + 14);
    words.forEach((w, i) => {
      const l = clamp((head - i) / 14);
      w.style.opacity = String(0.06 + l * 0.94);
      w.style.filter = l >= 1 ? "none" : `blur(${((1 - l) * 7).toFixed(2)}px)`;
    });
    el.querySelectorAll<HTMLElement>("[data-mark]").forEach((m) => {
      const lastIdx = Number(m.dataset["last"] ?? 0);
      m.classList.toggle("on", head - lastIdx > 10);
    });
  });

  let idx = 0;
  return (
    <section className="relative bg-background px-6 pt-24 pb-10">
      <div ref={box} className="relative z-0 mx-auto max-w-[620px] text-[clamp(1.2rem,2.05vw,1.7rem)] leading-[1.42] tracking-[-0.02em] text-heading">
        {PARAS.map((segs, pi) => (
          <p key={pi} className="mb-[0.65em]">
            {segs.map((s, si) => {
              const words = s.t.split(" ").map((w) => {
                const i = idx++;
                return (
                  <span key={i} data-w className="inline-block will-change-[filter,opacity]" style={{ opacity: 0.06 }}>
                    {w}&nbsp;
                  </span>
                );
              });
              if (!s.mark) return <span key={si}>{words}</span>;
              const last = idx - 1;
              if (s.mark === "yellow")
                return (
                  <span key={si} data-mark data-last={last} className="mark mark-yellow">
                    {words}
                  </span>
                );
              const stroke = s.mark === "pink" ? "var(--mark-pink)" : s.mark === "cyan" ? "var(--mark-cyan)" : "oklch(0.72 0.12 185)";
              return (
                <span key={si} data-mark data-last={last} className="mark">
                  {words}
                  <svg viewBox="0 0 200 50" preserveAspectRatio="none">
                    {s.mark === "underline" ? (
                      <path pathLength={1} stroke={stroke} d="M10 45 C 60 42, 120 47, 186 44" vectorEffect="non-scaling-stroke" />
                    ) : s.mark === "pink" ? (
                      <path pathLength={1} stroke={stroke} d="M64 5 C 20 4, 6 14, 7 26 C 8 42, 60 47, 110 46 C 160 45, 194 40, 193 24 C 192 8, 150 2, 30 6" vectorEffect="non-scaling-stroke" />
                    ) : (
                      <path pathLength={1} stroke={stroke} d="M8 12 C 40 2, 150 0, 184 14 C 198 22, 190 42, 150 46 C 110 49, 70 48, 50 44" vectorEffect="non-scaling-stroke" />
                    )}
                  </svg>
                </span>
              );
            })}
          </p>
        ))}
      </div>

      <Reveal className="mt-14 flex justify-center">
        <ul className="flex items-center gap-2 rounded-[22px] bg-paper p-2.5 shadow-(--shadow-soft)">
          {SOCIAL.map((s, i) => (
            <li key={s.name} className={`flex items-center ${i === 2 ? "ml-1 border-l border-line pl-3" : ""}`}>
              <a
                href="#start"
                aria-label={s.name}
                className={`flex h-12 w-12 items-center justify-center rounded-[13px] text-[19px] font-bold transition-transform duration-300 hover:-translate-y-1 hover:scale-105 ${s.cls}`}
              >
                {s.glyph}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
