import { loadFont } from "@remotion/fonts";
import { staticFile, Easing } from "remotion";

loadFont("Inter", [
  { url: staticFile("fonts/inter-400.woff2"), format: "woff2", weight: "400" },
  { url: staticFile("fonts/inter-500.woff2"), format: "woff2", weight: "500" },
  { url: staticFile("fonts/inter-600.woff2"), format: "woff2", weight: "600" },
]).catch(() => undefined);

export const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';

// Studio design system (docs/DESIGN.md) — dark product-launch register.
export const GROUND = "#0a0a0f";
export const SURFACE = "#13131b";
export const SURFACE2 = "#1a1a24";
export const EDGE = "rgba(255,255,255,0.09)";
export const EDGE_SOFT = "rgba(255,255,255,0.06)";
export const TEXT = "#f4f4f6";
export const BODY = "#c9c9d2";
export const MUTED = "#9c9ca8";
export const FAINT = "#5d5d6b";
export const ACCENT = "#7c3aed";
export const ACCENT_BRIGHT = "#a78bfa";
export const ACCENT_SOFT = "rgba(124,58,237,0.16)";
export const GREEN = "#34d399";
export const GREEN_SOFT = "rgba(52,211,153,0.14)";

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const FPS = 30;

export const CARD_SHADOW = "0 30px 80px rgba(0,0,0,0.55), 0 4px 18px rgba(0,0,0,0.4)";
export const TNUM = { fontFeatureSettings: '"tnum" 1' } as const;
