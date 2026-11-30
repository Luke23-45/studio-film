import React from "react";
import {
  AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, Series, interpolate, spring, staticFile, useCurrentFrame,
} from "remotion";
import { loadFont } from "@remotion/fonts";

// PHASEFORGE FILM — screenplan v1.1 (docs/PHASEFORGE-SCREENPLAN.md)
// Colour psychology (v1.1 polarity split, ratios measured on the #0B111E glass):
//  - Dark stage: obsidian void + cobalt/cyan/teal = the routing science (cool, instrumental).
//  - Bright foregrounds on dark are #3B82F6 / #60A5FA / #94A3B8 / #818CF8 — #2458D3 is FILLS ONLY on dark
//    (3.01:1 as a stroke fails), and the stamp colour on the one white sheet.
//  - #475569 / #64748B never carry text on dark: grooves and band fills only.
//  - The single #F8FAFC sheet (S08) is the orthogonal axis made visible: light, editorial, final.
//  - No alarm red anywhere: the null result is stated in slate, with confidence, never apologised for.
// Track A is a deterministic light field keyed to the G1 stills (no I2V, no loop seams) + seeded noise dither.
// Track C specimens are genuine robomimic renders ONLY (public/plates/pf-*.mp4) — never generated imagery.

loadFont("Inter", [
  { url: staticFile("fonts/Inter-400.woff2"), format: "woff2", weight: "400" },
  { url: staticFile("fonts/Inter-500.woff2"), format: "woff2", weight: "500" },
  { url: staticFile("fonts/Inter-600.woff2"), format: "woff2", weight: "600" },
  { url: staticFile("fonts/Inter-700.woff2"), format: "woff2", weight: "700" },
]).catch(() => undefined);
loadFont("IBM Plex Mono", [
  { url: staticFile("fonts/IBMPlexMono-400.woff2"), format: "woff2", weight: "400" },
  { url: staticFile("fonts/IBMPlexMono-500.woff2"), format: "woff2", weight: "500" },
  { url: staticFile("fonts/IBMPlexMono-600.woff2"), format: "woff2", weight: "600" },
]).catch(() => undefined);

export const DURPF = 1440;
const FPS = 30;
const INTER = "Inter, sans-serif";
const MONO = "'IBM Plex Mono', monospace";
const VOID = "#050811";
const GLASS = "rgba(11,17,30,0.92)";
const EDGE = "rgba(148,163,184,0.22)";
const COBALT = "#2458D3";       // fills on dark / stamp on the sheet
const BRIGHT = "#3B82F6";       // strokes + text on dark
const BRIGHTER = "#60A5FA";
const CYAN = "#0EA5E9";
const TEAL = "#14B8A6";
const INDIGO_L = "#818CF8";
const SKY = "#93C5FD";
const NULL_T = "#94A3B8";       // null/controls typography on dark
const GROOVE = "#475569";
const WHITE = "#FFFFFF";
const SHEET = "#F8FAFC";
const INK = "#0F172A";
const INK2 = "#334155";

const OffCtx = React.createContext(0); // within-shot trim offset (choreography clock)
const GFCtx = React.createContext(0);  // global frame base (light-field drift clock)
const useF = () => useCurrentFrame() + React.useContext(OffCtx);
const spr = (f: number, at: number, cfg = { damping: 24, stiffness: 210, mass: 0.9 }) =>
  spring({ frame: f - at, fps: FPS, config: cfg });
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// Deterministic light field keyed to the locked G1 stills + mandatory dither.
const LightField: React.FC<{ variant: "drift" | "settle"; settle?: number }> = ({ variant, settle = 0 }) => {
  const g = useCurrentFrame() + React.useContext(GFCtx);
  const driftX = variant === "drift" ? interpolate(g, [0, 1200], [-30, 30], { extrapolateRight: "clamp" }) : 0;
  const blobAx = variant === "drift" ? 34 + Math.sin(g / 340) * 3 : interpolate(settle, [0, 1], [34, 50]);
  const blobBx = variant === "drift" ? 68 + Math.cos(g / 410) * 3 : interpolate(settle, [0, 1], [68, 50]);
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <Img
        src={staticFile(variant === "drift" ? "plates/pf-p1-still.png" : "plates/pf-p2-still.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `translateX(${driftX}px) scale(1.07)`, opacity: 0.92 }}
      />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 46% 40% at ${blobAx}% 46%, rgba(36,88,211,0.20), transparent 70%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 40% 34% at ${blobBx}% 62%, rgba(20,184,166,0.10), transparent 70%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 120% 105% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
      <Img src={staticFile("plates/noise.png")} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.05, mixBlendMode: "soft-light" }} />
    </AbsoluteFill>
  );
};

const Glass: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div style={{
    background: GLASS, border: `1px solid ${EDGE}`, borderTop: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 16, boxShadow: "0 24px 60px rgba(0,0,0,0.45)", ...style,
  }}>{children}</div>
);

const Mono: React.FC<{ size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ size = 13, color = SKY, children, style }) => (
  <div style={{ fontFamily: MONO, fontSize: size, letterSpacing: "0.14em", color, ...style }}>{children}</div>
);

// Genuine robomimic specimen in a double-ruled frame, caption tag always attached.
const Specimen: React.FC<{ src: string; tag: string; w: number; h: number; startFrom?: number; dark?: boolean }> = ({ src, tag, w, h, startFrom = 0, dark = false }) => (
  <div style={{ width: w }}>
    <div style={{
      width: w, height: h, borderRadius: 10, overflow: "hidden", position: "relative",
      border: "1px solid rgba(148,163,184,0.35)", outline: "1px solid rgba(148,163,184,0.16)", outlineOffset: 5,
      background: "#0B111E",
    }}>
      <OffthreadVideo src={staticFile(src)} muted playbackRate={1.5} startFrom={startFrom} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ fontFamily: MONO, fontSize: dark ? 11 : 12.5, letterSpacing: "0.12em", color: dark ? "#64748B" : NULL_T, marginTop: 14, textAlign: "center", lineHeight: 1.5 }}>{tag}</div>
  </div>
);

/* ---------------- S01 · Can specimen hook (0–105) ---------------- */
const PFS01: React.FC = () => {
  const f = useF();
  const cam = { transform: `translateX(${interpolate(f, [0, 105], [-40, 0], { easing: ease })}px) scale(${interpolate(f, [0, 105], [1, 1.04])})` };
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", ...cam }}>
        <div style={{ opacity: fade(f, 0, 10), transform: `translateY(${interpolate(spr(f, 0), [0, 1], [26, 0])}px)` }}>
          <Specimen src="plates/pf-can.mp4" tag="CAN · SIMULATION RENDER · 1.5×" w={780} h={560} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 296, display: "flex", justifyContent: "center", gap: 104, opacity: fade(f, 18, 24) }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{
              width: 13, height: 13, borderRadius: "50%", background: CYAN, boxShadow: `0 0 16px ${CYAN}`,
              opacity: spr(f, 18 + i * 4),
              transform: `translateY(${[18, 7, 0, 2, 9, 19][i]}px) scale(${spr(f, 18 + i * 4)})`,
            }} />
          ))}
        </div>
        <div style={{
          position: "absolute", bottom: 118, left: 0, right: 0, textAlign: "center", opacity: fade(f, 48, 58),
          transform: `translateY(${interpolate(fade(f, 48, 58), [0, 1], [16, 0])}px)`,
          fontFamily: INTER, fontWeight: 500, fontSize: 39, letterSpacing: "-0.02em", color: WHITE,
        }}>Most MoE robotics claims stop at clean routing.</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S02 · Thesis turn (105–195) ---------------- */
const PFS02: React.FC = () => {
  const f = useF();
  const lines = ["Cluster by kinematics.", "Hold every control constant.", "Measure routing and success apart."];
  const beats = [4, 20, 38];
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(f, [0, 26], [1.12, 1], { easing: ease })})` }}>
        <div style={{ width: interpolate(f, [0, 14], [0, 720], { extrapolateRight: "clamp" }), height: 1, background: "rgba(148,163,184,0.4)", marginBottom: 54 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 30, alignItems: "center" }}>
          {lines.map((t, i) => (
            <div key={t} style={{
              fontFamily: INTER, fontWeight: 500, fontSize: 50, letterSpacing: "-0.035em", color: WHITE,
              opacity: spr(f, beats[i]), transform: `translateY(${interpolate(spr(f, beats[i]), [0, 1], [22, 0])}px)`,
            }}>{t}</div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S03 · Preflight-locked matrix (195–300) ---------------- */
const PFS03: React.FC = () => {
  const f = useF();
  const fams = [
    { name: "Trajectory-Derived", hi: true },
    { name: "Rule-Based", hi: false },
    { name: "Random", hi: false },
  ];
  const tasks = ["Lift", "Can", "Square", "ToolHang", "Transport"];
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(f, [0, 105], [1, 1.08], { easing: ease })})` }}>
        <Glass style={{ width: 1040, padding: "34px 40px 30px", opacity: fade(f, 0, 10) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <Mono size={14}>PREFLIGHT-LOCKED MATRIX · ZERO POST-HOC TUNING</Mono>
            <Mono size={13} color={NULL_T}>10 METHODS × 5 TASKS × MATCHED ARMS</Mono>
          </div>
          <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 12 }}>
            {fams.map((fam, ri) => (
              <div key={fam.name} style={{
                display: "flex", alignItems: "center", gap: 14, padding: "15px 18px", borderRadius: 10,
                background: fam.hi ? "rgba(36,88,211,0.20)" : "rgba(148,163,184,0.05)",
                border: `1px solid ${fam.hi ? "rgba(59,130,246,0.55)" : "rgba(148,163,184,0.14)"}`,
                opacity: spr(f, 8 + ri * 4), transform: `translateX(${interpolate(spr(f, 8 + ri * 4), [0, 1], [-18, 0])}px)`,
              }}>
                <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 19, color: fam.hi ? WHITE : NULL_T, width: 218 }}>{fam.name}</div>
                <div style={{ display: "flex", gap: 8, flex: 1 }}>
                  {tasks.map((t) => (
                    <div key={t} style={{
                      fontFamily: MONO, fontSize: 12.5, letterSpacing: "0.06em", padding: "6px 11px", borderRadius: 6,
                      color: fam.hi ? SKY : "rgba(148,163,184,0.75)", border: `1px solid ${fam.hi ? "rgba(147,197,253,0.35)" : "rgba(148,163,184,0.16)"}`,
                    }}>{t}</div>
                  ))}
                </div>
                <Mono size={11.5} color={fam.hi ? BRIGHTER : "rgba(148,163,184,0.6)"}>MATCHED ARMS</Mono>
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 24, background: COBALT, color: WHITE, borderRadius: 10, padding: "15px 20px", textAlign: "center",
            fontFamily: INTER, fontWeight: 500, fontSize: 17.5, opacity: spr(f, 72), transform: `scale(${interpolate(spr(f, 72), [0, 1], [0.96, 1])})`,
          }}>Trajectory-Derived vs. Rule-Based vs. Random — Margin Loss Off · Same Encoder, Experts &amp; Optimizer</div>
        </Glass>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S04 · Change-point prototypes (300–420) ---------------- */
const PFS04: React.FC = () => {
  const f = useF();
  const cents = [120, 300, 480, 660, 840, 990];
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 1080, transform: `translateX(${interpolate(f, [0, 120], [30, -30], { easing: ease })}px)` }}>
          <Mono size={13.5} style={{ opacity: fade(f, 0, 8) }}>CHANGE-POINT SEGMENTATION → K = 6 LATENT CENTROIDS</Mono>
          <svg width={1080} height={210} viewBox="0 0 1080 210" style={{ marginTop: 10 }}>
            <path d="M 20 170 C 180 60, 300 190, 470 100 S 800 30, 1060 90" fill="none" stroke={BRIGHT} strokeWidth={2.5}
              strokeDasharray={1200} strokeDashoffset={1200 * (1 - fade(f, 0, 34))} strokeLinecap="round" />
            {cents.map((x, i) => {
              const y = [118, 128, 108, 74, 62, 82][i];
              const s = spr(f, 6 + i * 4);
              return (
                <g key={i} opacity={s}>
                  <circle cx={x} cy={y} r={11 * s} fill={VOID} stroke={CYAN} strokeWidth={2.5} />
                  <text x={x} y={y - 22} textAnchor="middle" fill={SKY} fontSize={14} fontFamily="'IBM Plex Mono', monospace">C{i + 1}</text>
                </g>
              );
            })}
          </svg>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8, opacity: fade(f, 36, 46) }}>
            {["State Encoder", "Prototype Router"].map((t) => (
              <React.Fragment key={t}>
                <div style={{ padding: "13px 20px", borderRadius: 10, background: "rgba(36,88,211,0.18)", border: `1px solid rgba(59,130,246,0.5)`, fontFamily: INTER, fontWeight: 600, fontSize: 17, color: WHITE }}>{t}</div>
                <div style={{ color: BRIGHTER, fontSize: 20 }}>→</div>
              </React.Fragment>
            ))}
            <div style={{ display: "flex", gap: 7 }}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} style={{
                  width: 62, height: 46, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: MONO, fontSize: 15, color: n === 3 ? WHITE : NULL_T,
                  background: n === 3 ? COBALT : "rgba(148,163,184,0.07)", border: `1px solid ${n === 3 ? BRIGHT : "rgba(148,163,184,0.2)"}`,
                  boxShadow: n === 3 && f >= 58 ? `0 0 22px rgba(14,165,233,0.55)` : "none",
                }}>E{n}</div>
              ))}
            </div>
            <div style={{ marginLeft: 10, fontFamily: MONO, fontSize: 13, letterSpacing: "0.1em", color: CYAN, opacity: fade(f, 58, 66) }}>HARD TOP-1 ROUTE → E3</div>
          </div>
          <div style={{ marginTop: 30, fontFamily: MONO, fontSize: 14.5, color: NULL_T, opacity: fade(f, 84, 92) }}>
            β = 0.0 Initialization — Bit-identical to direct-action baseline at step 0.
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S05 · Two-stage training (420–525) ---------------- */
const PFS05: React.FC = () => {
  const f = useF();
  const card = (title: string, sub: string, at: number) => (
    <Glass style={{
      width: 500, padding: "30px 32px", opacity: spr(f, at),
      transform: `translateY(${interpolate(spr(f, at), [0, 1], [24, 0])}px)`,
    }}>
      <Mono size={12.5} color={BRIGHTER}>{title.split("·")[0].trim().toUpperCase()}</Mono>
      <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 24, color: WHITE, marginTop: 10, lineHeight: 1.25 }}>{title.split("·")[1].trim()}</div>
      <div style={{ fontFamily: MONO, fontSize: 14, color: NULL_T, marginTop: 12 }}>{sub}</div>
    </Glass>
  );
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(f, [0, 40], [1.06, 1], { easing: ease })})` }}>
        <div style={{ display: "flex", gap: 28 }}>
          {card("Stage 1 · Phase-Supervised Generalist", "100 epochs · 6-way phase head", 4)}
          {card("Stage 2 · Bootstrapped Hard-Routing MoE", "200 epochs · per-epoch telemetry", 12)}
        </div>
        <div style={{ width: 1028, marginTop: 40, opacity: fade(f, 62, 72) }}>
          <div style={{ height: 1, background: "rgba(59,130,246,0.5)", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: -3, width: 7, height: 7, borderRadius: "50%", background: BRIGHT }} />
            <div style={{ position: "absolute", right: 0, top: -3, width: 7, height: 7, borderRadius: "50%", background: BRIGHT }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
            {["NMI", "Switch Rate", "Expert Balance", "Entropy"].map((t) => (
              <Mono key={t} size={13.5} color={SKY}>{t.toUpperCase()}</Mono>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S06 · NMI + switch rate (525–645) ---------------- */
const ChartPanel: React.FC<{ title: string; children: React.ReactNode; at: number }> = ({ title, children, at }) => {
  const f = useF();
  return (
    <Glass style={{ width: 500, padding: "26px 30px 22px", opacity: spr(f, at), transform: `translateY(${interpolate(spr(f, at), [0, 1], [22, 0])}px)` }}>
      <Mono size={12.5}>{title}</Mono>
      {children}
    </Glass>
  );
};
const PFS06: React.FC = () => {
  const f = useF();
  const H = 300; // plot height px, axis 0..1 (NMI) / 0..0.15 (switch)
  const bar = (val: number, max: number, color: string, label: string, value: string, at: number, fromTop = false) => {
    const p = spr(f, at);
    const h = (val / max) * H * (fromTop ? 1 : p);
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 92 }}>
        <div style={{ fontFamily: MONO, fontSize: 16, color: WHITE }}>{value}</div>
        <div style={{ width: 62, height: H, display: "flex", alignItems: fromTop ? "flex-start" : "flex-end" }}>
          <div style={{ width: 62, height: h, borderRadius: 5, background: color, boxShadow: `0 0 18px ${color}55` }} />
        </div>
        <div style={{ fontFamily: INTER, fontSize: 13.5, color: NULL_T }}>{label}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(f, [0, 120], [1, 1.06], { easing: ease })})` }}>
        <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>
          <ChartPanel title="PHASE–EXPERT ALIGNMENT (NMI) · AXIS 0.00–1.00" at={2}>
            <div style={{ display: "flex", gap: 8, marginTop: 16, position: "relative" }}>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 34 + (0.08 / 1) * H, height: (0.02 / 1) * H, background: "rgba(100,116,139,0.30)", borderTop: "1px dashed rgba(148,163,184,0.5)", borderBottom: "1px dashed rgba(148,163,184,0.5)" }} />
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: H + 44, paddingBottom: 36, fontFamily: MONO, fontSize: 10.5, color: "rgba(148,163,184,0.7)", textAlign: "right", width: 30 }}>
                <span>1.00</span><span>0.75</span><span>0.50</span><span>0.25</span><span>0.00</span>
              </div>
              {bar(0.67, 1, `linear-gradient(180deg, ${CYAN}, ${COBALT})`, "Can", "0.67", 8)}
              {bar(0.51, 1, `linear-gradient(180deg, ${BRIGHTER}, ${COBALT})`, "Square", "0.51", 14)}
              <div style={{ alignSelf: "flex-end", marginBottom: 40, marginLeft: 6, fontFamily: MONO, fontSize: 11.5, color: NULL_T, lineHeight: 1.5 }}>
                MATCHED<br />CONTROLS<br />BAND<br /><span style={{ color: WHITE }}>0.07–0.09</span>
              </div>
            </div>
          </ChartPanel>
          <ChartPanel title="ROUTING-SWITCH CHATTER RATE · AXIS 0.00–0.15" at={8}>
            <div style={{ display: "flex", gap: 8, marginTop: 16, position: "relative" }}>
              <div style={{ position: "absolute", left: 38, right: 0, top: H - (0.11 / 0.15) * H + 24, height: ((0.11 - 0.10) / 0.15) * H, background: "rgba(100,116,139,0.30)" }} />
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: H + 44, paddingBottom: 36, fontFamily: MONO, fontSize: 10.5, color: "rgba(148,163,184,0.7)", textAlign: "right", width: 30 }}>
                <span>0.15</span><span>0.10</span><span>0.05</span><span>0.00</span>
              </div>
              {/* bars settle DOWNWARD from the controls band (~0.105) to the teal floor */}
              {[["Can", 0.04, 10], ["Square", 0.07, 16]].map(([label, val, at]) => {
                const p = spr(f, at as number);
                const cur = interpolate(p, [0, 1], [0.105, val as number]);
                return (
                  <div key={label as string} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: 92 }}>
                    <div style={{ fontFamily: MONO, fontSize: 16, color: WHITE }}>{(val as number).toFixed(2)}</div>
                    <div style={{ width: 62, height: H, display: "flex", alignItems: "flex-end" }}>
                      <div style={{ width: 62, height: (cur / 0.15) * H, borderRadius: 5, background: `linear-gradient(180deg, ${TEAL}, #0F766E)`, boxShadow: "0 0 18px rgba(20,184,166,0.35)" }} />
                    </div>
                    <div style={{ fontFamily: INTER, fontSize: 13.5, color: NULL_T }}>{label}</div>
                  </div>
                );
              })}
              <div style={{ alignSelf: "flex-start", marginTop: 58, marginLeft: 6, fontFamily: MONO, fontSize: 11.5, color: NULL_T, lineHeight: 1.5 }}>
                CONTROLS<br />BAND<br /><span style={{ color: WHITE }}>0.10–0.11</span>
              </div>
            </div>
          </ChartPanel>
        </div>
        <div style={{
          marginTop: 34, fontFamily: INTER, fontWeight: 600, fontSize: 34, letterSpacing: "-0.02em", color: WHITE,
          opacity: spr(f, 82), transform: `translateY(${interpolate(spr(f, 82), [0, 1], [16, 0])}px)`,
        }}>Routing organization moved decisively.</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S07 · Phase → Expert connectome (645–765) ---------------- */
const PFS07: React.FC = () => {
  const f = useF();
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(f, [0, 120], [1.10, 1.02], { easing: ease })})` }}>
        <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
          <Specimen src="plates/pf-can-b.mp4" tag="CAN · SIMULATION RENDER · 1.5×" w={520} h={520} startFrom={0} />
          <div style={{ position: "relative", width: 470 }}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const s = spr(f, 12 + i * 13);
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: 15, opacity: s }}>
                  <div style={{
                    width: 148, padding: "10px 0", textAlign: "center", borderRadius: 8, fontFamily: MONO, fontSize: 13.5, color: SKY,
                    border: `1px solid rgba(129,140,248,0.5)`, background: "rgba(99,102,241,0.13)",
                  }}>PHASE {i + 1}</div>
                  <svg width={150} height={26} viewBox="0 0 150 26">
                    <path d={`M 2 13 C 55 ${4 + i * 3}, 95 ${22 - i * 3}, 148 13`} fill="none" stroke={CYAN} strokeWidth={2}
                      strokeDasharray={160} strokeDashoffset={160 * (1 - s)} strokeLinecap="round" />
                  </svg>
                  <div style={{
                    width: 64, padding: "10px 0", textAlign: "center", borderRadius: 8, fontFamily: MONO, fontSize: 14.5, color: WHITE,
                    background: COBALT, border: `1px solid ${BRIGHT}`, boxShadow: "0 0 16px rgba(14,165,233,0.35)",
                  }}>E{i + 1}</div>
                </div>
              );
            })}
            <Mono size={11.5} color="rgba(148,163,184,0.7)" style={{ marginTop: 4 }}>KINEMATIC PHASE → DEDICATED EXPERT · HARD TOP-1</Mono>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S08 · The white findings sheet (765–900) ---------------- */
const DotRow: React.FC<{
  task: string; pf: number; controls: number[]; pfLabel: string; cLabel: string; at: number; note?: string;
}> = ({ task, pf, controls, pfLabel, cLabel, at, note }) => {
  const f = useF();
  const s = spr(f, at);
  const X = (v: number) => 46 + (v / 100) * 520;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: s, transform: `translateX(${interpolate(s, [0, 1], [-14, 0])}px)` }}>
      <div style={{ width: 108, fontFamily: INTER, fontWeight: 600, fontSize: 20, color: INK }}>{task}</div>
      <div style={{ position: "relative", width: 566, height: 34 }}>
        <div style={{ position: "absolute", left: 46, right: 0, top: 16, height: 2, background: "#E2E8F0" }} />
        {controls.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: X(c) - 7, top: 10, width: 14, height: 14, borderRadius: "50%", background: "#94A3B8", border: "2px solid #CBD5E1" }} />
        ))}
        <div style={{ position: "absolute", left: X(pf) - 9, top: 8, width: 18, height: 18, borderRadius: "50%", background: COBALT, border: "2.5px solid #1E40AF", boxShadow: "0 2px 8px rgba(36,88,211,0.45)", zIndex: 2 }} />
      </div>
      <div style={{ width: 218, fontFamily: MONO, fontSize: 15, color: INK, fontVariantNumeric: "tabular-nums", textAlign: "right" }}>
        <span style={{ color: COBALT, fontWeight: 600 }}>{pfLabel}</span>
        <span style={{ color: "#64748B" }}> · {cLabel}</span>
        {note && <div style={{ fontSize: 11.5, color: "#64748B", marginTop: 2 }}>{note}</div>}
      </div>
    </div>
  );
};
const PFS08: React.FC = () => {
  const f = useF();
  const s = spr(f, 0, { damping: 26, stiffness: 240, mass: 0.9 });
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{
          width: 1180, background: SHEET, borderRadius: 16, border: "1px solid #E2E8F0",
          boxShadow: "0 34px 90px rgba(0,0,0,0.55)", padding: "36px 44px 30px",
          transform: `scale(${interpolate(s, [0, 1], [0.94, 1.03])})`, opacity: fade(f, 0, 6),
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div style={{ fontFamily: MONO, fontSize: 14, letterSpacing: "0.14em", color: COBALT, fontWeight: 600 }}>AXIS 2 · CLOSED-LOOP EVALUATION (HOLM-ADJUSTED)</div>
            <div style={{ fontFamily: MONO, fontSize: 11.5, color: "#64748B" }}>● PHASEFORGE&nbsp;&nbsp;● MATCHED CONTROLS</div>
          </div>
          <div style={{ display: "flex", gap: 30, marginTop: 30 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 30, flex: 1 }}>
              <DotRow task="Can" pf={76.0} controls={[73.3, 68.7]} pfLabel="76.0%" cLabel="73.3 · 68.7" at={10} />
              <DotRow task="Square" pf={26.7} controls={[28.0, 31.3]} pfLabel="26.7%" cLabel="28.0 · 31.3" at={14} note="softmax 35.3% · plain enc. 32.0%" />
              <DotRow task="ToolHang" pf={0} controls={[0, 0]} pfLabel="0%" cLabel="0 · 0" at={18} note="0% across every evaluated method" />
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 10.5, color: "#64748B", paddingLeft: 172, paddingRight: 236, marginTop: -16 }}>
                <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Specimen src="plates/pf-square.mp4" tag="SQUARE · SIMULATION RENDER · 1.5×" w={168} h={168} dark />
              <Specimen src="plates/pf-toolhang.mp4" tag="TOOLHANG · SIMULATION RENDER · 1.5×" w={168} h={168} startFrom={90} dark />
            </div>
          </div>
          <div style={{ borderTop: `2px solid ${INK2}`, marginTop: 26, paddingTop: 18, opacity: fade(f, 92, 102) }}>
            <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 23, color: INK, letterSpacing: "-0.01em" }}>
              No significant closed-loop gain. <span style={{ color: INK2 }}>Routing alignment ≠ task success.</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S09 · Twin gauges (900–1050) ---------------- */
const Gauge: React.FC<{ title: string; sub: string; needle: number; color: string; at: number }> = ({ title, sub, needle, color, at }) => {
  const f = useF();
  const s = spr(f, at);
  const ang = interpolate(s, [0, 1], [-90, -90 + needle * 180]);
  const arc = (r: number, a0: number, a1: number) => {
    const p = (a: number) => [150 + r * Math.cos((a * Math.PI) / 180), 150 + r * Math.sin((a * Math.PI) / 180)];
    const [x0, y0] = p(a0); const [x1, y1] = p(a1);
    return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  return (
    <div style={{ textAlign: "center", opacity: s }}>
      <svg width={300} height={168} viewBox="0 0 300 168">
        <path d={arc(118, 180, 360)} fill="none" stroke={GROOVE} strokeWidth={13} strokeLinecap="round" opacity={0.55} />
        <path d={arc(118, 180, 180 + needle * 180 * s)} fill="none" stroke={color} strokeWidth={13} strokeLinecap="round" />
        <g transform={`rotate(${ang} 150 150)`}>
          <line x1={150} y1={150} x2={150} y2={52} stroke={color} strokeWidth={4} strokeLinecap="round" />
        </g>
        <circle cx={150} cy={150} r={10} fill={color} />
      </svg>
      <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 19, letterSpacing: "0.06em", color: WHITE, marginTop: 4 }}>{title}</div>
      <div style={{ fontFamily: MONO, fontSize: 12.5, color: NULL_T, marginTop: 7 }}>{sub}</div>
    </div>
  );
};
const PFS09: React.FC = () => {
  const f = useF();
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(f, [0, 150], [1.04, 0.98], { easing: ease })})` }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 44 }}>
          <Gauge title="ROUTING ORGANIZATION" sub="NMI 0.67 · Switch 0.04 — needle high & steady" needle={0.82} color={BRIGHT} at={4} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, paddingTop: 26, opacity: fade(f, 16, 26) }}>
            <div style={{ width: 1, height: 120, background: "rgba(147,197,253,0.45)" }} />
            <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.22em", color: SKY, writingMode: "vertical-rl" }}>MEASURED INDEPENDENTLY</div>
            <div style={{ width: 1, height: 120, background: "rgba(147,197,253,0.45)" }} />
          </div>
          <Gauge title="CLOSED-LOOP SUCCESS" sub="Holm null across matched arms" needle={0.06} color={NULL_T} at={10} />
        </div>
        <Glass style={{ marginTop: 46, padding: "18px 30px", textAlign: "center", opacity: fade(f, 62, 74), transform: `translateY(${interpolate(fade(f, 62, 74), [0, 1], [18, 0])}px)` }}>
          <div style={{ fontFamily: INTER, fontWeight: 500, fontSize: 19, color: WHITE }}>“Separating Routing Organization from Task Success”</div>
          <Mono size={12} color={NULL_T} style={{ marginTop: 7 }}>KRISHNA SUBEDI · ZENODO PREPRINT (2026)</Mono>
        </Glass>
        <div style={{
          marginTop: 30, fontFamily: INTER, fontWeight: 600, fontSize: 29, letterSpacing: "-0.015em", color: WHITE,
          opacity: spr(f, 84), transform: `scale(${interpolate(spr(f, 84), [0, 1], [0.97, 1])})`,
        }}>Two independent axes. Never mistake one for the other.</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S10 · Codebase + prescription (1050–1200) ---------------- */
const PFS10: React.FC = () => {
  const f = useF();
  const stats: [string, string][] = [["357", "Commits"], ["302", "Python Files"], ["≈64,400", "Lines"], ["78", "Test Files"]];
  return (
    <AbsoluteFill>
      <LightField variant="drift" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 28, transform: `translateX(${interpolate(f, [0, 150], [24, -24], { easing: ease })})` }}>
          <Glass style={{ width: 500, padding: "30px 34px", opacity: spr(f, 2), transform: `translateY(${interpolate(spr(f, 2), [0, 1], [22, 0])}px)` }}>
            <Mono size={12.5}>THE REPRODUCIBLE ARTIFACT</Mono>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "22px 18px", marginTop: 24 }}>
              {stats.map(([n, l], i) => (
                <div key={l} style={{ opacity: spr(f, 10 + i * 4) }}>
                  <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 37, color: WHITE, fontVariantNumeric: "tabular-nums" }}>{n}</div>
                  <div style={{ fontFamily: MONO, fontSize: 12, color: NULL_T, marginTop: 3, letterSpacing: "0.1em" }}>{l.toUpperCase()}</div>
                </div>
              ))}
            </div>
            <div style={{ fontFamily: MONO, fontSize: 13.5, color: BRIGHTER, marginTop: 26 }}>github.com/neryva-lab/phaseforge</div>
          </Glass>
          <Glass style={{ width: 500, padding: "30px 34px", opacity: spr(f, 10), transform: `translateY(${interpolate(spr(f, 10), [0, 1], [22, 0])}px)` }}>
            <Mono size={12.5} color={INDIGO_L}>CAUSAL PRESCRIPTION FOR THE FIELD</Mono>
            {["Scale multi-seed statistical power", "Vary routing while holding expert behavior fixed"].map((t, i) => (
              <div key={t} style={{ display: "flex", gap: 16, marginTop: i === 0 ? 26 : 22, opacity: spr(f, 22 + i * 8) }}>
                <div style={{
                  width: 34, height: 34, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
                  background: COBALT, color: WHITE, fontFamily: MONO, fontSize: 15,
                }}>{i + 1}</div>
                <div style={{ fontFamily: INTER, fontWeight: 500, fontSize: 21, color: WHITE, lineHeight: 1.35 }}>{t}</div>
              </div>
            ))}
          </Glass>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S11 · Horizon pull-back (1200–1305) ---------------- */
const PFS11: React.FC = () => {
  const f = useF();
  const settle = fade(f, 6, 80);
  const panels = ["Kinematic Prototypes", "Matched Controls", "Independent Metrics"];
  return (
    <AbsoluteFill>
      <LightField variant="settle" settle={settle} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(f, [0, 105], [1.06, 0.9], { easing: ease })})` }}>
        <div style={{ display: "flex", gap: interpolate(settle, [0, 1], [64, 26]) }}>
          {panels.map((t, i) => (
            <Glass key={t} style={{
              width: 318, padding: "26px 24px", textAlign: "center",
              opacity: spr(f, 8 + i * 6), transform: `translateY(${interpolate(spr(f, 8 + i * 6), [0, 1], [26, 0])}px)`,
            }}>
              <Mono size={11.5} color={NULL_T}>0{i + 1}</Mono>
              <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 21, color: WHITE, marginTop: 10 }}>{t}</div>
            </Glass>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S12 · Lockup (1305–1440) ---------------- */
const PFS12: React.FC = () => {
  const f = useF();
  return (
    <AbsoluteFill>
      <LightField variant="settle" settle={1} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", maxWidth: 1060 }}>
          <Mono size={14} style={{ opacity: fade(f, 2, 12) }}>PHASEFORGE · NERYVA RESEARCH</Mono>
          <div style={{
            fontFamily: INTER, fontWeight: 500, fontSize: 54, letterSpacing: "-0.03em", lineHeight: 1.14, color: WHITE, marginTop: 26,
            opacity: spr(f, 8), transform: `translateY(${interpolate(spr(f, 8), [0, 1], [20, 0])}px)`,
          }}>Separate routing organization from task success.</div>
          <div style={{ fontFamily: MONO, fontSize: 14, color: NULL_T, marginTop: 28, opacity: fade(f, 22, 34) }}>
            Krishna Subedi · Zenodo Preprint (2026) · DOI 10.5281/zenodo.23659693
          </div>
          <div style={{
            fontFamily: INTER, fontWeight: 600, fontSize: 21, letterSpacing: "0.18em", color: WHITE, marginTop: 54,
            opacity: fade(f, 34, 46),
          }}>NERYVA</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- Compositions ---------------- */
const SHOTS: { from: number; dur: number; C: React.FC }[] = [
  { from: 0, dur: 105, C: PFS01 }, { from: 105, dur: 90, C: PFS02 }, { from: 195, dur: 105, C: PFS03 },
  { from: 300, dur: 120, C: PFS04 }, { from: 420, dur: 105, C: PFS05 }, { from: 525, dur: 120, C: PFS06 },
  { from: 645, dur: 120, C: PFS07 }, { from: 765, dur: 135, C: PFS08 }, { from: 900, dur: 150, C: PFS09 },
  { from: 1050, dur: 150, C: PFS10 }, { from: 1200, dur: 105, C: PFS11 }, { from: 1305, dur: 135, C: PFS12 },
];

const ShotsSeries: React.FC = () => (
  <Series>
    {SHOTS.map(({ dur, C }, i) => (
      <Series.Sequence key={i} durationInFrames={dur}>
        <GFCtx.Provider value={SHOTS[i].from}><OffCtx.Provider value={0}><C /></OffCtx.Provider></GFCtx.Provider>
      </Series.Sequence>
    ))}
  </Series>
);

export const PhaseForgeFilm: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: VOID }}>
    <ShotsSeries />
    <Audio src={staticFile("audio/score-pf.wav")} />
  </AbsoluteFill>
);

// §1.1 social cutdowns: native parameterized compositions — the 1920×1080 stage scaled into the
// format safe box over a full-bleed settled field (9:16 safe box x 80..860, y 290..1240 at 1080 wide;
// 1:1 / 4:5 use the same 780px stage width, centred). Side-by-side pairs stay side-by-side inside
// the stage; nothing is cropped.
const SocialStage: React.FC<{ w: number; h: number }> = ({ w, h }) => {
  const s = 780 / 1920;
  const stageH = 1080 * s;
  const top = h === 1920 ? 290 + (950 - stageH) / 2 : (h - stageH) / 2;
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <Img src={staticFile("plates/pf-p2-still.png")} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 120% 105% at 50% 50%, transparent 50%, rgba(0,0,0,0.6) 100%)" }} />
      <Img src={staticFile("plates/noise.png")} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.05, mixBlendMode: "soft-light" }} />
      <div style={{
        position: "absolute", left: h === 1920 ? 80 : (w - 780) / 2, top, width: 1920, height: 1080,
        transform: `scale(${s})`, transformOrigin: "top left", borderRadius: 24,
        overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
      }}>
        <ShotsSeries />
      </div>
      <Audio src={staticFile("audio/score-pf.wav")} />
    </AbsoluteFill>
  );
};
export const PhaseForgeFilm916: React.FC = () => <SocialStage w={1080} h={1920} />;
export const PhaseForgeFilm11: React.FC = () => <SocialStage w={1080} h={1080} />;
export const PhaseForgeFilm45: React.FC = () => <SocialStage w={1080} h={1350} />;

// §5 website loop cut (24.0s / 720f): S01 2.5 · S02 2.5 · S04 3.0 · S06 3.5 · S07 3.5 · S08 3.5 · S09 3.0 · S12 2.5 (settled tail)
const WEB: { at: number; dur: number; idx: number; off: number; gf: number }[] = [
  { at: 0, dur: 75, idx: 0, off: 0, gf: 0 }, { at: 75, dur: 75, idx: 1, off: 0, gf: 105 }, { at: 150, dur: 90, idx: 3, off: 0, gf: 300 },
  { at: 240, dur: 105, idx: 5, off: 0, gf: 525 }, { at: 345, dur: 105, idx: 6, off: 0, gf: 645 }, { at: 450, dur: 105, idx: 7, off: 0, gf: 765 },
  { at: 555, dur: 90, idx: 8, off: 0, gf: 900 }, { at: 645, dur: 75, idx: 11, off: 60, gf: 1365 },
];
export const PhaseForgeFilmWeb: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: VOID }}>
    {WEB.map(({ at, dur, idx, off, gf }) => {
      const C = SHOTS[idx].C;
      return (
        <Sequence key={at} from={at} durationInFrames={dur}>
          <GFCtx.Provider value={gf}><OffCtx.Provider value={off}><C /></OffCtx.Provider></GFCtx.Provider>
        </Sequence>
      );
    })}
    <Audio src={staticFile("audio/score-pf-web.wav")} />
  </AbsoluteFill>
);
