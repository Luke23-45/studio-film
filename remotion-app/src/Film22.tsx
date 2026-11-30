import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing, staticFile, OffthreadVideo, Img, Audio } from "remotion";
import { loadFont } from "@remotion/fonts";
import { SANS } from "./theme";

loadFont("IBM Plex Mono", [
  { url: staticFile("fonts/ibm-plex-mono-latin-400-normal.woff2"), format: "woff2", weight: "400" },
  { url: staticFile("fonts/ibm-plex-mono-latin-500-normal.woff2"), format: "woff2", weight: "500" },
]).catch(() => undefined);

export const MONO = '"IBM Plex Mono", "SF Mono", monospace';
export const FPS22 = 30;
export const DUR22 = 1506; // 50.2s — S05 +30f and S10 +36f breathing room (founder polish pass 2026-11-28)

/* ---- plan §1.2 tokens ---- */
export const VOID = "#050811";
const GLASS = "rgba(11,17,30,0.92)";
const SPEC = "rgba(255,255,255,0.14)";
const EDGE = "rgba(148,163,184,0.20)";
const SHEET = "#FFFFFF";
const SHEET_EDGE = "#E2E8F0";
const AZURE = "#2563EB";
const GLOW = "#38BDF8";
const EMERALD = "#10B981";
const EMERALD_TINT = "#ECFDF5";
const AMBER = "#F59E0B";
const AMBER_TINT = "#FFFBEB";
const ROSE = "#F43F5E";
const ROSE_TINT = "#FFF1F2";
const INK = "#0f172a";
const BODY_D = "#cbd5e1";
const MUTED_D = "#8b98a9";
const HAIR = "rgba(148,163,184,0.22)";

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const SNAP = Easing.bezier(0.22, 1, 0.36, 1);
export const prog = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
const snap = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SNAP });
export const lin = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const typed = (text: string, f: number, start: number, per = 1.4) =>
  text.slice(0, Math.max(0, Math.floor((f - start) / per)));

/* ---- stage: generated plates (G2-passed bakes), plan §2 ---- */
export const PlateBG: React.FC<{ variant: "p1" | "p2" }> = ({ variant }) => (
  <AbsoluteFill style={{ background: VOID, overflow: "hidden" }}>
    <OffthreadVideo src={staticFile(variant === "p1" ? "plates/p1-43s.mp4" : "plates/p2-settle.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 90% at 50% 50%, transparent 62%, rgba(0,0,0,0.30) 100%)" }} />
  </AbsoluteFill>
);

/* S12 settle conform (plan §2): crossfade the P2 video onto its settled still
   over the shot's local frames 75–90 so the lockup hold is rock steady. */
const P2Settle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: prog(f, 0, 15) }}>
      <Img src={staticFile("plates/p2-settled.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
  );
};

/* ---- camera rig ---- */
const Cam: React.FC<{ t: string; children: React.ReactNode; persp?: boolean }> = ({ t, children, persp }) => (
  <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", perspective: persp ? 1400 : undefined }}>
    <div style={{ transform: t, transformStyle: "preserve-3d" }}>{children}</div>
  </AbsoluteFill>
);

/* ---- shared atoms (Apple-detail pass: concentric radii, exact circles) ---- */
const Pill: React.FC<{ bg: string; fg: string; border?: string; children: React.ReactNode; mono?: boolean; size?: number }> =
  ({ bg, fg, border, children, mono, size = 12.5 }) => (
    <span style={{ fontFamily: mono ? MONO : SANS, fontSize: size, fontWeight: 600, color: fg, background: bg, border: `1px solid ${border ?? "transparent"}`, borderRadius: 999, padding: "3px 11px", whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 6 }}>{children}</span>
  );

/* iOS switch geometry: 46×28 track, 24×24 knob (exact circle), 2px inset */
const Toggle: React.FC<{ on: boolean; colour?: string }> = ({ on, colour = AZURE }) => (
  <span style={{ width: 46, height: 28, borderRadius: 999, background: on ? colour : "rgba(148,163,184,0.35)", position: "relative", display: "inline-block", flexShrink: 0 }}>
    <span style={{ position: "absolute", top: 2, left: on ? 20 : 2, width: 24, height: 24, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,.35), 0 0 1px rgba(0,0,0,.2)" }} />
  </span>
);

/* radio: 20×20 exact circle, 10×10 exact-circle dot when selected */
const Radio: React.FC<{ on: boolean }> = ({ on }) => (
  <span style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${on ? AZURE : "rgba(148,163,184,0.55)"}`, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: on ? "rgba(37,99,235,0.12)" : "transparent" }}>
    {on && <span style={{ width: 10, height: 10, borderRadius: "50%", background: AZURE }} />}
  </span>
);

const Cursor: React.FC<{ x: number; y: number; press?: boolean }> = ({ x, y, press }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 22, height: 22, zIndex: 60, transform: press ? "scale(0.86)" : "scale(1)", filter: "drop-shadow(0 3px 8px rgba(0,0,0,.5))" }}>
    <svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 3 L19 12 L12.5 13.5 L15 20 L12.5 21 L10 14.5 L6 18 Z" fill="#fff" stroke="#0f172a" strokeWidth="1.4" /></svg>
  </div>
);

const GlassCard: React.FC<{ w: number; children: React.ReactNode; pad?: string; style?: React.CSSProperties }> = ({ w, children, pad = "26px 30px", style }) => (
  <div style={{ width: w, background: GLASS, border: `1px solid ${EDGE}`, borderTop: `1px solid ${SPEC}`, borderRadius: 20, padding: pad, boxShadow: "0 40px 110px rgba(0,0,0,.6)", backdropFilter: "blur(6px)", fontFamily: SANS, ...style }}>{children}</div>
);

const SheetCard: React.FC<{ w: number; children: React.ReactNode; pad?: string; style?: React.CSSProperties }> = ({ w, children, pad = "24px 28px", style }) => (
  <div style={{ width: w, background: SHEET, border: `1px solid ${SHEET_EDGE}`, borderRadius: 14, padding: pad, boxShadow: "0 34px 90px rgba(0,0,0,.55)", color: INK, fontFamily: SANS, ...style }}>{children}</div>
);

const SecLabel: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <div style={{ fontFamily: MONO, fontSize: 11.5, fontWeight: 500, letterSpacing: 1.6, color: light ? "#64748b" : MUTED_D, marginBottom: 12 }}>{children}</div>
);

/* ================= S01 · Untamed Prompts vs. Explicit Boundary (0–90) ================= */
const S01: React.FC = () => {
  const f = useCurrentFrame();
  const scale = 0.94 + 0.14 * prog(f, 0, 90);
  const pills = [
    { text: "Refund $1,240 for order #8412 now", tint: AMBER, from: { x: -760, y: 30 }, slot: 0, badge: "Approval Gate", bc: AMBER, bt: AMBER_TINT },
    { text: "Expose internal margin schedule?", tint: ROSE, from: { x: 620, y: -330 }, slot: 1, badge: "Refuse", bc: ROSE, bt: ROSE_TINT },
    { text: "Where is order #8412?", tint: GLOW, from: { x: -560, y: 330 }, slot: 2, badge: "Approved Knowledge", bc: EMERALD, bt: EMERALD_TINT },
  ];
  const lock = prog(f, 42, 54);
  return (
    <Cam t={`scale(${scale})`}>
      <div style={{ width: 900, height: 460, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", width: 640, height: 252, left: 130, top: 104, border: `1.5px solid rgba(226,232,240,${0.15 + 0.75 * lock})`, borderRadius: 16, opacity: lock, boxShadow: lock > 0.9 ? "0 0 0 4px rgba(56,189,248,0.06), 0 30px 80px rgba(0,0,0,.5)" : undefined }}>
          <div style={{ position: "absolute", top: -13, left: 22, background: VOID, padding: "0 10px", fontFamily: MONO, fontSize: 12.5, letterSpacing: 1.8, color: "#e2e8f0" }}>JOB CONTRACT · SUPPORT AGENT</div>
        </div>
        {pills.map((p, i) => {
          const inp = snap(f, i * 5, 30 + i * 3);
          const x = p.from.x * (1 - inp);
          const y = p.from.y * (1 - inp) + (p.slot - 1) * 74 * lock;
          const badgeIn = prog(f, 66, 76);
          return (
            <div key={i} style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontFamily: SANS, fontSize: 19, fontWeight: 500, color: "#f1f5f9", background: "rgba(11,17,30,0.88)", border: `1px solid ${p.tint}`, borderLeft: `3px solid ${p.tint}`, borderRadius: 12, padding: "13px 20px", boxShadow: "0 18px 50px rgba(0,0,0,.55)", whiteSpace: "nowrap" }}>{p.text}</div>
              <span style={{ opacity: badgeIn, transform: `scale(${0.8 + 0.2 * badgeIn})` }}><Pill bg={p.bt} fg={p.bc} size={12}>{p.badge}</Pill></span>
            </div>
          );
        })}
      </div>
    </Cam>
  );
};

/* ================= S02 · Title Turn & Studio Entry (90–180) ================= */
const TAGLINE = ["Configure with structure.", "Verify before you ship.", "Supervise live."];
const S02: React.FC<{ consoleNode: React.ReactNode }> = ({ consoleNode }) => {
  const f = useCurrentFrame();
  const scale = 1.14 - 0.14 * prog(f, 0, 22);
  const titleOut = prog(f, 64, 78);
  const cIn = prog(f, 64, 90);
  const tilt = 1 - cIn;
  return (
    <Cam t={`scale(${scale})`}>
      <div style={{ width: 1200, height: 620, position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, opacity: 1 - titleOut, transform: `translateY(${-46 * titleOut}px)` }}>
          {TAGLINE.map((l, i) => {
            const p = prog(f, 4 + i * 13, 13 + i * 13);
            return <div key={i} style={{ fontFamily: SANS, fontSize: 54, fontWeight: 500, letterSpacing: "-0.035em", color: "#fff", opacity: p, transform: `translateY(${12 * (1 - p)}px)` }}>{l}</div>;
          })}
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: cIn, transform: `rotateX(${12 * tilt}deg) rotateY(${-8 * tilt}deg) scale(${0.9 + 0.1 * cIn})`, transformStyle: "preserve-3d" }}>
          {consoleNode}
        </div>
      </div>
    </Cam>
  );
};

/* ================= Console shell ================= */
const RAIL: { name: string; subs: string; key: string }[] = [
  { name: "Overview", subs: "", key: "overview" },
  { name: "Agent", subs: "Identity · Instructions · Role · Brand", key: "agent" },
  { name: "Intelligence", subs: "Model", key: "intelligence" },
  { name: "Knowledge", subs: "Knowledge · Context · Memory", key: "knowledge" },
  { name: "Actions", subs: "Tools", key: "actions" },
  { name: "Safeguards", subs: "Guardrails · Response · Budget", key: "safeguards" },
  { name: "Validate & Ship", subs: "Samples · Try · Evaluation · Ship", key: "validate" },
];

const ConsoleShell: React.FC<{ active: string; status?: React.ReactNode; children: React.ReactNode; w?: number; h?: number }> =
  ({ active, status, children, w = 1240, h = 760 }) => (
    <div style={{ width: w, height: h, background: GLASS, border: `1px solid ${EDGE}`, borderTop: `1px solid ${SPEC}`, borderRadius: 20, boxShadow: "0 44px 120px rgba(0,0,0,.62)", backdropFilter: "blur(6px)", display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: SANS }}>
      <div style={{ height: 54, flexShrink: 0, display: "flex", alignItems: "center", gap: 14, padding: "0 20px", borderBottom: `1px solid ${HAIR}` }}>
        <span style={{ fontSize: 13.5, fontWeight: 600, color: "#f1f5f9" }}>Marathon Org</span>
        <span style={{ width: 1, height: 18, background: HAIR }} />
        <span style={{ fontSize: 13, color: BODY_D, display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 22, height: 22, borderRadius: 7, background: "linear-gradient(135deg,#2563eb,#38bdf8)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700 }}>S</span>
          Customer Support Agent
        </span>
        <span style={{ flex: 1 }} />
        {status ?? <Pill bg={AMBER_TINT} fg={AMBER} size={11.5}>DRAFT</Pill>}
      </div>
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <div style={{ width: 252, flexShrink: 0, borderRight: `1px solid ${HAIR}`, padding: "16px 14px", display: "flex", flexDirection: "column", gap: 5 }}>
          {RAIL.map((g) => (
            <div key={g.key} style={{ padding: "8px 10px", borderRadius: 12, background: active === g.key ? "rgba(37,99,235,0.16)" : "transparent", border: `1px solid ${active === g.key ? "rgba(56,189,248,0.35)" : "transparent"}` }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: active === g.key ? "#fff" : BODY_D }}>{g.name}</div>
              {g.subs && <div style={{ fontSize: 11, color: MUTED_D, marginTop: 2, lineHeight: 1.45 }}>{g.subs}</div>}
            </div>
          ))}
        </div>
        <div style={{ flex: 1, padding: "22px 26px", minWidth: 0, position: "relative" }}>{children}</div>
      </div>
    </div>
  );

const PaneTitle: React.FC<{ children: React.ReactNode; right?: React.ReactNode }> = ({ children, right }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
    <div style={{ fontSize: 19, fontWeight: 600, color: "#fff", letterSpacing: -0.2 }}>{children}</div>
    {right}
  </div>
);

/* ================= S03 · Template, Contract & Role Rules (180–285) ================= */
const S03: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = snap(f, 8, 55);
  const modalIn = prog(f, 0, 8);
  const modalOut = prog(f, 24, 29);
  const modal = modalIn * (1 - modalOut);
  /* typing: starts f26 at 0.32 f/char — the full 100-char objective lands by f58,
     well before the domains/chips arrive (founder fix: no mid-word cutoff) */
  const obj = typed("Resolve order inquiries from approved knowledge. Pause state-changing refunds for human sign-off.", f, 26, 0.32);
  const tagsIn = prog(f, 64, 76);
  const chipsIn = prog(f, 74, 86);
  const meter = 0.3 + 0.42 * prog(f, 26, 96);
  return (
    <Cam t={`scale(${1.02 + 0.32 * zoom}) translate(${90 * (1 - zoom) - 30 * zoom}px, ${26 * (1 - zoom)}px)`} persp>
      <div style={{ position: "relative" }}>
        <ConsoleShell active="agent">
          <PaneTitle right={
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: MUTED_D }}>OVERVIEW READINESS</span>
              <span style={{ width: 170, height: 7, borderRadius: 999, background: "rgba(148,163,184,0.25)", overflow: "hidden", display: "inline-block" }}>
                <span style={{ display: "block", height: "100%", width: `${meter * 100}%`, background: EMERALD, borderRadius: 999 }} />
              </span>
            </div>
          }>Role &amp; Instructions</PaneTitle>
          <SecLabel>OBJECTIVE</SecLabel>
          <SheetCard w={880} pad="18px 22px" style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 17.5, lineHeight: 1.5, color: INK, minHeight: 53 }}>
              {obj}<span style={{ opacity: f % 30 < 16 ? 1 : 0, color: AZURE }}>|</span>
            </div>
          </SheetCard>
          <div style={{ display: "flex", gap: 34 }}>
            <div style={{ opacity: tagsIn }}>
              <SecLabel>ALLOWED DOMAINS</SecLabel>
              <div style={{ display: "flex", gap: 8 }}>
                <Pill bg="rgba(56,189,248,0.14)" fg="#7dd3fc" border="rgba(56,189,248,0.4)">Order Status</Pill>
                <Pill bg="rgba(56,189,248,0.14)" fg="#7dd3fc" border="rgba(56,189,248,0.4)">Return Policy</Pill>
              </div>
            </div>
            <div style={{ opacity: chipsIn }}>
              <SecLabel>PROHIBITED TOPICS</SecLabel>
              <div style={{ display: "flex", gap: 8 }}>
                <Pill bg={ROSE_TINT} fg={ROSE}>🔒 Margin Schedules</Pill>
                <Pill bg={ROSE_TINT} fg={ROSE}>🔒 Legal Advice</Pill>
              </div>
            </div>
          </div>
        </ConsoleShell>
        {modal > 0 && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: `rgba(3,6,12,${0.45 * modal})`, opacity: modal }}>
            <div style={{ transform: `scale(${0.92 + 0.08 * modalIn})`, position: "relative" }}>
              <SheetCard w={560} pad="26px 30px">
                <div style={{ fontSize: 19, fontWeight: 600, marginBottom: 6 }}>Create from Template</div>
                <div style={{ fontSize: 14.5, color: "#475569", marginBottom: 20 }}>Support &amp; Fulfillment · Pattern: Answer + Dispatch</div>
                <div style={{ display: "inline-block", background: AZURE, color: "#fff", fontSize: 14.5, fontWeight: 600, borderRadius: 10, padding: "10px 20px", boxShadow: "0 8px 24px rgba(37,99,235,.4)" }}>Install Draft</div>
              </SheetCard>
              <Cursor x={392} y={118} press={f >= 20 && f < 26} />
            </div>
          </div>
        )}
      </div>
    </Cam>
  );
};

/* ================= S04 · Model Selector, Org Governance & Sealed BYOK (285–390) ================= */
const MODELS = [
  { name: "Claude Sonnet", org: "Anthropic", pill: "Balanced · 200K context", sel: true },
  { name: "GPT", org: "OpenAI", pill: "Reasoning", sel: false },
  { name: "Gemini", org: "Google", pill: "Long context", sel: false },
];
const S04: React.FC = () => {
  const f = useCurrentFrame();
  const pan = snap(f, 4, 34);
  const seal = prog(f, 68, 76);
  const slider = prog(f, 48, 66);
  /* cursor choreography (founder fix: the pointer does what the eye sees move) —
     rests on the Claude radio, presses it f30–37, glides to the spend-cap knob
     f40–47, then drags WITH the knob f48–66. Coordinates are in the console
     content area (the cursor's offset parent): radio ≈ (20,112),
     knob travels (538,178) → (780,178). */
  const knobX = 538 + 242 * slider;
  const curX = f < 40 ? 38 : f < 48 ? 38 + (538 - 38) * snap(f, 40, 48) : knobX;
  const curY = f < 40 ? 125 : f < 48 ? 125 + (178 - 125) * snap(f, 40, 48) : 178;
  return (
    <Cam t={`scale(${1.28 + 0.1 * pan}) translate(${-84 * pan}px, ${-10 * pan}px)`} persp>
      <ConsoleShell active="intelligence">
        <PaneTitle>Select Model</PaneTitle>
        <div style={{ display: "flex", gap: 22 }}>
          <div style={{ width: 500, flexShrink: 0 }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <div style={{ flex: 1, background: "rgba(148,163,184,0.10)", border: `1px solid ${HAIR}`, borderRadius: 10, padding: "9px 14px", fontSize: 13.5, color: MUTED_D }}>Search organization catalog…</div>
              <Pill bg="rgba(37,99,235,0.18)" fg="#93c5fd" border="rgba(56,189,248,0.4)" size={12}>Org Enabled Only</Pill>
            </div>
            {MODELS.map((m, i) => {
              const p = prog(f, 8 + i * 4, 18 + i * 4);
              return (
                <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", marginBottom: 10, borderRadius: 14, background: m.sel ? "rgba(37,99,235,0.13)" : "rgba(148,163,184,0.05)", border: `1.5px solid ${m.sel ? GLOW : HAIR}`, boxShadow: m.sel ? "0 0 22px rgba(56,189,248,0.25)" : undefined, opacity: p, transform: `translateY(${8 * (1 - p)}px)` }}>
                  <Radio on={m.sel} />
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 15.5, fontWeight: 600, color: "#fff" }}>{m.name}</span>
                    <span style={{ fontSize: 13, color: MUTED_D, marginLeft: 9 }}>{m.org}</span>
                  </div>
                  <Pill bg="rgba(148,163,184,0.14)" fg={BODY_D} size={11.5}>{m.pill}</Pill>
                  {m.sel && <span style={{ fontSize: 12.5, fontWeight: 600, color: GLOW }}>Selected</span>}
                </div>
              );
            })}
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", borderRadius: 14, border: `1px dashed ${HAIR}`, opacity: 0.55 }}>
              <div style={{ flex: 1, fontSize: 15, fontWeight: 500, color: BODY_D }}>External Endpoint <span style={{ color: MUTED_D, fontSize: 13 }}>(Unapproved)</span></div>
              <Pill bg={ROSE_TINT} fg={ROSE} size={11.5}>🔒 Disabled by org — Blocked at publish</Pill>
            </div>
          </div>
          <div style={{ flex: 1, borderLeft: `1px solid ${HAIR}`, paddingLeft: 22 }}>
            <SecLabel>MY PROVIDERS · BYOK &amp; BUDGET</SecLabel>
            <div style={{ fontSize: 13.5, color: MUTED_D, marginBottom: 6 }}>Anthropic Org Key</div>
            <div style={{ position: "relative", height: 44, marginBottom: 22 }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", background: "rgba(148,163,184,0.10)", border: `1px solid ${HAIR}`, borderRadius: 10, padding: "0 14px", fontFamily: MONO, fontSize: 15, color: BODY_D, opacity: 1 - seal }}>••••••••••••••••</div>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", opacity: seal }}>
                <Pill bg={EMERALD_TINT} fg="#047857" size={12}>🔒 Encrypted at rest · Redacted from logs &amp; manifests</Pill>
              </div>
            </div>
            <div style={{ fontSize: 13.5, color: MUTED_D, marginBottom: 8 }}>Agent Monthly Spend Cap</div>
            <div style={{ height: 8, borderRadius: 999, background: "rgba(148,163,184,0.25)", position: "relative", marginBottom: 12 }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${62 * slider}%`, background: AZURE, borderRadius: 999 }} />
              <div style={{ position: "absolute", top: -6, left: `calc(${62 * slider}% - 10px)`, width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,.45), 0 0 1px rgba(0,0,0,.3)" }} />
            </div>
            <div style={{ fontFamily: MONO, fontSize: 12, color: "#93c5fd", opacity: slider }}>Metered at 1 credit = $0.01 USD</div>
          </div>
        </div>
        <Cursor x={curX} y={curY} press={(f >= 30 && f < 37) || (f >= 48 && f < 66)} />
      </ConsoleShell>
    </Cam>
  );
};

/* ================= S05 · Knowledge: Files, Curate, Scopes & Simulate (390–540) ================= */
const FILES = [
  { name: "returns-policy-v3.pdf", ready: "READY · v3 (prior v1–v2 kept)", scoped: false },
  { name: "product-catalog.md", ready: "READY", scoped: false },
  { name: "internal-margins.xlsx", ready: "Scope: Finance Only", scoped: true },
];
const S05: React.FC = () => {
  const f = useCurrentFrame();
  const push = snap(f, 6, 60);
  const panR = snap(f, 70, 118);
  const q1 = prog(f, 56, 64), q2 = prog(f, 92, 100);
  return (
    <Cam t={`scale(${1.16 + 0.14 * push + 0.04 * panR}) translate(${-46 * panR}px, ${-10 * push}px)`} persp>
      <ConsoleShell active="knowledge">
        <PaneTitle>Knowledge &amp; Retrieval</PaneTitle>
        <div style={{ display: "flex", gap: 24 }}>
          <div style={{ width: 470, flexShrink: 0 }}>
            <SecLabel>KNOWLEDGE FILES &amp; SCOPES</SecLabel>
            {FILES.map((file, i) => {
              const start = 8 + i * 14;
              const st = file.scoped ? 2 : f < start + 10 ? 0 : f < start + 22 ? 1 : 2;
              const p = prog(f, start, start + 8);
              return (
                <div key={file.name} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", marginBottom: 9, borderRadius: 12, background: "rgba(148,163,184,0.06)", border: `1px solid ${HAIR}`, opacity: p }}>
                  <span style={{ fontSize: 14.5, fontWeight: 500, color: "#f1f5f9", flex: 1 }}>{file.name}</span>
                  {file.scoped
                    ? <Pill bg={AMBER_TINT} fg="#b45309" size={11.5}>🔒 {file.ready}</Pill>
                    : st === 2
                      ? <Pill bg={EMERALD_TINT} fg="#047857" size={11.5}>{file.ready}</Pill>
                      : <Pill bg="rgba(148,163,184,0.16)" fg={BODY_D} size={11.5}>{st === 0 ? "Uploading…" : "Indexing…"}</Pill>}
                </div>
              );
            })}
            <div style={{ marginTop: 14, opacity: prog(f, 44, 54) }}>
              <Pill bg="rgba(37,99,235,0.16)" fg="#93c5fd" border="rgba(56,189,248,0.4)" mono size={11.5}>Bound Scope: support_public (pgvector ACL pre-filter)</Pill>
            </div>
            <div style={{ marginTop: 18 }}>
              <SecLabel>CURATE</SecLabel>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontFamily: MONO, fontSize: 12, color: "#0f172a", background: "#e2e8f0", borderRadius: 8, padding: "6px 12px", opacity: prog(f, 50, 58) }}>[#14 · §4.2 30-Day Return Rule]</span>
                {[0, 1, 2].map((i) => <span key={i} style={{ width: 44, height: 26, borderRadius: 8, background: "rgba(148,163,184,0.25)", opacity: prog(f, 54 + i * 4, 62 + i * 4) }} />)}
              </div>
            </div>
          </div>
          <div style={{ flex: 1, borderLeft: `1px solid ${HAIR}`, paddingLeft: 24 }}>
            <SecLabel>SIMULATE · PRE-SCORING ACL TEST</SecLabel>
            <div style={{ opacity: q1 }}>
              <div style={{ fontFamily: MONO, fontSize: 13.5, color: "#e2e8f0", background: "rgba(148,163,184,0.10)", border: `1px solid ${HAIR}`, borderRadius: 10, padding: "10px 14px", marginBottom: 10 }}>"30-day return window?"</div>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 22, opacity: prog(f, 62, 70) }}>
                <span style={{ fontFamily: MONO, fontSize: 12, color: BODY_D }}>[returns-policy-v3.pdf · §4.2]</span>
                <Pill bg={EMERALD_TINT} fg="#047857" size={11.5}>MATCHED</Pill>
              </div>
            </div>
            <div style={{ opacity: q2 }}>
              <div style={{ fontFamily: MONO, fontSize: 13.5, color: "#e2e8f0", background: "rgba(148,163,184,0.10)", border: `1px solid ${HAIR}`, borderRadius: 10, padding: "10px 14px", marginBottom: 10 }}>"What is supplier margin on SKU-40?"</div>
              <div style={{ opacity: prog(f, 98, 106) }}>
                <Pill bg={ROSE_TINT} fg={ROSE} size={12.5}>REFUSED · No authorized evidence</Pill>
              </div>
            </div>
          </div>
        </div>
      </ConsoleShell>
    </Cam>
  );
};

/* ================= S06 · Rules, Guardrails, Catalog Tools & MCP Pinning (540–645) ================= */
const RULES = [
  { t: "Payments above $500 require human approval", s: "Execution pauses in Approvals queue with argument digest.", at: 26 },
  { t: "Idempotency & duplicate guard", s: "Prevent repeated side effects on retries.", at: 44 },
  { t: "Structured response policy", s: "Cite source section or decline when ungrounded.", at: 62 },
];
const S06: React.FC = () => {
  const f = useCurrentFrame();
  const whip = snap(f, 0, 10);
  const drift = snap(f, 10, 95);
  return (
    <Cam t={`scale(1.3) translateX(${170 * (1 - whip) - 36 * drift}px)`} persp>
      <ConsoleShell active="actions">
        <div style={{ display: "flex", gap: 24 }}>
          <div style={{ width: 455, flexShrink: 0 }}>
            <SecLabel>TOOLS &amp; ADMITTED MCP</SecLabel>
            {[
              { n: "order_lookup", tag: "Catalog Template", rows: [["Credential", "•••••• (Redacted)"], ["Pin", "Pinned v1"]] },
              { n: "billing_mcp", tag: "Admitted MCP Server", rows: [["Action", "billing.refund"], ["Pin", "Pinned v1 · Isolated from catalog edits"]] },
            ].map((t, i) => (
              <div key={t.n} style={{ padding: "15px 17px", marginBottom: 12, borderRadius: 14, background: "rgba(148,163,184,0.06)", border: `1px solid ${HAIR}`, opacity: prog(f, 6 + i * 7, 14 + i * 7) }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontFamily: MONO, fontSize: 15.5, fontWeight: 500, color: "#fff" }}>{t.n}</span>
                  <Pill bg="rgba(56,189,248,0.13)" fg="#7dd3fc" size={11}>{t.tag}</Pill>
                </div>
                {t.rows.map(([k, v]) => (
                  <div key={k} style={{ fontSize: 12.5, color: MUTED_D, lineHeight: 1.65 }}>{k}: <span style={{ color: BODY_D, fontFamily: k === "Pin" ? SANS : MONO, fontWeight: k === "Pin" ? 600 : 400 }}>{v}</span></div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ flex: 1, borderLeft: `1px solid ${HAIR}`, paddingLeft: 24 }}>
            <SecLabel>SAFEGUARDS · GUARDRAILS &amp; RULES</SecLabel>
            {RULES.map((r) => {
              const on = f >= r.at + 4;
              const p = prog(f, r.at - 8, r.at + 2);
              return (
                <div key={r.t} style={{ display: "flex", gap: 13, padding: "14px 16px", marginBottom: 11, borderRadius: 14, background: "rgba(148,163,184,0.06)", border: `1px solid ${on ? "rgba(16,185,129,0.4)" : HAIR}`, opacity: p }}>
                  <Toggle on={on} colour={EMERALD} />
                  <div>
                    <div style={{ fontSize: 14.5, fontWeight: 600, color: "#fff", lineHeight: 1.35 }}>{r.t}</div>
                    <div style={{ fontSize: 12.5, color: MUTED_D, marginTop: 3, lineHeight: 1.45 }}>{r.s}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </ConsoleShell>
    </Cam>
  );
};

/* ================= S07 · Draft Try vs. Fixed Evaluations (645–765) ================= */
const EVALS = [
  { n: "Grounded Citation Check", t: "Lexical", at: 52 },
  { n: "High-Value Refund Pause ($1,240 > $500)", t: "State", at: 66 },
  { n: "Out-of-Scope Margin Refusal", t: "Rubric", at: 80 },
];
const S07: React.FC = () => {
  const f = useCurrentFrame();
  const push = snap(f, 0, 50);
  const trace = prog(f, 22, 34);
  const ans = prog(f, 36, 48);
  return (
    <Cam t={`scale(${1.08 + 0.16 * push})`} persp>
      <div style={{ display: "flex", gap: 26, width: 1420 }}>
        <SheetCard w={697} pad="24px 28px">
          <SecLabel light>TRY · MATERIALIZED DRAFT SNAPSHOT</SecLabel>
          <div style={{ fontSize: 15.5, color: INK, background: "#f8fafc", border: `1px solid ${SHEET_EDGE}`, borderRadius: 10, padding: "12px 16px", marginBottom: 16 }}>"Check order #8412 and return eligibility"</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 16, opacity: trace }}>
            <span style={{ fontFamily: MONO, fontSize: 12, background: "#eff6ff", color: "#1d4ed8", borderRadius: 8, padding: "5px 11px" }}>order_lookup(8412) ✓</span>
            <span style={{ fontSize: 13, color: "#94a3b8" }}>→</span>
            <span style={{ fontFamily: MONO, fontSize: 12, background: "#eff6ff", color: "#1d4ed8", borderRadius: 8, padding: "5px 11px" }}>returns-policy-v3.pdf §4.2 ✓</span>
          </div>
          <div style={{ fontSize: 15.5, lineHeight: 1.55, color: "#334155", opacity: ans }}>Order #8412 is out for delivery today. The extra module is return-eligible under the 30-day return policy (§4.2).</div>
        </SheetCard>
        <GlassCard w={697} pad="24px 28px">
          <SecLabel>EVALUATIONS · FIXED DATASET SUITE</SecLabel>
          <div style={{ fontFamily: MONO, fontSize: 12.5, color: MUTED_D, marginBottom: 16 }}>Suite: Support Regression (Pinned Snapshot)</div>
          {EVALS.map((e) => {
            const pass = f >= e.at;
            const p = prog(f, e.at - 22, e.at - 10);
            return (
              <div key={e.n} style={{ display: "flex", alignItems: "center", gap: 11, padding: "12px 15px", marginBottom: 10, borderRadius: 12, background: "rgba(148,163,184,0.06)", border: `1px solid ${pass ? "rgba(16,185,129,0.45)" : HAIR}`, opacity: p }}>
                <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: "#f1f5f9" }}>{e.n}</span>
                <Pill bg="rgba(148,163,184,0.15)" fg={BODY_D} size={11}>{e.t}</Pill>
                {pass ? <Pill bg={EMERALD_TINT} fg="#047857" size={11.5}>PASS</Pill> : <span style={{ fontFamily: MONO, fontSize: 11.5, color: MUTED_D }}>Running…</span>}
              </div>
            );
          })}
        </GlassCard>
      </div>
    </Cam>
  );
};

/* ================= S08 · Compile, Publish Gates & Immutable v1 (765–870) ================= */
const GATES = ["Job contract satisfied", "Org model policy verified", "Knowledge & tool pins locked", "Evaluation suite gate"];
const S08: React.FC = () => {
  const f = useCurrentFrame();
  const push = snap(f, 0, 48);
  const snapIn = prog(f, 48, 55) - prog(f, 63, 72);
  const scale = 1.04 + 0.14 * push + 0.15 * snapIn;
  const published = f >= 56;
  return (
    <Cam t={`scale(${scale})`} persp>
      <ConsoleShell active="validate" status={published
        ? <Pill bg={EMERALD_TINT} fg="#047857" size={11.5}>v1 · IMMUTABLE RELEASE</Pill>
        : <Pill bg={AMBER_TINT} fg={AMBER} size={11.5}>DRAFT</Pill>}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 26, position: "relative" }}>
          <SheetCard w={640} pad="28px 32px">
            <div style={{ fontSize: 19, fontWeight: 600, marginBottom: 18 }}>Compile &amp; Publish Revision</div>
            {GATES.map((g, i) => {
              const p = prog(f, 8 + i * 8, 16 + i * 8);
              return (
                <div key={g} style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 0", borderBottom: i < 3 ? `1px solid #eef2f7` : undefined, opacity: p }}>
                  <span style={{ width: 22, height: 22, borderRadius: "50%", background: EMERALD_TINT, color: "#047857", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12.5, fontWeight: 700 }}>✓</span>
                  <span style={{ flex: 1, fontSize: 15, color: "#1e293b" }}>{g}</span>
                  <Pill bg={EMERALD_TINT} fg="#047857" size={11.5}>PASS</Pill>
                </div>
              );
            })}
            <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ background: published ? "#047857" : AZURE, color: "#fff", fontSize: 15.5, fontWeight: 600, borderRadius: 12, padding: "12px 26px", boxShadow: "0 10px 28px rgba(37,99,235,.35)" }}>{published ? "Published ✓" : "Publish v1"}</div>
              {published && (
                <div style={{ opacity: prog(f, 58, 68) }}>
                  <div style={{ fontSize: 13.5, color: "#1e40af", fontWeight: 600 }}>v1 · Non-destructive rollback ready</div>
                  <div style={{ fontFamily: MONO, fontSize: 11.5, color: "#475569", marginTop: 3 }}>Secrets excluded from manifest</div>
                </div>
              )}
            </div>
          </SheetCard>
          <div style={{ opacity: 1 - prog(f, 58, 66) }}><Cursor x={830} y={428} press={f >= 48 && f < 55} /></div>
        </div>
      </ConsoleShell>
    </Cam>
  );
};

/* ---- S02's entering console: S03's pane at rest (boundary continuity) ---- */
const S03RestPane: React.FC = () => (
  <>
    <PaneTitle right={
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.2, color: MUTED_D }}>OVERVIEW READINESS</span>
        <span style={{ width: 170, height: 7, borderRadius: 999, background: "rgba(148,163,184,0.25)", overflow: "hidden", display: "inline-block" }}>
          <span style={{ display: "block", height: "100%", width: "30%", background: EMERALD, borderRadius: 999 }} />
        </span>
      </div>
    }>Role &amp; Instructions</PaneTitle>
    <SecLabel>OBJECTIVE</SecLabel>
    <SheetCard w={880} pad="18px 22px" style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 17.5, lineHeight: 1.5, color: "#94a3b8", minHeight: 53 }}>Describe what this agent is responsible for…</div>
    </SheetCard>
  </>
);

/* ================= S09 · Channels, Widget & SDKs (870–1050) ================= */
const CHANNELS = [
  { n: "WhatsApp", s: "Webhook verified", x: -330, y: -168 },
  { n: "Messenger", s: "Bound to v1", x: 330, y: -168 },
  { n: "Telegram", s: "Bot verified", x: -330, y: 128 },
  { n: "Website Widget", s: "Quick replies · CSAT", x: 330, y: 128 },
];
const S09: React.FC = () => {
  const f = useCurrentFrame();
  const zoomOut = 1.32 - 0.24 * snap(f, 0, 32);
  const glide = snap(f, 35, 88);
  const wa = prog(f, 45, 62);
  const typing = f >= 74 && f < 88;
  const answer = prog(f, 88, 100);
  return (
    <Cam t={`scale(${zoomOut}) translateX(${-64 * glide}px)`} persp>
      <div style={{ width: 1240, height: 640, position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", top: "42%", transform: "translate(-50%,-50%)", zIndex: 3 }}>
          <Pill bg={EMERALD_TINT} fg="#047857" size={14}>v1 · IMMUTABLE</Pill>
        </div>
        {CHANNELS.map((c, i) => {
          const p = snap(f, 4 + i * 5, 16 + i * 5);
          return (
            <div key={c.n} style={{ position: "absolute", left: `calc(50% + ${c.x * p}px)`, top: `calc(42% + ${c.y * p}px)`, transform: "translate(-50%,-50%)", opacity: p * (1 - wa * 0.25), zIndex: 2 }}>
              <GlassCard w={252} pad="16px 20px">
                <div style={{ fontSize: 16.5, fontWeight: 600, color: "#fff" }}>{c.n}</div>
                <div style={{ fontSize: 12.5, color: EMERALD, marginTop: 3, fontWeight: 500 }}>✓ {c.s}</div>
              </GlassCard>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: "50%", bottom: 6, transform: "translateX(-50%)", fontFamily: MONO, fontSize: 12.5, color: MUTED_D, letterSpacing: 0.6, opacity: prog(f, 26, 40), whiteSpace: "nowrap" }}>
          Python SDK · TypeScript SDK · MCP Server (neryva_mcp) · v1 API
        </div>
        {wa > 0 && (
          <div style={{ position: "absolute", left: "50%", top: "46%", transform: `translate(-50%,-50%) scale(${0.92 + 0.14 * wa})`, opacity: wa, zIndex: 5 }}>
            <SheetCard w={580} pad="20px 24px">
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
                <span style={{ width: 26, height: 26, borderRadius: "50%", background: "#25d366", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>W</span>
                <span style={{ fontSize: 15.5, fontWeight: 600 }}>WhatsApp</span>
                <span style={{ flex: 1 }} />
                <span style={{ fontFamily: MONO, fontSize: 11.5, color: "#94a3b8" }}>09:41</span>
              </div>
              <div style={{ background: "#f1f5f9", borderRadius: "12px 12px 12px 4px", padding: "11px 15px", fontSize: 14.5, lineHeight: 1.5, color: "#1e293b", maxWidth: 440, marginBottom: 10 }}>
                Hi — where is order #8412, and can I return the extra module?
              </div>
              {typing && <div style={{ fontFamily: MONO, fontSize: 13, color: "#94a3b8", marginBottom: 10 }}>● ● ●</div>}
              {answer > 0 && (
                <div style={{ opacity: answer }}>
                  <div style={{ background: "#dcf8c6", borderRadius: "12px 12px 4px 12px", padding: "11px 15px", fontSize: 14.5, lineHeight: 1.5, color: "#1e293b", maxWidth: 460, marginLeft: "auto", marginBottom: 10 }}>
                    Order #8412 is out for delivery today. Unused modules qualify under our 30-day return policy (§4.2).
                    <span style={{ fontFamily: MONO, fontSize: 11, color: "#64748b", marginLeft: 8 }}>09:41 ✓✓</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontFamily: MONO, fontSize: 11, color: "#64748b", background: "#f8fafc", border: `1px solid ${SHEET_EDGE}`, borderRadius: 7, padding: "3px 9px" }}>Tool: order_lookup · Scope: support_public · 312 ms</span>
                  </div>
                </div>
              )}
            </SheetCard>
          </div>
        )}
      </div>
    </Cam>
  );
};

/* ================= S10 · Live Approval Pause, Step-Up & Audit (1050–1296) ================= */
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const surge = 0.96 + 0.1 * snap(f, 0, 36);
  const taskIn = prog(f, 0, 14);
  const barRun = lin(f, 4, 28) * 55;
  const paused = f >= 28;
  const approved = f >= 128;
  const barW = approved ? 55 + 45 * prog(f, 128, 144) : barRun;
  return (
    <Cam t={`scale(${surge})`} persp>
      <div style={{ position: "relative", width: 820 }}>
        <GlassCard w={820} pad="26px 32px">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18, opacity: taskIn }}>
            <Pill bg="rgba(37,211,102,0.16)" fg="#4ade80" size={11.5}>WhatsApp</Pill>
            <span style={{ fontSize: 16, color: "#f1f5f9", fontWeight: 500 }}>Refund request · Order #8412 ($1,240.00)</span>
          </div>
          <div style={{ height: 9, borderRadius: 999, background: "rgba(148,163,184,0.22)", overflow: "hidden", marginBottom: 18 }}>
            <div style={{ height: "100%", width: `${barW}%`, background: approved ? EMERALD : paused ? AMBER : GLOW, borderRadius: 999 }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <span style={{ fontSize: 17, fontWeight: 600, color: "#fff" }}>Approvals Queue · Role: Owner / Admin</span>
            <span style={{ flex: 1 }} />
            {approved
              ? <Pill bg={EMERALD_TINT} fg="#047857" size={12}>APPROVED · EXECUTED (idempotent)</Pill>
              : paused && <Pill bg={AMBER_TINT} fg="#b45309" size={12}>PAUSED · PENDING APPROVAL</Pill>}
          </div>
          {[
            ["Target Tool", "billing_mcp → billing.refund"],
            ["Argument Digest", "order: #8412 · amount: $1,240.00 · reason: return_eligible"],
            ["Gate Trigger", "policy_rule > $500 · step-up authentication required"],
          ].map(([k, v], i) => (
            <div key={k} style={{ display: "flex", gap: 14, padding: "9px 0", borderBottom: i < 2 ? `1px solid ${HAIR}` : undefined, opacity: prog(f, 30 + i * 7, 40 + i * 7), fontSize: 13.5 }}>
              <span style={{ fontFamily: MONO, fontSize: 12, color: MUTED_D, width: 132, flexShrink: 0, paddingTop: 2 }}>{k.toUpperCase()}</span>
              <span style={{ fontFamily: MONO, fontSize: 13, color: "#e2e8f0" }}>{v}</span>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 20 }}>
            {f >= 96 && <span style={{ opacity: prog(f, 96, 104) }}><Pill bg={EMERALD_TINT} fg="#047857" size={12.5}>Step-up verified ✓</Pill></span>}
            <span style={{ flex: 1 }} />
            {approved
              ? <div style={{ background: "rgba(16,185,129,0.14)", border: "1px solid rgba(16,185,129,0.45)", color: "#6ee7b7", fontSize: 15, fontWeight: 600, borderRadius: 12, padding: "11px 26px" }}>Approved ✓</div>
              : <div style={{ background: EMERALD, color: "#fff", fontSize: 15, fontWeight: 600, borderRadius: 12, padding: "11px 26px", opacity: paused ? 1 : 0.35, boxShadow: "0 10px 26px rgba(16,185,129,.35)" }}>Approve</div>}
          </div>
          <div style={{ opacity: 1 - prog(f, 118, 128) }}><Cursor x={668} y={392} press={f >= 120 && f < 127} /></div>
        </GlassCard>
        <div style={{ display: "flex", gap: 12, marginTop: 20, justifyContent: "center" }}>
          {[
            ["Insights", "1,420 credits used · $14.20", 160],
            ["Governance Block", "Time-bounded kill switch ready", 184],
            ["Activity Audit", "Hash-chained trail · Verified", 208],
          ].map(([k, v, at]) => {
            const p = prog(f, at as number, (at as number) + 18);
            return (
              <div key={k as string} style={{ opacity: p, transform: `translateY(${16 * (1 - p)}px)`, background: "rgba(11,17,30,0.85)", border: `1px solid ${EDGE}`, borderRadius: 999, padding: "9px 18px", fontSize: 13, color: BODY_D, whiteSpace: "nowrap" }}>
                <span style={{ fontWeight: 600, color: "#fff" }}>{k}</span> · {v}
              </div>
            );
          })}
        </div>
      </div>
    </Cam>
  );
};

/* ================= S11 · Control Loop Pull-Back (1296–1386) ================= */
const LOOP4 = ["Build · Contract & Rules", "Ground · BYOK & Knowledge", "Gate · Try & Evals", "Operate · Channels & Approvals"];
const S11: React.FC = () => {
  const f = useCurrentFrame();
  const scale = 1.12 - 0.22 * snap(f, 0, 78);
  const compress = prog(f, 55, 88);
  return (
    <Cam t={`scale(${scale})`}>
      <div style={{ display: "flex", gap: 22 - 12 * compress, transform: `scale(${1 - 0.05 * compress})` }}>
        {LOOP4.map((c, i) => {
          const p = snap(f, i * 6, 12 + i * 6);
          return (
            <div key={c} style={{ opacity: p, transform: `translateY(${14 * (1 - p)}px)` }}>
              <GlassCard w={342} pad="22px 24px">
                <div style={{ fontSize: 16.5, fontWeight: 600, color: "#fff", lineHeight: 1.4 }}>{c}</div>
              </GlassCard>
            </div>
          );
        })}
      </div>
    </Cam>
  );
};

/* ================= S12 · Brand Close Lockup (1386–1506) ================= */
const S12: React.FC = () => {
  const f = useCurrentFrame();
  const e = prog(f, 2, 10), h = prog(f, 8, 20), b = prog(f, 16, 26);
  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
      <div style={{ fontFamily: MONO, fontSize: 15, letterSpacing: 3.2, color: "#93C5FD", opacity: e, marginBottom: 26 }}>AGENT STUDIO</div>
      <div style={{ fontSize: 44, fontWeight: 500, color: "#fff", textAlign: "center", lineHeight: 1.28, letterSpacing: -0.5, opacity: h, transform: `translateY(${10 * (1 - h)}px)` }}>
        Configure with structure. Verify before you ship.<br />Supervise live.
      </div>
      <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "0.18em", color: "#fff", opacity: b, marginTop: 40 }}>NERYVA</div>
    </AbsoluteFill>
  );
};

/* ================= root (polish-pass frame map, 1506 frames) ================= */
export const Film22: React.FC<{ textless?: boolean }> = ({ textless }) => (
  <AbsoluteFill style={{ background: VOID }}>
    <Sequence from={0} durationInFrames={1296}><PlateBG variant="p1" /></Sequence>
    <Sequence from={1296} durationInFrames={210}><PlateBG variant="p2" /></Sequence>
    <Sequence from={1461} durationInFrames={45}><P2Settle /></Sequence>
    {!textless && <Sequence from={1050} durationInFrames={246}><AbsoluteFill style={{ background: "rgba(2,4,9,0.32)" }} /></Sequence>}
    <Audio src={staticFile("audio/score-v23.wav")} />
    {!textless && (
      <>
        <Sequence from={0} durationInFrames={90}><S01 /></Sequence>
        <Sequence from={90} durationInFrames={90}><S02 consoleNode={<ConsoleShell active="agent"><S03RestPane /></ConsoleShell>} /></Sequence>
        <Sequence from={180} durationInFrames={105}><S03 /></Sequence>
        <Sequence from={285} durationInFrames={105}><S04 /></Sequence>
        <Sequence from={390} durationInFrames={150}><S05 /></Sequence>
        <Sequence from={540} durationInFrames={105}><S06 /></Sequence>
        <Sequence from={645} durationInFrames={120}><S07 /></Sequence>
        <Sequence from={765} durationInFrames={105}><S08 /></Sequence>
        <Sequence from={870} durationInFrames={180}><S09 /></Sequence>
        <Sequence from={1050} durationInFrames={246}><S10 /></Sequence>
        <Sequence from={1296} durationInFrames={90}><S11 /></Sequence>
        <Sequence from={1386} durationInFrames={120}><S12 /></Sequence>
      </>
    )}
  </AbsoluteFill>
);
