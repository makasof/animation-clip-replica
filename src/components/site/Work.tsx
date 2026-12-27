import { useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { IMG } from "./tiles";
import { Reveal } from "./Reveal";

function MiniNav({ brand, links, cta, dark }: { brand: string; links: string[]; cta: string; dark?: boolean }) {
  return (
    <div className={`flex items-center justify-center gap-[3cqw] pt-[3.4cqw] text-[1.25cqw] ${dark ? "text-paper/60" : "text-mock-navy/60"}`}>
      <span className={`text-[1.7cqw] font-semibold ${dark ? "text-paper" : "text-mock-navy"}`}>{brand}</span>
      {links.map((l) => (
        <span key={l}>{l}</span>
      ))}
      <span className={`rounded-full px-[1.6cqw] py-[0.8cqw] font-medium ${dark ? "bg-paper text-ink" : "bg-mock-navy text-paper"}`}>{cta}</span>
    </div>
  );
}

function TappMock() {
  return (
    <div className="h-full w-full bg-mock-dark text-paper">
      <MiniNav brand="Tapp)" links={["Products", "Hardware", "EN ⌄"]} cta="Book a demo" dark />
      <div className="mt-[15cqw] text-center">
        <p className="text-[6.6cqw] leading-[1.04] font-normal tracking-[-0.03em]">
          Order and pay
          <br />
          with a{" "}
          <b className="bg-[linear-gradient(90deg,oklch(0.85_0.12_160),oklch(0.72_0.16_300)_45%,oklch(0.78_0.15_50))] bg-clip-text font-semibold text-transparent">
            single tap.
          </b>
        </p>
        <p className="mt-[3cqw] text-[1.7cqw] text-paper/70">From €49/mo per device</p>
        <span className="mt-[3cqw] inline-block rounded-full bg-paper px-[2.6cqw] py-[1.2cqw] text-[1.45cqw] font-medium text-ink">Book a demo →</span>
      </div>
    </div>
  );
}

function WelloraMock() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,var(--mock-sky),oklch(0.98_0.01_220)_60%)] text-mock-navy">
      <MiniNav brand="" links={["Wellness", "Programs", "About", "Pricing"]} cta="Become a member" />
      <div className="mt-[6.5cqw] text-center">
        <span className="rounded-full border border-mock-navy/30 px-[1.6cqw] py-[0.5cqw] text-[1cqw] tracking-[0.12em]">A BETTER WAY TO WELLNESS</span>
        <p className="mt-[3cqw] text-[5.4cqw] leading-[1.14] tracking-[-0.03em] text-mock-navy/80">
          Feel better in your body.
          <br />
          Clearer in your mind.
        </p>
        <p className="mx-auto mt-[2.4cqw] max-w-[46cqw] text-[1.4cqw] leading-[1.5] text-mock-navy/55">
          Personalized wellness guidance to help you create healthier habits, understand your needs, and feel more in control of everyday life.
        </p>
        <div className="mt-[2.6cqw] flex justify-center gap-[1.2cqw] text-[1.35cqw] font-medium">
          <span className="rounded-full bg-mock-navy px-[2.4cqw] py-[1.2cqw] text-paper">Explore Wellness</span>
          <span className="rounded-full border border-mock-navy/50 px-[2.4cqw] py-[1.2cqw]">How it Works</span>
        </div>
      </div>
      <div className="absolute inset-x-0 -bottom-[7cqw] flex items-end justify-center gap-[2.5cqw]">
        {[IMG.w1, IMG.w2, IMG.w1, IMG.w2].map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            className="h-[26cqw] w-[18cqw] rounded-[2cqw] object-cover"
            style={{ transform: `rotate(${[-14, -6, 7, 15][i] ?? 0}deg) translateY(${[4, 0, -1, 4][i] ?? 0}cqw)` }}
          />
        ))}
      </div>
    </div>
  );
}

function CanvasMock() {
  const panel = "rounded-[1.2cqw] bg-paper p-[1.6cqw]";
  return (
    <div className="h-full w-full bg-surface p-[2cqw] text-ink">
      <div className="flex items-center gap-[2.6cqw] px-[0.6cqw] pb-[2cqw] text-[1.2cqw] text-heading/70">
        <span className="text-[2.2cqw] font-black tracking-[-0.08em] text-ink">floo</span>
        {["Product ⌄", "Explore", "Pricing", "Changelog", "Docs"].map((l) => (
          <span key={l}>{l}</span>
        ))}
        <span className="ml-auto">Sign in</span>
        <span className="rounded-[0.7cqw] bg-ink px-[1.4cqw] py-[0.8cqw] font-medium text-paper">Get started</span>
      </div>
      <div className="grid grid-cols-[1.45fr_1fr] gap-[1.4cqw]">
        <div className={panel}>
          <p className="text-[1.35cqw] font-semibold">Real HTML frames</p>
          <p className="text-[1.05cqw] text-soft">Select any element and change it in the inspector, or in the HTML.</p>
          <div className="mt-[1.6cqw] flex h-[44cqw] gap-[5cqw] rounded-[1cqw] bg-surface p-[3cqw]">
            <div className="w-[17cqw] rounded-[1cqw] bg-[oklch(0.96_0.02_100)] p-[1.2cqw]">
              <p className="inline-block border border-so-behance px-[0.4cqw] text-[1.9cqw] font-bold">Your cart</p>
              {[0, 1, 2].map((i) => (
                <div key={i} className="mt-[1.6cqw] flex items-center gap-[1cqw]">
                  <span className={`h-[3.6cqw] w-[3.6cqw] rounded-[0.6cqw] ${i === 1 ? "bg-[oklch(0.4_0.08_160)]" : "bg-[oklch(0.9_0.03_90)]"}`} />
                  <span className="h-[0.7cqw] w-[7cqw] rounded-full bg-ink/20" />
                </div>
              ))}
              <div className="mt-[9cqw] rounded-full bg-[oklch(0.35_0.07_160)] py-[1cqw] text-center text-[0.9cqw] text-paper">Checkout</div>
            </div>
            <div className="h-fit w-[17cqw] rounded-[0.8cqw] bg-paper p-[1.4cqw] font-mono text-[0.95cqw] text-heading shadow-(--shadow-card)">
              {["Font size  22", "Padding  0 · 8", "Radius  8"].map((r) => (
                <p key={r} className="mb-[1.2cqw] rounded-[0.4cqw] bg-surface px-[0.8cqw] py-[0.5cqw]">
                  {r}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-[1.4cqw]">
          <div className={panel}>
            <p className="text-[1.35cqw] font-semibold">Multiplayer</p>
            <p className="text-[1.05cqw] text-soft">Live cursors and selections for people and agents.</p>
            <div className="mt-[1.4cqw] flex h-[15cqw] items-center justify-center gap-[1.6cqw] rounded-[1cqw] bg-surface">
              {["border-so-behance", "border-mark-pink", "border-so-behance"].map((c, i) => (
                <span key={i} className={`h-[11cqw] w-[6.5cqw] rounded-[0.6cqw] border bg-paper ${c}`} />
              ))}
            </div>
          </div>
          <div className={panel}>
            <p className="text-[1.35cqw] font-semibold">@agent in comments</p>
            <p className="text-[1.05cqw] text-soft">Mention the agent on a comment and it does the fix.</p>
            <div className="mt-[1.4cqw] flex h-[20cqw] items-center justify-center gap-[1.6cqw] rounded-[1cqw] bg-surface">
              <span className="h-[14cqw] w-[8cqw] rounded-[0.8cqw] bg-[oklch(0.4_0.08_160)]" />
              <span className="rounded-[0.8cqw] bg-paper p-[1.2cqw] text-[1.05cqw] shadow-(--shadow-card)">
                <b>Maya</b>
                <br />
                <span className="text-so-behance">@Floo Agent</span> make the CTA
                <br />
                full width
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KioskMock() {
  return (
    <div className="relative h-full w-full bg-mock-mint">
      <img src={IMG.kiosk} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <span className="absolute inset-x-0 top-[10cqw] text-center text-[19cqw] leading-none font-medium tracking-[-0.05em] text-ink/[0.045]">Kiosk</span>
    </div>
  );
}

function ProgramsMock() {
  return (
    <div className="h-full w-full bg-paper text-mock-navy">
      <MiniNav brand="" links={["Wellness", "Programs", "About", "Pricing"]} cta="Become a member" />
      <div className="mt-[3cqw] grid grid-cols-2 gap-[5cqw] px-[4cqw] text-[2.6cqw] text-mock-navy/80">
        <div>
          Sleep & Recovery<div className="mt-[3cqw] h-[30cqw] rounded-[1cqw] bg-surface" />
        </div>
        <div>
          Mental Wellbeing<div className="mt-[3cqw] h-[30cqw] rounded-[1cqw] bg-surface" />
        </div>
      </div>
    </div>
  );
}

function PricingMock() {
  return (
    <div className="h-full w-full bg-[linear-gradient(180deg,oklch(0.9_0_0),oklch(0.35_0_0)_26%,oklch(0.2_0_0))] text-paper">
      <div className="flex items-center gap-[2.6cqw] px-[3cqw] pt-[2.4cqw] text-[1.2cqw] text-ink/60">
        <span className="text-[2.2cqw] font-black tracking-[-0.08em] text-ink">floo</span>
        {["Product", "Explore", "Pricing", "Changelog", "Docs"].map((l) => (
          <span key={l}>{l}</span>
        ))}
        <span className="ml-auto rounded-[0.7cqw] bg-ink px-[1.4cqw] py-[0.8cqw] font-medium text-paper">Get started</span>
      </div>
      <div className="mt-[5cqw] grid grid-cols-3 gap-[3cqw] px-[4cqw] font-mono">
        {[
          ["Free", "$0"],
          ["Personal", "$15"],
          ["Team", "$30"],
        ].map(([n, p]) => (
          <div key={n}>
            <p className="text-[2.4cqw]">{n}</p>
            <p className="mt-[6cqw] text-[6cqw] font-sans">{p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const PROJECTS: { name: string; tags: string[]; mock: ReactNode; light?: boolean }[] = [
  { name: "Tapp", tags: ["Landing page", "Fintech"], mock: <TappMock /> },
  { name: "Wellora", tags: ["Website", "Health"], mock: <WelloraMock /> },
  { name: "Floo Canvas", tags: ["AI tool", "Product design"], mock: <CanvasMock /> },
  { name: "Tapp Kiosk", tags: ["Hardware", "3D renders"], mock: <KioskMock /> },
  { name: "Wellora Programs", tags: ["Website", "Health"], mock: <ProgramsMock /> },
  { name: "Floo Pricing", tags: ["AI tool", "Pricing"], mock: <PricingMock /> },
];

export function Work() {
  const [open, setOpen] = useState(false);
  return (
    <section id="work" className="relative scroll-mt-4 bg-background px-3.5 pt-40">
      <div className="relative">
        <div
          className="grid gap-1 overflow-hidden transition-[max-height] duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] md:grid-cols-2"
          style={{ maxHeight: open ? "400vw" : "calc(2 * (50vw - 16px) * 0.73 + 150px)" }}
        >
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 0.12}>
              <article className="group relative aspect-[1.37] overflow-hidden rounded-[18px] [container-type:inline-size]">
                <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.025]">{p.mock}</div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-linear-to-t from-ink/45 to-transparent" />
                <span className="absolute top-4 right-4 inline-flex translate-y-1 items-center gap-1 rounded-full bg-paper px-3.5 py-1.5 text-[13px] text-ink opacity-0 shadow-(--shadow-card) transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Case study <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <h3 className="absolute bottom-5 left-6 text-[26px] font-normal tracking-[-0.03em] text-paper">{p.name}</h3>
                <ul className="absolute right-5 bottom-5 flex flex-col items-end gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-paper/25 bg-paper/20 px-3.5 py-1.5 text-[13.5px] text-paper backdrop-blur-md">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        {!open && (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] bg-linear-to-t from-background via-background/70 to-transparent" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="absolute bottom-[52px] left-1/2 -translate-x-1/2 rounded-full bg-surface px-7 py-3 text-[15px] text-heading shadow-(--shadow-soft) transition-transform duration-300 hover:scale-105"
            >
              Show more
            </button>
          </>
        )}
      </div>
    </section>
  );
}
