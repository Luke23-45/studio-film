import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import {
  BG, CARD, CARD2, BORDER, BORDER_SOFT, TEXT, BODY, MUTED, FAINT,
  BLUE, BLUE_BTN, GREEN, AMBER, EASE, prog, lin, typed, Icon, Pill, Card,
  Toggle, Radio, Cursor, Screen,
} from "./ui";
import { SANS } from "./theme";
import {
  pop, cpath, WhatsAppChat, WABubble, WATime, WAText, TypingDots,
  BuilderFrame, SecHead,
} from "./Film3";

/* Film v5 — the Apple treatment (founder order 2026-11-25 22:16):
   seamless light stage, product straight-on and whole, slow push-ins,
   clean cuts, one line of type at a time. No tilt, no vignette, no grade. */
export const FPS5 = 30;
export const DUR5 = 1200;
const STAGE = "#f5f5f7";
const INK = "#1d1d1f";
const GREY = "#6e6e73";

const Fade: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const frame = useCurrentFrame();
  const o = Math.min(prog(frame, 0, 8), frame > dur - 8 ? Math.max(0, (dur - frame) / 8) : 1);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

/* The product, presented whole: straight-on, soft studio shadow, slow push-in. */
const ScreenFloat: React.FC<{ dur: number; children: React.ReactNode; from?: number; to?: number }> = ({ dur, children, from = 0.88, to = 0.93 }) => {
  const frame = useCurrentFrame();
  const s = from + (to - from) * prog(frame, 0, dur);
  return (
    <AbsoluteFill style={{ background: STAGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 1920, height: 1080, transform: `scale(${s})`, borderRadius: 20, overflow: "hidden", flexShrink: 0, boxShadow: "0 44px 100px rgba(0,0,0,.20), 0 6px 22px rgba(0,0,0,.10)" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

const PanelFloat: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const frame = useCurrentFrame();
  const s = 1 + 0.045 * prog(frame, 0, dur);
  const y = 14 * (1 - prog(frame, 0, 18));
  return (
    <AbsoluteFill style={{ background: STAGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${s}) translateY(${y}px)`, filter: "drop-shadow(0 22px 44px rgba(0,0,0,.15))" }}>{children}</div>
    </AbsoluteFill>
  );
};

const TextCard5: React.FC<{ line: string }> = ({ line }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, 2, 20);
  return (
    <AbsoluteFill style={{ background: STAGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SANS, fontSize: 68, fontWeight: 600, letterSpacing: -2, color: INK, opacity: p, transform: `translateY(${16 * (1 - p)}px)` }}>{line}</div>
    </AbsoluteFill>
  );
};

/* ---------------------------------- HOOK ----------------------------------- */
const Hook5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <PanelFloat dur={105}>
      <WhatsAppChat>
        <WABubble at={10}><WAText>Hi — where is my order? It was due yesterday.</WAText><WATime t="09:41" /></WABubble>
        {frame >= 40 && frame < 74 && <TypingDots at={40} />}
        <WABubble out at={74} w={478}>
          <WAText>Found it. Order <b>#8412</b> left the depot this morning — it arrives <b>today by 6 PM</b>.</WAText><WATime t="09:41" out />
          <div style={{ marginTop: 9, background: "rgba(0,0,0,.25)", borderRadius: 7, padding: "8px 11px", display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
            <span style={{ color: "#cfd8dc" }}>Order #8412</span><span style={{ color: "#7ee2a8", fontWeight: 600 }}>Out for delivery</span>
          </div>
        </WABubble>
      </WhatsAppChat>
    </PanelFloat>
  );
};

/* -------------------------------- FRICTION --------------------------------- */
const Friction5: React.FC = () => {
  const frame = useCurrentFrame();
  const rows: [string, string, string][] = [
    ["Where is my order??", "Maya R.", "2 h"], ["Refund for a damaged item", "Jonas K.", "3 h"],
    ["Invoice copy, please", "Priya S.", "5 h"], ["Change my delivery address", "Tom W.", "6 h"],
    ["Still waiting on a reply…", "Ana G.", "9 h"], ["Order never arrived", "Leo M.", "11 h"],
  ];
  const reply = typed("Hi, thanks for your message. Your order is on its way and should arrive…", frame, 26, 1.5);
  return (
    <ScreenFloat dur={120} from={0.9} to={0.94}>
      <Screen>
        <div style={{ width: 1920, height: 1080, background: "#0b0d11", fontFamily: SANS, padding: "64px 240px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 32, fontWeight: 600, color: "#eceef1" }}>Support inbox</span>
            <span style={{ fontSize: 20, color: "#e5534b", fontWeight: 600 }}>{Math.round(lin(frame, 8, 112) * 176) + 38} open tickets</span>
          </div>
          <div style={{ marginTop: 34, display: "flex", gap: 28 }}>
            <div style={{ flex: 1.25 }}>
              {rows.map((r, i) => (
                <div key={r[0]} style={{ display: "flex", gap: 14, padding: "19px 6px", borderBottom: "1px solid #1b1f27", opacity: prog(frame, 4 + i * 5, 16 + i * 5) }}>
                  <span style={{ flex: 1, fontSize: 20, color: "#c9ced8" }}>{r[0]}</span>
                  <span style={{ fontSize: 17, color: "#79818f" }}>{r[1]}</span>
                  <span style={{ fontSize: 17, color: "#e5a13c" }}>{r[2]}</span>
                </div>
              ))}
            </div>
            <div style={{ flex: 1, background: "#10131a", border: "1px solid #1e232e", borderRadius: 12, padding: "22px 24px", height: 340 }}>
              <div style={{ fontSize: 15, color: "#79818f", letterSpacing: 1.2, fontWeight: 600 }}>REPLYING TO MAYA R.</div>
              <div style={{ fontSize: 20, lineHeight: 1.55, color: "#eceef1", marginTop: 14, minHeight: 92 }}>{reply}<span style={{ color: "#79818f" }}>▍</span></div>
              <div style={{ fontSize: 17.5, color: "#e5a13c", marginTop: 16 }}>38 customers waiting · average first reply 4 h 12 min</div>
            </div>
          </div>
        </div>
      </Screen>
    </ScreenFloat>
  );
};

/* ------------------------------- BUILD BEATS -------------------------------- */
const Objective5: React.FC = () => {
  const frame = useCurrentFrame();
  const OBJ = "Resolve order and refund questions end to end. Look up the order first, answer from policy, and escalate when unsure.";
  return (
    <ScreenFloat dur={150}>
      <BuilderFrame section="Instructions" states={{ Identity: "done" }}>
        <SecHead title="Instructions" sub="What this agent is for, and how it should behave." />
        <Card style={{ width: 1180, padding: "20px 22px" }}>
          <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.7, color: FAINT }}>OBJECTIVE</div>
          <div style={{ fontFamily: SANS, fontSize: 21, lineHeight: 1.55, color: TEXT, marginTop: 12, minHeight: 100 }}>
            {typed(OBJ, frame, 14, 0.92)}<span style={{ display: "inline-block", width: 2.5, height: 22, background: BLUE, marginLeft: 3, verticalAlign: -3 }} />
          </div>
        </Card>
        <Card style={{ width: 1180, padding: "17px 22px", marginTop: 16, display: "flex", gap: 26 }}>
          {[["Role", "Support specialist"], ["Tone", "Warm, concise"], ["Escalation", "To a human when unsure"]].map((r) => (
            <div key={r[0]} style={{ flex: 1 }}>
              <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.5, color: FAINT }}>{r[0].toUpperCase()}</div>
              <div style={{ fontFamily: SANS, fontSize: 16.5, color: BODY, marginTop: 5 }}>{r[1]}</div>
            </div>
          ))}
        </Card>
      </BuilderFrame>
    </ScreenFloat>
  );
};

const Model5: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 560, y: 620 }, { f: 34, x: 345, y: 300 }, { f: 56, x: 322, y: 243 }]);
  const sel = frame >= 54;
  const models: [string, string, string][] = [
    ["Claude Sonnet", "Anthropic", "Balanced"], ["GPT", "OpenAI", "Reasoning"], ["Gemini", "Google", "Long context"],
  ];
  return (
    <ScreenFloat dur={90}>
      <BuilderFrame section="Model" states={{ Identity: "done", Instructions: "done" }} cursor={<Cursor x={cur.x} y={cur.y} press={frame >= 52 && frame < 60} />}>
        <SecHead title="Model" sub="The model this agent runs on." />
        <Card style={{ width: 1180, padding: "15px 20px", display: "flex", alignItems: "center", gap: 11 }}>
          <Icon n="search" s={17} c={FAINT} /><span style={{ fontFamily: SANS, fontSize: 16.5, color: FAINT }}>Search models…</span>
          <span style={{ marginLeft: "auto", fontFamily: SANS, fontSize: 14.5, color: MUTED }}>256 models</span>
        </Card>
        <Card style={{ width: 1180, marginTop: 15 }}>
          {models.map((m, i) => {
            const on = sel && i === 0;
            return (
              <div key={m[0]} style={{ display: "flex", alignItems: "center", gap: 14, padding: "17px 20px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none", background: on ? "rgba(47,155,255,.13)" : "transparent" }}>
                <Radio on={on} />
                <span style={{ fontFamily: SANS, fontSize: 17.5, fontWeight: 600, color: TEXT }}>{m[0]}</span>
                <span style={{ fontFamily: SANS, fontSize: 15, color: MUTED }}>{m[1]}</span>
                <span style={{ marginLeft: "auto" }}><Pill>{m[2]}</Pill></span>
              </div>
            );
          })}
        </Card>
      </BuilderFrame>
    </ScreenFloat>
  );
};

const Tools5: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 580, y: 640 }, { f: 32, x: 1300, y: 300 }, { f: 42, x: 1434, y: 260 }]);
  return (
    <ScreenFloat dur={90}>
      <BuilderFrame section="Tools" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: "done" }} cursor={<Cursor x={cur.x} y={cur.y} press={frame >= 40 && frame < 48} />}>
        <SecHead title="Tools" sub="Actions this agent may take." />
        <Card style={{ width: 1180 }}>
          {[["book", "returns-policy.pdf", "Knowledge · indexed", true], ["wrench", "Order lookup", "Reads live order status by order number", frame >= 42]].map((r, i) => (
            <div key={r[1] as string} style={{ display: "flex", alignItems: "center", gap: 14, padding: "17px 20px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none" }}>
              <span style={{ width: 38, height: 38, borderRadius: 9, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n={r[0] as string} s={16} c={MUTED} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: SANS, fontSize: 16.5, fontWeight: 500, color: TEXT }}>{r[1]}</div>
                <div style={{ fontFamily: SANS, fontSize: 13.5, color: MUTED }}>{r[2]}</div>
              </div>
              {i === 0 ? <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: SANS, fontSize: 13.5, color: GREEN }}><Icon n="check" s={13} c={GREEN} w={2.6} /> Indexed</span> : <Toggle on={r[3] as boolean} />}
            </div>
          ))}
        </Card>
      </BuilderFrame>
    </ScreenFloat>
  );
};

const Guardrail5: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 560, y: 620 }, { f: 34, x: 1300, y: 260 }, { f: 46, x: 1436, y: 196 }]);
  return (
    <ScreenFloat dur={90}>
      <BuilderFrame section="Guardrails" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: "done", Tools: "done" }} cursor={<Cursor x={cur.x} y={cur.y} press={frame >= 44 && frame < 52} />}>
        <SecHead title="Guardrails" sub="Limits the agent may not cross on its own." />
        <Card style={{ width: 1180, padding: "22px 24px", display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ width: 44, height: 44, borderRadius: 11, background: "rgba(229,161,60,.13)", border: "1px solid rgba(229,161,60,.4)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="shield" s={19} c={AMBER} /></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: SANS, fontSize: 19, fontWeight: 600, color: TEXT }}>Refunds above $50 require human approval</div>
            <div style={{ fontFamily: SANS, fontSize: 14.5, color: MUTED, marginTop: 3 }}>The agent pauses and asks a human first.</div>
          </div>
          <Toggle on={frame >= 46} />
        </Card>
      </BuilderFrame>
    </ScreenFloat>
  );
};

const Publish5: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 560, y: 640 }, { f: 30, x: 780, y: 430 }, { f: 42, x: 854, y: 340 }]);
  const published = frame >= 44;
  return (
    <ScreenFloat dur={60}>
      <BuilderFrame section="Ship" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: "done", Tools: "done", Guardrails: "done", Evaluation: "done", Ship: published ? "done" : "warn" }} cursor={<Cursor x={cur.x} y={cur.y} press={frame >= 42 && frame < 50} />}>
        <SecHead title="Ship" sub="Publishing pins a version." />
        <Card style={{ width: 1120 }}>
          {["Contract checks", "Evaluation gate", "Safeguards"].map((g, i) => {
            const on = frame >= 8 + i * 8;
            return (
              <div key={g} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none", opacity: on ? 1 : 0.4 }}>
                <span style={{ width: 22, height: 22, borderRadius: 99, background: on ? "rgba(53,194,110,.16)" : "#1c222f", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{on && <Icon n="check" s={11.5} c={GREEN} w={2.6} />}</span>
                <span style={{ flex: 1, fontFamily: SANS, fontSize: 16, fontWeight: 500, color: TEXT }}>{g}</span>
                {on && <span style={{ fontFamily: SANS, fontSize: 14, color: GREEN }}>Passed</span>}
              </div>
            );
          })}
        </Card>
        {!published
          ? <div style={{ marginTop: 16, width: 1120, background: BLUE_BTN, borderRadius: 9, padding: "13px 0", textAlign: "center", fontFamily: SANS, fontSize: 16, fontWeight: 600, color: "#fff" }}>Publish v1</div>
          : <div style={{ marginTop: 16, opacity: pop(frame, 46) }}><Pill tone="green">v1 · Published</Pill></div>}
      </BuilderFrame>
    </ScreenFloat>
  );
};

/* ----------------------------------- TRY ----------------------------------- */
const Try5: React.FC = () => {
  const frame = useCurrentFrame();
  const Q = "Hi — where is my order? It was due yesterday.";
  const A = "Your order #8412 left the depot this morning and arrives today by 6 PM. Anything else I can check for you?";
  const inComposer = frame < 64 ? typed(Q, frame, 10, 1.1) : "";
  const sent = frame >= 66;
  return (
    <ScreenFloat dur={230} from={0.9} to={0.94}>
      <BuilderFrame section="Try" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: "done", Tools: "done", Guardrails: "done", Ship: "done" }}>
        <SecHead title="Try" sub="A test conversation with the draft." right={<Pill tone="blue">Test run · Draft snapshot</Pill>} />
        <div style={{ width: 1000 }}>
          {sent && (
            <div style={{ display: "flex", justifyContent: "flex-end", opacity: pop(frame, 66) }}>
              <div style={{ background: "#1d2a3f", border: `1px solid ${BORDER}`, borderRadius: "12px 12px 3px 12px", padding: "12px 16px", maxWidth: 580, fontFamily: SANS, fontSize: 16.5, lineHeight: 1.45, color: TEXT }}>{Q}</div>
            </div>
          )}
          {frame >= 86 && (
            <div style={{ display: "flex", justifyContent: "center", margin: "18px 0", opacity: pop(frame, 86) }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid ${BORDER}`, borderRadius: 99, padding: "5px 14px", fontFamily: SANS, fontSize: 14, color: BODY, background: CARD }}>
                <Icon n="wrench" s={14} c={BLUE} /> Order lookup · #8412 · <span style={{ color: GREEN }}>found</span>
              </span>
            </div>
          )}
          {frame >= 98 && (
            <div style={{ display: "flex", opacity: pop(frame, 98) }}>
              <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "12px 12px 12px 3px", padding: "13px 17px", maxWidth: 620, fontFamily: SANS, fontSize: 16.5, lineHeight: 1.5, color: BODY }}>
                {typed(A, frame, 100, 0.95)}
              </div>
            </div>
          )}
          <div style={{ marginTop: 30, background: "#0c0f16", border: `1px solid ${BORDER}`, borderRadius: 12, padding: "14px 17px", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ flex: 1, fontFamily: SANS, fontSize: 15.5, color: inComposer ? BODY : FAINT }}>{inComposer || "Message your agent…"}</span>
            <span style={{ width: 34, height: 34, borderRadius: 99, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="send" s={15} c="#fff" /></span>
          </div>
        </div>
      </BuilderFrame>
    </ScreenFloat>
  );
};

/* ---------------------------------- LIVE ----------------------------------- */
const Live5: React.FC = () => {
  const frame = useCurrentFrame();
  const showApproval = frame >= 66 && frame < 92;
  return (
    <AbsoluteFill style={{ background: STAGE, fontFamily: SANS }}>
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", opacity: showApproval ? 0.18 : 1, filter: "drop-shadow(0 22px 44px rgba(0,0,0,.15))" }}>
        <WhatsAppChat>
          <WABubble at={4}><WAText>I need a refund for order #8412 — it arrived damaged.</WAText><WATime t="14:02" /></WABubble>
          <WABubble out at={30} w={452}><WAText>I can refund <b>$59.00</b> to your card. That needs a quick approval from the team — one moment.</WAText><WATime t="14:02" out /></WABubble>
          {frame >= 94 && <WABubble out at={94} w={452}><WAText>Approved — your refund of <b>$59.00</b> is on its way. It lands in 3–5 working days.</WAText><WATime t="14:03" out /></WABubble>}
        </WhatsAppChat>
      </div>
      {showApproval && (
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${pop(frame, 66)})`, width: 540, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: "22px 24px", boxShadow: "0 44px 90px rgba(0,0,0,.20), 0 6px 22px rgba(0,0,0,.10)" }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: 1.6, color: AMBER }}>APPROVAL REQUESTED</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: TEXT, marginTop: 9 }}>Refund $59.00 — order #8412</div>
          <div style={{ fontSize: 14, color: MUTED, marginTop: 5 }}>Above the $50 guardrail. The agent is paused until you decide.</div>
          <div style={{ display: "flex", gap: 11, marginTop: 18 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600, color: "#fff", background: BLUE_BTN, borderRadius: 8, padding: "9px 20px", transform: `scale(${frame >= 82 && frame < 88 ? 0.93 : 1})` }}>Approve</span>
            <span style={{ fontSize: 14.5, fontWeight: 500, color: BODY, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "9px 20px" }}>Deny</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* --------------------------------- LOCKUP ---------------------------------- */
const Lockup5: React.FC = () => {
  const frame = useCurrentFrame();
  const p = prog(frame, 4, 22);
  return (
    <AbsoluteFill style={{ background: STAGE, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: SANS, opacity: p }}>
      <div style={{ width: 92, height: 92, borderRadius: 22, background: INK, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 40px rgba(0,0,0,.18)" }}>
        <Icon n="star4" s={44} c="#fff" />
      </div>
      <div style={{ fontSize: 46, fontWeight: 600, letterSpacing: -1.2, color: INK, marginTop: 30 }}>Agent Studio</div>
      <div style={{ fontSize: 23, color: GREY, marginTop: 10 }}>Build agents that do the work.</div>
      <div style={{ fontSize: 16, color: "#86868b", marginTop: 34, letterSpacing: 1.2 }}>NERYVA</div>
    </AbsoluteFill>
  );
};

/* ------------------------------- composition ------------------------------- */
export const Film5: React.FC = () => (
  <AbsoluteFill style={{ background: STAGE }}>
    <Sequence from={0} durationInFrames={105}><Hook5 /></Sequence>
    <Sequence from={105} durationInFrames={120}><Fade dur={120}><Friction5 /></Fade></Sequence>
    <Sequence from={225} durationInFrames={40}><TextCard5 line="Build an agent that does the work." /></Sequence>
    <Sequence from={265} durationInFrames={150}><Fade dur={150}><Objective5 /></Fade></Sequence>
    <Sequence from={415} durationInFrames={90}><Fade dur={90}><Model5 /></Fade></Sequence>
    <Sequence from={505} durationInFrames={90}><Fade dur={90}><Tools5 /></Fade></Sequence>
    <Sequence from={595} durationInFrames={90}><Fade dur={90}><Guardrail5 /></Fade></Sequence>
    <Sequence from={685} durationInFrames={60}><Fade dur={60}><Publish5 /></Fade></Sequence>
    <Sequence from={745} durationInFrames={230}><Fade dur={230}><Try5 /></Fade></Sequence>
    <Sequence from={975} durationInFrames={150}><Fade dur={150}><Live5 /></Fade></Sequence>
    <Sequence from={1125} durationInFrames={75}><Lockup5 /></Sequence>
  </AbsoluteFill>
);

/* ------------------------------ website cut -------------------------------- */
export const DUR5W = 680;
export const Film5Web: React.FC = () => (
  <AbsoluteFill style={{ background: STAGE }}>
    <Sequence from={0} durationInFrames={105}><Hook5 /></Sequence>
    <Sequence from={105} durationInFrames={40}><TextCard5 line="Build an agent that does the work." /></Sequence>
    <Sequence from={145} durationInFrames={120}><Fade dur={120}><Objective5 /></Fade></Sequence>
    <Sequence from={265} durationInFrames={200}><Fade dur={200}><Try5 /></Fade></Sequence>
    <Sequence from={465} durationInFrames={150}><Fade dur={150}><Live5 /></Fade></Sequence>
    <Sequence from={615} durationInFrames={65}><Lockup5 /></Sequence>
  </AbsoluteFill>
);
