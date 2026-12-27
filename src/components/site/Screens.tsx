import type { CSSProperties, ReactNode } from "react";
import { IMG } from "./tiles";

/** Miniature product screens for the hero filmstrips. Positions are % of the tile, type sizes are cqw. */
const b = (l: number, t: number, w: number, h: number) => ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }) as CSSProperties;

function T({ x, y, s, w = 400, c = "", children }: { x: number; y: number; s: number; w?: number; c?: string; children: ReactNode }) {
  return (
    <span className={c} style={{ left: `${x}%`, top: `${y}%`, fontSize: `${s}cqw`, fontWeight: w }}>
      {children}
    </span>
  );
}
const Bars = ({ x, y, w, n = 3, gap = 5 }: { x: number; y: number; w: number; n?: number; gap?: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <i key={i} className="s-bar" style={b(x, y + i * gap, w - (i % 3) * w * 0.14, 1.9)} />
    ))}
  </>
);
const Img = ({ src, box, r = false }: { src: string; box: CSSProperties; r?: boolean }) => (
  <img src={src} alt="" loading="lazy" decoding="async" className={r ? "s-round" : ""} style={box} />
);

const Dashboard = () => (
  <div className="scr scr-soft">
    <i className="s-bar" style={b(4, 3.5, 14, 2)} />
    <i className="s-card" style={b(-14, 9, 50, 60)} />
    <T x={2} y={20} s={7}>Movement</T>
    <Bars x={2} y={34} w={28} n={1} />
    <T x={2} y={52} s={6} w={600}>8,275</T>
    <i className="s-card" style={b(41, 15, 72, 62)} />
    <T x={47} y={23} s={7}>Nutrition</T>
    <Bars x={47} y={36} w={36} n={1} />
    <i className="s-card" style={b(52, 50, 44, 40)} />
    <i className="s-bar s-green" style={b(56, 61, 26, 3)} />
    <i className="s-bar s-blue" style={b(56, 73, 18, 3)} />
  </div>
);
const Export = () => (
  <div className="scr">
    <i className="s-card" style={b(-22, 6, 46, 82)} />
    <i className="s-soft" style={b(-16, 24, 32, 56)} />
    <i className="s-forest" style={b(-12, 42, 22, 22)} />
    <T x={5} y={28} s={3.4} w={700} c="s-link">▶ Play</T>
    <i className="s-card" style={b(31, 6, 82, 82)} />
    <T x={37} y={13} s={5} w={700}>Export</T>
    <Bars x={37} y={24} w={52} n={2} />
    <i className="s-soft" style={b(35, 38, 72, 44)} />
    {[0, 1, 2].map((i) => (
      <i key={i} className="s-field" style={b(41, 44 + i * 9, 46, 6)} />
    ))}
    <i className="s-ink" style={b(41, 73, 62, 6.5)} />
    <i className="s-blue s-left" style={b(41, 73, 14, 6.5)} />
  </div>
);
const Chips = () => (
  <div className="scr">
    {(["Claude", "OpenTeam", "Gemini"] as const).map((n, i) => (
      <i key={n} className="s-card" style={b(-3 + i * 34, 8, 30, 15)} />
    ))}
    <i className="s-bar s-orange" style={b(1, 13, 5, 5)} />
    <T x={8} y={12.5} s={3.6} w={700}>Claude</T>
    <T x={36} y={12.5} s={3.6} w={700}>OpenTeam</T>
    <i className="s-bar s-blue" style={b(68, 13, 5, 5)} />
    <T x={75} y={12.5} s={3.6} w={700}>Gemini</T>
    <i className="s-soft" style={b(-3, 31, 50, 11)} />
    <T x={1} y={34} s={3.1} c="s-mono">a3bf claude-sonnet</T>
    <i className="s-rule" style={b(0, 54, 100, 0.5)} />
    <T x={0} y={68} s={5.2} c="s-dim">s and</T>
    <T x={42} y={68} s={5.2} c="s-dim">↓ Download every screen</T>
  </div>
);
const Statement = () => (
  <div className="scr">
    <T x={-34} y={12} s={17} w={700}>Screens, not</T>
    <T x={-12} y={39} s={17} w={700}>alone.</T>
    <i className="s-card" style={b(-12, 74, 54, 40)} />
    <i className="s-card" style={b(56, 74, 54, 40)} />
    <T x={64} y={81} s={5.6} w={600}>Prototype</T>
    <Bars x={64} y={92} w={32} n={1} />
  </div>
);
const Pricing = () => (
  <div className="scr scr-fog">
    <Bars x={8} y={5} w={44} n={2} gap={4.5} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <i key={i} className="s-bar s-green" style={b(8, 19 + i * 7, 2.4, 3)} />
    ))}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <i key={i} className="s-bar s-dark" style={b(13, 19.5 + i * 7, 24 + ((i * 7) % 11), 1.9)} />
    ))}
    <T x={8} y={63} s={5.4} w={600}>$299</T>
    <i className="s-pill" style={b(8, 78, 24, 11)} />
    <i className="s-ink" style={b(29, 78, 36, 11)} />
    <i className="s-phone scr-sky" style={b(72, 4, 17, 38)} />
    <i className="s-phone s-slate" style={b(72, 47, 17, 38)} />
  </div>
);
const Split = () => (
  <div className="scr scr-fog">
    <Img src={IMG.w2} box={b(0, 0, 42, 100)} />
    <T x={50} y={22} s={6.2}>A conversation that</T>
    <T x={50} y={31} s={6.2}>starts with you.</T>
    <Bars x={50} y={46} w={40} n={2} />
  </div>
);
const Photo = ({ src }: { src: string }) => (
  <div className="scr">
    <Img src={src} box={b(0, 0, 100, 100)} />
    <i className="s-glass" style={b(52, 58, 44, 46)} />
    <i className="s-ring" style={b(62, 74, 22, 30)} />
  </div>
);
const Copy = () => (
  <div className="scr">
    <Bars x={8} y={7} w={52} n={1} />
    <T x={8} y={17} s={5} w={700}>The best apps solve it.</T>
    <Bars x={8} y={28} w={78} />
    <T x={8} y={49} s={5} w={700}>Agent designs it, live.</T>
    <Bars x={8} y={60} w={80} />
    <T x={8} y={84} s={4.4} w={600}>Work together, then hand it off.</T>
  </div>
);
const Secure = () => (
  <div className="scr scr-mint">
    <T x={8} y={18} s={13.5}>Secure &amp; reliable</T>
    <T x={8} y={42} s={13.5} w={800}>by design.</T>
    <i className="s-rule" style={b(0, 80, 100, 0.5)} />
  </div>
);
const Small = () => (
  <div className="scr scr-ice">
    <T x={8} y={20} s={11} w={600}>Small steps.</T>
    <T x={8} y={45} s={3.6} c="s-dim">Choose the kind of support you need</T>
    <i className="s-block" style={b(0, 68, 100, 32)} />
  </div>
);
const Sky = () => (
  <div className="scr scr-sky">
    <T x={-4} y={3} s={11}>in your mind.</T>
    <Bars x={6} y={25} w={42} n={2} />
    <i className="s-pill" style={b(6, 41, 30, 11)} />
    <Img src={IMG.w1} box={b(8, 72, 36, 42)} r />
    <i className="s-card" style={b(8, 92, 42, 12)} />
  </div>
);
const Progress = () => (
  <div className="scr scr-fog">
    <i className="s-bar s-slate" style={b(-2, 16, 34, 10)} />
    <i className="s-pill" style={b(4, 58, 10, 6)} />
    <T x={4} y={72} s={9.6}>Real progress.</T>
  </div>
);
const Tablet = () => (
  <div className="scr">
    <Img src={IMG.kiosk} box={b(0, 0, 100, 100)} />
    <i className="s-heat" style={b(32, 0, 68, 3.5)} />
  </div>
);
const Agent = () => (
  <div className="scr scr-dots">
    {[0, 1, 2].map((i) => (
      <i key={i} className={`s-card s-out${i}`} style={b(16 + i * 24, -16, 17, 34)} />
    ))}
    <i className="s-bar s-forest" style={b(42, 12, 13, 3)} />
    <T x={12} y={27} s={3.6} w={700}>Agent in comments</T>
    <Bars x={12} y={34} w={58} n={1} />
    <i className="s-soft" style={b(9, 43, 82, 62)} />
    <i className="s-card" style={b(15, 50, 22, 46)} />
    <i className="s-ink" style={b(18, 57, 16, 4)} />
    <i className="s-forest" style={b(18, 65, 16, 18)} />
    <i className="s-card" style={b(44, 54, 44, 20)} />
    <i className="s-bar s-orange" style={b(47, 58, 3.4, 4.5)} />
    <Bars x={53} y={59} w={30} n={2} gap={5.5} />
  </div>
);

/** What each filmstrip cycles through, outer strip first. */
export const STRIP_SCREENS: { l: (() => ReactNode)[][]; r: (() => ReactNode)[][] } = {
  l: [
    [Dashboard, Export, Chips, Statement],
    [Pricing, Split, () => <Photo src={IMG.w2} />, Copy],
    [Sky, Pricing, Tablet, Secure, Split],
  ],
  r: [
    [Secure, Copy, () => <Photo src={IMG.w1} />, Small],
    [Sky, Progress, Tablet, Agent],
    [Tablet, Secure, Agent, Sky, Progress],
  ],
};
