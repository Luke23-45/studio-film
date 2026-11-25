import React from "react";
import {
  AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame,
} from "remotion";
import {
  GROUND, SURFACE, SURFACE2, EDGE, EDGE_SOFT, TEXT, BODY, MUTED, FAINT,
  ACCENT, ACCENT_BRIGHT, ACCENT_SOFT, GREEN, EASE, SANS,
} from "./theme";
import { AgentCard, BeatLine, Card, ChannelGlyph, Check, Chip, Dot, GateRow, Micro, ScoreBar, StepRail, Toggle, rise } from "./kit";

export const FPS = 30;
export const FILM_DUR = 1800;

// Piecewise eased track through [frame, value] keys.
const track = (frame: number, keys: [number, number][]) => {
  if (frame <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (frame <= keys[i][0]) {
      const [f0, v0] = keys[i - 1];
      const [f1, v1] = keys[i];
      const p = interpolate(frame, [f0, f1], [0, 1], { easing: EASE, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return v0 + (v1 - v0) * p;
    }
  }
  return keys[keys.length - 1][1];
};

export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: GROUND, overflow: "hidden" }}>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(1100px 620px at 50% -8%, rgba(255,255,255,0.07), rgba(255,255,255,0) 70%)",
    }} />
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(900px 700px at 50% 46%, rgba(124,58,237,0.07), rgba(124,58,237,0) 70%)",
    }} />
    {children}
  </AbsoluteFill>
);

// Beat shell: gentle scale-settle in, fade out at the tail.
const Beat: React.FC<{ dur: number; children: React.ReactNode; noOut?: boolean }> = ({ dur, children, noOut }) => {
  const frame = useCurrentFrame();
  const inP = rise(frame, 0, 16);
  const outP = noOut ? 1 : interpolate(frame, [dur - 12, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: inP * outP, transform: `scale(${1.025 - 0.025 * inP})` }}>
      {children}
    </AbsoluteFill>
  );
};

const Center: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 0 }) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: top }}>
    {children}
  </div>
);

/* ---------------- B0 · Cold open ---------------- */
const B0: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = rise(frame, 12, 55);
  const dot = rise(frame, 62, 10);
  const name = rise(frame, 74, 22);
  const W = 620, H = 208, PER = 2 * (W + H);
  return (
    <Beat dur={150}>
      <Center>
        <div style={{ position: "relative", width: W, height: H }}>
          <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
            <rect x={1.5} y={1.5} width={W - 3} height={H - 3} rx={20} fill="rgba(255,255,255,0.02)"
              stroke={ACCENT_BRIGHT} strokeWidth={1.6} strokeDasharray={PER}
              strokeDashoffset={PER * (1 - draw)} opacity={0.9} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 20, padding: "0 36px", opacity: name }}>
            <div style={{
              width: 62, height: 62, borderRadius: 15, flex: "0 0 auto",
              background: `linear-gradient(135deg, ${ACCENT}, #5b21b6)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 10px 26px rgba(124,58,237,0.45)",
            }}>
              <svg width={30} height={30} viewBox="0 0 24 24" fill="none">
                <path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z" fill="#fff" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: SANS, fontSize: 28, fontWeight: 600, color: TEXT }}>Support Assistant</div>
              <div style={{ fontFamily: SANS, fontSize: 18, color: MUTED, marginTop: 3 }}>Customer support agent</div>
            </div>
            <div style={{ opacity: dot }}>
              <Dot color={ACCENT_BRIGHT} size={13} glow />
            </div>
          </div>
        </div>
      </Center>
      <BeatLine text="Build an agent that does the work." start={86} />
    </Beat>
  );
};

/* ---------------- B1 · Create ---------------- */
const TEMPLATES = [
  "Customer support", "Lead qualification", "Research", "Scheduling",
  "Onboarding", "Data extraction", "Appointment booking", "Start from scratch",
];
const B1: React.FC = () => {
  const frame = useCurrentFrame();
  const chosen = rise(frame, 74, 24);
  const gridOut = interpolate(frame, [104, 124], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Beat dur={180}>
      <div style={{ position: "absolute", inset: 0, opacity: gridOut }}>
        <Center>
          <Micro style={{ marginBottom: 30, opacity: rise(frame, 4) }}>New agent — choose a template</Micro>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 330px)", gap: 18 }}>
            {TEMPLATES.map((t, i) => {
              const p = rise(frame, 10 + i * 6);
              const isChosen = i === 0;
              return (
                <div key={t} style={{
                  background: SURFACE, border: `1.5px solid ${isChosen ? `rgba(167,139,250,${0.25 + 0.75 * chosen})` : EDGE}`,
                  borderRadius: 16, padding: "24px 22px", height: 118,
                  opacity: p * (isChosen ? 1 : 1 - 0.3 * chosen),
                  transform: `translateY(${22 * (1 - p)}px) scale(${isChosen ? 1 + 0.03 * chosen : 1})`,
                  boxShadow: isChosen ? "0 18px 44px rgba(124,58,237,0.28)" : "0 12px 30px rgba(0,0,0,0.35)",
                }}>
                  <div style={{ fontFamily: SANS, fontSize: 21, fontWeight: 500, color: TEXT }}>{t}</div>
                  <div style={{ fontFamily: SANS, fontSize: 15.5, color: MUTED, marginTop: 7 }}>
                    {i === 7 ? "A blank canvas" : "Template · ready to configure"}
                  </div>
                </div>
              );
            })}
          </div>
        </Center>
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <AgentCard start={100} published={false} />
        <div style={{ display: "flex", gap: 10, marginTop: 30 }}>
          <Chip start={132} tone="accent">Template · Customer support</Chip>
          <Chip start={140}>Language · English</Chip>
        </div>
      </div>
      <BeatLine text="Start from a template, or from scratch." start={128} />
    </Beat>
  );
};

/* ---------------- B2 · Configure ---------------- */
const GROUPS = ["Agent", "Intelligence", "Knowledge", "Actions", "Safeguards", "Validate & ship"];
const GROUP_AT = [14, 96, 176, 256, 330];
const FeatureHead: React.FC<{ children: string }> = ({ children }) => (
  <Micro color={ACCENT_BRIGHT} style={{ marginBottom: 20 }}>{children}</Micro>
);

const InstructionsCard: React.FC = () => {
  const frame = useCurrentFrame();
  const lines = [
    "Resolve the customer's issue end to end.",
    "Verify identity before any account change.",
    "Escalate to a human when you are unsure.",
  ];
  return (
    <div style={{ width: "100%" }}>
      <FeatureHead>Instructions · Objective</FeatureHead>
      {lines.map((l, i) => {
        const p = rise(frame, 26 + i * 16);
        return (
          <div key={l} style={{
            fontFamily: SANS, fontSize: 23, color: BODY, padding: "13px 0",
            borderBottom: i < 2 ? `1px solid ${EDGE_SOFT}` : undefined,
            opacity: p, transform: `translateX(${14 * (1 - p)}px)`,
          }}>{l}</div>
        );
      })}
    </div>
  );
};

const ModelCard: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { name: "Reasoning", tag: "Deepest thinking" },
    { name: "Balanced", tag: "Everyday workhorse" },
    { name: "Fast", tag: "Lowest latency" },
    { name: "Long context", tag: "Whole libraries at once" },
  ];
  const sel = rise(frame, 34, 20);
  return (
    <div style={{ width: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <FeatureHead>Model</FeatureHead>
        <div style={{ fontFamily: SANS, fontSize: 17, color: MUTED }}>256 models in the catalogue</div>
      </div>
      {rows.map((r, i) => {
        const p = rise(frame, 16 + i * 10);
        const isSel = i === 1;
        return (
          <div key={r.name} style={{
            display: "flex", alignItems: "center", gap: 16, padding: "15px 18px", marginBottom: 10,
            background: SURFACE2, borderRadius: 13,
            border: `1.5px solid ${isSel ? `rgba(167,139,250,${0.2 + 0.8 * sel})` : EDGE_SOFT}`,
            opacity: p, transform: `translateY(${12 * (1 - p)}px)`,
          }}>
            <Dot color={isSel ? ACCENT_BRIGHT : FAINT} size={10} />
            <div style={{ flex: 1, fontFamily: SANS, fontSize: 21, fontWeight: 500, color: TEXT }}>{r.name}</div>
            <div style={{ fontFamily: SANS, fontSize: 16, color: MUTED }}>{r.tag}</div>
            {isSel && <Check start={40} size={24} />}
          </div>
        );
      })}
    </div>
  );
};

const KnowledgeCard: React.FC = () => {
  const frame = useCurrentFrame();
  const docs = ["Returns policy.pdf", "Product handbook", "Support playbook"];
  return (
    <div style={{ width: "100%" }}>
      <FeatureHead>Knowledge</FeatureHead>
      <div style={{ display: "flex", gap: 16 }}>
        {docs.map((d, i) => {
          const p = rise(frame, 18 + i * 14);
          return (
            <div key={d} style={{
              flex: 1, background: SURFACE2, border: `1px solid ${EDGE_SOFT}`, borderRadius: 14,
              padding: "20px 18px", height: 148, opacity: p,
              transform: `translateY(${20 * (1 - p)}px) rotate(${(i - 1) * 1.6 * (1 - p)}deg)`,
            }}>
              <svg width={26} height={26} viewBox="0 0 24 24" fill="none" style={{ marginBottom: 12 }}>
                <path d="M6 3.5 H14 L18.5 8 V20.5 H6 Z M14 3.5 V8 H18.5" stroke={ACCENT_BRIGHT} strokeWidth={1.7} strokeLinejoin="round" />
              </svg>
              <div style={{ fontFamily: SANS, fontSize: 18.5, fontWeight: 500, color: TEXT, lineHeight: 1.3 }}>{d}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
        <Chip start={66} tone="green">Indexed</Chip>
        <Chip start={74}>Access-controlled retrieval</Chip>
      </div>
    </div>
  );
};

const ToolsCard: React.FC = () => {
  const frame = useCurrentFrame();
  const tools = [
    { name: "Order lookup", tag: "Built-in tool" },
    { name: "Web search", tag: "Built-in tool" },
    { name: "CRM update", tag: "Built-in tool" },
    { name: "Inventory server", tag: "MCP server" },
  ];
  return (
    <div style={{ width: "100%" }}>
      <FeatureHead>Tools</FeatureHead>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {tools.map((t, i) => {
          const p = rise(frame, 16 + i * 12);
          return (
            <div key={t.name} style={{
              display: "flex", alignItems: "center", gap: 14, padding: "17px 18px",
              background: SURFACE2, border: `1px solid ${EDGE_SOFT}`, borderRadius: 13,
              opacity: p, transform: `scale(${0.94 + 0.06 * p})`,
            }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: ACCENT_SOFT, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                  <path d="M9 15 L15 9 M10.5 6.5 L12.8 4.2 C14.4 2.6 17 2.6 18.6 4.2 C20.2 5.8 20.2 8.4 18.6 10 L16.3 12.3 M13.5 17.5 L11.2 19.8 C9.6 21.4 7 21.4 5.4 19.8 C3.8 18.2 3.8 15.6 5.4 14 L7.7 11.7" stroke={ACCENT_BRIGHT} strokeWidth={1.8} strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: SANS, fontSize: 20, fontWeight: 500, color: TEXT }}>{t.name}</div>
                <div style={{ fontFamily: SANS, fontSize: 15, color: MUTED }}>{t.tag}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const GuardrailsCard: React.FC = () => {
  const frame = useCurrentFrame();
  const rules = [
    { name: "Stay within the refund policy", sub: "Hard limit, never exceeded" },
    { name: "Redact personal data in logs", sub: "Applied to every run" },
    { name: "Approval before sending refunds", sub: "A human decides" },
  ];
  return (
    <div style={{ width: "100%" }}>
      <FeatureHead>Guardrails</FeatureHead>
      {rules.map((r, i) => {
        const p = rise(frame, 16 + i * 16);
        return (
          <div key={r.name} style={{
            display: "flex", alignItems: "center", gap: 18, padding: "15px 2px",
            borderBottom: i < 2 ? `1px solid ${EDGE_SOFT}` : undefined, opacity: p,
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: SANS, fontSize: 21, fontWeight: 500, color: TEXT }}>{r.name}</div>
              <div style={{ fontFamily: SANS, fontSize: 16, color: MUTED, marginTop: 2 }}>{r.sub}</div>
            </div>
            <Toggle start={30 + i * 16} />
          </div>
        );
      })}
    </div>
  );
};

const B2: React.FC = () => {
  const frame = useCurrentFrame();
  const dolly = track(frame, [[26, 0], [110, 0], [130, -856], [196, -856], [216, -1712], [282, -1712], [302, -2568], [356, -2568], [376, -3424], [420, -3424]]);
  const features = [<InstructionsCard key="i" />, <ModelCard key="m" />, <KnowledgeCard key="k" />, <ToolsCard key="t" />, <GuardrailsCard key="g" />];
  const badges = [
    { label: "Instructions", start: 104 },
    { label: "Model · Balanced", start: 190 },
    { label: "Knowledge · 3 sources", start: 276 },
    { label: "4 tools", start: 350 },
    { label: "Guardrails on", start: 404 },
  ];
  return (
    <Beat dur={420}>
      {/* section rail — the real builder groups, lighting in sequence */}
      <div style={{ position: "absolute", left: 84, top: 120, width: 230 }}>
        <Micro size={13.5} style={{ marginBottom: 22 }}>Builder</Micro>
        {GROUPS.map((g, i) => {
          const lit = i === 0 ? rise(frame, 6) : i <= 4 ? rise(frame, GROUP_AT[i]) : rise(frame, 404);
          return (
            <div key={g} style={{
              fontFamily: SANS, fontSize: 19.5, fontWeight: lit > 0.5 && (i === 5 ? frame > 404 : GROUP_AT[i + 1] === undefined || frame < (GROUP_AT[i + 1] ?? 420)) ? 600 : 500,
              color: lit > 0.5 ? TEXT : FAINT, padding: "10px 0",
              display: "flex", alignItems: "center", gap: 12, opacity: 0.35 + 0.65 * lit,
            }}>
              <div style={{ width: 7, height: 7, borderRadius: 99, background: lit > 0.5 ? ACCENT_BRIGHT : FAINT }} />
              {g}
            </div>
          );
        })}
      </div>
      {/* the agent, docked top-right, collecting its features */}
      <div style={{ position: "absolute", right: 84, top: 104 }}>
        <AgentCard start={4} w={560} published={false} badges={badges} />
      </div>
      {/* the dolly canvas */}
      <div style={{ position: "absolute", left: 380, top: 470, width: 1460, overflow: "hidden" }}>
        <div style={{ display: "flex", gap: 76, transform: `translateX(${dolly}px)`, width: 780 * 5 + 76 * 4 }}>
          {features.map((f, i) => (
            <Card key={i} start={20 + i * 4} w={780} pad={34} style={{ flex: "0 0 auto" }}>
              {f}
            </Card>
          ))}
        </div>
      </div>
      <BeatLine text="Every part of the agent, in one builder." start={36} />
    </Beat>
  );
};

/* ---------------- B3 · Test ---------------- */
const B3: React.FC = () => {
  const frame = useCurrentFrame();
  const reply = "I found it — it left the depot this morning and arrives Thursday. I've emailed you the tracking link.";
  const typed = reply.slice(0, Math.max(0, Math.floor((frame - 104) / 1.1)));
  const toolDone = rise(frame, 96, 12);
  return (
    <Beat dur={180}>
      <Center>
        <Card start={6} w={820} pad={34}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
            <Micro color={ACCENT_BRIGHT}>Test run</Micro>
            <Chip tone="plain">Draft snapshot</Chip>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", opacity: rise(frame, 26) }}>
            <div style={{
              maxWidth: 560, background: ACCENT, color: "#fff", borderRadius: "18px 18px 6px 18px",
              padding: "16px 20px", fontFamily: SANS, fontSize: 21, lineHeight: 1.45,
            }}>
              Hi — where is my order? It was due yesterday.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "22px 0", opacity: rise(frame, 58) }}>
            <div style={{ height: 1, flex: 1, background: EDGE_SOFT }} />
            <Chip start={58} tone={toolDone > 0.5 ? "green" : "accent"}>
              {toolDone > 0.5 ? "Order lookup · #8412 · found" : "Order lookup · #8412 · working"}
            </Chip>
            <div style={{ height: 1, flex: 1, background: EDGE_SOFT }} />
          </div>
          <div style={{ display: "flex", opacity: rise(frame, 100) }}>
            <div style={{
              maxWidth: 600, background: SURFACE2, border: `1px solid ${EDGE_SOFT}`, color: BODY,
              borderRadius: "18px 18px 18px 6px", padding: "16px 20px",
              fontFamily: SANS, fontSize: 21, lineHeight: 1.5, minHeight: 108,
            }}>
              {typed}
              <span style={{ opacity: frame % 30 < 16 ? 1 : 0, color: ACCENT_BRIGHT }}>▍</span>
            </div>
          </div>
        </Card>
      </Center>
      <BeatLine text="Try it before anyone else does." start={132} />
    </Beat>
  );
};

/* ---------------- Master composition ---------------- */
import { B4, B5, B6, B7, B8 } from "./Film2";

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 22], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const vol = interpolate(frame, [0, 45, 1750, 1800], [0, 0.85, 0.85, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <Stage>
      <Sequence from={0} durationInFrames={150}><B0 /></Sequence>
      <Sequence from={150} durationInFrames={180}><B1 /></Sequence>
      <Sequence from={330} durationInFrames={420}><B2 /></Sequence>
      <Sequence from={750} durationInFrames={180}><B3 /></Sequence>
      <Sequence from={930} durationInFrames={180}><B4 /></Sequence>
      <Sequence from={1110} durationInFrames={180}><B5 /></Sequence>
      <Sequence from={1290} durationInFrames={180}><B6 /></Sequence>
      <Sequence from={1470} durationInFrames={240}><B7 /></Sequence>
      <Sequence from={1710} durationInFrames={90}><B8 /></Sequence>
      {frame < 1690 && <StepRail />}
      <Audio src={staticFile("audio/music-bed.wav")} volume={vol} />
      <AbsoluteFill style={{ background: "#000", opacity: fadeIn, pointerEvents: "none" }} />
    </Stage>
  );
};
