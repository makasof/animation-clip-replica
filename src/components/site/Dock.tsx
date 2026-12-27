import { useRef, useState, type RefObject } from "react";
import { Link } from "@tanstack/react-router";
import { CamIcon, LogoGlyph } from "./Logo";
import { useScrollFrame } from "./hooks";

type Active = "work" | "process" | null;

function Shapes({ ghost, active, glyph }: { ghost: boolean; active: Active; glyph?: RefObject<HTMLSpanElement | null> }) {
  const item = (on: boolean) =>
    `rounded-full px-3 py-1.5 text-[14px] transition-colors duration-300 ${on ? "bg-paper/12 text-paper" : "text-paper/60 hover:text-paper"}`;
  const inner = ghost ? "invisible" : "";
  return (
    <>
      <div className="flex h-[52px] w-[52px] items-center justify-center">
        <a href="#top" aria-label="Back to top" className={`flex h-full w-full items-center justify-center text-paper ${inner}`} tabIndex={ghost ? -1 : 0}>
          <span ref={glyph ?? null} className="inline-flex transition-transform duration-500 ease-out">
            <LogoGlyph className="h-7 w-7" />
          </span>
        </a>
      </div>
      <div className="flex items-center p-[6px]">
        <div className={`flex h-10 items-center gap-0.5 rounded-full bg-dock px-1.5 shadow-[inset_0_1px_0_oklch(1_0_0/0.12)] ${inner}`}>
          <a href="#work" className={item(active === "work")} tabIndex={ghost ? -1 : 0}>
            Work
          </a>
          <span className="h-3.5 w-px bg-paper/15" />
          <a href="#process" className={item(active === "process")} tabIndex={ghost ? -1 : 0}>
            Process
          </a>
          <span className="h-3.5 w-px bg-paper/15" />
          <Link to="/blog" className={item(false)} tabIndex={ghost ? -1 : 0}>
            Blog
          </Link>
        </div>
      </div>
      <div className="flex items-center p-[6px]">
        <a
          href="#start"
          tabIndex={ghost ? -1 : 0}
          className={`flex h-10 items-center gap-2.5 rounded-full bg-dock px-5 text-[14px] font-medium text-paper shadow-[inset_0_0_0_1.5px_oklch(1_0_0/0.2)] transition-transform duration-300 hover:scale-[1.04] ${inner}`}
        >
          <CamIcon className="h-3 w-4" />
          Book a call
        </a>
      </div>
    </>
  );
}

export function Dock() {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState<Active>(null);
  const glyph = useRef<HTMLSpanElement | null>(null);

  useScrollFrame(() => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const end = document.getElementById("finale");
    const endTop = end ? end.getBoundingClientRect().top : Infinity;
    setShow(y > vh * 0.75 && endTop > vh * 0.55);
    const mid = vh * 0.6;
    const inside = (id: string) => {
      const r = document.getElementById(id)?.getBoundingClientRect();
      return !!r && r.top < mid && r.bottom > mid;
    };
    setActive(inside("work") ? "work" : inside("process") ? "process" : null);
    // the mark turns a notch for every stretch of page scrolled
    const g = glyph.current;
    if (g) g.style.transform = `rotate(${Math.round(y / 260) * 45}deg)`;
  });

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" />
        </filter>
      </svg>
      <nav className="dock dock-shadow" data-show={show} aria-label="Main">
        <div className="dock-goo" aria-hidden="true">
          <Shapes ghost active={active} />
        </div>
        <div className="dock-row">
          <Shapes ghost={false} active={active} glyph={glyph} />
        </div>
      </nav>
    </>
  );
}
