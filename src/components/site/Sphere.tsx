import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { TILES, type Tile } from "./tiles";

type Props = {
  cols: number[]; // column angles in degrees (0 = straight ahead)
  radius: number;
  cardW: number;
  cardH: number;
  count: number; // cards per ring
  pFactor: number; // perspective = container width * pFactor
  speed: number; // degrees per second
  maxRow: number; // cull rows beyond this vertical angle
  phase?: 0 | 1 | 2; // 0 hidden, 1 blank shells, 2 content
  tone?: "light" | "dark";
  centerFade?: boolean;
  className?: string;
};

function TileView({ tile }: { tile: Tile }) {
  if (tile.kind === "img") return <img src={tile.src} alt="" loading="lazy" decoding="async" />;
  return (
    <div className={`tile-text h-full w-full tone-${tile.tone}`}>
      <span>{tile.a}</span>
      {tile.b ? <b>{tile.b}</b> : null}
      <i />
    </div>
  );
}

/** Cards placed on the inside of a sphere, viewed from its centre. Each column is a ring that slowly rotates. */
export function Sphere({ cols, radius, cardW, cardH, count, pFactor, speed, maxRow, phase = 2, tone = "light", centerFade = false, className = "" }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const step = 360 / count;

  const items = useMemo(() => {
    const out: { c: number; i: number; tile: Tile; d: number; cd: number }[] = [];
    cols.forEach((_, c) => {
      for (let i = 0; i < count; i++) {
        const tile = TILES[(i * 5 + c * 3) % TILES.length] as Tile;
        out.push({ c, i, tile, d: ((i * 7 + c * 13) % 11) * 0.12, cd: ((c * 5 + i * 3) % 7) * 0.07 });
      }
    });
    return out;
  }, [cols, count]);

  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const size = () => {
      const p = el.clientWidth * pFactor;
      el.style.perspective = `${p}px`;
      st.style.transform = `translateZ(${p}px)`;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let t = 0;
    const hidden: boolean[] = [];
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) t += dt;
      for (let k = 0; k < items.length; k++) {
        const it = items[k];
        const node = cards.current[k];
        if (!it || !node) continue;
        const dir = it.c % 2 === 0 ? 1 : -1;
        const off = t * speed * dir * (0.8 + (it.c % 3) * 0.2) + it.c * 37;
        let a = (it.i * step + off) % 360;
        if (a > 180) a -= 360;
        if (a < -180) a += 360;
        const hide = Math.abs(a) > maxRow;
        if (hide) {
          if (!hidden[k]) {
            node.style.visibility = "hidden";
            hidden[k] = true;
          }
          continue;
        }
        if (hidden[k] !== false) {
          node.style.visibility = "visible";
          hidden[k] = false;
        }
        const col = cols[it.c] ?? 0;
        node.style.transform = `rotateY(${col}deg) rotateX(${a.toFixed(3)}deg) translateZ(${-radius}px)`;
        if (centerFade) {
          const dist = Math.hypot(col / 14, a / 9);
          node.style.setProperty("--co", String(Math.min(1, Math.max(0.12, dist - 0.55))));
        }
      }
      if (visible && !reduce) raf = requestAnimationFrame(frame);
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
  }, [items, cols, radius, pFactor, speed, maxRow, step, centerFade]);

  return (
    <div ref={root} className={`sphere ${className}`} data-phase={phase} data-tone={tone} aria-hidden="true">
      <div ref={stage} className="sphere-stage">
        {items.map((it, k) => (
          <div
            key={k}
            ref={(n) => {
              cards.current[k] = n;
            }}
            className="sphere-card"
            style={{ width: cardW, height: cardH, marginLeft: -cardW / 2, marginTop: -cardH / 2, visibility: "hidden", "--d": `${it.d}s`, "--cd": `${it.cd}s` } as CSSProperties}
          >
            <div className="sphere-tile">
              <TileView tile={it.tile} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
