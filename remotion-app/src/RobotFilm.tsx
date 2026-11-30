// Neryva RobotNet — product film, screenplan v1.2 (48.0s master, 1440 frames).
// Colour psychology (plan §1.2, split tokens): the cold slate/cyan spectrum is
// the machine — steel, depth, deterministic calm. Emerald appears ONLY for
// verified/completed/safe-resume states. Amber ONLY for clamp events,
// controlled stops and drift alerts — the machine asking for a human. Rose
// ONLY for collision, unmet preconditions and WAN loss. No decorative warmth.
// The void is deterministic (SVG gradient + grain dither), never an AI clip.
import React from "react";
import {
  AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig,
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

const INTER = "Inter, sans-serif";
const MONO = "'IBM Plex Mono', monospace";
const VOID = "#050811";
const GLASS = "#0B111E";
const CYAN = "#38BDF8";
const AZURE = "#2563EB";
const EMERALD = "#34D399";
const AMBER = "#FBBF24";
const ROSE = "#FB7185";
const SHEET = "#F8FAFC";
const SHEET_EMERALD = "#047857";
const SHEET_AMBER = "#B45309";
const SHEET_ROSE = "#BE123C";
const SHEET_CYAN = "#0369A1";
const SHEET_AZURE = "#1D4ED8";
const EASE = [0.16, 1, 0.3, 1] as const;

export const DURRN = 1440;

const ip = (f: number, a: number, b: number, x = 0, y = 1) =>
  interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => { const u = 1 - Math.pow(1 - t, 4); return u; } });
const lin = (f: number, a: number, b: number, x = 0, y = 1) =>
  interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// Deterministic void: SVG radial gradient + grain dither (plan §1.2).
export const VoidBG: React.FC<{ drift?: number }> = ({ drift = 0 }) => (
  <AbsoluteFill style={{ background: VOID }}>
    <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="rnvoid" cx="46%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#0F192E" />
          <stop offset="55%" stopColor="#081020" />
          <stop offset="100%" stopColor="#050811" />
        </radialGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#rnvoid)" transform={`translate(${drift} 0)`} />
    </svg>
    <Img src={staticFile("plates/noise.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.05, mixBlendMode: "soft-light" }} />
  </AbsoluteFill>
);

const PlateBG: React.FC<{ src: string; trim?: number; scale?: number; blur?: number; dim?: number }> = ({ src, trim = 0, scale = 1, blur = 0, dim = 0 }) => (
  <AbsoluteFill>
    <div style={{ position: "absolute", inset: 0, transform: `scale(${scale})`, filter: blur ? `blur(${blur}px)` : undefined }}>
      <OffthreadVideo src={staticFile(src)} startFrom={trim} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    {dim > 0 && <AbsoluteFill style={{ background: `rgba(5,8,17,${dim})` }} />}
    <Img src={staticFile("plates/noise.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.04, mixBlendMode: "soft-light", pointerEvents: "none" }} />
  </AbsoluteFill>
);

const Glass: React.FC<{ w?: number; pad?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ w, pad = 20, style, children }) => (
  <div style={{
    width: w, padding: pad, background: "rgba(11,17,30,0.9)", borderRadius: 16,
    border: "1px solid rgba(148,163,184,0.22)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.14), 0 24px 60px rgba(0,0,0,0.45)",
    ...style,
  }}>{children}</div>
);

const Chip: React.FC<{ c: string; bg?: string; fs?: number; pad?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ c, bg, fs = 12.5, pad = "7px 12px", children, style }) => (
  <span style={{
    fontFamily: MONO, fontSize: fs, fontWeight: 500, color: c, background: bg ?? "rgba(11,17,30,0.82)",
    border: `1px solid ${c}55`, borderRadius: 999, padding: pad, whiteSpace: "nowrap", ...style,
  }}>{children}</span>
);

const Sec: React.FC<{ children: React.ReactNode; c?: string }> = ({ children, c = "#7d8aa0" }) => (
  <div style={{ fontFamily: MONO, fontSize: 11.5, letterSpacing: "0.18em", color: c, marginBottom: 12 }}>{children}</div>
);

// Piecewise-linear track through measured (frame, x, y) samples — G2.5 anchors.
const track = (f: number, pts: [number, number, number][]) => {
  if (f <= pts[0][0]) return { x: pts[0][1], y: pts[0][2] };
  for (let i = 1; i < pts.length; i++) {
    if (f <= pts[i][0]) {
      const [f0, x0, y0] = pts[i - 1]; const [f1, x1, y1] = pts[i];
      const t = (f - f0) / Math.max(1, f1 - f0);
      return { x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t };
    }
  }
  const last = pts[pts.length - 1];
  return { x: last[1], y: last[2] };
};

// ---- S01 · raw trajectory clamped outside the weights (RN-P1a macro window)
// Wrist track measured from the baked plate (G2.5): plate t5.2..8.7 samples.
const WRIST: [number, number, number][] = [
  [0, 712, 552], [24, 875, 515], [48, 938, 505], [72, 932, 562], [96, 908, 630], [105, 905, 645],
];
const RNS01: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = track(f, WRIST);
  const clampIn = spring({ frame: f - 52, fps, config: { damping: 32, stiffness: 280, mass: 0.8 }, durationInFrames: 22 });
  const stmt = spring({ frame: f - 56, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 26 });
  const curve = ip(f, 32, 50);
  return (
    <AbsoluteFill>
      <PlateBG src="plates/rn-p1a.mp4" trim={156} scale={1 + 0.05 * lin(f, 0, 105)} blur={14 * ip(f, 90, 105)} />
      <AbsoluteFill style={{ background: `rgba(5,8,17,${0.38 * ip(f, 52, 62) * (1 - ip(f, 96, 105))})` }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <path d="M 1580 118 C 1330 170 1210 260 1132 392" fill="none"
          stroke={f >= 52 ? "rgba(148,163,184,0.5)" : ROSE} strokeWidth={3} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - curve} />
      </svg>
      <div style={{ position: "absolute", left: 1560 - 0, top: 84, opacity: ip(f, 34, 42) * (1 - ip(f, 52, 58)), fontFamily: MONO, fontSize: 12, color: ROSE, letterSpacing: "0.08em" }}>
        RAW POLICY TRAJECTORY · POSE + FORCE SPIKE
      </div>
      {/* tracked capsule around the wrist effector */}
      <div style={{
        position: "absolute", left: w.x - 180, top: w.y - 140, width: 360, height: 280, borderRadius: 30,
        border: "1.5px solid rgba(255,255,255,0.92)", opacity: ip(f, 2, 8),
        boxShadow: "0 0 0 1px rgba(5,8,17,0.35)",
      }} />
      <div style={{ position: "absolute", left: w.x - 180, top: w.y + 170, opacity: ip(f, 4, 10) }}>
        <Chip c="#fff" bg="rgba(11,17,30,0.85)">CELL-04 · Edge Inference Active</Chip>
      </div>
      {/* deterministic clamp ring — rigid spring, never bounces */}
      <div style={{
        position: "absolute", left: w.x - 202, top: w.y - 162, width: 404, height: 324, borderRadius: 36,
        border: `2.5px solid ${CYAN}`, opacity: clampIn, transform: `scale(${1.14 - 0.14 * clampIn})`,
        boxShadow: `0 0 0 2px rgba(244,63,94,${0.55 * clampIn}), 0 0 44px rgba(56,189,248,${0.35 * clampIn})`,
      }} />
      <div style={{
        position: "absolute", left: 0, right: 0, top: 168, textAlign: "center",
        opacity: stmt * (1 - ip(f, 96, 105)), transform: `translateY(${26 * (1 - stmt)}px)`,
      }}>
        <div style={{ fontFamily: INTER, fontSize: 58, fontWeight: 600, letterSpacing: "-0.02em", color: "#fff" }}>
          LEARNED <span style={{ color: ROSE }}>≠</span> SAFE
        </div>
        <div style={{ fontFamily: MONO, fontSize: 14, color: "#cbd5e1", letterSpacing: "0.14em", marginTop: 16 }}>
          Clamped outside model weights
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---- S02 · thesis + four-layer stack (RN-P1a bokeh → void)
const LAYERS = ["Simulation & Validation", "Coordination & Workflows", "Edge Runtime", "Hardware & Safety"];
const RNS02: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lines = ["Compose in skills.", "Stress-test in sim.", "Enforce at the edge."];
  return (
    <AbsoluteFill>
      <AbsoluteFill>
        <Img src={staticFile("plates/rn-p1a-still.png")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(18px)", transform: `scale(${1.12 - 0.12 * ip(f, 0, 40)})`, opacity: 1 - ip(f, 20, 44) }} />
      </AbsoluteFill>
      <div style={{ opacity: ip(f, 16, 44) }}><VoidBG /></div>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ opacity: 1 - ip(f, 56, 64), transform: `translateY(${-34 * ip(f, 56, 66)}px)`, height: 76, position: "relative", width: "100%" }}>
          {lines.map((t, i) => {
            const on = ip(f, 4 + i * 22, 10 + i * 22) * (1 - ip(f, 24 + i * 22, 30 + i * 22));
            return (
              <div key={t} style={{ position: "absolute", left: 0, right: 0, textAlign: "center", opacity: i === 2 ? ip(f, 48, 54) : on, fontFamily: INTER, fontSize: 52, fontWeight: 500, letterSpacing: "-0.035em", color: "#fff" }}>{t}</div>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 44, perspective: 900 }}>
          {LAYERS.map((t, i) => {
            const s = spring({ frame: f - 66 - i * 4, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 24 });
            return (
              <div key={t} style={{
                width: 880, padding: "17px 26px", background: "rgba(11,17,30,0.9)", borderRadius: 14,
                border: "1px solid rgba(148,163,184,0.22)", opacity: s,
                transform: `rotateX(${10 * (1 - s)}deg) scale(${0.92 + 0.08 * s}) translateY(${18 * (1 - s)}px)`,
                display: "flex", alignItems: "center", gap: 18,
              }}>
                <span style={{ fontFamily: MONO, fontSize: 12, color: CYAN }}>0{i + 1}</span>
                <span style={{ fontFamily: INTER, fontSize: 23, fontWeight: 500, color: "#fff" }}>{t}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- S03 · cross-fixture transfer (RN-P2 panorama, deterministic slide)
const RNS03: React.FC = () => {
  const f = useCurrentFrame();
  const slide = ip(f, 6, 114);
  const brackets: { x: number; at: number; label: string }[] = [
    { x: 330, at: 30, label: "Pose Variance · Δθ Aligned ✓" },
    { x: 900, at: 46, label: "Surface & Lighting Shift · Normalized ✓" },
    { x: 1470, at: 62, label: "Site Calibration Profile · Bound ✓" },
  ];
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: VOID }}>
      <div style={{ position: "absolute", left: -600 * slide, top: 0, width: 2520, height: 1080 }}>
        <Img src={staticFile("plates/rn-p2-fixtures-wide.png")} style={{ width: 2520, height: 1080, objectFit: "cover" }} />
        {brackets.map((b) => (
          <div key={b.label} style={{ position: "absolute", left: b.x, top: 640, opacity: ip(f, b.at, b.at + 8) }}>
            <div style={{ width: 370, height: 215, border: `2px solid ${CYAN}`, borderRadius: 12, boxShadow: "0 0 0 1px rgba(5,8,17,0.4), 0 0 30px rgba(56,189,248,0.25)" }} />
            <div style={{ marginTop: 12 }}><Chip c={CYAN}>{b.label}</Chip></div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 300, background: "linear-gradient(180deg, rgba(5,8,17,0.8), rgba(5,8,17,0))" }} />
      <div style={{ position: "absolute", left: 400, right: 400, top: 128 }}>
        <div style={{ height: 2, background: CYAN, transform: `scaleX(${ip(f, 2, 14)})`, transformOrigin: "left", boxShadow: "0 0 14px rgba(56,189,248,0.7)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, opacity: ip(f, 6, 14) }}>
          <span style={{ fontFamily: INTER, fontSize: 21, fontWeight: 500, color: "#fff" }}>Shared Perceptual &amp; Motor Representations</span>
          <span style={{ fontFamily: MONO, fontSize: 12, color: "#94a3b8" }}>zero re-training per part</span>
        </div>
      </div>
      <div style={{ position: "absolute", right: 400, top: 300, opacity: ip(f, 84, 94), transform: `translateY(${12 * (1 - ip(f, 84, 94))}px)` }}>
        <Glass w={430} pad={18}>
          <div style={{ fontFamily: INTER, fontSize: 17, fontWeight: 500, color: EMERALD, lineHeight: 1.45 }}>Transfer Verified Across Fixtures</div>
          <div style={{ fontFamily: MONO, fontSize: 12, color: "#94a3b8", marginTop: 6 }}>Ready for Skill Graph</div>
        </Glass>
      </div>
    </AbsoluteFill>
  );
};

// ---- S04 · embodied skill graph (void)
const SKILLS = ["approach", "grasp", "align", "insert", "inspect"];
const TILES = [
  { t: "Preconditions", b: "Sensor Valid · Workspace Clear" },
  { t: "Execution Bounds", b: "Force · Torque · Velocity" },
  { t: "Recovery Transitions", b: "Bounded Retry · Safe Pose" },
];
const RNS04: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <VoidBG />
      <AbsoluteFill style={{ transform: `scale(${1 + 0.18 * ip(f, 0, 105)})` }}>
        <div style={{ position: "absolute", left: 340, right: 340, top: 446, height: 2, background: "rgba(56,189,248,0.4)", transform: `scaleX(${ip(f, 4, 20)})`, transformOrigin: "left" }} />
        {SKILLS.map((s, i) => {
          const on = spring({ frame: f - 6 - i * 4, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 20 });
          const active = i === 2;
          return (
            <div key={s} style={{
              position: "absolute", left: 340 + i * 256, top: 400, width: 216, padding: "20px 0", textAlign: "center",
              background: "rgba(11,17,30,0.92)", borderRadius: 16, opacity: on,
              border: `${active ? 2 : 1}px solid ${active ? CYAN : "rgba(148,163,184,0.3)"}`,
              transform: `scale(${(active ? 1.1 : 1) * (0.9 + 0.1 * on)})`,
              boxShadow: active ? "0 0 34px rgba(56,189,248,0.3)" : undefined,
              fontFamily: MONO, fontSize: 19, fontWeight: 600, color: active ? "#fff" : "#cbd5e1",
            }}>{s}</div>
          );
        })}
        {TILES.map((t, i) => {
          const on = spring({ frame: f - 42 - i * 4, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 22 });
          return (
            <div key={t.t} style={{
              position: "absolute", left: 366 + i * 404, top: 580, width: 380, opacity: on,
              transform: `translateY(${16 * (1 - on)}px)`,
              background: "rgba(11,17,30,0.92)", borderRadius: 16, border: "1px solid rgba(148,163,184,0.22)", padding: "20px 22px",
            }}>
              <div style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.14em", color: CYAN, marginBottom: 10 }}>{t.t.toUpperCase()}</div>
              <div style={{ fontFamily: INTER, fontSize: 17, color: "#e2e8f0", lineHeight: 1.5 }}>{t.b}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", opacity: ip(f, 2, 8), fontFamily: MONO, fontSize: 12, letterSpacing: "0.2em", color: "#7d8aa0" }}>
          EMBODIED SKILL PIPELINE · EVERY STEP CARRIES A CONTRACT
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- S05 · sim perturbation + verification sheet (void)
const RNS05: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: f - 50, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 22 });
  const snap = ip(f, 28, 38);
  const wave = Array.from({ length: 45 }, (_, i) => {
    const x = i * 10; const t = i / 44;
    const y = t < 0.3 ? 34 : 12 + Math.sin((t - 0.3) * 22) * 10 * Math.exp(-(t - 0.3) * 4.5);
    return `${i === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
  return (
    <AbsoluteFill>
      <VoidBG />
      <div style={{ position: "absolute", left: 400, top: 245, opacity: ip(f, 2, 8) }}>
        <Glass w={520} pad={26}>
          <Sec>OFFLINE SIMULATION · PERTURBATION &amp; FAULT INJECTION</Sec>
          {[
            { label: "Vision Dropout", node: (
              <svg width={440} height={40}>{Array.from({ length: 15 }, (_, i) => (
                <rect key={i} x={i * 30} y={8} width={16} height={24} rx={3} fill={CYAN}
                  opacity={i >= 6 && i <= 7 && f > 8 && f < 42 ? (Math.floor(f / 3) % 2 ? 0.12 : 0.9) : 0.75} />
              ))}</svg>) },
            { label: "Pose Drift", node: (
              <svg width={440} height={40}>
                <circle cx={220 + (1 - snap) * 16} cy={20} r={11} fill="none" stroke={CYAN} strokeWidth={2} />
                <line x1={196 + (1 - snap) * 16} y1={20} x2={244 + (1 - snap) * 16} y2={20} stroke={CYAN} strokeWidth={2} />
                <circle cx={220} cy={20} r={2.5} fill={EMERALD} opacity={snap} />
              </svg>) },
            { label: "Latency Jitter", node: (
              <svg width={440} height={40}><path d={wave} fill="none" stroke={CYAN} strokeWidth={2.5} strokeDasharray={1} pathLength={1} strokeDashoffset={1 - ip(f, 4, 42)} /></svg>) },
            { label: "Blocked Path", node: (
              <svg width={440} height={40}>
                <line x1={0} y1={20} x2={264} y2={20} stroke={CYAN} strokeWidth={2.5} strokeDasharray={1} pathLength={1} strokeDashoffset={1 - ip(f, 4, 20)} />
                <circle cx={272} cy={20} r={9} fill={ROSE} opacity={ip(f, 18, 24)} />
                <text x={296} y={26} fill={EMERALD} fontSize={15} fontFamily={MONO} opacity={ip(f, 24, 30)}>safe halt ✓</text>
              </svg>) },
          ].map((r, i) => (
            <div key={r.label} style={{ marginTop: i === 0 ? 4 : 20, opacity: ip(f, 2 + i * 3, 8 + i * 3) }}>
              <div style={{ fontFamily: INTER, fontSize: 16.5, fontWeight: 500, color: "#e2e8f0", marginBottom: 6 }}>{r.label}</div>
              {r.node}
            </div>
          ))}
        </Glass>
      </div>
      <div style={{
        position: "absolute", left: 990, top: 245, width: 530, opacity: cardIn,
        transform: `translateY(${22 * (1 - cardIn)}px) scale(${0.96 + 0.04 * cardIn})`,
        background: SHEET, borderRadius: 16, border: "1px solid #CBD5E1",
        boxShadow: "0 0 0 10px rgba(11,19,36,0.35), 0 30px 70px rgba(0,0,0,0.5)", padding: "30px 32px",
      }}>
        <div style={{ fontFamily: MONO, fontSize: 11.5, letterSpacing: "0.18em", color: "#64748b", marginBottom: 16 }}>VERIFICATION</div>
        <div style={{ fontFamily: INTER, fontSize: 19, color: "#0f172a", lineHeight: 1.65 }}>
          Nominal cycle — completed <span style={{ color: SHEET_EMERALD, fontWeight: 600 }}>✓</span><br />
          Injected faults — bounded recovery <span style={{ color: SHEET_EMERALD, fontWeight: 600 }}>✓</span>
        </div>
        <div style={{ marginTop: 24, background: "#ECFDF5", border: "1px solid #A7F3D0", borderRadius: 12, padding: "16px 18px" }}>
          <div style={{ fontFamily: INTER, fontSize: 18, fontWeight: 600, color: SHEET_EMERALD, lineHeight: 1.5 }}>Policy + Skill Bundle Verified</div>
          <div style={{ fontFamily: MONO, fontSize: 12.5, color: SHEET_EMERALD, marginTop: 4 }}>Cleared for Test Cell</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---- S06 · learned inference vs deterministic guardrails (RN-P1b defocused)
const RNS06: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clampTag = spring({ frame: f - 44, fps, config: { damping: 32, stiffness: 280, mass: 0.8 }, durationInFrames: 20 });
  return (
    <AbsoluteFill style={{ perspective: 1400 }}>
      <AbsoluteFill style={{ transform: `rotateY(${-8 * (1 - ip(f, 0, 40))}deg) scale(1.08)` }}>
        <PlateBG src="plates/rn-p1b.mp4" trim={120} blur={10} dim={0.68} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <path d="M 130 720 C 400 660 540 580 706 528" fill="none" stroke="#818cf8" strokeWidth={5} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ip(f, 6, 30)} opacity={0.9} />
          <path d="M 706 528 L 1146 528" fill="none" stroke={AMBER} strokeWidth={5} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ip(f, 36, 44)} />
          <line x1={1216} y1={528} x2={1620} y2={528} stroke={CYAN} strokeWidth={5} strokeLinecap="round"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ip(f, 46, 60)} />
        </svg>
        <div style={{ position: "absolute", left: 400, top: 168, opacity: ip(f, 8, 16) }}>
          <Glass pad={16} style={{ display: "inline-block" }}>
            <div style={{ fontFamily: INTER, fontSize: 18, fontWeight: 500, color: "#e0e7ff" }}>Learned Model Weights</div>
            <div style={{ fontFamily: MONO, fontSize: 12, color: "#a5b4fc", marginTop: 5 }}>proposes trajectory delta &amp; skill pick</div>
          </Glass>
        </div>
        {/* the deterministic wall */}
        <div style={{
          position: "absolute", left: 1146, top: 230, width: 70, height: 620, borderRadius: 10,
          background: "linear-gradient(90deg, rgba(56,189,248,0.08), rgba(56,189,248,0.3), rgba(56,189,248,0.08))",
          border: "1.5px solid rgba(56,189,248,0.75)", boxShadow: "0 0 40px rgba(56,189,248,0.3)", opacity: ip(f, 12, 20),
        }} />
        <div style={{ position: "absolute", left: 1000, top: 128, width: 420, textAlign: "center", opacity: ip(f, 14, 22) }}>
          <div style={{ fontFamily: INTER, fontSize: 18, fontWeight: 600, color: "#fff" }}>Deterministic Safety Guardrails</div>
          <div style={{ fontFamily: MONO, fontSize: 11.5, color: CYAN, marginTop: 5 }}>OUTSIDE WEIGHTS · REACH · COLLISION · VELOCITY · TORQUE</div>
        </div>
        <div style={{ position: "absolute", left: 830, top: 596, opacity: clampTag, transform: `scale(${0.92 + 0.08 * clampTag})` }}>
          <Chip c="#0B111E" bg={AMBER} fs={13} pad="9px 15px">CONSTRAINT INTERVENTION · Force &amp; Velocity Clamped</Chip>
        </div>
        <div style={{ position: "absolute", left: 1300, top: 420, opacity: ip(f, 50, 60), fontFamily: INTER, fontSize: 18, fontWeight: 500, color: "#e2e8f0" }}>
          Hardware-Safe<br />Actuation Envelope
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- S07 · bounded retry → controlled stop → operator resume (light sheet)
const RNS07: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: f, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 24 });
  const badge = f >= 104
    ? { t: "RESUMING · VERIFIED ✓", bg: "#ECFDF5", bd: "#A7F3D0", c: SHEET_EMERALD }
    : f >= 48
      ? { t: "CONTROLLED STOP", bg: "#FFF1F2", bd: "#FECDD3", c: SHEET_ROSE }
      : { t: "BOUNDED RECOVERY", bg: "#FFFBEB", bd: "#FDE68A", c: SHEET_AMBER };
  const cursorP = ip(f, 90, 103);
  return (
    <AbsoluteFill>
      <VoidBG />
      <div style={{
        position: "absolute", left: 440, top: 132, width: 1040,
        transform: `scale(${(0.94 + 0.12 * ip(f, 0, 150)) * (0.9 + 0.1 * enter)})`,
        opacity: enter * (1 - ip(f, 140, 150)),
        background: SHEET, borderRadius: 18, border: "1px solid #CBD5E1",
        boxShadow: "0 0 0 12px rgba(11,19,36,0.35), 0 40px 90px rgba(0,0,0,0.55)", padding: "36px 42px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontFamily: INTER, fontSize: 22, fontWeight: 600, color: "#0f172a" }}>CELL-04 · Step: align → insert</div>
          <span style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 600, color: badge.c, background: badge.bg, border: `1px solid ${badge.bd}`, borderRadius: 999, padding: "8px 14px" }}>{badge.t}</span>
        </div>
        <div style={{ marginTop: 34, opacity: ip(f, 14, 20) }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: INTER, fontSize: 17, color: "#334155" }}>
            <span>Retry 1 · Attempt &amp; Force Capped</span><span style={{ fontFamily: MONO, fontSize: 13, color: SHEET_AMBER }}>CAP 62%</span>
          </div>
          <div style={{ position: "relative", height: 10, background: "#E2E8F0", borderRadius: 6, marginTop: 12 }}>
            <div style={{ height: "100%", width: `${62 * ip(f, 14, 44)}%`, background: SHEET_AMBER, borderRadius: 6 }} />
            <div style={{ position: "absolute", left: "62%", top: -5, width: 2.5, height: 20, background: "#0f172a" }} />
          </div>
        </div>
        <div style={{ marginTop: 30, opacity: ip(f, 48, 56), fontFamily: INTER, fontSize: 27, fontWeight: 600, color: SHEET_ROSE }}>
          CONTROLLED STOP · Safe Pose Reached
        </div>
        <div style={{ marginTop: 26, opacity: ip(f, 78, 86), background: "#F1F5F9", borderRadius: 12, padding: "20px 24px" }}>
          <div style={{ fontFamily: INTER, fontSize: 18, fontWeight: 600, color: "#0f172a" }}>Unmet Precondition · Fixture Offset Detected</div>
          <div style={{ fontFamily: INTER, fontSize: 16, color: "#475569", marginTop: 8 }}>Guided Workflow — Inspect Fixture Alignment → Verify Workspace Clear</div>
        </div>
        <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 20, opacity: ip(f, 86, 92) }}>
          <div style={{
            background: SHEET_AZURE, color: "#fff", fontFamily: INTER, fontSize: 18, fontWeight: 600,
            padding: "15px 28px", borderRadius: 12, transform: `scale(${f >= 104 && f < 108 ? 0.96 : 1})`,
            boxShadow: f >= 104 ? "0 0 0 6px rgba(29,78,216,0.2)" : undefined,
          }}>Workspace Clear · Resume</div>
          <span style={{ fontFamily: MONO, fontSize: 12, color: "#64748b" }}>explicit human verification before resumption</span>
        </div>
        {/* cursor */}
        <div style={{
          position: "absolute", left: 120 + cursorP * 210, top: 560 + cursorP * 96, opacity: ip(f, 88, 94) * (1 - ip(f, 112, 120)),
          width: 0, height: 0, borderLeft: "11px solid transparent", borderRight: "11px solid transparent",
          borderBottom: "18px solid #0f172a", transform: "rotate(135deg)",
        }} />
      </div>
    </AbsoluteFill>
  );
};

// ---- S08 · co-located edge loop + safety PLC (RN-P3)
const RNS08: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const plcBar = spring({ frame: f - 64, fps, config: { damping: 32, stiffness: 280, mass: 0.8 }, durationInFrames: 20 });
  const wanOff = f >= 26;
  const pulse = f >= 34 ? ((f - 34) % 66) / 66 : 0;
  const loopPts: [number, number][] = [[430, 470], [830, 350], [1180, 470], [830, 610]];
  const seg = pulse * 4; const si = Math.min(3, Math.floor(seg)); const st = seg - si;
  const a = loopPts[si]; const b = loopPts[(si + 1) % 4];
  const pulseX = a[0] + (b[0] - a[0]) * st; const pulseY = a[1] + (b[1] - a[1]) * st;
  return (
    <AbsoluteFill>
      <PlateBG src="plates/rn-p3.mp4" trim={0} scale={1 + 0.06 * lin(f, 0, 135)} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 260, background: "linear-gradient(180deg, rgba(5,8,17,0.72), rgba(5,8,17,0))" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 300, background: "linear-gradient(0deg, rgba(5,8,17,0.78), rgba(5,8,17,0))" }} />
      {/* WAN bar */}
      <div style={{ position: "absolute", left: 660, top: 108, width: 600, textAlign: "center", opacity: ip(f, 4, 10) * (wanOff ? 0.55 : 1), transform: `translateY(${wanOff ? 8 : 0}px)` }}>
        <Chip c={wanOff ? ROSE : "#cbd5e1"} bg="rgba(11,17,30,0.88)" fs={13} pad="10px 18px">
          {wanOff ? "Control Plane (WAN Link) · CONNECTIVITY INTERRUPTED" : "Control Plane (WAN Link) · Connected"}
        </Chip>
      </div>
      {/* local loop */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: ip(f, 30, 40) }}>
        <path d="M 430 470 L 830 350 L 1180 470 L 830 610 Z" fill="none" stroke={EMERALD} strokeWidth={2.5} strokeDasharray="7 7" opacity={0.85} />
        <circle cx={pulseX} cy={pulseY} r={13} fill="rgba(52,211,153,0.3)" />
        <circle cx={pulseX} cy={pulseY} r={5} fill="#a7f3d0" />
      </svg>
      {[
        { x: 300, y: 428, t: "Edge Runtime" },
        { x: 700, y: 300, t: "Cameras + Force-Torque" },
        { x: 1050, y: 428, t: "Robot Controller" },
      ].map((n) => (
        <div key={n.t} style={{ position: "absolute", left: n.x, top: n.y, opacity: ip(f, 32, 42) }}>
          <Chip c={EMERALD} bg="rgba(11,17,30,0.88)">{n.t}</Chip>
        </div>
      ))}
      <div style={{ position: "absolute", left: 400, top: 700, opacity: ip(f, 38, 48) }}>
        <Chip c={EMERALD} bg="rgba(11,17,30,0.88)" fs={13.5} pad="10px 16px">Zero-WAN Deterministic Loop · Task Continues Safely</Chip>
      </div>
      {/* PLC bar */}
      <div style={{
        position: "absolute", left: 400, right: 400, top: 880, opacity: plcBar,
        transform: `translateY(${14 * (1 - plcBar)}px)`,
        background: "rgba(11,17,30,0.92)", borderRadius: 14, border: "1px solid rgba(148,163,184,0.3)",
        borderLeft: `5px solid ${AMBER}`, padding: "18px 24px",
        fontFamily: INTER, fontSize: 19, fontWeight: 600, color: "#fff", textAlign: "center",
      }}>
        Controller Limits &amp; Hardware Safety PLC E-Stops · Intact &amp; Unbypassable
      </div>
    </AbsoluteFill>
  );
};

// ---- S09 · execution trace + drift (RN-P4)
const RNS09: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = [
    { t: "approach ✓", c: EMERALD }, { t: "grasp ✓", c: EMERALD },
    { t: "align · Clamp logged", c: AMBER }, { t: "insert ✓", c: EMERALD }, { t: "inspect ✓", c: EMERALD },
  ];
  return (
    <AbsoluteFill>
      <PlateBG src="plates/rn-p4.mp4" trim={0} scale={1.02} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 340, background: "linear-gradient(180deg, rgba(5,8,17,0.66), rgba(5,8,17,0))" }} />
      <div style={{ position: "absolute", left: 400, top: 120, fontFamily: MONO, fontSize: 11.5, letterSpacing: "0.18em", color: "#a8bdd4", opacity: ip(f, 2, 8) }}>
        STRUCTURED EXECUTION TRACE · CELL-04 · PILOT
      </div>
      <div style={{ position: "absolute", left: 400, top: 152, display: "flex", gap: 10 }}>
        {steps.map((s, i) => {
          const on = spring({ frame: f - 6 - i * 5, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 18 });
          return (
            <span key={s.t} style={{ opacity: on, transform: `translateY(${8 * (1 - on)}px)`, display: "inline-block" }}>
              <Chip c={s.c} bg="rgba(11,17,30,0.88)" fs={13} pad="9px 14px">{s.t}</Chip>
            </span>
          );
        })}
      </div>
      <div style={{ position: "absolute", right: 400, top: 300, opacity: ip(f, 30, 42), transform: `translateY(${14 * (1 - ip(f, 30, 42))}px)` }}>
        <Glass w={470} pad={22}>
          <Sec>CONTINUOUS DRIFT MONITOR</Sec>
          {[
            { t: "CELL-01 · Baseline Steady", c: EMERALD },
            { t: "CELL-02 · Baseline Steady", c: EMERALD },
            { t: "CELL-04 · Rising Clamp & Retry Variance", c: AMBER },
          ].map((r) => (
            <div key={r.t} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, fontFamily: MONO, fontSize: 12.5, color: "#e2e8f0" }}>
              <span style={{ width: 9, height: 9, borderRadius: 5, background: r.c, flexShrink: 0 }} />{r.t}
            </div>
          ))}
          <svg width={420} height={44} style={{ marginTop: 14 }}>
            <path d="M 4 36 L 70 33 L 136 34 L 202 27 L 268 24 L 334 15 L 416 7" fill="none" stroke={AMBER} strokeWidth={2.5}
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ip(f, 34, 60)} />
          </svg>
          <div style={{ marginTop: 12, opacity: ip(f, 42, 52) }}>
            <Chip c={AMBER} fs={12}>EARLY DRIFT DETECTED · Sensor Recalibration Queued</Chip>
          </div>
        </Glass>
      </div>
    </AbsoluteFill>
  );
};

// ---- S10 · staged rollout (void)
const GATES = [
  { t: "Simulation Gate", s: "Perturbations Passed ✓", at: 18 },
  { t: "Single Test Cell", s: "Verified ✓", at: 38 },
  { t: "Shadow Observation", s: "Healthy Calibration Verified ✓", at: 58 },
  { t: "Production Workcells", s: "Qualified Cells Promoted ✓", at: 78, hold: true },
];
const RNS10: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <VoidBG />
      <div style={{ position: "absolute", left: 0, right: 0, top: 168, textAlign: "center", opacity: ip(f, 4, 12) }}>
        <Chip c="#cbd5e1" fs={13.5} pad="10px 18px">Bundle: v0.1 · Weights + Skill Config + Workspace Bounds</Chip>
      </div>
      <div style={{ position: "absolute", left: 66, top: 400, display: "flex", gap: 24, transform: `translateX(${-330 * ip(f, 10, 125)}px)` }}>
        {GATES.map((g, i) => {
          const passed = f >= g.at;
          const on = ip(f, 6 + i * 5, 14 + i * 5);
          return (
            <div key={g.t} style={{
              width: 430, padding: "26px 28px", borderRadius: 16, opacity: on,
              background: "rgba(11,17,30,0.92)",
              border: `2px solid ${passed ? EMERALD : "rgba(148,163,184,0.3)"}`,
              boxShadow: passed ? "0 0 30px rgba(52,211,153,0.22)" : undefined,
            }}>
              <div style={{ fontFamily: MONO, fontSize: 11.5, letterSpacing: "0.16em", color: passed ? EMERALD : "#7d8aa0", marginBottom: 12 }}>
                GATE 0{i + 1} {passed ? "· PASSED" : "· PENDING"}
              </div>
              <div style={{ fontFamily: INTER, fontSize: 22, fontWeight: 600, color: "#fff" }}>{g.t}</div>
              <div style={{ fontFamily: MONO, fontSize: 12.5, color: passed ? EMERALD : "#64748b", marginTop: 12 }}>{g.s}</div>
              {g.hold && <div style={{ fontFamily: MONO, fontSize: 12.5, color: AMBER, marginTop: 6 }}>CELL-04 Held for Calibration</div>}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", opacity: ip(f, 96, 106) }}>
        <Chip c="#fff" bg="rgba(16,185,129,0.25)" fs={13.5} pad="10px 18px">Rollback Ready · Full Cell Audit Trail Preserved</Chip>
      </div>
    </AbsoluteFill>
  );
};

// ---- S11 · horizon pull-back (RN-P4 → void)
const PILLARS = ["Task Transfer", "Embodied Skills", "Edge Runtime", "Safety & Diagnostics"];
const RNS11: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <VoidBG />
      <AbsoluteFill style={{ opacity: 1 - ip(f, 55, 88) }}>
        <PlateBG src="plates/rn-p4.mp4" trim={195} scale={1.08 - 0.18 * ip(f, 0, 90)} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 433, top: 440, display: "flex", gap: 18 }}>
        {PILLARS.map((t, i) => {
          const s = spring({ frame: f - 24 - i * 5, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 24 });
          const converge = (i - 1.5) * -14 * ip(f, 60, 88);
          return (
            <div key={t} style={{
              width: 250, padding: "22px 18px", textAlign: "center", borderRadius: 16, opacity: s,
              background: "rgba(11,17,30,0.88)", border: "1px solid rgba(148,163,184,0.25)",
              transform: `translateY(${20 * (1 - s)}px) translateX(${converge}px)`,
            }}>
              <div style={{ fontFamily: MONO, fontSize: 11, color: CYAN, letterSpacing: "0.16em", marginBottom: 10 }}>0{i + 1}</div>
              <div style={{ fontFamily: INTER, fontSize: 18.5, fontWeight: 500, color: "#fff", lineHeight: 1.35 }}>{t}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---- S12 · lockup (void)
const RNS12: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items: [number, React.ReactNode][] = [
    [8, <div key="e" style={{ fontFamily: MONO, fontSize: 14, letterSpacing: "0.34em", color: "#93C5FD" }}>NERYVA ROBOTNET</div>],
    [18, <div key="h" style={{ fontFamily: INTER, fontSize: 56, fontWeight: 500, letterSpacing: "-0.03em", color: "#fff", textAlign: "center", lineHeight: 1.28, marginTop: 30 }}>Edge runtime. Embodied skills.<br />Constraint-first safety.</div>],
    [30, <div key="s" style={{ fontFamily: INTER, fontSize: 18, color: "#94A3B8", marginTop: 26 }}>Bring verifiable AI execution to physical robotic workcells.</div>],
    [42, <div key="b" style={{ fontFamily: INTER, fontSize: 17, fontWeight: 600, letterSpacing: "0.18em", color: "#fff", marginTop: 40 }}>NERYVA</div>],
  ];
  return (
    <AbsoluteFill>
      <VoidBG />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        {items.map(([at, node]) => {
          const s = spring({ frame: f - at, fps, config: { damping: 24, stiffness: 210, mass: 0.9 }, durationInFrames: 24 });
          return <div key={at} style={{ opacity: s, transform: `translateY(${16 * (1 - s)}px)`, display: "flex", flexDirection: "column", alignItems: "center" }}>{node}</div>;
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SHOTS: { from: number; dur: number; C: React.FC }[] = [
  { from: 0, dur: 105, C: RNS01 }, { from: 105, dur: 105, C: RNS02 },
  { from: 210, dur: 120, C: RNS03 }, { from: 330, dur: 105, C: RNS04 },
  { from: 435, dur: 135, C: RNS05 }, { from: 570, dur: 105, C: RNS06 },
  { from: 675, dur: 150, C: RNS07 }, { from: 825, dur: 135, C: RNS08 },
  { from: 960, dur: 135, C: RNS09 }, { from: 1095, dur: 135, C: RNS10 },
  { from: 1230, dur: 90, C: RNS11 }, { from: 1320, dur: 120, C: RNS12 },
];

export const RobotNetFilm: React.FC = () => (
  <AbsoluteFill style={{ background: VOID }}>
    {SHOTS.map(({ from, dur, C }) => (
      <Sequence key={from} from={from} durationInFrames={dur}><C /></Sequence>
    ))}
    <Audio src={staticFile("audio/score-rn.wav")} />
  </AbsoluteFill>
);
