/**
 * Daybreak: maps whole-page scroll progress (0..1) to a time of day for /optimism.
 * Night → dawn → noon → golden hour → dusk.
 */

/** A chapter as the HUD and chapters sheet know it. */
export type DaybreakChapterRef = { id: string; title: string; number?: number };

type Stop = { t: number; top: string; bot: string; far: string; mid: string; near: string };

const STOPS: Stop[] = [
  { t: 0.0, top: "#0d0b2b", bot: "#2a2360", far: "#2a2560", mid: "#1f1b4c", near: "#15123a" },
  { t: 0.12, top: "#1b1a4e", bot: "#5e4690", far: "#3b3375", mid: "#2b2560", near: "#1c1847" },
  { t: 0.22, top: "#5462b0", bot: "#f7a88c", far: "#8f7fb0", mid: "#5d6f8f", near: "#3c5a5a" },
  { t: 0.34, top: "#8cc6ec", bot: "#ffe0a8", far: "#a7d3b4", mid: "#6fb58a", near: "#3f9468" },
  { t: 0.55, top: "#62b2ec", bot: "#e2f4fc", far: "#a9dcb8", mid: "#6cc08e", near: "#3a9a68" },
  { t: 0.76, top: "#86c9ef", bot: "#fff0cf", far: "#b6d9a8", mid: "#7dbb83", near: "#4b9a62" },
  { t: 0.88, top: "#f39a68", bot: "#ffd88a", far: "#d39a7a", mid: "#a9785e", near: "#6f5248" },
  { t: 0.95, top: "#3d2c70", bot: "#ee8a78", far: "#6a4a7a", mid: "#4a3466", near: "#2e2350" },
  { t: 1.0, top: "#14123a", bot: "#43357a", far: "#2f2860", mid: "#221d4e", near: "#17143c" },
];

export type Daybreak = {
  top: string;
  bot: string;
  far: string;
  mid: string;
  near: string;
  /** Sun centre, in % of viewport width / height measured from the bottom. */
  sunX: number;
  sunY: number;
  /** Sun diameter in vmin. */
  sunSize: number;
  sunColor: string;
  stars: number;
  clouds: number;
  /** Whether text on this sky should be dark ("light" sky) or light ("dark" sky). */
  tone: "light" | "dark";
};

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

function hexToRgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex([r, g, b]: [number, number, number]) {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
}

export function mixHex(a: string, b: string, k: number) {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex([ca[0] + (cb[0] - ca[0]) * k, ca[1] + (cb[1] - ca[1]) * k, ca[2] + (cb[2] - ca[2]) * k]);
}

function brightness(hex: string) {
  const [r, g, b] = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

export function daybreakAt(progress: number): Daybreak {
  const t = clamp01(progress);
  let i = 0;
  while (i < STOPS.length - 2 && t > STOPS[i + 1]!.t) i += 1;
  const a = STOPS[i]!;
  const b = STOPS[i + 1]!;
  const k = clamp01((t - a.t) / (b.t - a.t));

  const top = mixHex(a.top, b.top, k);
  const bot = mixHex(a.bot, b.bot, k);

  const s = clamp01((t - 0.15) / 0.78);
  const height = Math.sin(Math.PI * s);

  return {
    top,
    bot,
    far: mixHex(a.far, b.far, k),
    mid: mixHex(a.mid, b.mid, k),
    near: mixHex(a.near, b.near, k),
    sunX: 12 + 76 * s,
    sunY: -12 + height * 90,
    sunSize: 11 + (1 - height) * 11,
    sunColor: mixHex("#ff7a45", "#ffd34d", height),
    stars: Math.max(1 - clamp01((t - 0.1) / 0.12), clamp01((t - 0.93) / 0.06)),
    clouds: clamp01((t - 0.25) / 0.1) * (1 - clamp01((t - 0.86) / 0.08)),
    tone: brightness(mixHex(top, bot, 0.5)) > 0.6 ? "light" : "dark",
  };
}

/** "05:42 am" style clock for a point in the page's day. */
export function clockLabel(progress: number, startMinutes: number, lengthMinutes: number) {
  const total = Math.floor(startMinutes + clamp01(progress) * lengthMinutes) % (24 * 60);
  const h24 = Math.floor(total / 60);
  const m = total % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h24 < 12 ? "am" : "pm"}`;
}
