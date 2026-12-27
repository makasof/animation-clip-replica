import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { clamp, useScrollFrame } from "./hooks";
import { Reveal } from "./Reveal";

const STEPS = [
  { title: "Meeting & briefing", text: "A first call to agree on the goal and what success looks like", labels: ["Conversation", "Requirements", "Goal"] },
  { title: "Design strategy", text: "Before any screens, we map the user journey and agree on the look and feel", labels: ["User journey", "Moodboard", "Direction"] },
  { title: "Prototype in code", text: "Your key flows become a working prototype within days, ready to try and react to", labels: ["Key flows", "Form fields", "UI controls"] },
  { title: "Production build", text: "The approved prototype becomes the real product, with responsive layouts and polished states", labels: ["Responsive", "Error handling", "Accessibility"] },
  { title: "Testing & launch", text: "We test every screen and state, then go live", labels: ["Screens", "States", "Go live"] },
];

const dl = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const P = (props: { d: string; delay?: number; fill?: string }) => (
  <path d={props.d} pathLength={1} className="draw" style={dl(props.delay ?? 0)} fill={props.fill ?? "none"} />
);

function Person({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <P delay={delay} d="M0 0a11 11 0 1 0 0.1 0" />
      <P delay={delay + 0.1} d="M-22 62c0-22 8-34 22-34s22 12 22 34" />
      <P delay={delay + 0.2} d="M10 44l12-10 5 4" />
    </g>
  );
}

function Hero({ step }: { step: number }) {
  if (step === 0)
    return (
      <g>
        <P d="M62 104h166v156H62z" fill="var(--panel)" />
        <P delay={0.1} d="M62 122h166M145 122v118M62 240h166" />
        <P delay={0.2} d="M72 113h4M80 113h4M92 113h120" />
        <Person x={104} y={150} delay={0.35} />
        <Person x={187} y={150} delay={0.5} />
        <P delay={0.7} d="M130 250a4 4 0 1 0 .1 0M145 250a4 4 0 1 0 .1 0M160 250a4 4 0 1 0 .1 0" />
      </g>
    );
  if (step === 1)
    return (
      <g>
        <P d="M56 96h150v132H56z" fill="var(--panel)" />
        <P delay={0.1} d="M72 228l-10 44M190 228l10 44" />
        <P delay={0.25} d="M70 110h18v16H70zM96 110h18v16H96zM70 134h18v16H70z" />
        <P delay={0.4} d="M72 206l22-26 18 14 24-36 26 22 30-40" />
        <Person x={206} y={182} delay={0.55} />
      </g>
    );
  if (step === 2)
    return (
      <g>
        <P d="M40 196l110-52 96 44-110 54z" fill="var(--panel)" />
        <P delay={0.15} d="M40 196v8l96 46 110-54v-8" />
        <P delay={0.3} d="M78 196l68-32 58 26-68 33z" />
        <P delay={0.45} d="M112 186l30-14M124 198l48-22M150 204l30-14" />
      </g>
    );
  if (step === 3)
    return (
      <g>
        <P d="M92 96l112 10v108l-112 4z" fill="var(--panel)" />
        <P delay={0.15} d="M40 250l52-32 112-4 44 28z" fill="var(--panel)" />
        <P delay={0.3} d="M40 250v6l208-8v-6" />
        <P delay={0.45} d="M104 114l88 7M104 130l60 5M104 150l88 5v44l-88 3z" />
        <P delay={0.6} d="M112 244l70-3" />
      </g>
    );
  return (
    <g>
      <P d="M140 60c26 22 34 62 26 104h-52c-8-42 0-82 26-104z" fill="var(--panel)" />
      <P delay={0.15} d="M140 96a12 12 0 1 0 .1 0" />
      <P delay={0.25} d="M114 150l-26 30 30-6M166 150l26 30-30-6" />
      <P delay={0.35} d="M126 164l-6 34 20-12 20 12-6-34" />
      <P delay={0.5} d="M70 250a22 22 0 0 1 20-34 26 26 0 0 1 48-10 24 24 0 0 1 44 10 22 22 0 0 1 22 34z" fill="var(--panel)" />
      <P delay={0.65} d="M60 262h170" />
    </g>
  );
}

const ICONS: ReactNode[][] = [
  [<P key="a" delay={0.9} d="M-18 -18h34v22h-22l-8 8v-8h-4zM-6 14h30v20h-6v7l-8-7h-16z" />, <P key="b" delay={1} d="M-12 -24h24v48h-24zM-6 -12h12M-6 0h12M-6 12h12" />, <P key="c" delay={1.1} d="M0 -18a18 18 0 1 0 .1 0M0 -9a9 9 0 1 0 .1 0M0 -2a2 2 0 1 0 .1 0" />],
  [<P key="a" delay={0.9} d="M-18 -16h12v10h-12zM6 -16h12v10H6zM-6 10h12v10H-6zM-12 -6v8h24v-8M0 2v8" />, <P key="b" delay={1} d="M-12 -22h10v14h-10zM2 -22h10v14H2zM-12 -2h10v24h-10zM2 -2h10v10H2zM2 12h10v10H2z" />, <P key="c" delay={1.1} d="M0 -18a18 18 0 1 0 .1 0M-6 6l4-12 12-4-4 12z" />],
  [<P key="a" delay={0.9} d="M-16 -18h14v12h-14zM2 6h14v12H2zM-9 -6v18h11" />, <P key="b" delay={1} d="M-14 -20h28v10h-28zM-14 -4h28v10h-28zM-14 14h16v8h-16z" />, <P key="c" delay={1.1} d="M-10 -14h20a6 6 0 0 1 0 12h-20a6 6 0 0 1 0-12zM-6 -8a2 2 0 1 0 .1 0M-10 8h20M4 4v8" />],
  [<P key="a" delay={0.9} d="M-18 -16h24v18h-24zM10 -8h10v26H10zM-10 2v8M-16 12h14" />, <P key="b" delay={1} d="M0 -22l16 30h-32zM0 -8v8M0 4v1" />, <P key="c" delay={1.1} d="M0 -20a3 3 0 1 0 .1 0M-12 -8h24M0 -8v12M0 4l-8 16M0 4l8 16" />],
  [<P key="a" delay={0.9} d="M-14 -20h28v40h-28zM-8 -10h16M-8 0h16M-8 10h8" />, <P key="b" delay={1} d="M-16 0l8 8 16-18" />, <P key="c" delay={1.1} d="M-14 14c4-22 14-32 28-32 0 14-10 24-32 28zM-14 14l6 6M2 -8a3 3 0 1 0 .1 0" />],
];

function StepArt({ step }: { step: number }) {
  const labels = STEPS[step]?.labels ?? [];
  const icons = ICONS[step] ?? [];
  const cards = [
    { x: 292, y: 100, w: 104, h: 170 },
    { x: 396, y: 108, w: 68, h: 156 },
    { x: 464, y: 114, w: 56, h: 144 },
  ];
  return (
    <svg viewBox="0 0 580 370" className="h-full w-full text-heading" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" strokeLinecap="round">
      <path d="M24 186h532" className="draw" pathLength={1} fill="none" />
      <path d="M24 186L290 76l266 110-266 110z" fill="none" strokeDasharray="1.5 4" className="fade-in" style={dl(0.6)} />
      <Hero step={step} />
      {[2, 1, 0].map((i) => {
        const c = cards[i];
        if (!c) return null;
        return (
          <g key={i}>
            <path d={`M${c.x} ${c.y + 6}l${c.w}-6v${c.h - 6}l-${c.w} 6z`} pathLength={1} className="draw" style={dl(0.6 + i * 0.12)} fill="var(--paper)" />
            <g transform={`translate(${c.x + c.w / 2} ${c.y + c.h / 2}) scale(${i === 0 ? 1 : 0.8})`}>{icons[i]}</g>
          </g>
        );
      })}
      {labels.map((l, i) => (
        <text key={l} x={[292, 380, 468][i] ?? 0} y={88} className="fade-in font-mono" style={dl(1.1 + i * 0.12)} fontSize="10.5" stroke="none" fill="currentColor">
          {l}
        </text>
      ))}
    </svg>
  );
}

const TICKS = 64;

export function Process() {
  const wrap = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [prog, setProg] = useState(0);

  useScrollFrame(() => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = clamp(-r.top / Math.max(1, total));
    setProg(Math.round(p * 400) / 400);
    setStep(Math.min(4, Math.floor(p * 5)));
  });

  const cur = STEPS[step] ?? STEPS[0]!;
  const words = cur.text.split(" ");

  return (
    <section id="process" ref={wrap} className="relative bg-background" style={{ height: "calc(100vh + 2600px)" }}>
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-5 pb-16">
        <Reveal>
          <h2 className="text-center text-[clamp(1.6rem,2.75vw,2.3rem)] tracking-[-0.03em] text-heading">
            5 steps <span className="text-soft">from the first call to launch</span>
          </h2>
        </Reveal>

        <div className="relative mt-9 h-10 w-full max-w-[780px] rounded-full bg-surface">
          <div className="absolute inset-y-0 right-5 left-5 flex items-center justify-between">
            {Array.from({ length: TICKS }, (_, i) => {
              const on = i / (TICKS - 1) < prog * 1.02;
              return <span key={i} className={`w-px transition-all duration-300 ${on ? "h-4 bg-ink" : "h-3 bg-line"}`} />;
            })}
          </div>
          {STEPS.map((s, i) => {
            const active = i === step;
            const done = i < step;
            return (
              <div
                key={s.title}
                className="absolute top-1/2 flex -translate-y-1/2 items-center"
                style={i === 4 ? { right: 6 } : { left: `calc(${i * 25}% + ${6 - i * 3}px)` }}
              >
                <div
                  className={`flex h-[30px] items-center overflow-hidden rounded-full text-[13.5px] whitespace-nowrap transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                    active ? "max-w-[220px] bg-ink pr-3 text-paper shadow-[0_0_0_4px_var(--ink)]" : done ? "max-w-[30px] scale-[0.72] bg-ink text-paper" : "max-w-[30px] scale-[0.72] bg-paper text-soft shadow-[0_0_0_1px_var(--line)]"
                  }`}
                >
                  <span className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center font-mono text-[11px] ${done ? "text-[14px]" : ""}`}>{i + 1}</span>
                  <span className={`transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`}>{s.title}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid w-full max-w-[960px] overflow-hidden rounded-[18px] bg-surface shadow-(--shadow-card) md:grid-cols-[0.72fr_1fr]">
          <div className="flex min-h-[150px] flex-col justify-between p-7 md:min-h-[355px]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper font-mono text-[11px] text-heading shadow-(--shadow-card)">{step + 1}</span>
            <div key={step}>
              <h3 className="word-in text-[18px] tracking-[-0.02em] text-heading">{cur.title}</h3>
              <p className="mt-2.5 max-w-[270px] text-[13.5px] leading-[1.45] text-heading/85">
                {words.map((w, i) => (
                  <span key={i} className="word-in" style={{ "--d": `${0.15 + i * 0.045}s` } as CSSProperties}>
                    {w}&nbsp;
                  </span>
                ))}
              </p>
            </div>
          </div>
          <div className="m-0 h-[230px] rounded-[16px] bg-panel md:h-[355px]" style={{ "--panel": "var(--color-panel)" } as CSSProperties}>
            <StepArt key={step} step={step} />
          </div>
        </div>
      </div>
    </section>
  );
}
