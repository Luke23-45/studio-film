import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  SANS, SURFACE, SURFACE2, EDGE, EDGE_SOFT, TEXT, BODY, MUTED, FAINT,
  ACCENT, ACCENT_BRIGHT, ACCENT_SOFT, GREEN, GREEN_SOFT, EASE, CARD_SHADOW, TNUM,
} from "./theme";

// Smooth entrance progress (no overshoot) from local frame `start`.
export const rise = (frame: number, start: number, dur = 26) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

// Springy progress (slight life) for chips, badges, stamps.
export const pop = (frame: number, start: number) => {
  const { fps } = useVideoConfig();
  return spring({ frame: frame - start, fps, config: { damping: 15, stiffness: 160, mass: 0.6 } });
};

export const usePop = (start: number) => pop(useCurrentFrame(), start);

export const Micro: React.FC<{ children: React.ReactNode; color?: string; size?: number; style?: React.CSSProperties }> = ({
  children, color = MUTED, size = 15, style,
}) => (
  <div style={{ fontFamily: SANS, fontSize: size, fontWeight: 600, letterSpacing: 2.2, textTransform: "uppercase", color, ...style }}>
    {children}
  </div>
);

export const Card: React.FC<{
  start?: number;
  w?: number | string;
  pad?: number;
  radius?: number;
  bg?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ start = 0, w, pad = 28, radius = 18, bg = SURFACE, style, children }) => {
  const frame = useCurrentFrame();
  const p = rise(frame, start);
  return (
    <div
      style={{
        width: w,
        background: bg,
        border: `1px solid ${EDGE}`,
        borderRadius: radius,
        boxShadow: CARD_SHADOW,
        padding: pad,
        opacity: p,
        transform: `translateY(${26 * (1 - p)}px) scale(${0.985 + 0.015 * p})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Chip: React.FC<{
  start?: number;
  tone?: "plain" | "accent" | "green";
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ start = 0, tone = "plain", children, style }) => {
  const s = usePop(start);
  const colors =
    tone === "accent"
      ? { background: ACCENT_SOFT, color: ACCENT_BRIGHT, border: "1px solid rgba(167,139,250,0.35)" }
      : tone === "green"
        ? { background: GREEN_SOFT, color: GREEN, border: "1px solid rgba(52,211,153,0.3)" }
        : { background: SURFACE2, color: BODY, border: `1px solid ${EDGE}` };
  return (
    <div
      style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        fontFamily: SANS, fontSize: 17, fontWeight: 500,
        padding: "7px 14px", borderRadius: 999,
        opacity: s, transform: `scale(${0.8 + 0.2 * s})`,
        ...colors, ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Dot: React.FC<{ color?: string; size?: number; glow?: boolean }> = ({ color = ACCENT_BRIGHT, size = 11, glow }) => (
  <div style={{ width: size, height: size, borderRadius: 999, background: color, boxShadow: glow ? `0 0 14px ${color}` : undefined, flex: "0 0 auto" }} />
);

export const Check: React.FC<{ start: number; size?: number }> = ({ start, size = 26 }) => {
  const frame = useCurrentFrame();
  const p = rise(frame, start, 14);
  return (
    <div style={{
      width: size, height: size, borderRadius: 999, flex: "0 0 auto",
      border: `1.5px solid ${p > 0.5 ? GREEN : EDGE}`,
      background: p > 0.5 ? GREEN_SOFT : "transparent",
      display: "flex", alignItems: "center", justifyContent: "center",
      transform: `scale(${0.7 + 0.3 * p})`,
    }}>
      <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 24 24" fill="none" style={{ opacity: p }}>
        <path d="M4 12.5 L9.5 18 L20 6.5" stroke={GREEN} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

export const Toggle: React.FC<{ start: number; w?: number }> = ({ start, w = 58 }) => {
  const frame = useCurrentFrame();
  const p = rise(frame, start, 20);
  const h = w * 0.55;
  const knob = h - 8;
  return (
    <div style={{
      width: w, height: h, borderRadius: 999, flex: "0 0 auto",
      background: `rgba(124,58,237,${0.25 + 0.75 * p})`,
      border: `1px solid ${EDGE}`, position: "relative",
    }}>
      <div style={{
        position: "absolute", top: 3, left: 3 + (w - knob - 8) * p,
        width: knob, height: knob, borderRadius: 999, background: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
      }} />
    </div>
  );
};

export const ScoreBar: React.FC<{ label: string; value: number; start: number; w?: number }> = ({ label, value, start, w = 210 }) => {
  const frame = useCurrentFrame();
  const p = rise(frame, start, 34);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 86, fontFamily: SANS, fontSize: 16, color: MUTED }}>{label}</div>
      <div style={{ width: w, height: 8, borderRadius: 99, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
        <div style={{ width: `${value * p * 100}%`, height: "100%", borderRadius: 99, background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT_BRIGHT})` }} />
      </div>
      <div style={{ fontFamily: SANS, fontSize: 16, color: BODY, width: 44, ...TNUM }}>{Math.round(value * p * 100)}%</div>
    </div>
  );
};

export const GateRow: React.FC<{ label: string; sub: string; start: number }> = ({ label, sub, start }) => {
  const frame = useCurrentFrame();
  const p = rise(frame, start);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 18, padding: "17px 4px",
      borderBottom: `1px solid ${EDGE_SOFT}`, opacity: p, transform: `translateX(${18 * (1 - p)}px)`,
    }}>
      <Check start={start + 8} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: SANS, fontSize: 21, fontWeight: 500, color: TEXT }}>{label}</div>
        <div style={{ fontFamily: SANS, fontSize: 16, color: MUTED, marginTop: 2 }}>{sub}</div>
      </div>
      <div style={{ fontFamily: SANS, fontSize: 16, fontWeight: 500, color: rise(frame, start + 10) > 0.6 ? GREEN : FAINT }}>Passed</div>
    </div>
  );
};

// The hero object — one agent card carried through the whole film.
export const AgentCard: React.FC<{
  start?: number;
  w?: number;
  badges?: { label: string; start: number }[];
  published?: boolean;
  stampStart?: number;
  style?: React.CSSProperties;
}> = ({ start = 0, w = 520, badges = [], published, stampStart, style }) => {
  const frame = useCurrentFrame();
  const stamp = stampStart !== undefined ? pop(frame, stampStart) : 0;
  return (
    <Card start={start} w={w} pad={30} style={{ position: "relative", overflow: "visible", ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{
          width: 64, height: 64, borderRadius: 16, flex: "0 0 auto",
          background: `linear-gradient(135deg, ${ACCENT}, #5b21b6)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 10px 26px rgba(124,58,237,0.45)",
        }}>
          <svg width={32} height={32} viewBox="0 0 24 24" fill="none">
            <path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z" fill="#fff" />
          </svg>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: SANS, fontSize: 27, fontWeight: 600, color: TEXT, lineHeight: 1.2 }}>Support Assistant</div>
          <div style={{ fontFamily: SANS, fontSize: 18, color: MUTED, marginTop: 3 }}>Customer support agent</div>
        </div>
        {published !== undefined && (
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <Dot color={published ? GREEN : ACCENT_BRIGHT} glow />
            <span style={{ fontFamily: SANS, fontSize: 17, fontWeight: 500, color: published ? GREEN : BODY }}>
              {published ? "Published" : "Draft"}
            </span>
          </div>
        )}
      </div>
      {badges.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginTop: 22 }}>
          {badges.map((b) => (
            <Chip key={b.label} start={b.start} tone="accent">{b.label}</Chip>
          ))}
        </div>
      )}
      {stampStart !== undefined && (
        <div style={{
          position: "absolute", right: 26, bottom: -24,
          transform: `rotate(-8deg) scale(${0.6 + 0.4 * stamp})`, opacity: stamp,
          border: `2.5px solid ${GREEN}`, color: GREEN, borderRadius: 12,
          fontFamily: SANS, fontSize: 25, fontWeight: 600, letterSpacing: 2,
          padding: "7px 16px", background: "rgba(10,10,15,0.88)",
          boxShadow: "0 14px 34px rgba(0,0,0,0.5)",
        }}>
          v1 · PUBLISHED
        </div>
      )}
    </Card>
  );
};

export const BeatLine: React.FC<{ text: string; start: number; size?: number }> = ({ text, start, size = 44 }) => {
  const frame = useCurrentFrame();
  const p = rise(frame, start, 30);
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, bottom: 118, textAlign: "center",
      fontFamily: SANS, fontSize: size, fontWeight: 600, color: TEXT, letterSpacing: -0.4,
      opacity: p, transform: `translateY(${16 * (1 - p)}px)`,
    }}>
      {text}
    </div>
  );
};

const STEPS = ["Create", "Configure", "Test", "Evaluate", "Publish", "Connect", "Operate"];
export const STEP_AT = [150, 330, 750, 930, 1110, 1290, 1470]; // global frames

export const StepRail: React.FC = () => {
  const frame = useCurrentFrame();
  const railIn = rise(frame, 60, 40);
  const idx = STEP_AT.reduce((acc, t, i) => (frame >= t ? i : acc), -1);
  const segP = idx < 0 ? 0 : idx >= 6 ? 1 : idx / 6 + (1 / 6) * rise(frame, STEP_AT[idx + 1] - 40, 40);
  return (
    <div style={{ position: "absolute", left: 72, bottom: 52, opacity: railIn, width: 560 }}>
      <div style={{ display: "flex", gap: 20, marginBottom: 12 }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{
            fontFamily: SANS, fontSize: 14.5, fontWeight: i === idx ? 600 : 500,
            letterSpacing: 1.4, textTransform: "uppercase",
            color: i === idx ? TEXT : i < idx ? MUTED : FAINT,
          }}>
            {s}
          </div>
        ))}
      </div>
      <div style={{ height: 3, borderRadius: 99, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
        <div style={{ width: `${segP * 100}%`, height: "100%", background: ACCENT_BRIGHT, borderRadius: 99 }} />
      </div>
    </div>
  );
};

// Simple stroke glyphs for channels (drawn, not brand assets).
export const ChannelGlyph: React.FC<{ kind: "chat" | "plane" | "globe" | "bubbles"; size?: number; color?: string }> = ({ kind, size = 30, color = TEXT }) => {
  const common = { stroke: color, strokeWidth: 1.9, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {kind === "chat" && <path d="M4 5.5 C4 4.1 5.1 3 6.5 3 L17.5 3 C18.9 3 20 4.1 20 5.5 L20 14.5 C20 15.9 18.9 17 17.5 17 L9 17 L4.8 20.4 C4.4 20.7 4 20.4 4 19.9 Z" {...common} />}
      {kind === "bubbles" && (<><path d="M4 5.5 C4 4.1 5.1 3 6.5 3 L17.5 3 C18.9 3 20 4.1 20 5.5 L20 14.5 C20 15.9 18.9 17 17.5 17 L9 17 L4.8 20.4 C4.4 20.7 4 20.4 4 19.9 Z" {...common} /><circle cx={8.2} cy={10} r={1.15} fill={color} /><circle cx={12} cy={10} r={1.15} fill={color} /><circle cx={15.8} cy={10} r={1.15} fill={color} /></>)}
      {kind === "plane" && <path d="M20.5 3.5 L10 14 M20.5 3.5 L14 20.5 L10 14 L3.5 10 Z" {...common} />}
      {kind === "globe" && (<><circle cx={12} cy={12} r={8.5} {...common} /><path d="M3.5 12 H20.5 M12 3.5 C14.5 6 15.8 8.9 15.8 12 C15.8 15.1 14.5 18 12 20.5 C9.5 18 8.2 15.1 8.2 12 C8.2 8.9 9.5 6 12 3.5" {...common} /></>)}
    </svg>
  );
};
