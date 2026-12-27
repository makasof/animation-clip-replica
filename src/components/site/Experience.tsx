import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { useInView } from "./hooks";
import { TILES, type Tile } from "./tiles";

const JOBS = [
  { c: "Northwind", role: "Head of Product Design", place: "New York, US", years: "2025-2026", av: "bg-ink", note: "Led product design for a venue payments platform, from design system to launch." },
  { c: "Lumen Labs", role: "Product Designer", place: "Amsterdam, Netherlands", years: "2024-2025", av: "bg-av-violet", note: "Designed an AI design canvas and its multiplayer editing experience." },
  { c: "Parcel", role: "UI/UX & Product Designer", place: "London, UK", years: "2024", av: "bg-av-orange", note: "Shipped onboarding and checkout redesigns for a logistics startup." },
  { c: "Orbit Ventures", role: "UI/UX Designer", place: "San Francisco, US", years: "2023-2024", av: "bg-av-sky", note: "Designed MVPs and pitch-ready prototypes for portfolio startups." },
  { c: "Kite", role: "User Interface Designer", place: "Sydney, Australia", years: "2022-2023", av: "bg-av-pink", note: "Built interface components and mobile screens for a consumer app." },
];
const SKILLS = ["Design engineering", "UX research", "Design systems", "Product design", "AI agent workflows", "Branding & identity", "Motion design"];
const TOOLS: [string, string][] = [
  ["Figma", "bg-av-orange"],
  ["Codex", "bg-ink"],
  ["VS Code", "bg-so-telegram"],
  ["Photoshop", "bg-so-behance"],
  ["Illustrator", "bg-cam"],
  ["After Effects", "bg-av-violet"],
  ["Webflow", "bg-so-linkedin"],
  ["n8n", "bg-av-pink"],
  ["Higgsfield AI", "bg-heading"],
];

function Polaroids() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const picks = [1, 2, 7, 0, 5, 9].map((i) => TILES[i] as Tile);
  const rot = [-7, 3, -2, 1, 5, -4];
  return (
    <div ref={ref} className="flex h-[150px] items-end pl-1">
      {picks.map((t, i) => (
        <div
          key={i}
          className="-ml-3 w-[92px] shrink-0 bg-paper p-1.5 pb-4 shadow-(--shadow-soft) transition-all duration-[1100ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] first:ml-0 hover:z-10 hover:-translate-y-3"
          style={{
            transform: inView ? `rotate(${rot[i] ?? 0}deg) translateY(${i % 2 ? -6 : 0}px)` : "rotate(0deg) translateY(60px)",
            opacity: inView ? 1 : 0,
            filter: inView ? "none" : "blur(8px)",
            transitionDelay: `${i * 0.09}s`,
          }}
        >
          <div className="relative h-[104px] overflow-hidden [container-type:inline-size]">
            {t.kind === "img" ? (
              <img src={t.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <div className={`tile-text h-full w-full tone-${t.tone}`}>
                <span>{t.a}</span>
                {t.b ? <b>{t.b}</b> : null}
                <i />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Experience() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-linear-to-b from-background to-surface to-[14%] px-6 pt-36 pb-28">
      <div className="mx-auto max-w-[575px]">
        <Polaroids />
        <Reveal>
          <h2 className="mt-9 text-[clamp(1.5rem,2.45vw,2.05rem)] leading-[1.22] tracking-[-0.03em] text-heading">
            Experience, in practice. <span className="text-soft">Where every step of my process was proven</span>
          </h2>
        </Reveal>
        <ul className="mt-10">
          {JOBS.map((j, i) => (
            <li key={j.c} className="border-t border-line last:border-b">
              <Reveal delay={i * 0.05}>
                <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 py-5 text-left">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-full text-[17px] font-semibold text-paper ${j.av}`}>{j.c[0]}</span>
                  <span className="min-w-0">
                    <span className="block truncate">
                      <span className="text-[17px] font-medium text-heading">{j.c}</span>
                      <span className="ml-2.5 text-[15px] text-heading/85">{j.role}</span>
                    </span>
                    <span className="mt-0.5 block text-[12.5px] text-heading/80">{j.place}</span>
                  </span>
                  <span className="flex items-center gap-3 self-start pt-1 font-mono text-[11.5px] text-heading">
                    {j.years}
                    <Plus className={`h-5 w-5 text-soft transition-transform duration-500 ${open === i ? "rotate-[135deg]" : "group-hover:rotate-90"}`} strokeWidth={1.3} />
                  </span>
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <p className="overflow-hidden pl-[58px] text-[14px] leading-[1.5] text-heading/85">
                    <span className="block pb-5">{j.note}</span>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-10">
          <p className="font-mono text-[11.5px] text-heading">Skills and tools I work with</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <li key={s} className="rounded-[9px] bg-paper px-2.5 py-1.5 font-mono text-[11.5px] text-heading">
                {s}
              </li>
            ))}
          </ul>
          <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
            {TOOLS.map(([t, c]) => (
              <li key={t} className="flex items-center gap-2 px-2.5 py-1.5 font-mono text-[11.5px] text-heading">
                <span className={`h-3.5 w-3.5 rounded-[4px] ${c}`} />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
