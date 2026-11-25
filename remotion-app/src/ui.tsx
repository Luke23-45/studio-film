// Console replica kit (v3) — a faithful rebuild of the real Agent Studio
// console's visual language, taken from first-hand captures of the running
// product (2026-11-22 capture set): near-black blue-grey surfaces, hairline
// borders, one blue accent, Inter, dense calm rows. Screens built from this
// kit are representations of the real interface, animated — the route
// Wix Studio / ElevenLabs use for launch films.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { SANS } from "./theme";

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const BG = "#0a0c10";
export const RAIL = "#0c0f15";
export const CARD = "#12151d";
export const CARD2 = "#171b25";
export const BORDER = "#212633";
export const BORDER_SOFT = "#171c26";
export const TEXT = "#eceef1";
export const BODY = "#c6ccd6";
export const MUTED = "#8b93a1";
export const FAINT = "#5f6773";
export const BLUE = "#2f9bff";
export const BLUE_BTN = "#1e8fff";
export const GREEN = "#35c26e";
export const AMBER = "#e5a13c";
export const RED = "#e5534b";

export const prog = (frame: number, a: number, b: number) =>
  interpolate(frame, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
export const lin = (frame: number, a: number, b: number) =>
  interpolate(frame, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const typed = (text: string, frame: number, start: number, framesPerChar = 1.6) =>
  text.slice(0, Math.max(0, Math.floor((frame - start) / framesPerChar)));

/* ---------------------------------- icons ---------------------------------- */
const P: Record<string, React.ReactNode> = {
  grid: (<><rect x="3.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.6" /></>),
  target: (<><circle cx="12" cy="12" r="8.2" /><circle cx="12" cy="12" r="4.4" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>),
  list: (<><path d="M8.5 6.5 H20 M8.5 12 H20 M8.5 17.5 H20" /><circle cx="4.6" cy="6.5" r="1" fill="currentColor" /><circle cx="4.6" cy="12" r="1" fill="currentColor" /><circle cx="4.6" cy="17.5" r="1" fill="currentColor" /></>),
  user: (<><circle cx="12" cy="8" r="3.6" /><path d="M5 19.5 C5.6 15.8 8.5 14 12 14 C15.5 14 18.4 15.8 19 19.5" /></>),
  mic: (<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11 C6 15.5 8.7 18 12 18 C15.3 18 18 15.5 18 11 M12 18 V21" /></>),
  cpu: (<><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="10" y="10" width="4" height="4" /><path d="M9 6 V3.5 M15 6 V3.5 M9 20.5 V18 M15 20.5 V18 M6 9 H3.5 M6 15 H3.5 M20.5 9 H18 M20.5 15 H18" /></>),
  book: (<><path d="M5 4.5 C7.5 3.4 10 3.6 12 5.2 C14 3.6 16.5 3.4 19 4.5 V18.5 C16.5 17.4 14 17.6 12 19.2 C10 17.6 7.5 17.4 5 18.5 Z" /><path d="M12 5.2 V19.2" /></>),
  ctx: (<><circle cx="12" cy="12" r="8.4" /><path d="M12 7.4 V12 L15.2 14" /></>),
  mem: (<><rect x="4" y="7" width="16" height="10" rx="2" /><path d="M8 7 V4.5 M12 7 V4.5 M16 7 V4.5 M8 19.5 V17 M12 19.5 V17 M16 19.5 V17" /></>),
  wrench: (<path d="M14.5 6.2 A4.4 4.4 0 0 1 17.9 9.6 L12 15.5 L8.5 12 L14.4 6.1 Z M8.5 12 L4 16.5 A2.1 2.1 0 1 0 7 19.5 L11.5 15" />),
  shield: (<><path d="M12 3.5 L19 5.8 V11 C19 15.8 16 18.9 12 20.5 C8 18.9 5 15.8 5 11 V5.8 Z" /><path d="M9 11.6 L11.2 13.8 L15.2 9.6" /></>),
  chat: (<path d="M4.5 5.5 C4.5 4.4 5.4 3.5 6.5 3.5 H17.5 C18.6 3.5 19.5 4.4 19.5 5.5 V15 C19.5 16.1 18.6 17 17.5 17 H9 L4.5 20.5 Z" />),
  wallet: (<><rect x="3.5" y="6" width="17" height="12.5" rx="2.4" /><path d="M3.5 9.5 H20.5 M16.8 14.8 H17.4" /></>),
  layers: (<><path d="M12 3.8 L20.5 8.2 L12 12.6 L3.5 8.2 Z" /><path d="M4.6 12.4 L12 16.2 L19.4 12.4 M4.6 16 L12 19.8 L19.4 16" /></>),
  play: (<path d="M8 5.4 L18.5 12 L8 18.6 Z" />),
  flask: (<><path d="M10 3.5 H14 M10.8 3.5 V9.5 L5.6 17.5 A2 2 0 0 0 7.3 20.5 H16.7 A2 2 0 0 0 18.4 17.5 L13.2 9.5 V3.5" /><path d="M8 14.5 H16" /></>),
  rocket: (<><path d="M12 3 C15 5.2 16.6 8.6 16.6 12.4 L12 16.4 L7.4 12.4 C7.4 8.6 9 5.2 12 3 Z" /><circle cx="12" cy="9" r="1.8" /><path d="M7.4 12.4 L5 15.5 L8.4 15.8 M16.6 12.4 L19 15.5 L15.6 15.8 M10.4 17.6 C10.8 19 11.4 20 12 20.6 C12.6 20 13.2 19 13.6 17.6" /></>),
  search: (<><circle cx="11" cy="11" r="6.5" /><path d="M16 16 L20.5 20.5" /></>),
  bell: (<><path d="M6 16.5 V10.8 C6 7.2 8.7 4.8 12 4.8 C15.3 4.8 18 7.2 18 10.8 V16.5 L19.5 18.5 H4.5 Z" /><path d="M10 20.5 A2.2 2.2 0 0 0 14 20.5" /></>),
  plug: (<><path d="M9 3.5 V7.5 M15 3.5 V7.5 M5.5 7.5 H18.5 V11 C18.5 14.3 15.7 16.8 12 16.8 C8.3 16.8 5.5 14.3 5.5 11 Z" /><path d="M12 16.8 V20.5" /></>),
  chart: (<><path d="M4 4 V20 H20" /><path d="M8 15.5 L11.5 10.5 L14.5 13 L18.5 7" /></>),
  gear: (<><circle cx="12" cy="12" r="3.2" /><path d="M12 3.5 V6 M12 18 V20.5 M3.5 12 H6 M18 12 H20.5 M6 6 L7.8 7.8 M16.2 16.2 L18 18 M18 6 L16.2 7.8 M7.8 16.2 L6 18" /></>),
  send: (<path d="M20 3.8 L10.4 13.4 M20 3.8 L13.8 20 L10.4 13.4 L3.8 10 Z" />),
  check: (<path d="M5 12.5 L10 17.5 L19 7" />),
  chevR: (<path d="M9.5 5.5 L16 12 L9.5 18.5" />),
  doc: (<><path d="M6 3.5 H14.5 L18.5 7.5 V20.5 H6 Z" /><path d="M14.5 3.5 V7.5 H18.5" /></>),
  star4: (<path d="M12 3 L13.8 10.2 L21 12 L13.8 13.8 L12 21 L10.2 13.8 L3 12 L10.2 10.2 Z" fill="currentColor" stroke="none" />),
};
export const Icon: React.FC<{ n: string; s?: number; c?: string; w?: number }> = ({ n, s = 17, c = "currentColor", w = 1.7 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: c }}>{P[n]}</svg>
);

/* --------------------------------- controls -------------------------------- */
export const Toggle: React.FC<{ on: boolean; size?: number }> = ({ on, size = 1 }) => (
  <div style={{ width: 40 * size, height: 23 * size, borderRadius: 99, background: on ? BLUE : "#2a303d", position: "relative", transition: "none", flexShrink: 0 }}>
    <div style={{ position: "absolute", top: 2.5 * size, left: on ? 19.5 * size : 2.5 * size, width: 18 * size, height: 18 * size, borderRadius: 99, background: "#fff" }} />
  </div>
);
export const Radio: React.FC<{ on: boolean }> = ({ on }) => (
  <div style={{ width: 19, height: 19, borderRadius: 99, border: `2px solid ${on ? BLUE : "#3a4152"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    {on && <div style={{ width: 9, height: 9, borderRadius: 99, background: BLUE }} />}
  </div>
);
export const Pill: React.FC<{ children: React.ReactNode; tone?: "dim" | "blue" | "green" | "amber" }> = ({ children, tone = "dim" }) => {
  const map = { dim: [MUTED, BORDER, "transparent"], blue: ["#7cc0ff", "rgba(47,155,255,.45)", "rgba(47,155,255,.13)"], green: ["#5fd598", "rgba(53,194,110,.4)", "rgba(53,194,110,.12)"], amber: ["#f0bc66", "rgba(229,161,60,.4)", "rgba(229,161,60,.12)"] } as const;
  const [fg, bd, bg] = map[tone];
  return <span style={{ fontFamily: SANS, fontSize: 13, fontWeight: 500, color: fg, border: `1px solid ${bd}`, background: bg, borderRadius: 99, padding: "3px 11px", whiteSpace: "nowrap" }}>{children}</span>;
};
export const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, ...style }}>{children}</div>
);
export const StatusDot: React.FC<{ st: "done" | "warn" | "todo" }> = ({ st }) => {
  if (st === "done") return (<span style={{ width: 17, height: 17, borderRadius: 99, background: "rgba(53,194,110,.18)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="check" s={10.5} c={GREEN} w={2.6} /></span>);
  if (st === "warn") return (<span style={{ width: 17, height: 17, borderRadius: 99, background: "rgba(229,161,60,.2)", color: AMBER, fontFamily: SANS, fontSize: 11.5, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>!</span>);
  return (<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#454e5f" strokeWidth="2" strokeDasharray="3.5 4" /></svg>);
};

/* ---------------------------------- cursor --------------------------------- */
export const Cursor: React.FC<{ x: number; y: number; press?: number }> = ({ x, y, press = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, zIndex: 90, pointerEvents: "none" }}>
    {press > 0 && <div style={{ position: "absolute", left: -16, top: -16, width: 44, height: 44, borderRadius: 99, border: `2px solid ${BLUE}`, opacity: 1 - press, transform: `scale(${0.5 + press * 0.9})` }} />}
    <svg width="27" height="27" viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 3px 7px rgba(0,0,0,.55))", transform: `scale(${press > 0 ? 0.88 : 1})` }}>
      <path d="M5.5 3.8 L19.2 11.6 L12.4 13.2 L9.8 19.8 Z" fill="#fff" stroke="#10131a" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  </div>
);

/* ---------------------------------- shells --------------------------------- */
const AvatarMA: React.FC = () => (
  <div style={{ width: 31, height: 31, borderRadius: 8, background: "#232936", border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontSize: 11.5, fontWeight: 600, color: BODY }}>MA</div>
);
export const SearchPill: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${BORDER}`, background: "#10131a", borderRadius: 8, padding: "6px 13px", width: 218 }}>
    <Icon n="search" s={13.5} c={FAINT} /><span style={{ fontFamily: SANS, fontSize: 13, color: FAINT }}>Press Ctrl K to search</span>
  </div>
);
export const TopBarBuilder: React.FC = () => (
  <div style={{ height: 57, display: "flex", alignItems: "center", padding: "0 18px", gap: 13, borderBottom: `1px solid ${BORDER_SOFT}`, background: RAIL }}>
    <span style={{ fontFamily: SANS, fontSize: 14.5, fontWeight: 600, color: TEXT }}>←&nbsp; Agents</span>
    <span style={{ color: FAINT }}>·</span>
    <span style={{ width: 21, height: 21, borderRadius: 6, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="star4" s={11} c="#fff" /></span>
    <span style={{ fontFamily: SANS, fontSize: 14, color: MUTED }}>Marathon Org&nbsp;·&nbsp;Agents&nbsp;·</span>
    <span style={{ fontFamily: SANS, fontSize: 14.5, fontWeight: 600, color: TEXT }}>Support Assistant</span>
    <div style={{ marginLeft: 26 }}><SearchPill /></div>
    <div style={{ flex: 1 }} />
    <span style={{ fontFamily: SANS, fontSize: 13.5, color: MUTED }}>Saved</span>
    <span style={{ fontFamily: SANS, fontSize: 13.5, fontWeight: 500, color: BODY, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "6px 14px", background: "#141822" }}>Test</span>
    <span style={{ fontFamily: SANS, fontSize: 13.5, fontWeight: 600, color: "#0c0e12", borderRadius: 8, padding: "6px 14px", background: "#c9cedb" }}>Save</span>
    <span style={{ fontFamily: SANS, fontSize: 19, color: MUTED }}>+</span>
    <Icon n="bell" s={17} c={MUTED} />
    <AvatarMA />
  </div>
);
export const TopBarStudio: React.FC<{ crumb: string }> = ({ crumb }) => (
  <div style={{ height: 57, display: "flex", alignItems: "center", padding: "0 18px", gap: 13, borderBottom: `1px solid ${BORDER_SOFT}`, background: RAIL }}>
    <span style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "6px 12px", background: "#10131a" }}>
      <span style={{ fontFamily: SANS, fontSize: 13.5, fontWeight: 500, color: TEXT }}>Marathon Org · Owner</span>
      <span style={{ color: FAINT, fontSize: 11 }}>▾</span>
    </span>
    <span style={{ fontFamily: SANS, fontSize: 14, color: MUTED }}>·&nbsp;&nbsp;Studio&nbsp;&nbsp;{crumb}</span>
    <div style={{ marginLeft: 22 }}><SearchPill /></div>
    <div style={{ flex: 1 }} />
    <span style={{ fontFamily: SANS, fontSize: 19, color: MUTED }}>+</span>
    <Icon n="bell" s={17} c={MUTED} />
    <AvatarMA />
  </div>
);

export const BUILDER_SECTIONS: { group: string; items: { name: string; icon: string }[] }[] = [
  { group: "", items: [{ name: "Overview", icon: "grid" }] },
  { group: "AGENT", items: [{ name: "Identity", icon: "target" }, { name: "Instructions", icon: "list" }, { name: "Role", icon: "user" }, { name: "Brand", icon: "mic" }] },
  { group: "INTELLIGENCE", items: [{ name: "Model", icon: "cpu" }] },
  { group: "KNOWLEDGE", items: [{ name: "Knowledge", icon: "book" }, { name: "Context", icon: "ctx" }, { name: "Memory", icon: "mem" }] },
  { group: "ACTIONS", items: [{ name: "Tools", icon: "wrench" }] },
  { group: "SAFEGUARDS", items: [{ name: "Guardrails", icon: "shield" }, { name: "Response", icon: "chat" }, { name: "Budget", icon: "wallet" }] },
  { group: "VALIDATE & SHIP", items: [{ name: "Samples", icon: "layers" }, { name: "Try", icon: "play" }, { name: "Evaluation", icon: "flask" }, { name: "Ship", icon: "rocket" }] },
];
export const BuilderRail: React.FC<{ active: string; states?: Record<string, "done" | "warn" | "todo"> }> = ({ active, states = {} }) => (
  <div style={{ width: 264, flexShrink: 0, background: RAIL, borderRight: `1px solid ${BORDER_SOFT}`, padding: "16px 10px", overflow: "hidden" }}>
    {BUILDER_SECTIONS.map((g) => (
      <div key={g.group || "top"} style={{ marginBottom: 13 }}>
        {g.group && <div style={{ fontFamily: SANS, fontSize: 10.5, fontWeight: 600, letterSpacing: 1.6, color: FAINT, padding: "0 10px", marginBottom: 5 }}>{g.group}</div>}
        {g.items.map((it) => {
          const on = it.name === active;
          return (
            <div key={it.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6.5px 10px", borderRadius: 8, background: on ? "#1b2130" : "transparent", marginBottom: 1 }}>
              <Icon n={it.icon} s={16} c={on ? TEXT : MUTED} />
              <span style={{ flex: 1, fontFamily: SANS, fontSize: 14.5, fontWeight: on ? 600 : 500, color: on ? TEXT : BODY }}>{it.name}</span>
              <StatusDot st={states[it.name] ?? "todo"} />
            </div>
          );
        })}
      </div>
    ))}
  </div>
);
const STUDIO_NAV = [
  { name: "Dashboard", icon: "grid" }, { name: "Chat", icon: "chat" }, { name: "Agents", icon: "user" },
  { name: "Libraries", icon: "book" }, { name: "Providers", icon: "cpu" }, { name: "Insights", icon: "chart" },
  { name: "Platform", icon: "plug" }, { name: "Settings", icon: "gear" },
];
export const StudioRail: React.FC<{ active: string }> = ({ active }) => (
  <div style={{ width: 264, flexShrink: 0, background: RAIL, borderRight: `1px solid ${BORDER_SOFT}`, padding: "16px 12px", display: "flex", flexDirection: "column" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "2px 6px 14px" }}>
      <span style={{ width: 23, height: 23, borderRadius: 7, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="star4" s={12} c="#fff" /></span>
      <span style={{ fontFamily: SANS, fontSize: 16, fontWeight: 600, color: TEXT }}>Studio</span>
      <span style={{ width: 6, height: 6, borderRadius: 99, background: GREEN }} />
      <span style={{ flex: 1 }} /><span style={{ color: FAINT, fontSize: 14 }}>«</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${BORDER}`, background: "#10131a", borderRadius: 8, padding: "7px 11px", marginBottom: 16 }}>
      <Icon n="search" s={13.5} c={FAINT} /><span style={{ fontFamily: SANS, fontSize: 13.5, color: FAINT }}>Search Studio…</span>
    </div>
    <div style={{ fontFamily: SANS, fontSize: 10.5, fontWeight: 600, letterSpacing: 1.6, color: FAINT, padding: "0 6px", marginBottom: 6 }}>SECTIONS</div>
    {STUDIO_NAV.map((it) => {
      const on = it.name === active;
      return (
        <div key={it.name} style={{ display: "flex", alignItems: "center", gap: 11, padding: "6.5px 8px", borderRadius: 8, background: on ? "#1b2130" : "transparent", marginBottom: 1 }}>
          <span style={{ width: 23, height: 23, borderRadius: 6.5, background: on ? BLUE : "transparent", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon n={it.icon} s={15.5} c={on ? "#fff" : MUTED} />
          </span>
          <span style={{ fontFamily: SANS, fontSize: 14.5, fontWeight: on ? 600 : 500, color: on ? TEXT : BODY }}>{it.name}</span>
        </div>
      );
    })}
    <div style={{ flex: 1 }} />
    <div style={{ borderTop: `1px solid ${BORDER_SOFT}`, paddingTop: 13, display: "flex", gap: 10, alignItems: "center" }}>
      <span style={{ width: 29, height: 29, borderRadius: 8, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontSize: 10.5, fontWeight: 700, color: "#fff" }}>MA</span>
      <div>
        <div style={{ fontFamily: SANS, fontSize: 13.5, fontWeight: 600, color: TEXT }}>Marathon Org</div>
        <div style={{ fontFamily: SANS, fontSize: 12, color: FAINT, textDecoration: "underline" }}>No active plan</div>
      </div>
    </div>
  </div>
);

/* ---------------------------------- camera --------------------------------- */
export type CamKey = { f: number; s: number; x: number; y: number; rx: number; ry: number };
export const Camera: React.FC<{ keys: CamKey[]; children: React.ReactNode; glow?: boolean }> = ({ keys, children, glow = true }) => {
  const frame = useCurrentFrame();
  const ch = (k: keyof CamKey) => {
    const pts = keys.map((kk) => kk.f);
    const vals = keys.map((kk) => kk[k]);
    return interpolate(frame, pts, vals, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
  };
  const [s, x, y, rx, ry] = [ch("s"), ch("x"), ch("y"), ch("rx"), ch("ry")];
  return (
    <AbsoluteFill style={{ background: "#04060a", perspective: 1600, overflow: "hidden" }}>
      {glow && <div style={{ position: "absolute", inset: 0, background: "radial-gradient(1100px 620px at 32% 18%, rgba(47,155,255,0.075), transparent 65%), radial-gradient(900px 700px at 78% 88%, rgba(47,155,255,0.045), transparent 60%)" }} />}
      <div style={{ position: "absolute", left: "50%", top: "50%", width: 1920, height: 1080, marginLeft: -960, marginTop: -540, transform: `translate(${x}px, ${y}px) scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`, transformStyle: "preserve-3d", boxShadow: "0 80px 140px rgba(0,0,0,0.65), 0 12px 34px rgba(0,0,0,0.5)", borderRadius: 10 }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
export const Screen: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ width: 1920, height: 1080, background: BG, fontFamily: SANS, color: TEXT, overflow: "hidden", position: "relative", borderRadius: 10 }}>{children}</div>
);
