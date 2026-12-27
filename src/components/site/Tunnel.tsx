import { useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from "react";
import { STRIP_SCREENS } from "./Screens";

/**
 * Hero backdrop: filmstrips of screens on the inside of a big sphere, seen from its back wall, so the
 * strips bow outwards at mid-height. Each strip is its own ring drawn in its own layer (outer strip at
 * the bottom), so the visible seams are the clean outer edges of the strips nearer the page centre.
 * Measurements are taken at a 1323px-wide design and scaled to the real width.
 */
const DESIGN_W = 1323;
const P = 1200; // perspective
const R = 1000; // sphere radius
const BACK = 1000; // how far the eye sits behind the sphere's centre
const ARC = 44; // degrees above/below eye level that can be on screen
const RAD = Math.PI / 180;

type Strip = { side: "l" | "r"; depth: 0 | 1 | 2; out: number; inn: number; n: number; speed: number };
// `out`/`inn` are the strip's edges in degrees from straight ahead; `inn` runs under the next strip.
const STRIPS: Strip[] = [
  { side: "l", depth: 0, out: 62, inn: 37, n: 24, speed: 1.7 },
  { side: "r", depth: 0, out: 62, inn: 41, n: 24, speed: 1.7 },
  { side: "l", depth: 1, out: 49, inn: 36.5, n: 44, speed: 2.1 },
  { side: "r", depth: 1, out: 53.75, inn: 40, n: 44, speed: 2.1 },
  { side: "l", depth: 2, out: 39.85, inn: 32, n: 70, speed: 2.5 },
  { side: "r", depth: 2, out: 43.2, inn: 35.5, n: 70, speed: 2.5 },
];

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

type Item = { lam: number; step: number; speed: number; off: number; i: number };

export function Tunnel({ phase }: { phase: 0 | 1 | 2 }) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const layers = useMemo(() => {
    let k = 0;
    return STRIPS.map((s, si) => {
      const seq = STRIP_SCREENS[s.side][s.depth] ?? [];
      const lam = ((s.out + s.inn) / 2) * (s.side === "l" ? 1 : -1);
      const w = 2 * R * Math.tan(((s.out - s.inn) / 2) * RAD);
      const h = 2 * R * Math.tan(Math.PI / s.n) + 0.8;
      const items = Array.from({ length: s.n }, (_, i) => {
        const Screen = seq[i % seq.length] as () => ReactNode;
        const item: Item = { lam, step: 360 / s.n, speed: s.speed, off: si * 3.7, i };
        return { k: k++, item, Screen, d: ((i * 7 + si * 5) % 13) * 0.11 };
      });
      return { s, w, h, items };
    });
  }, []);
  const flat = useMemo(() => layers.flatMap((l) => l.items), [layers]);

  useEffect(() => {
    const el = root.current;
    const vw = view.current;
    if (!el || !vw) return;
    const size = () => {
      const s = el.clientWidth / DESIGN_W;
      vw.style.height = `${el.clientHeight / s}px`;
      vw.style.transform = `translate(-50%, -50%) scale(${s})`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let t = 0;
    let revealAt = 0;
    const shown: boolean[] = [];

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) t += dt;
      if (phaseRef.current >= 1 && !revealAt) revealAt = now;
      // blank panels roll up from the bottom over ~1s
      const q = reduce ? 1 : revealAt ? Math.min(1, (now - revealAt) / 1100) : 0;
      const roll = (1 - ease(q)) * 22;

      for (const { k, item: it } of flat) {
        const node = cards.current[k];
        if (!node) continue;
        // positive angle = below eye level; strips drift upwards
        let a = (it.i * it.step - t * it.speed + it.off + roll) % 360;
        if (a > 180) a -= 360;
        if (a < -180) a += 360;
        const on = q > 0 && Math.abs(a) <= ARC;
        if (!on) {
          if (shown[k] !== false) {
            node.style.visibility = "hidden";
            shown[k] = false;
          }
          continue;
        }
        if (!shown[k]) {
          node.style.visibility = "visible";
          shown[k] = true;
        }
        const fromBottom = (ARC - a) / (2 * ARC);
        node.style.opacity = Math.min(1, Math.max(0, (q * 1.35 - fromBottom) / 0.35)).toFixed(3);
        node.style.transform = `rotateY(${it.lam}deg) rotateX(${a.toFixed(3)}deg) translateZ(${-R}px)`;
      }
      if (visible && !(reduce && q >= 1)) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver((entries) => {
      const e = entries[0];
      if (!e) return;
      visible = e.isIntersecting;
      if (visible) {
        last = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [flat]);

  return (
    <div ref={root} className="tunnel" data-phase={phase} aria-hidden="true">
      <div ref={view} className="tunnel-view" style={{ width: DESIGN_W }}>
        {layers.map(({ s, w, h, items }, li) => (
          <div key={li} className="tunnel-layer" style={{ perspective: P }}>
            <div className="tunnel-stage" style={{ transform: `translateZ(${P - BACK}px)` }}>
              {items.map(({ k, Screen, d }) => (
                <div
                  key={k}
                  ref={(n) => {
                    cards.current[k] = n;
                  }}
                  className="tunnel-card"
                  data-side={s.side}
                  data-depth={s.depth}
                  style={{ width: w, height: h, left: -w / 2, top: -h / 2, visibility: "hidden" }}
                >
                  <div className="tunnel-tile" style={{ "--d": `${d}s` } as CSSProperties}>
                    <Screen />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
