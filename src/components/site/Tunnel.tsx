import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { TILES, type Tile } from "./tiles";
import { TileView } from "./TileView";

/**
 * Hero backdrop: filmstrips of screens on the inside of a big sphere, seen from its back wall, so the
 * strips bow outwards at mid-height and thin out towards the centre of the page.
 * Measurements are taken at a 1323px-wide design and scaled to the real width.
 */
const DESIGN_W = 1323;
const P = 1200; // perspective
const R = 1000; // sphere radius
const BACK = 1000; // how far the eye sits behind the sphere's centre
const COL_STEP = 11; // degrees between strips
const COLS = [35.5, 46.5, 57.5]; // strip centres either side of straight ahead
const N = 40; // screens per strip (full ring)
const STEP = 360 / N;
const CARD_W = 2 * R * Math.tan((COL_STEP / 2) * (Math.PI / 180)) + 34;
const CARD_H = 2 * R * Math.tan(Math.PI / N) + 1;
const ARC = 44; // degrees above/below eye level that can be on screen
const SPEED = [2.5, 2.1, 1.7]; // degrees per second, inner strip to outer strip

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function Tunnel({ phase }: { phase: 0 | 1 | 2 }) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const items = useMemo(() => {
    const out: { col: number; lam: number; i: number; tile: Tile; d: number }[] = [];
    [-1, 1].forEach((side, s) => {
      COLS.forEach((c, col) => {
        for (let i = 0; i < N; i++) {
          const tile = TILES[(i * 5 + col * 4 + s * 7 + (i === N - 1 ? 6 : 0)) % TILES.length] as Tile;
          out.push({ col, lam: side * c, i, tile, d: ((i * 7 + col * 5 + s * 3) % 13) * 0.11 });
        }
      });
    });
    return out;
  }, []);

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

      for (let k = 0; k < items.length; k++) {
        const it = items[k];
        const node = cards.current[k];
        if (!it || !node) continue;
        // positive angle = below eye level; strips drift upwards
        let a = (it.i * STEP - t * (SPEED[it.col] ?? 2) + it.col * 3.7 + roll) % 360;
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
  }, [items]);

  return (
    <div ref={root} className="tunnel" data-phase={phase} aria-hidden="true">
      <div ref={view} className="tunnel-view" style={{ width: DESIGN_W, perspective: P }}>
        <div className="tunnel-stage" style={{ transform: `translateZ(${P - BACK}px)` }}>
          {items.map((it, k) => (
            <div
              key={k}
              ref={(n) => {
                cards.current[k] = n;
              }}
              className="tunnel-card"
              data-side={it.lam > 0 ? "l" : "r"}
              style={{ width: CARD_W, height: CARD_H, left: -CARD_W / 2, top: -CARD_H / 2, visibility: "hidden" }}
            >
              <div className="tunnel-tile" style={{ "--d": `${it.d}s` } as CSSProperties}>
                <TileView tile={it.tile} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
