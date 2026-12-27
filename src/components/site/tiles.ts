import w1 from "@/assets/wellness-1.jpg.asset.json";
import w2 from "@/assets/wellness-2.jpg.asset.json";
import kiosk from "@/assets/kiosk.jpg.asset.json";
import venue from "@/assets/venue.jpg.asset.json";

export const IMG = { w1: w1.url, w2: w2.url, kiosk: kiosk.url, venue: venue.url };

export type Tile =
  | { kind: "img"; src: string }
  | { kind: "text"; tone: "dark" | "ink" | "light" | "paper" | "sky" | "rainbow"; a: string; b?: string };

export const TILES: Tile[] = [
  { kind: "text", tone: "sky", a: "Feel better in your body.", b: "Clearer in your mind." },
  { kind: "img", src: IMG.w1 },
  { kind: "text", tone: "dark", a: "Order and pay with a", b: "single tap." },
  { kind: "text", tone: "light", a: "Secure & reliable", b: "by design." },
  { kind: "img", src: IMG.kiosk },
  { kind: "text", tone: "paper", a: "Support that meets you", b: "where you are." },
  { kind: "text", tone: "rainbow", a: "Pay in seconds", b: "serve more" },
  { kind: "img", src: IMG.w2 },
  { kind: "text", tone: "ink", a: "Next-gen ordering technology for", b: "faster service" },
  { kind: "text", tone: "paper", a: "From a great screen", b: "to your screen." },
  { kind: "img", src: IMG.venue },
  { kind: "text", tone: "dark", a: "Offline mode", b: "built in." },
  { kind: "text", tone: "light", a: "Built for every kind of", b: "venue" },
];
