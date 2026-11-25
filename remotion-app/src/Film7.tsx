import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing } from "remotion";
import {
  RAIL, CARD, CARD2, BORDER, BORDER_SOFT, TEXT, BODY, MUTED, FAINT,
  BLUE, BLUE_BTN, GREEN, prog, lin, typed, Icon, Pill, Card,
  Toggle, Radio, Cursor, Screen, BuilderRail,
} from "./ui";
import { SANS } from "./theme";
import { SecHead, cpath } from "./Film3";

/* Film v7 — redesign from scratch (founder order 2026-11-25 23:33):
   support-assistant hook THROWN AWAY. Opens with context — work of every kind
   piling up across every team. Agent Studio is not for support only: the film
   shows range. Signature = dynamic colour: a living aurora (Apple Intelligence
   language) that threads the stage, the type, and the product's edge.
   Proof scope: context montage → kinetic line → build (Instructions→Model→Tools). */
export const FPS7 = 30;
export const DUR7P = 498;
const VOID = "#06070b";
const BACK = Easing.out(Easing.back(1.5));
const spring = (frame: number, at: number, dur = 15) =>
  interpolate(frame, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: BACK });

/* ------------------------------ living colour ------------------------------ */
export const Aurora: React.FC<{ strength?: number }> = ({ strength = 1 }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const blobs: [string, number, number, number, number][] = [
    ["#7c3aed", 420, 300, 620, 0.0], ["#2f9bff", 1380, 240, 560, 1.7],
    ["#2dd4bf", 1560, 780, 540, 3.1], ["#f59e0b", 320, 820, 500, 4.4], ["#ec4899", 960, 560, 480, 2.3],
  ];
  return (
    <AbsoluteFill style={{ overflow: "hidden", filter: `hue-rotate(${Math.sin(t * 0.11) * 24}deg)` }}>
      {blobs.map((b, i) => (
        <div key={i} style={{
          position: "absolute", width: b[3], height: b[3], borderRadius: "50%",
          left: b[1] - b[3] / 2 + Math.sin(t * 0.16 + b[4]) * 130,
          top: b[2] - b[3] / 2 + Math.cos(t * 0.13 + b[4]) * 100,
          background: `radial-gradient(circle, ${b[0]} 0%, transparent 65%)`,
          opacity: 0.34 * strength, filter: "blur(46px)",
        }} />
      ))}
    </AbsoluteFill>
  );
};

/* ----------------------------- context montage ------------------------------ */
const KINDS: [string, string, string, number, number, number][] = [
  // title, team, colour, x, y, rotation
  ["Refund request", "SUPPORT", "#35c26e", 150, 150, -6],
  ["New lead to qualify", "SALES", "#2f9bff", 700, 105, 3],
  ["Invoice #2291 to process", "FINANCE", "#f59e0b", 1250, 150, -3],
  ["Summarise the Q3 report", "RESEARCH", "#a78bfa", 1565, 400, 5],
  ["Delivery to reschedule", "OPERATIONS", "#2dd4bf", 1440, 745, -4],
  ["Candidate screen — 40 CVs", "PEOPLE", "#ec4899", 890, 820, 2],
  ["Bug report to triage", "ENGINEERING", "#f87171", 300, 755, -2],
  ["Campaign draft to write", "MARKETING", "#fbbf24", 110, 455, 4],
];
export const ContextMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const n = Math.round(1248 * lin(frame, 12, 112));
  const sweep = prog(frame, 128, 148); // cards drift out + fade as the line arrives
  return (
    <AbsoluteFill style={{ background: VOID, fontFamily: SANS }}>
      <Aurora strength={0.8} />
      {KINDS.map((k, i) => {
        const at = 6 + i * 7;
        const p = spring(frame, at, 16);
        const dx = (i % 2 ? -1 : 1) * 260 * (1 - p);
        const dy = -180 * (1 - p);
        return (
          <div key={k[0]} style={{
            position: "absolute", left: k[3], top: k[4], width: 330,
            transform: `translate(${dx + (i % 2 ? 1 : -1) * 60 * sweep}px, ${dy - 40 * sweep}px) rotate(${k[5]}deg) scale(${0.85 + 0.15 * p})`,
            opacity: p * (1 - sweep * 0.85),
            background: "rgba(18,21,29,.92)", border: `1px solid ${BORDER}`, borderRadius: 14,
            padding: "16px 18px", boxShadow: "0 24px 50px rgba(0,0,0,.45)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <span style={{ width: 9, height: 9, borderRadius: 99, background: k[2], boxShadow: `0 0 12px ${k[2]}` }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.6, color: k[2] }}>{k[1]}</span>
            </div>
            <div style={{ fontSize: 19, fontWeight: 500, color: TEXT, marginTop: 8 }}>{k[0]}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 428, textAlign: "center", opacity: 1 - sweep }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, color: "#fff", fontVariantNumeric: "tabular-nums" }}>{n.toLocaleString("en-US")}</div>
        <div style={{ fontSize: 24, color: "#a7aeba", marginTop: 6 }}>tasks waiting — across every team</div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------- kinetic line ------------------------------ */
export const Text7: React.FC = () => {
  const frame = useCurrentFrame();
  const words = "Build agents that do the work.".split(" ");
  return (
    <AbsoluteFill style={{ background: VOID, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Aurora strength={1.15} />
      <div style={{ fontFamily: SANS, fontSize: 72, fontWeight: 600, letterSpacing: -2, color: "#fff", display: "flex", gap: 18, textShadow: "0 4px 44px rgba(0,0,0,.55)" }}>
        {words.map((w, i) => {
          const p = prog(frame, i * 4, i * 4 + 11);
          return <span key={i} style={{ opacity: p, transform: `translateY(${18 * (1 - p)}px)`, display: "inline-block" }}>{w}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------- console build ------------------------------ */
export const TopBar7: React.FC = () => (
  <div style={{ height: 57, background: RAIL, borderBottom: `1px solid ${BORDER_SOFT}`, display: "flex", alignItems: "center", padding: "0 18px", gap: 13, fontFamily: SANS }}>
    <span style={{ fontSize: 14.5, fontWeight: 600, color: TEXT }}>←&nbsp; Agents</span>
    <span style={{ color: FAINT }}>·</span>
    <span style={{ width: 25, height: 25, borderRadius: 7, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="star4" s={13} c="#fff" /></span>
    <span style={{ fontSize: 14, color: MUTED }}>Marathon Org&nbsp;·&nbsp;Agents&nbsp;·</span>
    <span style={{ fontSize: 14.5, fontWeight: 600, color: TEXT }}>Operations Agent</span>
    <span style={{ marginLeft: 26, display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "6px 13px" }}>
      <Icon n="search" s={13.5} c={FAINT} /><span style={{ fontSize: 13, color: FAINT }}>Press Ctrl K to search</span>
    </span>
    <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontSize: 13.5, color: MUTED }}>Saved</span>
      <span style={{ fontSize: 13.5, fontWeight: 500, color: BODY, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "6px 14px" }}>Test</span>
      <span style={{ fontSize: 13.5, fontWeight: 600, color: "#0b0d11", background: "#e8eaee", borderRadius: 8, padding: "6px 14px" }}>Save</span>
      <span style={{ width: 31, height: 31, borderRadius: 8, background: "#232936", border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11.5, fontWeight: 600, color: BODY }}>MA</span>
    </span>
  </div>
);

const Morph: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, delay, delay + 10);
  return <div style={{ opacity: p, transform: `translateY(${24 * (1 - p)}px) scale(${0.99 + 0.01 * p})` }}>{children}</div>;
};
const Cascade: React.FC<{ i: number; base?: number; children: React.ReactNode }> = ({ i, base = 0, children }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, base + i * 4, base + i * 4 + 9);
  return <div style={{ opacity: p, transform: `translateY(${16 * (1 - p)}px)` }}>{children}</div>;
};

const Shell7: React.FC<{ active: string; states: Record<string, string>; cursor?: React.ReactNode; children: React.ReactNode }> = ({ active, states, cursor, children }) => (
  <Screen>
    <TopBar7 />
    <div style={{ display: "flex" }}>
      <BuilderRail active={active} states={states} />
      <div style={{ flex: 1, padding: "30px 44px", position: "relative" }}>{children}</div>
    </div>
    {cursor}
  </Screen>
);

const Console7: React.FC = () => {
  const cf = useCurrentFrame();
  const phase = cf < 130 ? "Instructions" : cf < 215 ? "Model" : "Tools";
  const states: Record<string, string> = {
    Identity: "done",
    Instructions: cf >= 100 ? "done" : "empty",
    Model: cf >= 198 ? "done" : "empty",
    Tools: cf >= 285 ? "done" : "empty",
    Knowledge: cf >= 215 ? "done" : "empty",
  };
  const scale = 0.94 + 0.06 * prog(cf, 0, 300);
  const gradPos = 50 + 50 * Math.sin(cf / 46);
  const OBJ = "Handle order updates, invoices, and delivery questions end to end. Check the record first, act within policy, and escalate when unsure.";
  const curM = cpath(cf, [{ f: 158, x: 620, y: 660 }, { f: 174, x: 360, y: 320 }, { f: 184, x: 322, y: 243 }]);
  const curT = cpath(cf, [{ f: 240, x: 620, y: 660 }, { f: 254, x: 1300, y: 320 }, { f: 262, x: 1434, y: 260 }]);
  const models: [string, string, string][] = [
    ["Claude Sonnet", "Anthropic", "Balanced"], ["GPT", "OpenAI", "Reasoning"], ["Gemini", "Google", "Long context"],
  ];
  return (
    <AbsoluteFill style={{ background: VOID, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Aurora strength={0.9} />
      <div style={{ padding: 2, borderRadius: 22, background: "linear-gradient(120deg,#7c3aed,#2f9bff,#2dd4bf,#f59e0b,#ec4899,#7c3aed)", backgroundSize: "300% 300%", backgroundPosition: `${gradPos}% 50%`, transform: `scale(${scale})`, flexShrink: 0, boxShadow: "0 44px 110px rgba(0,0,0,.55)" }}>
        <div style={{ width: 1920, height: 1080, borderRadius: 20, overflow: "hidden" }}>
          {phase === "Instructions" && (
            <Shell7 active="Instructions" states={states}>
              <Morph>
                <SecHead title="Instructions" sub="What this agent is for, and how it should behave." />
                <Card style={{ width: 1180, padding: "20px 22px" }}>
                  <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.7, color: FAINT }}>OBJECTIVE</div>
                  <div style={{ fontFamily: SANS, fontSize: 21, lineHeight: 1.55, color: TEXT, marginTop: 12, minHeight: 100 }}>
                    {typed(OBJ, cf, 14, 0.5)}<span style={{ display: "inline-block", width: 2.5, height: 22, background: BLUE, marginLeft: 3, verticalAlign: -3 }} />
                  </div>
                </Card>
              </Morph>
              <div style={{ width: 1180, marginTop: 16, display: "flex", gap: 16 }}>
                {[["ROLE", "Operations specialist"], ["TONE", "Clear, concise"], ["ESCALATION", "To a human when unsure"]].map((r, i) => (
                  <div key={r[0]} style={{ flex: 1 }}>
                    <Cascade i={i} base={40}>
                      <Card style={{ padding: "15px 20px" }}>
                        <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.5, color: FAINT }}>{r[0]}</div>
                        <div style={{ fontFamily: SANS, fontSize: 16.5, color: BODY, marginTop: 5 }}>{r[1]}</div>
                      </Card>
                    </Cascade>
                  </div>
                ))}
              </div>
            </Shell7>
          )}
          {phase === "Model" && (
            <Shell7 active="Model" states={states} cursor={<Cursor x={curM.x} y={curM.y} press={cf >= 182 && cf < 190} />}>
              <Morph>
                <SecHead title="Model" sub="The model this agent runs on." />
                <Card style={{ width: 1180, padding: "15px 20px", display: "flex", alignItems: "center", gap: 11 }}>
                  <Icon n="search" s={17} c={FAINT} /><span style={{ fontFamily: SANS, fontSize: 16.5, color: FAINT }}>Search models…</span>
                  <span style={{ marginLeft: "auto", fontFamily: SANS, fontSize: 14.5, color: MUTED }}>256 models</span>
                </Card>
              </Morph>
              <Card style={{ width: 1180, marginTop: 15 }}>
                {models.map((m, i) => {
                  const on = cf >= 184 && i === 0;
                  return (
                    <Cascade key={m[0]} i={i} base={134}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "17px 20px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none", background: on ? "rgba(47,155,255,.13)" : "transparent" }}>
                        <Radio on={on} />
                        <span style={{ fontFamily: SANS, fontSize: 17.5, fontWeight: 600, color: TEXT }}>{m[0]}</span>
                        <span style={{ fontFamily: SANS, fontSize: 15, color: MUTED }}>{m[1]}</span>
                        <span style={{ marginLeft: "auto" }}><Pill>{m[2]}</Pill></span>
                      </div>
                    </Cascade>
                  );
                })}
              </Card>
            </Shell7>
          )}
          {phase === "Tools" && (
            <Shell7 active="Tools" states={states} cursor={<Cursor x={curT.x} y={curT.y} press={cf >= 260 && cf < 268} />}>
              <Morph>
                <SecHead title="Tools" sub="Actions this agent may take." />
              </Morph>
              <Card style={{ width: 1180 }}>
                {[["book", "supplier-contracts.pdf", "Knowledge · indexed", true], ["wrench", "Invoice processing", "Reads, matches, and files supplier invoices", cf >= 262]].map((r, i) => (
                  <Cascade key={r[1] as string} i={i} base={218}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "17px 20px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none" }}>
                      <span style={{ width: 38, height: 38, borderRadius: 9, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n={r[0] as string} s={16} c={MUTED} /></span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: SANS, fontSize: 16.5, fontWeight: 500, color: TEXT }}>{r[1]}</div>
                        <div style={{ fontFamily: SANS, fontSize: 13.5, color: MUTED }}>{r[2]}</div>
                      </div>
                      {i === 0 ? <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: SANS, fontSize: 13.5, color: GREEN }}><Icon n="check" s={13} c={GREEN} w={2.6} /> Indexed</span> : <Toggle on={r[3] as boolean} />}
                    </div>
                  </Cascade>
                ))}
              </Card>
            </Shell7>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------- composition ------------------------------- */
export const Film7Proof: React.FC = () => (
  <AbsoluteFill style={{ background: VOID }}>
    <Sequence from={0} durationInFrames={150}><ContextMontage /></Sequence>
    <Sequence from={150} durationInFrames={48}><Text7 /></Sequence>
    <Sequence from={198} durationInFrames={300}><Console7 /></Sequence>
  </AbsoluteFill>
);
