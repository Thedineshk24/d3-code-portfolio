export type IdeThemeId =
  | "synthwave84"
  | "obsidian"
  | "tokyo-night"
  | "dracula"
  | "monokai-pro"
  | "daylight";

export interface IdeThemeDefinition {
  readonly id: IdeThemeId;
  readonly label: string;
  readonly polarity: "dark" | "light";
  readonly swatches: readonly [string, string, string];
  readonly canvas: {
    readonly dot: string;
    readonly dotActive: string;
    readonly trace: string;
    readonly traceActive: string;
    readonly pulse: string;
    readonly pulseCore: string;
    readonly coreFill: string;
    readonly coreStroke: string;
    readonly nodeFill: string;
    readonly nodeFillActive: string;
    readonly nodeStroke: string;
    readonly nodeStrokeActive: string;
    readonly text: string;
    readonly textMuted: string;
  };
}

export const DEFAULT_DARK_THEME: IdeThemeId = "synthwave84";

export const IDE_THEMES: readonly IdeThemeDefinition[] = [
  {
    id: "synthwave84",
    label: "Synthwave '84",
    polarity: "dark",
    swatches: ["#171226", "#ff7edb", "#36f9f6"],
    canvas: {
      dot: "rgba(54, 249, 246, 0.14)",
      dotActive: "rgba(255, 126, 219, 0.68)",
      trace: "rgba(184, 176, 216, 0.22)",
      traceActive: "rgba(54, 249, 246, 0.85)",
      pulse: "#36f9f6",
      pulseCore: "#ff7edb",
      coreFill: "#2a1b44",
      coreStroke: "#ff7edb",
      nodeFill: "#1b1630",
      nodeFillActive: "#282047",
      nodeStroke: "rgba(255, 126, 219, 0.28)",
      nodeStrokeActive: "#36f9f6",
      text: "#f5f2ff",
      textMuted: "#bdb4dc",
    },
  },
  {
    id: "obsidian",
    label: "Obsidian Slate",
    polarity: "dark",
    swatches: ["#0d0f14", "#60a5fa", "#34d399"],
    canvas: {
      dot: "rgba(148, 163, 184, 0.16)",
      dotActive: "rgba(96, 165, 250, 0.68)",
      trace: "rgba(148, 163, 184, 0.2)",
      traceActive: "rgba(96, 165, 250, 0.85)",
      pulse: "#34d399",
      pulseCore: "#60a5fa",
      coreFill: "#141d2e",
      coreStroke: "#60a5fa",
      nodeFill: "#14171f",
      nodeFillActive: "#1b2230",
      nodeStroke: "rgba(255, 255, 255, 0.16)",
      nodeStrokeActive: "#60a5fa",
      text: "#f1f5f9",
      textMuted: "#94a3b8",
    },
  },
  {
    id: "tokyo-night",
    label: "Tokyo Night",
    polarity: "dark",
    swatches: ["#1a1b26", "#7aa2f7", "#7dcfff"],
    canvas: {
      dot: "rgba(125, 207, 255, 0.14)",
      dotActive: "rgba(122, 162, 247, 0.68)",
      trace: "rgba(169, 177, 214, 0.22)",
      traceActive: "rgba(125, 207, 255, 0.85)",
      pulse: "#7dcfff",
      pulseCore: "#bb9af7",
      coreFill: "#24283b",
      coreStroke: "#7aa2f7",
      nodeFill: "#1f2335",
      nodeFillActive: "#292e42",
      nodeStroke: "rgba(122, 162, 247, 0.28)",
      nodeStrokeActive: "#7dcfff",
      text: "#c0caf5",
      textMuted: "#9aa5ce",
    },
  },
  {
    id: "dracula",
    label: "Dracula",
    polarity: "dark",
    swatches: ["#282a36", "#bd93f9", "#ff79c6"],
    canvas: {
      dot: "rgba(189, 147, 249, 0.16)",
      dotActive: "rgba(255, 121, 198, 0.65)",
      trace: "rgba(248, 248, 242, 0.18)",
      traceActive: "rgba(139, 233, 253, 0.85)",
      pulse: "#8be9fd",
      pulseCore: "#ff79c6",
      coreFill: "#343746",
      coreStroke: "#bd93f9",
      nodeFill: "#282a36",
      nodeFillActive: "#383b4d",
      nodeStroke: "rgba(189, 147, 249, 0.3)",
      nodeStrokeActive: "#8be9fd",
      text: "#f8f8f2",
      textMuted: "#bfc5e0",
    },
  },
  {
    id: "monokai-pro",
    label: "Monokai Pro",
    polarity: "dark",
    swatches: ["#2d2a2e", "#ff6188", "#ffd866"],
    canvas: {
      dot: "rgba(255, 216, 102, 0.14)",
      dotActive: "rgba(255, 97, 136, 0.65)",
      trace: "rgba(252, 252, 250, 0.18)",
      traceActive: "rgba(120, 220, 232, 0.85)",
      pulse: "#78dce8",
      pulseCore: "#ffd866",
      coreFill: "#3a353c",
      coreStroke: "#ffd866",
      nodeFill: "#2d2a2e",
      nodeFillActive: "#3e3a40",
      nodeStroke: "rgba(255, 216, 102, 0.28)",
      nodeStrokeActive: "#ff6188",
      text: "#fcfcfa",
      textMuted: "#c1c0c0",
    },
  },
  {
    id: "daylight",
    label: "Daylight",
    polarity: "light",
    swatches: ["#f6f3fc", "#b81d8f", "#0891b2"],
    canvas: {
      dot: "rgba(91, 58, 160, 0.14)",
      dotActive: "rgba(184, 29, 143, 0.52)",
      trace: "rgba(80, 70, 114, 0.2)",
      traceActive: "rgba(8, 145, 178, 0.78)",
      pulse: "#0891b2",
      pulseCore: "#b81d8f",
      coreFill: "#fdf2fa",
      coreStroke: "#b81d8f",
      nodeFill: "#ffffff",
      nodeFillActive: "#effafc",
      nodeStroke: "rgba(91, 58, 160, 0.22)",
      nodeStrokeActive: "#0891b2",
      text: "#1b1430",
      textMuted: "#504672",
    },
  },
];

export function isIdeThemeId(value: string | null | undefined): value is IdeThemeId {
  return IDE_THEMES.some((theme) => theme.id === value);
}

export function getIdeTheme(id: string | null | undefined): IdeThemeDefinition {
  return IDE_THEMES.find((theme) => theme.id === id) ?? IDE_THEMES[0]!;
}
