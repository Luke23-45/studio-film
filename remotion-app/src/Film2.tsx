import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  SURFACE2, EDGE, EDGE_SOFT, TEXT, BODY, MUTED, FAINT,
  ACCENT, ACCENT_BRIGHT, GREEN, SANS,
} from "./theme";
import { AgentCard, BeatLine, Card, ChannelGlyph, Chip, GateRow, Micro, ScoreBar, rise } from "./kit";

// Shared beat shell (mirrors Film.tsx).
export const Beat: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const frame = useCurrentFrame();
  const inP = rise(frame, 0, 16);
  const outP = interpolate(frame, [dur - 12, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: inP * outP, transform: `scale(${1.025 - 0.025 * inP})` }}>{children}</AbsoluteFill>;
};

const Center: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    {children}
  </div>
);

/* ---------------- B4 · Evaluate ---------------- */
const CASES = [
  { name: "Refund within policy", bars: [0.96, 1.0, 0.92] },
  { name: "Order status lookup", bars: [0.98, 1.0, 0.95] },
  { name: "Escalates when unsure", bars: [0.93, 0.97, 0.9] },
  { name: "Tone and clarity", bars: [0.95, 0.94, 0.97] },
];
export const B4: React.FC = () => (
  <Beat dur={180}>
    <Center>
      <Card start={6} w={1020} pad={36}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <Micro color={ACCENT_BRIGHT}>Evaluation · support regression set</Micro>
          <Chip>18 cases</Chip>
        </div>
        {CASES.map((c, i) => (
          <div key={c.name} style={{
            display: "flex", alignItems: "center", gap: 26, padding: "16px 0",
            borderBottom: i < 3 ? `1px solid ${EDGE_SOFT}` : undefined,
          }}>
            <div style={{ width: 300, fontFamily: SANS, fontSize: 20, fontWeight: 500, color: TEXT }}>{c.name}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              <ScoreBar label="Lexical" value={c.bars[0]} start={22 + i * 20} w={150} />
              <ScoreBar label="State" value={c.bars[1]} start={28 + i * 20} w={150} />
              <ScoreBar label="Rubric" value={c.bars[2]} start={34 + i * 20} w={150} />
            </div>
          </div>
        ))}
        <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
          <Chip start={128} tone="green">All cases passing</Chip>
        </div>
      </Card>
    </Center>
    <BeatLine text="Prove it before you publish it." start={118} />
  </Beat>
);

/* ---------------- B5 · Publish ---------------- */
export const B5: React.FC = () => {
  const frame = useCurrentFrame();
  const published = frame >= 138;
  return (
    <Beat dur={180}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 56 }}>
        <Card start={6} w={720} pad={36}>
          <Micro color={ACCENT_BRIGHT} style={{ marginBottom: 10 }}>Publishing — gates</Micro>
          <GateRow label="Contract checks" sub="The configuration compiles clean" start={22} />
          <GateRow label="Evaluation gate" sub="The regression set is passing" start={58} />
          <GateRow label="Safeguards" sub="Guardrails and approvals are configured" start={94} />
        </Card>
        <AgentCard start={14} w={560} published={published} stampStart={130} />
      </div>
      <BeatLine text="Nothing publishes that fails a gate." start={140} />
    </Beat>
  );
};

/* ---------------- B6 · Connect ---------------- */
const CHANNELS = [
  { name: "WhatsApp", glyph: "chat" as const, x: 150, y: 130 },
  { name: "Messenger", glyph: "bubbles" as const, x: 1410, y: 130 },
  { name: "Telegram", glyph: "plane" as const, x: 150, y: 700 },
  { name: "Website", glyph: "globe" as const, x: 1410, y: 700 },
];
export const B6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Beat dur={180}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {CHANNELS.map((c, i) => {
          const p = rise(frame, 44 + i * 10, 30);
          const x2 = c.x < 960 ? c.x + 360 : c.x;
          const y2 = c.y + 75;
          return (
            <line key={c.name} x1={960} y1={540} x2={x2} y2={y2}
              stroke={ACCENT_BRIGHT} strokeWidth={1.6} opacity={0.55}
              strokeDasharray={900} strokeDashoffset={900 * (1 - p)} />
          );
        })}
      </svg>
      <Center>
        <AgentCard start={4} w={540} published badges={[{ label: "v1 · Published version", start: 20 }]} />
      </Center>
      {CHANNELS.map((c, i) => (
        <div key={c.name} style={{ position: "absolute", left: c.x, top: c.y }}>
          <Card start={16 + i * 8} w={360} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                width: 54, height: 54, borderRadius: 13, background: SURFACE2,
                border: `1px solid ${EDGE}`, display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <ChannelGlyph kind={c.glyph} />
              </div>
              <div style={{ flex: 1, fontFamily: SANS, fontSize: 22, fontWeight: 600, color: TEXT }}>{c.name}</div>
            </div>
            <div style={{ marginTop: 16 }}>
              <Chip start={64 + i * 10} tone="green">Connected</Chip>
            </div>
          </Card>
        </div>
      ))}
      <BeatLine text="Where your customers already are." start={122} />
    </Beat>
  );
};

/* ---------------- B7 · Operate ---------------- */
export const B7: React.FC = () => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, 240], [1, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const credits = Math.round(interpolate(frame, [40, 150], [0, 8412], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const spendP = rise(frame, 40, 110);
  const trail = [
    ["14:02", "Run completed · order status"],
    ["14:02", "Tool · Order lookup"],
    ["14:03", "Approval granted · refund"],
    ["14:03", "Reply sent · WhatsApp"],
  ];
  return (
    <Beat dur={240}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${push})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
        <Card start={8} w={520} pad={30} style={{ height: 470 }}>
          <Micro color={ACCENT_BRIGHT} style={{ marginBottom: 20 }}>Approval requested</Micro>
          <div style={{ fontFamily: SANS, fontSize: 23, fontWeight: 500, color: TEXT, lineHeight: 1.4 }}>
            Send a refund for order #8412
          </div>
          <div style={{ fontFamily: SANS, fontSize: 17.5, color: MUTED, marginTop: 8, lineHeight: 1.5 }}>
            Within policy. The agent is waiting for a human decision before it acts.
          </div>
          <div style={{ marginTop: 30, display: "flex", gap: 12, opacity: 1 - rise(frame, 96, 14) }}>
            <div style={{
              fontFamily: SANS, fontSize: 18, fontWeight: 600, color: "#fff", background: ACCENT,
              padding: "12px 26px", borderRadius: 11,
              transform: `scale(${1 - 0.06 * rise(frame, 88, 10)})`,
            }}>Approve</div>
            <div style={{
              fontFamily: SANS, fontSize: 18, fontWeight: 500, color: BODY,
              padding: "12px 26px", borderRadius: 11, border: `1px solid ${EDGE}`,
            }}>Decline</div>
          </div>
          <div style={{ marginTop: 30 }}>
            <Chip start={108} tone="green">Approved · action released</Chip>
          </div>
        </Card>
        <Card start={18} w={520} pad={30} style={{ height: 470 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <Micro color={ACCENT_BRIGHT}>Activity</Micro>
            <Chip start={40}>Hash-chained</Chip>
          </div>
          {trail.map(([t, l], i) => {
            const p = rise(frame, 34 + i * 18);
            return (
              <div key={l} style={{
                display: "flex", gap: 16, padding: "13px 0",
                borderBottom: i < 3 ? `1px solid ${EDGE_SOFT}` : undefined,
                opacity: p, transform: `translateY(${10 * (1 - p)}px)`,
              }}>
                <div style={{ fontFamily: SANS, fontSize: 16.5, color: FAINT, width: 52 }}>{t}</div>
                <div style={{ fontFamily: SANS, fontSize: 18.5, color: BODY }}>{l}</div>
              </div>
            );
          })}
        </Card>
        <Card start={28} w={520} pad={30} style={{ height: 470 }}>
          <Micro color={ACCENT_BRIGHT} style={{ marginBottom: 20 }}>Spend</Micro>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <div style={{ fontFamily: SANS, fontSize: 56, fontWeight: 600, color: TEXT, fontFeatureSettings: '"tnum" 1' }}>
              {credits.toLocaleString("en-US")}
            </div>
            <div style={{ fontFamily: SANS, fontSize: 19, color: MUTED }}>credits used</div>
          </div>
          <div style={{ marginTop: 26, height: 10, borderRadius: 99, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
            <div style={{ width: `${spendP * 56}%`, height: "100%", borderRadius: 99, background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT_BRIGHT})` }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
            <div style={{ fontFamily: SANS, fontSize: 16, color: MUTED }}>Budget · 15,000 credits</div>
            <div style={{ fontFamily: SANS, fontSize: 16, color: MUTED }}>56%</div>
          </div>
          <div style={{ fontFamily: SANS, fontSize: 16, color: FAINT, marginTop: 30 }}>1 credit = $0.01, always.</div>
        </Card>
      </div>
      <BeatLine text="Every action accounted for." start={168} />
    </Beat>
  );
};

/* ---------------- B8 · End card ---------------- */
export const B8: React.FC = () => {
  const frame = useCurrentFrame();
  const words = ["Configure.", "Evaluate.", "Publish.", "Operate."];
  const fade = interpolate(frame, [78, 90], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Center>
        <div style={{
          width: 84, height: 84, borderRadius: 20, marginBottom: 40,
          background: `linear-gradient(135deg, ${ACCENT}, #5b21b6)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 16px 44px rgba(124,58,237,0.5)",
          opacity: rise(frame, 2, 20), transform: `scale(${0.9 + 0.1 * rise(frame, 2, 20)})`,
        }}>
          <svg width={42} height={42} viewBox="0 0 24 24" fill="none">
            <path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z" fill="#fff" />
          </svg>
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          {words.map((w, i) => {
            const p = rise(frame, 12 + i * 12, 18);
            return (
              <div key={w} style={{
                fontFamily: SANS, fontSize: 46, fontWeight: 600, color: TEXT, letterSpacing: -0.5,
                opacity: p, transform: `translateY(${14 * (1 - p)}px)`,
              }}>{w}</div>
            );
          })}
        </div>
        <Micro size={17} color={ACCENT_BRIGHT} style={{ marginTop: 38, opacity: rise(frame, 58, 20) }}>
          Neryva — Agent Studio
        </Micro>
      </Center>
    </AbsoluteFill>
  );
};
