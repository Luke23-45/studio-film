import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing } from "remotion";
import {
  CARD, CARD2, BORDER, BORDER_SOFT, TEXT, BODY, MUTED, FAINT,
  BLUE, BLUE_BTN, GREEN, AMBER, prog, typed, Icon, Pill, Card,
  Toggle, Radio, Cursor, Screen, TopBarBuilder, BuilderRail,
} from "./ui";
import { SANS } from "./theme";
import { WhatsAppChat, WABubble, WATime, WAText, TypingDots, SecHead, cpath } from "./Film3";

/* Film v6 — motion proof (12.6s). Apple grammar per FINDINGS-APPLE.md:
   clean stage, ONE persistent console frame, states morph, cascades,
   everything in motion. Proof covers hook → text → Instructions → Model → Tools. */
export const FPS6 = 30;
export const DUR6P = 378;
const STAGE = "#f5f5f7";
const INK = "#1d1d1f";
const BACK = Easing.out(Easing.back(1.5));

const spring = (frame: number, at: number, dur = 15) =>
  interpolate(frame, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: BACK });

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

/* ---------------------------------- HOOK ----------------------------------- */
const Hook6: React.FC = () => {
  const frame = useCurrentFrame();
  const s = 0.9 + 0.1 * spring(frame, 0, 18);
  return (
    <AbsoluteFill style={{ background: STAGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${s})`, filter: "drop-shadow(0 22px 44px rgba(0,0,0,.15))" }}>
        <WhatsAppChat>
          <WABubble at={8}><WAText>Hi — where is my order? It was due yesterday.</WAText><WATime t="09:41" /></WABubble>
          {frame >= 24 && frame < 40 && <TypingDots at={24} />}
          {frame >= 40 && (
            <div style={{ transform: `scale(${0.92 + 0.08 * spring(frame, 40, 13)})`, transformOrigin: "85% 100%" }}>
              <WABubble out at={40} w={478}>
                <WAText>Found it. Order <b>#8412</b> left the depot this morning — it arrives <b>today by 6 PM</b>.</WAText><WATime t="09:41" out />
                <div style={{ marginTop: 9, background: "rgba(0,0,0,.25)", borderRadius: 7, padding: "8px 11px", display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
                  <span style={{ color: "#cfd8dc" }}>Order #8412</span><span style={{ color: "#7ee2a8", fontWeight: 600 }}>Out for delivery</span>
                </div>
              </WABubble>
            </div>
          )}
        </WhatsAppChat>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------- TEXT ----------------------------------- */
const Text6: React.FC = () => {
  const frame = useCurrentFrame();
  const words = "Build an agent that does the work.".split(" ");
  return (
    <AbsoluteFill style={{ background: STAGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SANS, fontSize: 68, fontWeight: 600, letterSpacing: -2, color: INK, display: "flex", gap: 17 }}>
        {words.map((w, i) => {
          const p = prog(frame, i * 4, i * 4 + 11);
          return <span key={i} style={{ opacity: p, transform: `translateY(${18 * (1 - p)}px)`, display: "inline-block" }}>{w}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/* --------------------------- PERSISTENT CONSOLE ----------------------------- */
const Shell: React.FC<{ active: string; states: Record<string, string>; cursor?: React.ReactNode; children: React.ReactNode }> = ({ active, states, cursor, children }) => (
  <Screen>
    <TopBarBuilder />
    <div style={{ display: "flex" }}>
      <BuilderRail active={active} states={states} />
      <div style={{ flex: 1, padding: "30px 44px", position: "relative" }}>{children}</div>
    </div>
    {cursor}
  </Screen>
);

const Console6: React.FC = () => {
  const frame = useCurrentFrame(); // 0..269 within the console segment
  const cf = frame;
  const phase = cf < 110 ? "Instructions" : cf < 195 ? "Model" : "Tools";
  const states: Record<string, string> = {
    Identity: "done",
    Instructions: cf >= 82 ? "done" : "empty",
    Model: cf >= 168 ? "done" : "empty",
    Tools: cf >= 248 ? "done" : "empty",
    Knowledge: cf >= 195 ? "done" : "empty",
  };
  const scale = 0.93 + 0.07 * prog(cf, 0, 270);
  const OBJ = "Resolve order and refund questions end to end. Look up the order first, answer from policy, and escalate when unsure.";
  const curM = cpath(cf, [{ f: 128, x: 620, y: 660 }, { f: 144, x: 360, y: 320 }, { f: 154, x: 322, y: 243 }]);
  const curT = cpath(cf, [{ f: 216, x: 620, y: 660 }, { f: 230, x: 1300, y: 320 }, { f: 238, x: 1434, y: 260 }]);
  const models: [string, string, string][] = [
    ["Claude Sonnet", "Anthropic", "Balanced"], ["GPT", "OpenAI", "Reasoning"], ["Gemini", "Google", "Long context"],
  ];
  return (
    <AbsoluteFill style={{ background: STAGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 1920, height: 1080, transform: `scale(${scale})`, borderRadius: 20, overflow: "hidden", flexShrink: 0, boxShadow: "0 44px 100px rgba(0,0,0,.20), 0 6px 22px rgba(0,0,0,.10)" }}>
        {phase === "Instructions" && (
          <Shell active="Instructions" states={states}>
            <Morph>
              <SecHead title="Instructions" sub="What this agent is for, and how it should behave." />
              <Card style={{ width: 1180, padding: "20px 22px" }}>
                <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.7, color: FAINT }}>OBJECTIVE</div>
                <div style={{ fontFamily: SANS, fontSize: 21, lineHeight: 1.55, color: TEXT, marginTop: 12, minHeight: 100 }}>
                  {typed(OBJ, cf, 12, 0.5)}<span style={{ display: "inline-block", width: 2.5, height: 22, background: BLUE, marginLeft: 3, verticalAlign: -3 }} />
                </div>
              </Card>
            </Morph>
            <div style={{ width: 1180, marginTop: 16, display: "flex", gap: 16 }}>
              {[["ROLE", "Support specialist"], ["TONE", "Warm, concise"], ["ESCALATION", "To a human when unsure"]].map((r, i) => (
                <div key={r[0]} style={{ flex: 1 }}>
                  <Cascade i={i} base={34}>
                    <Card style={{ padding: "15px 20px" }}>
                      <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.5, color: FAINT }}>{r[0]}</div>
                      <div style={{ fontFamily: SANS, fontSize: 16.5, color: BODY, marginTop: 5 }}>{r[1]}</div>
                    </Card>
                  </Cascade>
                </div>
              ))}
            </div>
          </Shell>
        )}
        {phase === "Model" && (
          <Shell active="Model" states={states} cursor={<Cursor x={curM.x} y={curM.y} press={cf >= 152 && cf < 160} />}>
            <Morph>
              <SecHead title="Model" sub="The model this agent runs on." />
              <Card style={{ width: 1180, padding: "15px 20px", display: "flex", alignItems: "center", gap: 11 }}>
                <Icon n="search" s={17} c={FAINT} /><span style={{ fontFamily: SANS, fontSize: 16.5, color: FAINT }}>Search models…</span>
                <span style={{ marginLeft: "auto", fontFamily: SANS, fontSize: 14.5, color: MUTED }}>256 models</span>
              </Card>
            </Morph>
            <Card style={{ width: 1180, marginTop: 15 }}>
              {models.map((m, i) => {
                const on = cf >= 154 && i === 0;
                return (
                  <Cascade key={m[0]} i={i} base={112}>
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
          </Shell>
        )}
        {phase === "Tools" && (
          <Shell active="Tools" states={states} cursor={<Cursor x={curT.x} y={curT.y} press={cf >= 236 && cf < 244} />}>
            <Morph>
              <SecHead title="Tools" sub="Actions this agent may take." />
            </Morph>
            <Card style={{ width: 1180 }}>
              {[["book", "returns-policy.pdf", "Knowledge · indexed", true], ["wrench", "Order lookup", "Reads live order status by order number", cf >= 238]].map((r, i) => (
                <Cascade key={r[1] as string} i={i} base={196}>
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
          </Shell>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------- composition ------------------------------- */
export const Film6Proof: React.FC = () => (
  <AbsoluteFill style={{ background: STAGE }}>
    <Sequence from={0} durationInFrames={75}><Hook6 /></Sequence>
    <Sequence from={75} durationInFrames={33}><Text6 /></Sequence>
    <Sequence from={108} durationInFrames={270}><Console6 /></Sequence>
  </AbsoluteFill>
);
