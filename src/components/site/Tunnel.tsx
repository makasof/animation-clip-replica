import { useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from "react";
import { STRIP_SCREENS } from "./Screens";

/**
 * Hero backdrop: filmstrips of screens on the inside of a big sphere, seen from its back wall, so the
 * strips bow outwards at mid-height. On load the blank strips wipe up from the bottom, then screens fade in;
 * scrolling away keeps the backdrop pinned while it slides towards the centre and fades out from the bottom. Each strip is its own ring drawn in its own layer (outer strip at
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
  // furthest strips sit off-screen until the page scrolls and both sides slide inwards
  { side: "l", depth: 0, out: 84, inn: 58, n: 24, speed: 11.5 },
  { side: "r", depth: 0, out: 84, inn: 58, n: 24, speed: 11.5 },
  { side: "l", depth: 0, out: 62, inn: 37, n: 24, speed: 9.9 },
  { side: "r", depth: 0, out: 62, inn: 41, n: 24, speed: 9.9 },
  { side: "l", depth: 1, out: 49, inn: 36.5, n: 44, speed: 7.6 },
  { side: "r", depth: 1, out: 53.75, inn: 40, n: 44, speed: 7.6 },
  { side: "l", depth: 2, out: 39.85, inn: 32, n: 70, speed: 5.5 },
  { side: "r", depth: 2, out: 43.2, inn: 35.5, n: 70, speed: 5.5 },
];

const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const WIPE_MS = 700;
const WIPE_DELAY = [0, 0, 0, 50, 130, 90, 210, 170]; // ms, per strip

type Item = { lam: number; step: number; speed: number; off: number; i: number };

export function Tunnel({ phase }: { phase: 0 | 1 | 2 }) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const layerEls = useRef<(HTMLDivElement | null)[]>([]);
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
        return { k: k++, item, Screen, d: ((i * 7 + si * 5) % 13) * 0.2 };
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
    let lastSp = -1;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) t += dt;
      if (phaseRef.current >= 1 && !revealAt) revealAt = now;
      const since = revealAt ? now - revealAt : -1;
      const q = reduce ? 1 : since < 0 ? 0 : Math.min(1, since / (WIPE_MS + 210));
      const roll = (1 - ease(q)) * 12;

      // blank strips wipe up from the bottom, each with a slightly tilted top edge
      layerEls.current.forEach((layer, li) => {
        if (!layer) return;
        const w = reduce ? 1 : since < 0 ? 0 : Math.min(1, Math.max(0, (since - (WIPE_DELAY[li] ?? 0)) / WIPE_MS));
        if (w >= 1) {
          if (layer.style.clipPath !== "none") layer.style.clipPath = "none";
          return;
        }
        const y = (1 - ease(w)) * 106;
        const tilt = li % 2 ? 3 : -3;
        layer.style.clipPath = `polygon(0 ${y + tilt}%, 100% ${y - tilt}%, 100% 100%, 0 100%)`;
      });

      // Scrolling away: the backdrop stays pinned to the screen while the page moves, the hero's bottom edge
      // fades it out as it rises, and each side slides towards the centre and grows a little.
      const gone = reduce ? 0 : Math.max(0, -(el.parentElement ?? el).getBoundingClientRect().top);
      const sp = Math.min(1, gone / Math.max(1, el.clientHeight));
      if (sp !== lastSp) {
        lastSp = sp;
        el.style.setProperty("--m1", `${14.5 + 14 * sp}%`);
        el.style.setProperty("--m2", `${19 + 16 * sp}%`);
        el.style.setProperty("--f2", `${100 - 100 * sp + 20 * (1 - Math.min(1, sp / 0.08))}%`);
        el.style.transform = `translate3d(0, ${gone.toFixed(1)}px, 0)`;
        const shift = (gone / (el.clientWidth / DESIGN_W)) * 0.36;
        layerEls.current.forEach((layer, li) => {
          if (!layer) return;
          const dir = li % 2 ? -1 : 1; // even layers are the left side
          layer.style.transformOrigin = `${dir > 0 ? 12 : 88}% 50%`;
          layer.style.transform = `translateX(${(dir * shift).toFixed(1)}px) scale(${(1 + 0.3 * sp).toFixed(4)})`;
        });
      }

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
          <div
            key={li}
            ref={(n) => {
              layerEls.current[li] = n;
            }}
            className="tunnel-layer"
            style={{ perspective: P, clipPath: "polygon(0 110%, 100% 110%, 100% 111%, 0 111%)" }}
          >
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
