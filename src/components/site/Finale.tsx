import { Sphere } from "./Sphere";
import { CamIcon, LogoBadge } from "./Logo";
import { useRef } from "react";
import { useInView, useScrollFrame } from "./hooks";

const COLS = [-58, -46.5, -35, -23.5, -12, 0, 12, 23.5, 35, 46.5, 58];
const LINKS = ["Dribbble", "Behance", "Telegram", "Email", "LinkedIn", "X"];

export function FooterBar() {
  return (
    <footer className="relative z-10 rounded-b-[30px] bg-background px-6 pb-6 md:px-[9.2vw]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[13.5px] text-soft">
        <p>Designed &amp; built by floo.design&nbsp; · &nbsp;© 2026&nbsp; · &nbsp;Privacy</p>
        <ul className="flex flex-wrap gap-x-4">
          {LINKS.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export function Finale() {
  const [ref, inView] = useInView<HTMLElement>({ margin: "0px 0px -25% 0px" });
  // The dark closing screen stays put while the page above lifts off it, instead of scrolling in with the page.
  const pinned = useRef<HTMLDivElement>(null);
  useScrollFrame(() => {
    const el = ref.current;
    const inner = pinned.current;
    if (!el || !inner) return;
    const top = Math.min(window.innerHeight, Math.max(0, el.getBoundingClientRect().top));
    inner.style.transform = `translate3d(0, ${(-top).toFixed(1)}px, 0)`;
  });
  return (
    <section
      id="finale"
      ref={ref}
      className="relative -mt-8 h-screen min-h-[560px] overflow-hidden bg-[oklch(0.08_0_0)]"
    >
      <div
        ref={pinned}
        className="absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <Sphere
          cols={COLS}
          radius={1000}
          cardW={150}
          cardH={112}
          count={26}
          pFactor={0.6}
          speed={1.1}
          maxRow={38}
          phase={inView ? 2 : 0}
          tone="dark"
          centerFade
        />
        <div
          className={`reveal relative z-10 flex flex-col items-center px-5 ${inView ? "is-in" : ""}`}
        >
          <p className="text-[21px] tracking-[-0.02em] text-paper">Let’s build yours</p>
          <a
            href="#start"
            className="mt-6 flex items-center gap-4 rounded-full bg-linear-to-b from-paper to-[oklch(0.9_0.004_280)] py-2.5 pr-9 pl-2.5 shadow-[0_20px_60px_-10px_oklch(1_0_0/0.25),inset_0_-3px_6px_oklch(0_0_0/0.08)] transition-transform duration-500 ease-out hover:scale-[1.04]"
          >
            <LogoBadge size={66} />
            <span>
              <span className="flex items-center gap-2 text-[23px] tracking-[-0.03em] text-ink">
                Book a call <CamIcon className="h-4 w-5" />
              </span>
              <span className="mt-0.5 block font-mono text-[12.5px] text-heading">
                One call, a clear next step
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
