import type { StaticImageData } from "next/image";

import benchPhoto from "@/assets/stills/bench.webp";
import bridgePhoto from "@/assets/stills/bridge.webp";
import lakePhoto from "@/assets/stills/lake.webp";
import lettersPhoto from "@/assets/stills/letters.webp";
import nightPhoto from "@/assets/stills/night.webp";
import riverPhoto from "@/assets/stills/river.webp";
import roomPhoto from "@/assets/stills/room.webp";

export type StillShape = "landscape" | "portrait";

export type Still = {
  id: string;
  src: StaticImageData;
  alt: string;
  /** Fraunces beat. Omit when the line would restate the picture. */
  caption?: string;
  /** Mono place line. Omit when that place is already printed in the photo. */
  label?: string;
  shape: StillShape;
  focus: { wide: string; tall: string };
  /** Opening river frame only. Mapped to next/image `preload` (priority is deprecated in Next 16). */
  priority?: boolean;
};

/** Aspect ratio of the positioned box around a `fill` image. Keeps reduced-motion stacks from collapsing. */
export function stillAspectRatio(shape: StillShape): "3 / 2" | "3 / 4" {
  return shape === "portrait" ? "3 / 4" : "3 / 2";
}

export const stills = {
  room: {
    id: "room",
    src: roomPhoto,
    alt: "Dinesh standing in front of a pink event board, holding a small rainbow star, with large white letters and yellow brackets in the foreground.",
    caption: "in the room, not the thread.",
    shape: "landscape",
    focus: { wide: "center 40%", tall: "center 35%" },
  },
  letters: {
    id: "letters",
    src: lettersPhoto,
    alt: "Dinesh standing behind large white three-dimensional letters on a red carpet, in front of a cobalt wall and a geometric bird.",
    caption: "where the claim is physical.",
    shape: "portrait",
    focus: { wide: "center 32%", tall: "center 42%" },
  },
  tickets: {
    id: "tickets",
    src: bridgePhoto,
    alt: "Dinesh standing on a rock beside a shallow mountain stream, one hand in his pocket, with a wooden railing and a green hillside behind him.",
    caption: "between tickets",
    shape: "portrait",
    focus: { wide: "28% 40%", tall: "center 48%" },
  },
  quiet: {
    id: "quiet",
    src: lakePhoto,
    alt: "Dinesh crouching on a grassy bank beside a clear high lake, with bare brown mountains across the water.",
    caption: "the quiet part",
    shape: "portrait",
    focus: { wide: "center 78%", tall: "center 68%" },
  },
  river: {
    id: "river",
    src: riverPhoto,
    alt: "Dinesh sitting on a boulder at the edge of a fast, pale river, with a pine-covered mountain behind him.",
    caption: "before the argument.",
    shape: "portrait",
    focus: { wide: "center 76%", tall: "center 64%" },
    priority: true,
  },
  compound: {
    id: "compound",
    src: bridgePhoto,
    alt: "Dinesh standing on a rock beside a shallow mountain stream, one hand in his pocket, with a wooden railing and a green hillside behind him.",
    caption: "365 of these.",
    shape: "portrait",
    focus: { wide: "30% 42%", tall: "center 50%" },
  },
  bench: {
    id: "bench",
    src: benchPhoto,
    alt: "Dinesh sitting on a red bench with yellow legs, hands clasped, with brown mountains, prayer flags, and a painted wall behind him.",
    caption: "stay long enough.",
    shape: "portrait",
    focus: { wide: "center 62%", tall: "center 55%" },
  },
  night: {
    id: "night",
    src: nightPhoto,
    alt: "A wet lane at night between small shops, one stall glowing red, with a snow-covered peak under a dark blue sky.",
    caption: "same time tomorrow.",
    shape: "portrait",
    focus: { wide: "center 62%", tall: "center 50%" },
  },
} satisfies Record<string, Still>;

export type StillId = keyof typeof stills;
