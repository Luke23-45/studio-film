import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";

/* Self-hosted fonts (public/fonts): the headless browser's route to Google
   Fonts fails through the egress proxy; local files render identically. */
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

/* Neryva FlexCore — screenplan v1.1. Track A: cinema plates. Track B: this file.
   Colour psychology, held strictly: the cool spectrum (obsidian, cobalt, cyan)
   is the machine and the physics — competence, depth, night-grid calm. Warm
   colours are reserved for meaning: amber = the human hold, rose = physical
   danger, emerald = verified and safe. No decorative warmth anywhere. */
const VOID = "#050811";
const GLASS = "#0B111E";
const CYAN = "#0EA5E9";
const AZURE = "#2563EB";
const EMERALD = "#10B981";
const AMBER = "#F59E0B";
const ROSE = "#F43F5E";
const INK = "#0f172a";
const MUT = "#64748b";
const LINE = "rgba(148,163,184,0.22)";
const INTER = "Inter, sans-serif";
const MONO = "'IBM Plex Mono', monospace";
export const DURFC = 1440;

const EASE = { easing: (t: number) => bezier(t) };
function bezier(t: number): number {
  // cubic-bezier(0.16, 1, 0.3, 1) — Apple keynote ease (plan §1.3)
  // numeric cubic-bezier(0.16, 1, 0.3, 1)
  let lo = 0, hi = 1, u = t;
  for (let i = 0; i < 24; i++) {
    u = (lo + hi) / 2;
    const x = 3 * (1 - u) * (1 - u) * u * 0.16 + 3 * (1 - u) * u * u * 0.3 + u * u * u;
    if (x < t) lo = u; else hi = u;
  }
  const v = u;
  return 3 * (1 - v) * (1 - v) * v * 1 + 3 * (1 - v) * v * v * 1 + v * v * v;
}
const ip = (f: number, a: number, b: number, o0 = 0, o1 = 1) =>
  interpolate(f, [a, b], [o0, o1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.easing });
const lin = (f: number, a: number, b: number, o0 = 0, o1 = 1) =>
  interpolate(f, [a, b], [o0, o1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Cam: React.FC<{ t: string; persp?: boolean; children: React.ReactNode }> = ({ t, persp, children }) => (
  <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", perspective: persp ? 1600 : undefined }}>
    <div style={{ transform: t, position: "relative" }}>{children}</div>
  </AbsoluteFill>
);

/** Full-bleed cinema plate with parallax + grade controls. */
const PlateBG: React.FC<{
  src: string; trim?: number; blur?: number; bright?: number; scale?: number; tx?: number; ty?: number; opacity?: number;
}> = ({ src, trim = 0, blur = 0, bright = 1, scale = 1, tx = 0, ty = 0, opacity = 1 }) => (
  <AbsoluteFill style={{ backgroundColor: VOID, opacity }}>
    <div style={{ position: "absolute", inset: -40, transform: `scale(${scale}) translate(${tx}px, ${ty}px)` }}>
      <OffthreadVideo
        src={staticFile(src)}
        startFrom={trim}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(${blur}px) brightness(${bright})` }}
      />
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 50% 42%, transparent 55%, rgba(5,8,17,0.55) 100%)" }} />
  </AbsoluteFill>
);

/** The optical void as a still with an imperceptible drift. The generated
    FC-P0 motion clip drifts into coloured smoke, so the void is staged from
    the locked G1 keyframe — deterministic, and true to #050811. */
const VoidBG: React.FC = () => {
  const f = useF();
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <div style={{ position: "absolute", inset: -40, transform: `scale(${1.03 + 0.02 * lin(f, 0, 120)})` }}>
        <Img src={staticFile("plates/fc-p0-still.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 50% 42%, transparent 55%, rgba(5,8,17,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

const Glass: React.FC<{ w?: number; h?: number; pad?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ w, h, pad = 22, style, children }) => (
  <div style={{
    width: w, height: h, padding: pad, borderRadius: 16, boxSizing: "border-box",
    backgroundColor: "rgba(11,17,30,0.9)", border: `1px solid ${LINE}`,
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 30px 80px rgba(0,0,0,0.5)",
    ...style,
  }}>{children}</div>
);

const Sheet: React.FC<{ w?: number; h?: number; pad?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ w, h, pad = 30, style, children }) => (
  <div style={{
    width: w, height: h, padding: pad, borderRadius: 16, boxSizing: "border-box",
    backgroundColor: "#ffffff", border: "1px solid #E2E8F0",
    boxShadow: "0 40px 110px rgba(0,0,0,0.55)",
    ...style,
  }}>{children}</div>
);

const Chip: React.FC<{ c: string; bg: string; children: React.ReactNode; fs?: number; pad?: string }> = ({ c, bg, children, fs = 12.5, pad = "5px 12px" }) => (
  <span style={{ fontFamily: MONO, fontSize: fs, fontWeight: 600, color: c, backgroundColor: bg, padding: pad, borderRadius: 999, whiteSpace: "nowrap" }}>{children}</span>
);
const Sec: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c = "#7d8aa0" }) => (
  <div style={{ fontFamily: MONO, fontSize: 11.5, letterSpacing: "0.22em", color: c, marginBottom: 12 }}>{children}</div>
);

/** Architectural AR pin: 1px stem + mono label, anchored to physical kit. */
const ARPin: React.FC<{ x: number; y: number; stem?: number; title: string; sub: string; accent?: string }> = ({ x, y, stem = 54, title, sub, accent = "#ffffff" }) => (
  <div style={{ position: "absolute", left: x, top: y }}>
    <div style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: accent, boxShadow: `0 0 0 4px rgba(255,255,255,0.14)`, marginLeft: -3 }} />
    <div style={{ width: 1, height: stem, backgroundColor: "rgba(255,255,255,0.65)", marginLeft: 0 }} />
    <div style={{ transform: "translate(-50%, 0)", marginTop: 8, backgroundColor: "rgba(5,8,17,0.78)", border: "1px solid rgba(255,255,255,0.35)", borderRadius: 10, padding: "8px 13px", backdropFilter: "blur(6px)", whiteSpace: "nowrap" }}>
      <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 600, color: "#fff" }}>{title}</span>
      <span style={{ fontFamily: MONO, fontSize: 13, color: "#cbd5e1" }}> · {sub}</span>
    </div>
  </div>
);

/* ---------------- S01 · Physical scale vs blind dispatch (FC-P1) ---------------- */
const FCS01: React.FC = () => {
  const f = useF();
  const spikeY = ip(f, 34, 50, -340, 0); // candidate drops from the sky
  const ring = ip(f, 52, 78, 0, 1);
  const barrierIn = spring({ frame: f - 54, fps: 30, config: { damping: 24, stiffness: 210, mass: 0.9 } });
  const blur = ip(f, 88, 105, 0, 18);
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <PlateBG src="plates/fc-p1.mp4" blur={blur} scale={1 + 0.05 * lin(f, 0, 105)} />
      {/* AR pins anchored to the physical kit */}
      <div style={{ opacity: ip(f, 4, 14), position: "absolute", inset: 0 }}>
        <ARPin x={330} y={600} title="BESS-01" sub="4.2 MWh · SOC 0.64" />
        <ARPin x={1505} y={640} title="XFMR-04 · PCC" sub="Feeder Limit · 1.05 pu" />
      </div>
      {/* feeder vector: BESS → PCC, with a travelling energy pulse */}
      <svg style={{ position: "absolute", inset: 0 }} width={1920} height={1080} viewBox="0 0 1920 1080">
        <path d="M 330 603 L 900 622 L 1505 643" fill="none" stroke="rgba(14,165,233,0.5)" strokeWidth={2}
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ip(f, 6, 20)} />
        {f >= 52 && <path d="M 900 622 L 1505 643" fill="none" stroke={ROSE} strokeWidth={2.5} opacity={ip(f, 52, 58)} />}
        {f >= 14 && f < 52 && (() => {
          const p = ip(f, 14, 50, 0, 1); const d = p * 1175;
          const pt = d < 570
            ? { x: 330 + 570 * (d / 570), y: 603 + 19 * (d / 570) }
            : { x: 900 + 605 * ((d - 570) / 605), y: 622 + 21 * ((d - 570) / 605) };
          return (<g><circle cx={pt.x} cy={pt.y} r={13} fill="rgba(14,165,233,0.3)" /><circle cx={pt.x} cy={pt.y} r={5} fill="#7dd3fc" /></g>);
        })()}
      </svg>
      {/* unverified candidate spike */}
      {f >= 34 && f < 88 && (
        <div style={{ position: "absolute", left: 1505, top: 250 + spikeY * -1 * -1, transform: `translate(-50%, ${spikeY}px)`, opacity: ip(f, 34, 40) }}>
          <div style={{ width: 1, height: 120, backgroundColor: ROSE, margin: "0 auto", opacity: 0.8 }} />
          <div style={{ marginTop: 6, backgroundColor: "rgba(5,8,17,0.85)", border: `1px solid ${ROSE}`, borderRadius: 10, padding: "8px 13px", whiteSpace: "nowrap" }}>
            <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 600, color: ROSE }}>CAND-084 · +2.60 MW</span>
          </div>
        </div>
      )}
      {/* overload shockwave around the transformer */}
      {f >= 52 && (
        <div style={{
          position: "absolute", left: 1505, top: 640, width: 60 + ring * 300, height: 60 + ring * 300,
          transform: "translate(-50%,-50%)", borderRadius: "50%", border: `2px solid rgba(244,63,94,${0.85 * (1 - ring)})`,
        }} />
      )}
      {f >= 52 && (
        <div style={{ position: "absolute", left: 1560, top: 560, opacity: ip(f, 52, 58) }}>
          <Chip c="#fff" bg={ROSE}>V_bus: 1.06 pu &gt; 1.05 pu · OVERVOLTAGE</Chip>
        </div>
      )}
      {/* the barrier: the thesis, at full scale */}
      {f >= 52 && (
        <AbsoluteFill style={{ backgroundColor: "rgba(5,8,17,0.52)", opacity: ip(f, 52, 60) * (1 - ip(f, 88, 100)) }} />
      )}
      {f >= 52 && (
        <div style={{
          position: "absolute", left: 0, right: 0, top: 396, textAlign: "center",
          opacity: barrierIn * (1 - ip(f, 88, 100)), transform: `translateY(${16 * (1 - barrierIn)}px) scale(${0.97 + 0.03 * barrierIn})`,
        }}>
          <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 600, letterSpacing: "0.34em", color: ROSE }}>BLOCKED</div>
          <div style={{ fontFamily: INTER, fontSize: 60, fontWeight: 600, letterSpacing: "0.01em", color: "#fff", marginTop: 16 }}>
            CONVERGENCE <span style={{ color: ROSE }}>≠</span> FEASIBILITY
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------------- S02 · Thesis + four-surface topology ---------------- */
const FCS02: React.FC = () => {
  const f = useF();
  const lines = ["Solve in envelopes.", "Prove against physics.", "Dispatch under authority."];
  const linesOut = ip(f, 48, 56, 0, 1);
  const barIn = spring({ frame: f - 62, fps: 30, config: { damping: 22, stiffness: 170, mass: 0.9 } });
  const surfaces: Array<[string, string]> = [
    ["Control Plane", "Rust"], ["Edge Agent (Rust)", "OT DMZ"], ["Numerical Workers", "Python"], ["Operator Console", "Web"],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <VoidBG />
      <PlateBG src="plates/fc-p1.mp4" trim={105} blur={18} bright={0.8} opacity={1 - ip(f, 2, 22)} />
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ transform: `translateY(${-46 * linesOut}px)`, opacity: 1 - linesOut }}>
          {lines.map((t, i) => {
            const li = ip(f, 4 + i * 16, 14 + i * 16);
            return (
              <div key={t} style={{
                fontFamily: INTER, fontSize: 52, fontWeight: 500, letterSpacing: "-0.035em", color: "#fff",
                textAlign: "center", lineHeight: 1.28, opacity: li, transform: `translateY(${14 * (1 - li)}px)`,
              }}>{t}</div>
            );
          })}
        </div>
        <div style={{
          position: "absolute", top: "50%", transform: `translateY(-50%) rotateX(${10 * (1 - barIn)}deg) scale(${0.92 + 0.08 * barIn}) translateY(${-20 * ip(f, 82, 90)}px)`,
          opacity: barIn, display: "flex", gap: 14,
        }}>
          {surfaces.map(([name, tag], i) => (
            <div key={name} style={{
              backgroundColor: "rgba(11,17,30,0.92)", border: `1px solid ${LINE}`, borderRadius: 14,
              padding: "18px 24px", textAlign: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 60px rgba(0,0,0,0.45)",
              opacity: ip(f, 64 + i * 4, 72 + i * 4),
            }}>
              <div style={{ fontFamily: INTER, fontSize: 19, fontWeight: 600, color: "#fff", whiteSpace: "nowrap" }}>{name}</div>
              <div style={{ fontFamily: MONO, fontSize: 12, color: CYAN, marginTop: 5, letterSpacing: "0.14em" }}>{tag}</div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S03 · DER context + constrained envelopes (FC-P2) ---------------- */
const FCS03: React.FC = () => {
  const f = useF();
  const whip = ip(f, 0, 12);
  const tags: Array<{ x: number; y: number; t: string; s: string; at: number }> = [
    { x: 300, y: 300, t: "PV Canopy", s: "+0.90 MW", at: 6 },
    { x: 830, y: 250, t: "Site BESS", s: "+1.85 MW · 4.2 MWh · discharging", at: 10 },
    { x: 1330, y: 300, t: "EV Fleet · OCPP", s: "−0.45 MW · Depot Cap", at: 14 },
  ];
  const squeeze = ip(f, 34, 58);
  const sweepA = -40 + 300 * ip(f, 60, 105); // capability dot sweeps the quadrants
  const dotX = 120 + 92 * Math.cos((sweepA * Math.PI) / 180);
  const dotY = 120 + 92 * Math.sin((sweepA * Math.PI) / 180);
  const flat = ip(f, 112, 120, 1, 0);
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <PlateBG src="plates/fc-p2.mp4" scale={1.04} tx={30 * (1 - whip)} blur={ip(f, 110, 120, 0, 14)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 560, background: "linear-gradient(180deg, rgba(5,8,17,0.72), rgba(5,8,17,0))" }} />
      <div style={{ position: "absolute", inset: 0, opacity: flat }}>
        {tags.map((tg) => {
          const ti = spring({ frame: f - tg.at, fps: 30, config: { damping: 24, stiffness: 210, mass: 0.9 } });
          return (
            <div key={tg.t} style={{ position: "absolute", left: tg.x, top: tg.y, opacity: ti, transform: `translateY(${16 * (1 - ti)}px)` }}>
              <div style={{ backgroundColor: "rgba(5,8,17,0.8)", border: "1px solid rgba(255,255,255,0.35)", borderRadius: 10, padding: "8px 13px", backdropFilter: "blur(6px)", whiteSpace: "nowrap" }}>
                <span style={{ fontFamily: MONO, fontSize: 13, fontWeight: 600, color: "#fff" }}>{tg.t}</span>
                <span style={{ fontFamily: MONO, fontSize: 13, color: CYAN }}> · {tg.s}</span>
              </div>
            </div>
          );
        })}
        {/* envelope panel */}
        <div style={{ position: "absolute", left: 440, top: 620, opacity: ip(f, 30, 40) }}>
          <Glass w={520} pad={20}>
            <Sec>PORTFOLIO ENVELOPE</Sec>
            <div style={{ fontFamily: MONO, fontSize: 11.5, color: "#94a3b8", marginBottom: 6 }}>Sum of Nameplate Ratings (Overstated)</div>
            <div style={{ height: 26 * (1 - squeeze) + 8, backgroundColor: "#475569", borderRadius: 6, width: "100%", marginBottom: 12 }} />
            <div style={{ fontFamily: MONO, fontSize: 11.5, color: "#94a3b8", marginBottom: 6 }}>Feeder Cap</div>
            <div style={{ height: 3, backgroundColor: AMBER, borderRadius: 2, marginBottom: 12 }} />
            <div style={{
              height: 30, borderRadius: 6, width: `${30 + 70 * squeeze}%`,
              background: `linear-gradient(90deg, ${AZURE}, ${CYAN})`, display: "flex", alignItems: "center", paddingLeft: 12,
            }}>
              <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 600, color: "#fff", whiteSpace: "nowrap" }}>Constrained Portfolio Envelope [t .. t+24h]</span>
            </div>
          </Glass>
        </div>
        {/* P–Q capability circle */}
        <div style={{ position: "absolute", left: 1100, top: 590, opacity: ip(f, 56, 66) }}>
          <Glass w={380} pad={20}>
            <Sec>INVERTER CAPABILITY</Sec>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <svg width={150} height={150} viewBox="0 0 240 240">
                <circle cx={120} cy={120} r={92} fill="none" stroke={CYAN} strokeWidth={2} />
                <line x1={16} y1={120} x2={224} y2={120} stroke="rgba(148,163,184,0.4)" strokeWidth={1} />
                <line x1={120} y1={16} x2={120} y2={224} stroke="rgba(148,163,184,0.4)" strokeWidth={1} />
                <path d={`M 120 120 L ${120 + 92 * Math.cos(-0.7)} ${120 + 92 * Math.sin(-0.7)} A 92 92 0 0 1 ${dotX} ${dotY} Z`} fill="rgba(14,165,233,0.18)" />
                <circle cx={dotX} cy={dotY} r={7} fill={CYAN} />
              </svg>
              <div style={{ fontFamily: MONO, fontSize: 13.5, color: "#e2e8f0", lineHeight: 1.9 }}>
                P² + Q² ≤ S_max²<br />
                <span style={{ color: "#94a3b8", fontSize: 12 }}>P &lt; 0 charging</span><br />
                <span style={{ color: "#94a3b8", fontSize: 12 }}>P &gt; 0 export</span>
              </div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 12.5, color: "#cbd5e1", marginTop: 12 }}>
              E(t+1) = E(t) + η_ch·P_ch·Δt − P_dis/η_dis·Δt
            </div>
          </Glass>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- S04 · Protocol ingestion & telemetry quality gate ---------------- */
const FCS04: React.FC = () => {
  const f = useF();
  const { fps } = useVideoConfig();
  const sweep = ip(f, 0, 30, 40, -40);
  const protocols = ["OpenADR 3.0", "OCPP 2.0.1 / 2.1", "IEEE 2030.5", "OpenEMS", "SunSpec Modbus", "MQTT Sparkplug B", "DNP3", "CIM / CGMES", "ENTSO-E A44"];
  const states: Array<[string, string, string]> = [
    ["GOOD", EMERALD, "rgba(16,185,129,0.14)"], ["SUSPECT", "#94a3b8", "rgba(148,163,184,0.12)"],
    ["BAD", ROSE, "rgba(244,63,94,0.16)"], ["MISSING", "#94a3b8", "rgba(148,163,184,0.12)"],
    ["ESTIMATED", "#94a3b8", "rgba(148,163,184,0.12)"], ["STALE", AMBER, "rgba(245,158,11,0.16)"],
  ];
  const pulse = ip(f, 64, 84, 0, 1);
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <VoidBG />
      <PlateBG src="plates/fc-p2.mp4" trim={150} blur={16} bright={0.75} opacity={1 - ip(f, 2, 16)} />
      <Cam t={`scale(1.2) translate(${sweep}px, 0px)`}>
        <Glass w={1040} pad={26}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div style={{ fontFamily: INTER, fontSize: 21, fontWeight: 600, color: "#fff" }}>Ingestion & Quality Filter</div>
            <span style={{ fontFamily: MONO, fontSize: 12, color: "#7d8aa0" }}>telemetry seq #4091</span>
          </div>
          <div style={{ display: "flex", gap: 26, marginTop: 20 }}>
            <div style={{ width: 300 }}>
              <Sec>PROTOCOL ADAPTERS · 9</Sec>
              {protocols.map((p, i) => (
                <div key={p} style={{
                  fontFamily: MONO, fontSize: 13, color: "#e2e8f0", padding: "6px 10px", marginBottom: 5,
                  border: `1px solid ${LINE}`, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.03)",
                  opacity: ip(f, 4 + i * 3, 10 + i * 3), transform: `translateX(${-10 * (1 - ip(f, 4 + i * 3, 10 + i * 3))}px)`,
                }}>{p}</div>
              ))}
            </div>
            <div style={{ flex: 1 }}>
              <Sec>QUALITY GATE</Sec>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                {states.map(([s, c, bg]) => <Chip key={s} c={c} bg={bg}>{s}</Chip>)}
              </div>
              <div style={{ opacity: ip(f, 38, 44) }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                  <div style={{ flex: 1, border: `1px solid ${ROSE}`, backgroundColor: "rgba(244,63,94,0.1)", borderRadius: 10, padding: "10px 14px" }}>
                    <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 600, color: ROSE }}>BAD</span>
                    <span style={{ fontFamily: MONO, fontSize: 12.5, color: "#e2e8f0" }}> · quarantined</span>
                  </div>
                  <div style={{ flex: 1, border: `1px solid ${AMBER}`, backgroundColor: "rgba(245,158,11,0.1)", borderRadius: 10, padding: "10px 14px" }}>
                    <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 600, color: AMBER }}>STALE</span>
                    <span style={{ fontFamily: MONO, fontSize: 12.5, color: "#e2e8f0" }}> · quarantined</span>
                  </div>
                </div>
                <div style={{ fontFamily: MONO, fontSize: 12.5, color: "#fda4af", marginBottom: 16 }}>No silent upgrade · Dispatch blocked</div>
              </div>
              <div style={{ position: "relative", border: `1px solid ${EMERALD}`, backgroundColor: "rgba(16,185,129,0.1)", borderRadius: 10, padding: "10px 14px", opacity: ip(f, 60, 66) }}>
                <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 600, color: EMERALD }}>GOOD</span>
                <span style={{ fontFamily: MONO, fontSize: 12.5, color: "#e2e8f0" }}> · validated stream</span>
                <div style={{
                  position: "absolute", right: -14, top: "50%", height: 3, borderRadius: 2,
                  width: 14 + pulse * 620, transform: "translateY(-50%)",
                  background: `linear-gradient(90deg, ${CYAN}, transparent)`, opacity: 1 - pulse * 0.4,
                }} />
              </div>
            </div>
          </div>
        </Glass>
      </Cam>
    </AbsoluteFill>
  );
};

/* ---------------- S05 · Solver discipline vs pandapower AC proof ---------------- */
const FCS05: React.FC = () => {
  const f = useF();
  const tiers: Array<[string, string]> = [["Tier 1", "HiGHS (LP/MILP)"], ["Tier 2", "Clarabel (SOCP)"], ["Tier 4", "IPOPT / GNN (Propose Only)"]];
  const tierHi = f < 20 ? 0 : f < 32 ? 1 : f < 84 ? 2 : 0; // Tier 4 proposes; Tier 1 re-optimizes the feasible target
  const zoomB4 = ip(f, 42, 56, 0, 1) * (1 - ip(f, 78, 90, 0, 1));
  const failed = f >= 42 && f < 84;
  const feasible = f >= 84;
  const burst = f >= 84 && f < 94 ? 1 - (f - 84) / 10 : 0;
  const nodes: Array<{ x: number; y: number; label: string }> = [
    { x: 60, y: 130, label: "Bus-01" }, { x: 190, y: 70, label: "Bus-02" }, { x: 320, y: 130, label: "Bus-03" },
    { x: 450, y: 80, label: "Bus-04" }, { x: 560, y: 150, label: "XFMR-04" },
  ];
  const ringR = ip(f, 118, 135, 0, 1);
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <VoidBG />
      <Cam t={`scale(${1 + 0.08 * ip(f, 0, 40)})`}>
        <div style={{ display: "flex", gap: 24 }}>
          <Glass w={508} pad={24}>
            <Sec>OPTIMIZATION TIER & PROVENANCE</Sec>
            {tiers.map(([t, name], i) => (
              <div key={name} style={{
                display: "flex", gap: 12, alignItems: "baseline", padding: "10px 14px", marginBottom: 8, borderRadius: 10,
                border: `1px solid ${i === tierHi ? CYAN : LINE}`, backgroundColor: i === tierHi ? "rgba(14,165,233,0.1)" : "rgba(255,255,255,0.02)",
              }}>
                <span style={{ fontFamily: MONO, fontSize: 12, color: CYAN }}>{t}</span>
                <span style={{ fontFamily: INTER, fontSize: 15.5, fontWeight: 600, color: "#fff" }}>{name}</span>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${LINE}`, marginTop: 14, paddingTop: 14 }}>
              <div style={{ fontFamily: MONO, fontSize: 13.5, color: "#e2e8f0", lineHeight: 2 }}>
                CAND-084 <span style={{ color: ROSE }}>+2.60 MW</span><br />
                <span style={{ color: "#7d8aa0", fontSize: 12 }}>snapshot_id · problem_class · residuals</span>
              </div>
              <div style={{ marginTop: 12, opacity: ip(f, 84, 90), fontFamily: MONO, fontSize: 13, fontWeight: 600, color: EMERALD }}>
                Re-optimized (Tier 1) · Target: +1.85 MW · Q: 0.00 MVAr
              </div>
            </div>
            <div style={{ position: "absolute", inset: 0, backgroundColor: "#fff", opacity: burst * 0.85, borderRadius: 16, pointerEvents: "none" }} />
          </Glass>
          <Glass w={508} pad={24} style={{ position: "relative", overflow: "hidden" }}>
            <Sec>INDEPENDENT CHECK · PANDAPOWER AC POWER FLOW</Sec>
            <div style={{ transform: `scale(${1 + 0.5 * zoomB4})`, transformOrigin: "72.6% 30%" }}>
            <svg width={620} height={300} viewBox="0 0 620 300" style={{ width: "100%" }}>
              {nodes.slice(0, -1).map((n, i) => (
                <line key={i} x1={n.x} y1={n.y} x2={nodes[i + 1].x} y2={nodes[i + 1].y}
                  pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ip(f, 4 + i * 5, 12 + i * 5)}
                  stroke={failed && i === 3 ? ROSE : feasible ? EMERALD : "rgba(148,163,184,0.55)"} strokeWidth={failed && i === 3 ? 3.5 : 2} />
              ))}
              {nodes.map((n, i) => {
                const isB4 = i === 3;
                const c = isB4 && failed ? ROSE : feasible ? EMERALD : CYAN;
                const pop = ip(f, 6 + i * 5, 14 + i * 5);
                return (
                  <g key={n.label}>
                    {isB4 && feasible && <circle cx={n.x} cy={n.y} r={20 + ringR * 46} fill="none" stroke={EMERALD} strokeWidth={2} opacity={1 - ringR} />}
                    <circle cx={n.x} cy={n.y} r={15 * pop} fill={GLASS} stroke={c} strokeWidth={2.5} />
                    <text x={n.x} y={n.y + 38} textAnchor="middle" fill="#cbd5e1" fontSize={13} fontFamily={MONO} opacity={pop}>{n.label}</text>
                  </g>
                );
              })}
            </svg>
            </div>
            <div style={{ minHeight: 58 }}>
              {failed && (
                <div>
                  <Chip c={ROSE} bg="rgba(244,63,94,0.16)">Bus-04 · 1.06 pu &gt; 1.05 pu · voltage limit</Chip>
                  <div style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 600, color: ROSE, marginTop: 10 }}>FEASIBILITY FAILED · Returned for Re-Optimization</div>
                </div>
              )}
              {feasible && (
                <div>
                  <Chip c={EMERALD} bg="rgba(16,185,129,0.14)">Bus-04 · 1.03 pu · Converged · Margin OK</Chip>
                  <span style={{ marginLeft: 10 }}><Chip c="#fff" bg={EMERALD}>FEASIBLE</Chip></span>
                </div>
              )}
            </div>
          </Glass>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

/* ---------------- S06 · Protected kernel & plugin sandbox ---------------- */
const FCS06: React.FC = () => {
  const f = useF();
  const tilt = ip(f, 0, 20, -8, 0);
  const attack = ip(f, 42, 52, 0, 1);
  const ricochet = ip(f, 52, 62, 0, 1);
  const glide = ip(f, 74, 92, 0, 1);
  const classes: Array<{ label: string; sub: string; x: number; y: number }> = [
    { label: "Class A", sub: "Built-in Rust", x: 480, y: 130 },
    { label: "Class B", sub: "Wasmtime WASM", x: 1230, y: 130 },
    { label: "Class C", sub: "Python gRPC", x: 1230, y: 800 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <VoidBG />
      <Cam t={`scale(1.08) rotateY(${tilt}deg)`} persp>
        <div style={{ width: 1040, height: 760, position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, border: `1px dashed rgba(148,163,184,0.4)`, borderRadius: "50%" }} />
          <div style={{
            position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)",
            width: 470, height: 470, borderRadius: "50%", border: `2px solid ${CYAN}`,
            backgroundColor: "rgba(14,165,233,0.06)", boxShadow: "0 0 80px rgba(14,165,233,0.18)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 40, boxSizing: "border-box",
          }}>
            <div style={{ fontFamily: INTER, fontSize: 20, fontWeight: 600, color: "#fff" }}>Kernel Authority Boundary</div>
            <div style={{ fontFamily: MONO, fontSize: 12.5, color: "#a5c8e8", lineHeight: 2.1, marginTop: 12 }}>
              kernel.command-authorizer<br />kernel.dispatch-validation<br />kernel.audit-integrity<br />kernel.tenant-isolation
            </div>
          </div>
        </div>
      </Cam>
      {classes.map((c) => (
        <div key={c.label} style={{ position: "absolute", left: c.x, top: c.y }}>
          <div style={{ backgroundColor: "rgba(11,17,30,0.92)", border: `1px solid ${LINE}`, borderRadius: 12, padding: "12px 18px", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14)" }}>
            <span style={{ fontFamily: INTER, fontSize: 15.5, fontWeight: 600, color: "#fff" }}>{c.label}</span>
            <span style={{ fontFamily: MONO, fontSize: 12, color: "#94a3b8" }}> · {c.sub}</span>
          </div>
        </div>
      ))}
      {/* unauthorized call from Class C, deflected */}
      {f >= 42 && f < 74 && (
        <div style={{
          position: "absolute", left: 1230 - attack * 260 + ricochet * 190, top: 800 - attack * 190 + ricochet * 130,
          opacity: 1 - ricochet,
        }}>
          <Chip c="#fff" bg={ROSE}>Plugin: dispatch.issue</Chip>
        </div>
      )}
      {f >= 52 && (
        <div style={{ position: "absolute", left: 620, top: 330, opacity: ip(f, 52, 58) * (1 - ip(f, 96, 104)) }}>
          <Chip c={ROSE} bg="rgba(5,8,17,0.85)" fs={13.5} pad="8px 14px">PROTECTED_KERNEL_REPLACE · Denied (Propose-Only)</Chip>
        </div>
      )}
      {/* compliant schedule glides to the PROPOSED tray */}
      <div style={{ position: "absolute", left: 240 + glide * 1060, top: 950, opacity: ip(f, 74, 80) }}>
        <div style={{ backgroundColor: "rgba(11,17,30,0.92)", border: `1px solid ${CYAN}`, borderRadius: 999, padding: "10px 18px" }}>
          <span style={{ fontFamily: MONO, fontSize: 13, color: "#fff" }}>+1.85 MW Schedule</span>
          <span style={{ fontFamily: MONO, fontSize: 13, color: CYAN }}> → PROPOSED</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- S07 · The 8-state command lifecycle (white sheet) ---------------- */
const FCS07: React.FC = () => {
  const f = useF();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 20, stiffness: 160, mass: 0.9 } });
  const states = ["PROPOSED", "VALIDATED", "FEASIBLE", "APPROVED", "ISSUED", "ACKNOWLEDGED", "TRACKING", "COMPLETED"];
  const litAt = [14, 30, 46, 64];
  const authorized = f >= 108;
  const dive = ip(f, 126, 150, 0, 1);
  const cursorX = 660 + ip(f, 92, 104) * 60;
  const cursorY = 690 - ip(f, 92, 104) * 16;
  const press = f >= 104 && f < 112 ? 0.86 : 1;
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <VoidBG />
      <Cam t={`scale(${(0.94 + 0.12 * enter) * (1 + dive * 1.3)}) translate(${-dive * 210}px, ${-dive * 60}px)`}>
        <Sheet w={1040} style={{ opacity: 1 - ip(f, 140, 150) }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div style={{ fontFamily: INTER, fontSize: 22, fontWeight: 600, color: INK }}>Command Lifecycle & Envelope</div>
            <span style={{ fontFamily: MONO, fontSize: 12, color: MUT }}>CMD-902</span>
          </div>
          {/* 8-state rail */}
          <div style={{ display: "flex", alignItems: "flex-start", marginTop: 34, position: "relative" }}>
            <div style={{ position: "absolute", left: 24, right: 24, top: 11, height: 2, backgroundColor: "#e2e8f0" }} />
            <div style={{ position: "absolute", left: 24, top: 11, height: 2, backgroundColor: EMERALD, width: `${(authorized ? 3.05 : 2.6) * 12.5}%`, maxWidth: "92%" }} />
            {states.map((s, i) => {
              const lit = i < 3 ? f >= litAt[i] : i === 3 ? f >= 64 : authorized && i === 3;
              const isGate = i === 3;
              const col = isGate && !authorized ? AMBER : lit ? EMERALD : "#cbd5e1";
              return (
                <div key={s} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: "50%", margin: "0 auto", boxSizing: "border-box",
                    backgroundColor: lit || (isGate && f >= 64) ? col : "#fff", border: `2.5px solid ${col}`,
                    boxShadow: isGate && f >= 64 && !authorized ? `0 0 0 ${5 + 2 * Math.sin(f / 4)}px rgba(245,158,11,0.25)` : undefined,
                  }} />
                  <div style={{ fontFamily: MONO, fontSize: 9.8, fontWeight: 600, color: lit || (isGate && f >= 64) ? INK : MUT, marginTop: 8, letterSpacing: "0.02em" }}>{s}</div>
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 16, justifyContent: "center" }}>
            {["REJECTED", "FAILED", "EXPIRED", "CANCELLED", "SUPERSEDED", "FALLBACK"].map((s) => (
              <span key={s} style={{ fontFamily: MONO, fontSize: 10.5, color: "#94a3b8", border: "1px solid #e2e8f0", borderRadius: 999, padding: "3px 9px" }}>{s}</span>
            ))}
          </div>
          {/* envelope */}
          <div style={{ border: "1px solid #e2e8f0", borderRadius: 12, padding: "16px 20px", marginTop: 22, backgroundColor: "#f8fafc" }}>
            <div style={{ fontFamily: MONO, fontSize: 13.5, color: INK, lineHeight: 2 }}>
              target_power_mw: <b>+1.85 MW · Q: 0.00 MVAr</b><br />
              idempotency_key + valid_from / valid_until · cmd seq: 1084
            </div>
          </div>
          {/* authority strip */}
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            {["Simulation [0.x]", "Shadow", "Operator-Approved [Active Baseline]", "Bounded Automation"].map((m, i) => (
              <span key={m} style={{
                fontFamily: MONO, fontSize: 11.5, fontWeight: i === 2 ? 600 : 400, padding: "7px 12px", borderRadius: 999,
                color: i === 2 ? "#fff" : MUT, backgroundColor: i === 2 ? AZURE : "#f1f5f9", border: `1px solid ${i === 2 ? AZURE : "#e2e8f0"}`,
              }}>{m}</span>
            ))}
          </div>
          {/* the hold, then the human decision */}
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 26 }}>
            {!authorized ? (
              <>
                <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 600, color: "#b45309", backgroundColor: "rgba(245,158,11,0.14)", padding: "9px 16px", borderRadius: 999, opacity: ip(f, 64, 70) }}>
                  APPROVED · Awaiting Human Authorization
                </span>
                <div style={{
                  marginLeft: "auto", backgroundColor: AZURE, color: "#fff", fontFamily: INTER, fontSize: 16, fontWeight: 600,
                  padding: "13px 26px", borderRadius: 12, transform: `scale(${press})`, boxShadow: "0 14px 34px rgba(37,99,235,0.35)",
                }}>Authorize Dispatch</div>
              </>
            ) : (
              <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 600, color: "#047857", backgroundColor: "#ecfdf5", padding: "9px 16px", borderRadius: 999 }}>
                APPROVED · Scope & Window Locked
              </span>
            )}
          </div>
          {f >= 88 && !authorized && (
            <svg width="26" height="26" viewBox="0 0 24 24" style={{ position: "absolute", left: cursorX, top: cursorY, filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.4))" }}>
              <path d="M4 2 L20 12 L13 13.5 L10 21 Z" fill="#fff" stroke={INK} strokeWidth="1.4" />
            </svg>
          )}
        </Sheet>
      </Cam>
    </AbsoluteFill>
  );
};

/* ---------------- S08 · Outbound-only edge OT boundary (FC-P3) ---------------- */
const FCS08: React.FC = () => {
  const f = useF();
  const probes = [0, 1, 2].map((i) => ip(f, 26 + i * 5, 36 + i * 5, 0, 1));
  const tunnel = ip(f, 54, 78, 0, 1);
  const relay = ip(f, 84, 112, 0, 1);
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <PlateBG src="plates/fc-p3.mp4" trim={10} scale={1.06} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 300, background: "linear-gradient(180deg, rgba(5,8,17,0.66), rgba(5,8,17,0))" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 340, background: "linear-gradient(0deg, rgba(5,8,17,0.78), rgba(5,8,17,0))" }} />
      {/* zone labels */}
      <div style={{ position: "absolute", left: 470, top: 110 }}>
        <Chip c="#e2e8f0" bg="rgba(5,8,17,0.8)" fs={13} pad="8px 14px">Control Plane (Zone 2/3)</Chip>
      </div>
      <div style={{ position: "absolute", left: 960, top: 110 }}>
        <Chip c="#e2e8f0" bg="rgba(5,8,17,0.8)" fs={13} pad="8px 14px">Site OT DMZ · flexcore-edge-agent (Rust)</Chip>
      </div>
      {/* the wall */}
      <div style={{
        position: "absolute", left: 880, top: 90, bottom: 90, width: 3, borderRadius: 2,
        background: `linear-gradient(180deg, transparent, ${CYAN} 18%, ${CYAN} 82%, transparent)`,
        boxShadow: `0 0 26px rgba(14,165,233,0.55)`,
      }} />
      {/* inbound probes strike and dissolve */}
      {probes.map((p, i) => (
        <div key={i} style={{
          position: "absolute", left: 560 + p * 290, top: 300 + i * 130, opacity: p < 1 ? 1 : 0,
          display: "flex", alignItems: "center", gap: 6,
        }}>
          <div style={{ width: 44, height: 2, backgroundColor: "#e2e8f0" }} />
          <div style={{ width: 0, height: 0, borderTop: "5px solid transparent", borderBottom: "5px solid transparent", borderLeft: "9px solid #e2e8f0" }} />
        </div>
      ))}
      {f >= 40 && (
        <div style={{ position: "absolute", left: 480, top: 780, opacity: ip(f, 40, 48) }}>
          <Chip c="#fff" bg="rgba(5,8,17,0.85)" fs={13.5} pad="9px 15px">0 Listening Sockets · Zero Inbound OT Ports</Chip>
        </div>
      )}
      {/* outbound-only tunnel, drawn right → left through the wall */}
      <svg style={{ position: "absolute", inset: 0 }} width={1920} height={1080}>
        <line x1={1500} y1={880} x2={1500 - tunnel * 940} y2={880} stroke={CYAN} strokeWidth={3.5} strokeLinecap="round" />
        {f >= 80 && [0, 18].map((off) => {
          const p = ((f - 80 + off) % 36) / 36;
          return (<g key={off}><circle cx={1500 - p * 940} cy={880} r={11} fill="rgba(14,165,233,0.3)" /><circle cx={1500 - p * 940} cy={880} r={4.5} fill="#bae6fd" /></g>);
        })}
        {tunnel >= 1 && <circle cx={1500 - relay * 940} cy={880} r={7} fill={CYAN} />}
      </svg>
      {f >= 58 && (
        <div style={{ position: "absolute", left: 1020, top: 820, opacity: ip(f, 58, 66) }}>
          <span style={{ fontFamily: MONO, fontSize: 13, color: CYAN }}>Outbound-Only mTLS · TLS 1.3 (wss://)</span>
        </div>
      )}
      {f >= 84 && (
        <div style={{ position: "absolute", left: 960, top: 950, display: "flex", gap: 10, opacity: ip(f, 84, 92) }}>
          <Chip c={EMERALD} bg="rgba(5,8,17,0.85)">Clock: Synchronized</Chip>
          <Chip c={EMERALD} bg="rgba(5,8,17,0.85)">Site Allowlist ✓</Chip>
          <Chip c="#fff" bg="rgba(5,8,17,0.85)">CMD-902 · ISSUED</Chip>
          <Chip c="#94a3b8" bg="rgba(5,8,17,0.85)">Local hop: OpenEMS / IEEE 2030.5 / DNP3</Chip>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------------- S09 · Acknowledged vs physical tracking (FC-P4) ---------------- */
const FCS09: React.FC = () => {
  const f = useF();
  // tracking curve: flat, ramp along ΔP/Δt, settle on the +1.85 step
  const draw = ip(f, 24, 84, 0, 1);
  const path = "M 40 218 L 190 218 C 300 218 330 84 470 78 L 840 74";
  const len = 900;
  const done = f >= 88;
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <PlateBG src="plates/fc-p4.mp4" trim={15} scale={1.03 + 0.05 * lin(f, 0, 120)} />
      <Cam t="scale(1)">
        <div style={{
          width: 1040, borderRadius: 16, padding: "24px 28px", boxSizing: "border-box",
          backgroundColor: "rgba(5,8,17,0.64)", border: `1px solid ${LINE}`, backdropFilter: "blur(8px)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 30px 80px rgba(0,0,0,0.45)",
          transform: "translateY(-190px)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Chip c={AMBER} bg="rgba(245,158,11,0.16)" fs={13}>ACKNOWLEDGED</Chip>
            <span style={{ fontFamily: MONO, fontSize: 12.5, color: "#cbd5e1" }}>Protocol receipt confirmed — physical delivery not yet proven</span>
            <span style={{ marginLeft: "auto" }}><Chip c={CYAN} bg="rgba(14,165,233,0.14)" fs={13}>TRACKING</Chip></span>
          </div>
          <svg width={880} height={250} viewBox="0 0 880 250" style={{ width: "100%", marginTop: 14 }}>
            <line x1={40} y1={74} x2={840} y2={74} stroke="#fff" strokeWidth={2} strokeDasharray="7 7" opacity={0.85} />
            <text x={846} y={70} fill="#fff" fontSize={13} fontFamily={MONO} textAnchor="end" transform="translate(-6,-10)">+1.85 MW</text>
            <path d={path} fill="none" stroke={done ? EMERALD : CYAN} strokeWidth={3.5} strokeLinecap="round"
              strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
            <text x={40} y={244} fill="#94a3b8" fontSize={12} fontFamily={MONO}>ramp limited by ΔP/Δt</text>
          </svg>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Chip c={EMERALD} bg="rgba(16,185,129,0.14)">Quality: GOOD</Chip>
            <span style={{ fontFamily: INTER, fontSize: 13.5, color: "#cbd5e1" }}>Local EMS / BMS protections stay autonomous</span>
            {done && (
              <span style={{ marginLeft: "auto", opacity: ip(f, 88, 96) }}>
                <Chip c="#fff" bg={EMERALD} fs={13}>COMPLETED · Per-Asset Delivery Reconciled</Chip>
              </span>
            )}
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

/* ---------------- S10 · HMAC audit chain & transactional outbox ---------------- */
const FCS10: React.FC = () => {
  const f = useF();
  const slide = ip(f, 0, 60, 90, -90);
  const pushBack = ip(f, 104, 122, 0, 1);
  const blocks: Array<{ seq: string; state: string; at: number; prev: string; dig: string }> = [
    { seq: "audit #8401", state: "PROPOSED", at: 18, prev: "7be1…04aa", dig: "9f2c…a41b" },
    { seq: "audit #8402", state: "FEASIBLE", at: 34, prev: "9f2c…a41b", dig: "c807…3d9e" },
    { seq: "audit #8403", state: "APPROVED", at: 50, prev: "c807…3d9e", dig: "51fa…b6c2" },
    { seq: "audit #8404", state: "COMPLETED", at: 66, prev: "51fa…b6c2", dig: "e3d9…77f0" },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <VoidBG />
      <Cam t={`scale(${1.18 - pushBack * 0.33}) translate(${slide * (1 - pushBack)}px, 0px)`}>
        <div style={{ opacity: 1 - pushBack * 0.4 }}>
          <div style={{ textAlign: "center", marginBottom: 34, opacity: ip(f, 2, 10) }}>
            <Chip c="#e2e8f0" bg="rgba(11,17,30,0.92)" fs={13} pad="9px 16px">PostgreSQL RLS (tenant_isolation) + Transactional Outbox → NATS JetStream</Chip>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
            {blocks.map((b, i) => {
              const on = ip(f, b.at, b.at + 8);
              return (
                <React.Fragment key={b.seq}>
                  {i > 0 && <div style={{ width: 44, height: 3, backgroundColor: f >= b.at ? EMERALD : "rgba(148,163,184,0.3)", borderRadius: 2 }} />}
                  <div style={{
                    width: 218, borderRadius: 14, padding: "18px 18px", boxSizing: "border-box",
                    backgroundColor: "rgba(11,17,30,0.94)", border: `1.5px solid ${f >= b.at ? EMERALD : LINE}`,
                    boxShadow: f >= b.at ? "0 0 34px rgba(16,185,129,0.2)" : undefined,
                    opacity: 0.35 + 0.65 * on, transform: `translateY(${10 * (1 - on)}px)`,
                  }}>
                    <div style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 600, color: "#fff" }}>{b.seq}</div>
                    <div style={{ fontFamily: MONO, fontSize: 12, color: EMERALD, margin: "5px 0 10px" }}>{b.state}</div>
                    <div style={{ fontFamily: MONO, fontSize: 10.8, color: "#7d8aa0", lineHeight: 1.8 }}>
                      hmac-sha256-chain-v1<br />{b.prev} → {b.dig}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
          <div style={{ textAlign: "center", marginTop: 34, opacity: ip(f, 70, 80) }}>
            <Chip c="#fff" bg={EMERALD} fs={13.5} pad="9px 16px">Audit Integrity: Verified · Tamper-Evident</Chip>
            <div style={{ fontFamily: MONO, fontSize: 11, color: "#7d8aa0", marginTop: 12 }}>edge proofs · fnv1a64-chain</div>
          </div>
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

/* ---------------- S11 · Full-stack horizon pull-back ---------------- */
const FCS11: React.FC = () => {
  const f = useF();
  const pillars = ["Envelopes & Telemetry", "Solver & AC Power Flow", "8-Gate Lifecycle & OT", "Closed-Loop Audit"];
  const gather = ip(f, 52, 78, 0, 1);
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <VoidBG />
      <PlateBG src="plates/fc-p4.mp4" trim={60} opacity={1 - ip(f, 26, 54)} ty={26 * ip(f, 26, 54)} bright={0.92} />
      <AbsoluteFill style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 18 }}>
        {pillars.map((p, i) => {
          const pi = spring({ frame: f - (30 + i * 6), fps: 30, config: { damping: 22, stiffness: 170, mass: 0.9 } });
          return (
            <div key={p} style={{
              width: 238, height: 300, borderRadius: 16, padding: "22px 20px", boxSizing: "border-box",
              backgroundColor: "rgba(11,17,30,0.88)", border: `1px solid ${LINE}`,
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 30px 70px rgba(0,0,0,0.45)",
              opacity: pi, transform: `translateY(${30 * (1 - pi)}px) scale(${1 - gather * 0.08}) translateX(${(1 - gather) * (i - 1.5) * 6}px)`,
              display: "flex", flexDirection: "column",
            }}>
              <div style={{ fontFamily: MONO, fontSize: 12, color: CYAN }}>0{i + 1}</div>
              <div style={{ fontFamily: INTER, fontSize: 19, fontWeight: 600, color: "#fff", lineHeight: 1.35, marginTop: 12 }}>{p}</div>
              <div style={{ marginTop: "auto", height: 3, borderRadius: 2, background: `linear-gradient(90deg, ${AZURE}, ${CYAN})`, width: "62%" }} />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- S12 · Brand close lockup ---------------- */
const FCS12: React.FC = () => {
  const f = useF();
  const items = [
    <div key="e" style={{ fontFamily: MONO, fontSize: 14, letterSpacing: "0.34em", color: "#93C5FD" }}>NERYVA FLEXCORE</div>,
    <div key="h" style={{ fontFamily: INTER, fontSize: 50, fontWeight: 500, letterSpacing: "-0.02em", color: "#fff", textAlign: "center", lineHeight: 1.3, marginTop: 26 }}>
      Grid-aware dispatch. Bounded authority.<br />Auditable at every gate.
    </div>,
    <div key="b" style={{ fontFamily: INTER, fontSize: 17, fontWeight: 600, letterSpacing: "0.18em", color: "#fff", marginTop: 34 }}>NERYVA</div>,
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: VOID }}>
      <Img src={staticFile("plates/fc-p0-still.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {items.map((el, i) => {
          const ii = ip(f, 8 + i * 13, 20 + i * 13);
          return <div key={i} style={{ opacity: ii, transform: `translateY(${12 * (1 - ii)}px)`, display: "flex", justifyContent: "center" }}>{el}</div>;
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------------- compositions ---------------- */
const SHOTSFC: Array<[number, number, React.FC]> = [
  [0, 105, FCS01], [105, 90, FCS02], [195, 120, FCS03], [315, 105, FCS04],
  [420, 135, FCS05], [555, 105, FCS06], [660, 165, FCS07], [825, 135, FCS08],
  [960, 135, FCS09], [1095, 135, FCS10], [1230, 90, FCS11], [1320, 120, FCS12],
];

export const FlexCoreFilm: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: VOID }}>
    {SHOTSFC.map(([from, dur, C]) => (
      <Sequence key={from} from={from} durationInFrames={dur}><C /></Sequence>
    ))}
    <Audio src={staticFile("audio/score-fc2.wav")} />
  </AbsoluteFill>
);

/* §5 website cut (720f): shots reused mid-flight via a frame-shift context */
const ShiftCtx = React.createContext(0);
const Shift: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => (
  <ShiftCtx.Provider value={n}>{children}</ShiftCtx.Provider>
);
export const useF = () => useCurrentFrame() + React.useContext(ShiftCtx);

const WEBCUT: Array<[number, number, number, React.FC]> = [
  // [cutFrom, duration, masterOffset, component]
  [0, 90, 0, FCS01], [90, 75, 0, FCS02], [165, 105, 0, FCS03], [270, 120, 0, FCS05],
  [390, 120, 30, FCS07], [510, 90, 20, FCS08], [600, 30, 60, FCS09], [630, 30, 45, FCS10],
  [660, 60, 30, FCS12],
];
export const FlexCoreFilmWeb: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: VOID }}>
    {WEBCUT.map(([from, dur, off, C]) => (
      <Sequence key={from} from={from} durationInFrames={dur}>
        <Shift n={off}><C /></Shift>
      </Sequence>
    ))}
    <Audio src={staticFile("audio/score-fc-web.wav")} />
  </AbsoluteFill>
);
