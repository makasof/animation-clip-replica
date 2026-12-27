import { useState } from "react";
import { Code2, Globe2, ListChecks, ListOrdered, MessagesSquare, Plus, Timer, UserRound, Wallet } from "lucide-react";
import { Reveal } from "./Reveal";

const FAQ = [
  { q: "How does a project start?", icon: MessagesSquare, a: "With a short call or the 4-step brief below. I reply with a clear scope and timeline, and we kick off once you approve it." },
  { q: "What are the 5 steps?", icon: ListOrdered, a: "Meeting & briefing, design strategy, prototype in code, production build, then testing & launch." },
  { q: "How much does a project cost?", icon: Wallet, a: "Every project gets a fixed quote based on its scope, so there are no surprises. Tell me what you need and I’ll send a number." },
  { q: "What should I prepare before we start?", icon: ListChecks, a: "Your goal, any existing designs or brand assets, and a few products you like. Rough notes are fine." },
  { q: "What tools do you use, and how do you hand off?", icon: Code2, a: "I design in Figma and prototype in code. You get the design files, a documented design system and production-ready front-end code." },
  { q: "Do you work with teams in other time zones?", icon: Globe2, a: "Yes. I work async by default and keep overlapping hours for calls." },
  { q: "How fast do you reply?", icon: Timer, a: "Usually within one working day." },
  { q: "Freelance or full-time?", icon: UserRound, a: "I work independently, per project or on an ongoing retainer." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-linear-to-b from-surface from-[80%] to-background px-5 pt-40 pb-44">
      <Reveal>
        <h2 className="text-center text-[clamp(1.6rem,2.6vw,2.2rem)] tracking-[-0.03em] text-heading">
          Before we start. <span className="text-soft">FAQ</span>
        </h2>
      </Reveal>
      <ul className="mx-auto mt-10 max-w-[640px] space-y-3.5">
        {FAQ.map((f, i) => (
          <li key={f.q}>
            <Reveal delay={Math.min(i, 4) * 0.06}>
              <div className="rounded-[30px] border border-paper/80 bg-paper/45 shadow-[0_0_0_5px_oklch(1_0_0/0.35)] transition-colors duration-300 hover:bg-paper">
                <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="group flex w-full items-center gap-3.5 px-7 py-[18px] text-left">
                  <f.icon className="h-4 w-4 shrink-0 text-soft" strokeWidth={1.5} />
                  <span className="min-w-0 flex-1 text-[17px] font-medium tracking-[-0.01em] text-heading">{f.q}</span>
                  <Plus className={`h-5 w-5 shrink-0 text-soft transition-transform duration-500 ${open === i ? "rotate-[135deg]" : "group-hover:rotate-90"}`} strokeWidth={1.3} />
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-7 pb-6 pl-[58px] text-[15px] leading-[1.55] text-heading/85">{f.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
