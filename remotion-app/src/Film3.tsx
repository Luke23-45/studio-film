// Agent Studio film v3 — built to the researched launch-film grammar
// (720-video teardown: Linear / Cursor / OpenAI / Anthropic):
// the real interface at full fidelity fills the frame (rebuilt faithfully,
// the Wix/ElevenLabs route), one job start to finish as ask→answer loops,
// 4 beats — UI cold-open hook, problem friction, kinetic solution at speed,
// tagline lockup. ~54s, visual change every 2–4s, spring physics.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SANS } from "./theme";
import {
  BG, RAIL, CARD, CARD2, BORDER, BORDER_SOFT, TEXT, BODY, MUTED, FAINT, BLUE, BLUE_BTN,
  GREEN, AMBER, RED, EASE, Icon, Pill, Card, Toggle, Radio, StatusDot, Cursor, Camera, CamKey,
  TopBarBuilder, TopBarStudio, BuilderRail, StudioRail, Screen, prog, lin, typed,
} from "./ui";

export const FPS3 = 30;
export const DUR3 = 1620; // 54s

export const pop = (frame: number, at: number) => spring({ frame: frame - at, fps: 30, config: { stiffness: 220, damping: 24 } });

/* ------------------------------- WhatsApp ---------------------------------- */
const WA_BG = "#0b141a", WA_PANEL = "#1f2c34", WA_OUT = "#005c4b", WA_TXT = "#e9edef", WA_SUB = "#8696a0";
export const WABubble: React.FC<{ out?: boolean; children: React.ReactNode; at: number; w?: number }> = ({ out, children, at, w }) => {
  const frame = useCurrentFrame();
  const p = pop(frame, at);
  return (
    <div style={{ display: "flex", justifyContent: out ? "flex-end" : "flex-start", opacity: p, transform: `translateY(${(1 - p) * 14}px) scale(${0.96 + p * 0.04})` }}>
      <div style={{ maxWidth: w ?? 430, background: out ? WA_OUT : WA_PANEL, borderRadius: 10, borderTopRightRadius: out ? 2 : 10, borderTopLeftRadius: out ? 10 : 2, padding: "9px 12px 7px", boxShadow: "0 2px 6px rgba(0,0,0,.35)" }}>{children}</div>
    </div>
  );
};
export const WATime: React.FC<{ t: string; out?: boolean }> = ({ t, out }) => (
  <span style={{ float: "right", marginLeft: 10, marginTop: 8, fontFamily: SANS, fontSize: 11.5, color: out ? "#a7d7c5" : WA_SUB, display: "inline-flex", gap: 3, alignItems: "center" }}>{t}{out && <span style={{ color: "#53bdeb", fontSize: 12, letterSpacing: -3 }}>✓✓</span>}</span>
);
export const WAText: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ fontFamily: SANS, fontSize: 16.5, lineHeight: 1.42, color: WA_TXT }}>{children}</span>
);
export const WhatsAppChat: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ width: 620, background: WA_BG, borderRadius: 20, overflow: "hidden", boxShadow: "0 50px 110px rgba(0,0,0,.6)", border: "1px solid rgba(255,255,255,.07)", ...style }}>
    <div style={{ background: WA_PANEL, padding: "13px 18px", display: "flex", alignItems: "center", gap: 13 }}>
      <span style={{ width: 40, height: 40, borderRadius: 99, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="star4" s={17} c="#fff" /></span>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: SANS, fontSize: 16.5, fontWeight: 600, color: WA_TXT }}>Support Assistant</div>
        <div style={{ fontFamily: SANS, fontSize: 12.5, color: "#25d366" }}>online</div>
      </div>
      <span style={{ fontFamily: SANS, fontSize: 12, color: WA_SUB, border: "1px solid rgba(255,255,255,.14)", borderRadius: 99, padding: "3px 10px" }}>WhatsApp</span>
    </div>
    <div style={{ padding: "22px 20px 18px", display: "flex", flexDirection: "column", gap: 10, minHeight: 300 }}>{children}</div>
    <div style={{ padding: "10px 14px 14px", display: "flex", gap: 10, alignItems: "center" }}>
      <div style={{ flex: 1, background: WA_PANEL, borderRadius: 99, padding: "11px 16px", fontFamily: SANS, fontSize: 14.5, color: WA_SUB }}>Message</div>
      <span style={{ width: 42, height: 42, borderRadius: 99, background: "#00a884", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="send" s={17} c="#fff" /></span>
    </div>
  </div>
);
export const TypingDots: React.FC<{ at: number; until: number }> = ({ at, until }) => {
  const frame = useCurrentFrame();
  if (frame < at || frame > until) return null;
  return (
    <div style={{ display: "flex" }}><div style={{ background: WA_PANEL, borderRadius: 10, padding: "12px 16px", display: "flex", gap: 5 }}>
      {[0, 1, 2].map((i) => (<span key={i} style={{ width: 8, height: 8, borderRadius: 99, background: WA_SUB, opacity: 0.35 + 0.65 * Math.abs(Math.sin((frame - at) / 6 + i * 1.1)) }} />))}
    </div></div>
  );
};

/* ---------------------------------- HOOK ----------------------------------- */
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const keys: CamKey[] = [
    { f: 0, s: 0.97, x: 0, y: 6, rx: 6, ry: -13 },
    { f: 110, s: 1.06, x: -14, y: -4, rx: 4.5, ry: -9 },
  ];
  return (
    <Camera keys={keys}>
      <Screen>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(1000px 640px at 50% 30%, #101623, #05070b 75%)" }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-52%)" }}>
          <WhatsAppChat>
            <WABubble at={12}><WAText>Hi — where is my order? It was due yesterday.</WAText><WATime t="09:41" /></WABubble>
            <TypingDots at={44} until={76} />
            <WABubble out at={78} w={452}>
              <WAText>Found it. Order <b>#8412</b> left the depot this morning — it arrives <b>today by 6 PM</b>.</WAText><WATime t="09:41" out />
              <div style={{ marginTop: 9, background: "rgba(0,0,0,.28)", borderRadius: 8, padding: "9px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: SANS, fontSize: 13.5, color: "#a7d7c5" }}>Order #8412</span>
                <span style={{ fontFamily: SANS, fontSize: 13.5, fontWeight: 600, color: "#7ee2ae" }}>Out for delivery</span>
              </div>
            </WABubble>
          </WhatsAppChat>
        </div>
      </Screen>
    </Camera>
  );
};

/* -------------------------------- FRICTION --------------------------------- */
const TICKETS = [
  ["Maya R.", "Where is my order? It was due yesterday", "09:12"], ["Jonas K.", "Refund still not received", "09:15"],
  ["Priya S.", "Changed address — too late?", "09:19"], ["Tom W.", "Invoice for March, please", "09:24"],
  ["Aisha B.", "The tracking link is broken", "09:31"], ["Leo M.", "Where is my order??", "09:33"],
  ["Sara D.", "Refund for a duplicate charge", "09:38"], ["Ken T.", "Delivery missed us twice", "09:41"],
  ["Ana P.", "Where is my order? It was due yesterday", "09:44"], ["Rob H.", "Cancel before it ships", "09:47"],
];
const Friction: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = frame < 75 ? 0 : frame < 150 ? 1 : 2;
  const lf = frame - [0, 75, 150][shot];
  const count = shot === 0 ? Math.round(12 + lin(lf, 4, 70) * 22) : shot === 2 ? Math.round(47 + lin(lf, 4, 66) * 16) : 38;
  const rowsShown = shot === 1 ? 0 : Math.min(TICKETS.length, 4 + Math.floor(lf / 9));
  return (
    <AbsoluteFill style={{ background: "#05060a", fontFamily: SANS }}>
      <div style={{ position: "absolute", inset: 0, background: "#0b0d12", padding: "54px 90px", filter: "saturate(.55)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 22 }}>
          <span style={{ fontSize: 25, fontWeight: 600, color: "#d5d9e0" }}>Support inbox</span>
          <span style={{ fontSize: 15, color: "#7d8593" }}>2 agents on shift</span>
          <span style={{ flex: 1 }} />
          <span style={{ fontSize: 15, color: "#e5534b", fontWeight: 600 }}>{count} unanswered</span>
          <span style={{ fontSize: 15, color: "#7d8593" }}>{shot === 1 ? "18:47" : "09:47"}</span>
        </div>
        {shot === 1 ? (
          <div style={{ background: "#11141b", border: "1px solid #232833", borderRadius: 12, padding: "26px 30px", maxWidth: 980 }}>
            <div style={{ display: "flex" }}><div style={{ background: "#1d232f", borderRadius: 10, padding: "11px 15px", fontSize: 16.5, color: "#dfe3ea" }}>Hi — where is my order? It was due yesterday.</div></div>
            <div style={{ marginTop: 26, background: "#12151d", border: "1px solid #232833", borderRadius: 10, padding: "15px 17px", minHeight: 118 }}>
              <span style={{ fontSize: 16.5, color: "#aeb6c2" }}>{typed("Hi, thanks for reaching out. Let me check on that for you — one moment please…", lf, 8, 3.4)}</span>
              <span style={{ display: "inline-block", width: 9, height: 19, background: "#7d8593", marginLeft: 3, verticalAlign: -3, opacity: Math.sin(lf / 4) > 0 ? 1 : 0 }} />
            </div>
            <div style={{ marginTop: 16, fontSize: 14, color: "#e5a13c" }}>38 customers waiting · average first reply 4 h 12 min</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {TICKETS.slice(0, rowsShown).map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 15, background: "#11141b", border: "1px solid #20242f", borderRadius: 9, padding: "13px 18px", opacity: prog(lf, i * 9, i * 9 + 8) }}>
                <span style={{ width: 9, height: 9, borderRadius: 99, background: "#2f9bff" }} />
                <span style={{ fontSize: 15.5, fontWeight: 600, color: "#dfe3ea", width: 110 }}>{t[0]}</span>
                <span style={{ flex: 1, fontSize: 15.5, color: "#aeb6c2" }}>{t[1]}</span>
                {i % 3 === 0 && <span style={{ fontSize: 12.5, fontWeight: 600, color: "#ff9d94", border: "1px solid rgba(229,83,75,.5)", borderRadius: 99, padding: "2px 10px" }}>SLA breached</span>}
                <span style={{ fontSize: 13.5, color: "#7d8593" }}>{t[2]}</span>
              </div>
            ))}
            {shot === 2 && <div style={{ marginTop: 12, background: "rgba(229,83,75,.12)", border: "1px solid rgba(229,83,75,.45)", borderRadius: 9, padding: "13px 18px", fontSize: 15.5, color: "#ff9d94", fontWeight: 600 }}>214 open tickets · the queue grows faster than the team can type</div>}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------- BUILD ---------------------------------- */
export const cpath = (frame: number, pts: { f: number; x: number; y: number }[]) => ({
  x: interpolate(frame, pts.map((p) => p.f), pts.map((p) => p.x), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE }),
  y: interpolate(frame, pts.map((p) => p.f), pts.map((p) => p.y), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE }),
});
const pressPulse = (frame: number, at: number) => (frame < at ? 0 : Math.min(1, (frame - at) / 9));
const PageHead: React.FC<{ title: string; sub: string; right?: React.ReactNode }> = ({ title, sub, right }) => (
  <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 24 }}>
    <div>
      <div style={{ fontFamily: SANS, fontSize: 27, fontWeight: 600, color: TEXT }}>{title}</div>
      <div style={{ fontFamily: SANS, fontSize: 14.5, color: MUTED, marginTop: 5 }}>{sub}</div>
    </div>
    <div style={{ flex: 1 }} />{right}
  </div>
);
const WhiteBtn: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: "#0c0e12", background: "#e8eaef", borderRadius: 8, padding: "8px 15px" }}>{children}</span>
);

const AgentsPage: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 620, y: 700 }, { f: 40, x: 1420, y: 220 }, { f: 66, x: 1532, y: 119 }]);
  return (
    <Camera keys={[{ f: 0, s: 0.92, x: 0, y: 8, rx: 6.5, ry: -8.5 }, { f: 85, s: 0.97, x: -6, y: 0, rx: 5.2, ry: -6.5 }]} glow={false}>
      <Screen>
        <div style={{ display: "flex", height: "100%" }}>
          <StudioRail active="Agents" />
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <TopBarStudio crumb="Agents" />
            <div style={{ padding: "44px 64px" }}>
              <PageHead title="Agents" sub="The agents this workspace runs." right={<WhiteBtn>+&nbsp; New agent</WhiteBtn>} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 1180 }}>
                {[["Billing Helper", "Answers invoice and payment questions", "Published · v3"], ["Onboarding Guide", "Walks new customers through setup", "Published · v1"]].map((a) => (
                  <Card key={a[0]} style={{ padding: "20px 22px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
                      <span style={{ width: 42, height: 42, borderRadius: 10, background: CARD2, display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontSize: 17, fontWeight: 600, color: BODY }}>{a[0][0]}</span>
                      <div>
                        <div style={{ fontFamily: SANS, fontSize: 16.5, fontWeight: 600, color: TEXT }}>{a[0]}</div>
                        <div style={{ fontFamily: SANS, fontSize: 13.5, color: MUTED }}>{a[1]}</div>
                      </div>
                    </div>
                    <div style={{ marginTop: 15 }}><Pill tone="green">{a[2]}</Pill></div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Cursor x={cur.x} y={cur.y} press={pressPulse(frame, 66)} />
      </Screen>
    </Camera>
  );
};

const TEMPLATES = ["Customer support", "Lead qualification", "Research", "Scheduling", "Onboarding", "Data extraction", "Appointment booking", "Start from scratch"];
const TDESC: Record<string, string> = {
  "Customer support": "Answers customer questions from your knowledge and systems",
  "Lead qualification": "Asks the right questions and scores fit",
  "Research": "Gathers and summarises across sources",
  "Scheduling": "Books, moves and confirms appointments",
  "Onboarding": "Guides new users step by step",
  "Data extraction": "Pulls structured data from documents",
  "Appointment booking": "Handles calendars and reminders",
  "Start from scratch": "A blank canvas",
};
const Templates: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 500, y: 760 }, { f: 45, x: 520, y: 300 }, { f: 62, x: 496, y: 232 }]);
  const picked = frame >= 60;
  return (
    <Camera keys={[{ f: 0, s: 0.94, x: 0, y: 6, rx: 6.2, ry: -8 }, { f: 90, s: 0.99, x: -6, y: -2, rx: 5, ry: -6 }]} glow={false}>
      <Screen>
        <div style={{ display: "flex", height: "100%" }}>
          <StudioRail active="Agents" />
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <TopBarStudio crumb="Agents / New" />
            <div style={{ padding: "44px 64px" }}>
              <PageHead title="Create an agent" sub="Start from a template — configure it next." />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, maxWidth: 1400 }}>
                {TEMPLATES.map((t, i) => {
                  const on = picked && t === "Customer support";
                  const p = pop(frame, 8 + i * 5);
                  return (
                    <div key={t} style={{ background: CARD, border: `1.5px solid ${on ? BLUE : BORDER}`, borderRadius: 12, padding: "19px 19px 17px", minHeight: 118, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, boxShadow: on ? "0 0 0 4px rgba(47,155,255,.15)" : "none" }}>
                      <div style={{ fontFamily: SANS, fontSize: 16.5, fontWeight: 600, color: TEXT }}>{t}</div>
                      <div style={{ fontFamily: SANS, fontSize: 13, color: MUTED, marginTop: 6, lineHeight: 1.45 }}>{TDESC[t]}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <Cursor x={cur.x} y={cur.y} press={pressPulse(frame, 60)} />
      </Screen>
    </Camera>
  );
};

export const BuilderFrame: React.FC<{ section: string; states: Record<string, "done" | "warn" | "todo">; children: React.ReactNode; cursor?: React.ReactNode }> = ({ section, states, children, cursor }) => (
  <Screen>
    <TopBarBuilder />
    <div style={{ display: "flex", height: 1023 }}>
      <BuilderRail active={section} states={states} />
      <div style={{ flex: 1, padding: "30px 30px", overflow: "hidden" }}>{children}</div>
    </div>
    {cursor}
  </Screen>
);
export const SecHead: React.FC<{ title: string; sub: string; right?: React.ReactNode }> = ({ title, sub, right }) => (
  <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 20 }}>
    <div>
      <div style={{ fontFamily: SANS, fontSize: 21, fontWeight: 600, color: TEXT }}>{title}</div>
      <div style={{ fontFamily: SANS, fontSize: 14, color: MUTED, marginTop: 4 }}>{sub}</div>
    </div>
    <div style={{ flex: 1 }} />{right}
  </div>
);

const IdentityBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 700, y: 640 }, { f: 45, x: 860, y: 520 }, { f: 62, x: 880, y: 470 }]);
  return (
    <Camera keys={[{ f: 0, s: 0.93, x: 0, y: 6, rx: 6.2, ry: -8.5 }, { f: 90, s: 0.97, x: -6, y: -2, rx: 5, ry: -6.5 }]} glow={false}>
      <BuilderFrame section="Identity" states={{ Identity: "done", Instructions: "warn" }} cursor={<Cursor x={cur.x} y={cur.y} press={pressPulse(frame, 62)} />}>
        <Card style={{ padding: "22px 24px", width: 720 }}>
          <div style={{ display: "flex", gap: 17, alignItems: "flex-start" }}>
            <span style={{ width: 57, height: 57, borderRadius: 12, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontSize: 23, fontWeight: 600, color: TEXT }}>S</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: SANS, fontSize: 20, fontWeight: 600, color: TEXT }}>Support Assistant</div>
              <div style={{ fontFamily: SANS, fontSize: 14.5, fontStyle: "italic", color: MUTED, marginTop: 5 }}>No description yet — add one so the team knows what this agent does.</div>
            </div>
            <span style={{ fontFamily: SANS, fontSize: 13.5, fontWeight: 500, color: BODY, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "5px 13px" }}>Edit</span>
          </div>
        </Card>
        <div style={{ fontFamily: SANS, fontSize: 13, color: FAINT, margin: "17px 2px 13px" }}>Clone agent&nbsp;&nbsp;·&nbsp;&nbsp;Open in Engine Room</div>
        <div style={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: TEXT, marginBottom: 9 }}>Next steps</div>
        <Card style={{ width: 1180 }}>
          {[["warn", "Fix Instructions"], ["todo", "Set up Knowledge"], ["todo", "Set up Tools"]].map((r, i) => (
            <div key={r[1]} style={{ display: "flex", alignItems: "center", gap: 13, padding: "15px 18px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none" }}>
              {r[0] === "warn" ? <span style={{ width: 9, height: 9, borderRadius: 99, background: AMBER }} /> : <span style={{ width: 9, height: 9, borderRadius: 99, background: "#454e5f" }} />}
              <span style={{ flex: 1, fontFamily: SANS, fontSize: 15, fontWeight: 500, color: TEXT }}>{r[1]}</span>
              <Icon n="chevR" s={15} c={FAINT} />
            </div>
          ))}
        </Card>
        <div style={{ marginTop: 22, width: 1180, background: BLUE_BTN, borderRadius: 9, padding: "14px 0", textAlign: "center", fontFamily: SANS, fontSize: 15, fontWeight: 600, color: "#fff" }}>Continue setup — Instructions&nbsp; →</div>
      </BuilderFrame>
    </Camera>
  );
};

const OBJECTIVE = "Resolve order and refund questions end to end. Look up the order before answering, answer from policy, and escalate to a human when you are unsure.";
const InstructionsBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const txt = typed(OBJECTIVE, frame, 26, 1.15);
  return (
    <Camera keys={[{ f: 0, s: 1.0, x: 0, y: 0, rx: 6, ry: -8.5 }, { f: 60, s: 1.42, x: 120, y: 128, rx: 4.5, ry: -5.5 }, { f: 120, s: 1.46, x: 128, y: 134, rx: 4.2, ry: -5 }]} glow={false}>
      <BuilderFrame section="Instructions" states={{ Identity: "done", Instructions: frame > 112 ? "done" : "warn" }}>
        <SecHead title="Instructions" sub="What this agent does, and how it should sound." />
        <Card style={{ padding: "18px 20px", width: 1060 }}>
          <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.4, color: FAINT, marginBottom: 11 }}>OBJECTIVE</div>
          <div style={{ background: "#0c0f16", border: `1px solid ${BORDER_SOFT}`, borderRadius: 9, padding: "16px 18px", minHeight: 108 }}>
            <span style={{ fontFamily: SANS, fontSize: 16.5, lineHeight: 1.55, color: BODY }}>{txt}</span>
            <span style={{ display: "inline-block", width: 9, height: 19, background: BLUE, marginLeft: 2, verticalAlign: -3, opacity: Math.sin(frame / 4.5) > -0.2 ? 1 : 0 }} />
          </div>
        </Card>
        <Card style={{ padding: "18px 20px", width: 1060, marginTop: 16 }}>
          <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.4, color: FAINT, marginBottom: 8 }}>ROLE</div>
          {[["Role", "Customer support specialist"], ["Goal", "Resolve order and refund questions end to end"], ["Traits", "Calm, precise — never guesses"]].map((r) => (
            <div key={r[0]} style={{ display: "flex", gap: 14, padding: "8px 0", borderTop: `1px solid ${BORDER_SOFT}` }}>
              <span style={{ width: 70, fontFamily: SANS, fontSize: 14, color: MUTED }}>{r[0]}</span>
              <span style={{ fontFamily: SANS, fontSize: 14.5, color: BODY }}>{r[1]}</span>
            </div>
          ))}
        </Card>
      </BuilderFrame>
    </Camera>
  );
};

const MODELS = [
  ["Claude Sonnet 4.5", "Anthropic", "Balanced"], ["GPT-5", "OpenAI", "Reasoning"],
  ["Gemini 2.5 Pro", "Google", "Long context"], ["Llama 4 Maverick", "Meta", "Fast"],
];
const ModelBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 620, y: 690 }, { f: 52, x: 345, y: 300 }, { f: 84, x: 322, y: 240 }]);
  const sel = frame >= 82;
  return (
    <Camera keys={[{ f: 0, s: 1.02, x: 0, y: 0, rx: 6, ry: -8.5 }, { f: 55, s: 1.44, x: 118, y: 118, rx: 4.5, ry: -5.5 }, { f: 120, s: 1.48, x: 124, y: 122, rx: 4.2, ry: -5 }]} glow={false}>
      <BuilderFrame section="Model" states={{ Identity: "done", Instructions: "done" }} cursor={<Cursor x={cur.x} y={cur.y} press={pressPulse(frame, 82)} />}>
        <SecHead title="Model" sub="The model this agent runs on." />
        <Card style={{ padding: "13px 17px", width: 1060, display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <Icon n="search" s={15} c={FAINT} />
          <span style={{ flex: 1, fontFamily: SANS, fontSize: 14.5, color: FAINT }}>Search models…</span>
          <span style={{ fontFamily: SANS, fontSize: 13.5, color: MUTED }}>256 models</span>
        </Card>
        <Card style={{ width: 1060 }}>
          {MODELS.map((m, i) => {
            const on = sel && i === 0;
            return (
              <div key={m[0]} style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none", background: on ? "#182238" : "transparent", borderRadius: i === 0 ? "12px 12px 0 0" : i === 3 ? "0 0 12px 12px" : 0 }}>
                <Radio on={on} />
                <span style={{ fontFamily: SANS, fontSize: 15.5, fontWeight: 600, color: TEXT }}>{m[0]}</span>
                <span style={{ flex: 1, fontFamily: SANS, fontSize: 14, color: MUTED }}>{m[1]}</span>
                <Pill>{m[2]}</Pill>
              </div>
            );
          })}
        </Card>
        <div style={{ fontFamily: SANS, fontSize: 13, color: FAINT, marginTop: 13 }}>Every run records the model it used.</div>
      </BuilderFrame>
    </Camera>
  );
};

const DOCS = [["returns-policy.pdf", "PDF · 14 pages"], ["shipping-and-delivery.md", "Markdown · 6 KB"], ["product-catalogue.csv", "CSV · 1,240 rows"]];
const KnowledgeBeat: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Camera keys={[{ f: 0, s: 1.02, x: 0, y: 0, rx: 6, ry: -8.5 }, { f: 50, s: 1.42, x: 118, y: 122, rx: 4.5, ry: -5.5 }, { f: 100, s: 1.46, x: 124, y: 126, rx: 4.2, ry: -5 }]} glow={false}>
      <BuilderFrame section="Knowledge" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: frame > 88 ? "done" : "warn" }}>
        <SecHead title="Knowledge" sub="Documents this agent retrieves from." right={<WhiteBtn>+&nbsp; Upload</WhiteBtn>} />
        <Card style={{ width: 1060 }}>
          {DOCS.map((d, i) => {
            const start = 14 + i * 22;
            const p = lin(frame, start, start + 34);
            const done = p >= 1;
            return (
              <div key={d[0]} style={{ padding: "16px 18px 13px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none", opacity: prog(frame, start - 8, start + 2) }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ width: 38, height: 38, borderRadius: 9, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="doc" s={17} c={MUTED} /></span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: SANS, fontSize: 15.5, fontWeight: 500, color: TEXT }}>{d[0]}</div>
                    <div style={{ fontFamily: SANS, fontSize: 13, color: MUTED }}>{d[1]}</div>
                  </div>
                  {done ? <Pill tone="green">Indexed</Pill> : <Pill tone="amber">Indexing {Math.round(p * 100)}%</Pill>}
                </div>
                {!done && <div style={{ height: 3, background: "#1c222f", borderRadius: 99, marginTop: 11 }}><div style={{ height: 3, width: `${p * 100}%`, background: BLUE, borderRadius: 99 }} /></div>}
              </div>
            );
          })}
        </Card>
      </BuilderFrame>
    </Camera>
  );
};

const ToolsBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 600, y: 660 }, { f: 30, x: 1336, y: 196 }, { f: 38, x: 1340, y: 190 }, { f: 58, x: 1336, y: 428 }, { f: 66, x: 1340, y: 420 }]);
  const t1 = frame >= 38, t2 = frame >= 66;
  const rows: [string, string, boolean][] = [["Order lookup", "Reads live order status by order number", t1], ["Web search", "Searches the public web for answers", false], ["CRM update", "Writes notes to the customer record", false]];
  return (
    <Camera keys={[{ f: 0, s: 1.02, x: 0, y: 0, rx: 6, ry: -8.5 }, { f: 45, s: 1.44, x: 118, y: 120, rx: 4.5, ry: -5.5 }, { f: 85, s: 1.47, x: 122, y: 124, rx: 4.2, ry: -5 }]} glow={false}>
      <BuilderFrame section="Tools" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: "done", Tools: t1 ? "done" : "warn", Guardrails: t2 ? "done" : "todo" }} cursor={<Cursor x={cur.x} y={cur.y} press={Math.max(pressPulse(frame, 36) * (frame < 50 ? 1 : 0), pressPulse(frame, 64))} />}>
        <SecHead title="Tools" sub="Actions this agent may take." />
        <Card style={{ width: 1060 }}>
          {rows.map((r, i) => (
            <div key={r[0]} style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none" }}>
              <span style={{ width: 38, height: 38, borderRadius: 9, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="wrench" s={16} c={MUTED} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: SANS, fontSize: 15.5, fontWeight: 500, color: TEXT }}>{r[0]}</div>
                <div style={{ fontFamily: SANS, fontSize: 13, color: MUTED }}>{r[1]}</div>
              </div>
              <Toggle on={r[2]} />
            </div>
          ))}
        </Card>
        <Card style={{ width: 1060, marginTop: 16, padding: "16px 18px", display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ width: 38, height: 38, borderRadius: 9, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="shield" s={16} c={MUTED} /></span>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: SANS, fontSize: 15.5, fontWeight: 500, color: TEXT }}>Refunds above $50 require human approval</div>
            <div style={{ fontFamily: SANS, fontSize: 13, color: MUTED }}>Guardrails · the agent pauses and asks first</div>
          </div>
          <Toggle on={t2} />
        </Card>
      </BuilderFrame>
    </Camera>
  );
};

const Build: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={85}><AgentsPage /></Sequence>
    <Sequence from={85} durationInFrames={90}><Templates /></Sequence>
    <Sequence from={175} durationInFrames={90}><IdentityBeat /></Sequence>
    <Sequence from={265} durationInFrames={120}><InstructionsBeat /></Sequence>
    <Sequence from={385} durationInFrames={120}><ModelBeat /></Sequence>
    <Sequence from={505} durationInFrames={100}><KnowledgeBeat /></Sequence>
    <Sequence from={605} durationInFrames={85}><ToolsBeat /></Sequence>
  </AbsoluteFill>
);

/* ------------------------------- text card --------------------------------- */
export const TextCard: React.FC<{ line: string }> = ({ line }) => {
  const frame = useCurrentFrame();
  const txt = typed(line, frame, 6, 1.1);
  return (
    <AbsoluteFill style={{ background: "#04060a", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SANS, fontSize: 37, fontWeight: 600, color: TEXT, letterSpacing: -0.4 }}>
        {txt}
        <span style={{ display: "inline-block", width: 3, height: 34, background: BLUE, marginLeft: 5, verticalAlign: -4, opacity: frame > 30 ? 0 : 1 }} />
      </div>
    </AbsoluteFill>
  );
};

/* ----------------------------------- TRY ----------------------------------- */
const TryBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const Q = "Hi — where is my order? It was due yesterday.";
  const A = "Your order #8412 left the depot this morning and arrives today by 6 PM. Anything else I can check for you?";
  const inComposer = frame < 70 ? typed(Q, frame, 12, 1.15) : "";
  const sent = frame >= 72;
  return (
    <Camera keys={[{ f: 0, s: 1.0, x: 0, y: 0, rx: 6, ry: -8.5 }, { f: 90, s: 1.3, x: 60, y: 92, rx: 4.6, ry: -5.6 }, { f: 175, s: 1.34, x: 66, y: 96, rx: 4.4, ry: -5.2 }]} glow={false}>
      <BuilderFrame section="Try" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: "done", Tools: "done", Guardrails: "done" }}>
        <SecHead title="Try" sub="A test conversation with the draft." right={<Pill tone="blue">Test run · Draft snapshot</Pill>} />
        <div style={{ width: 980 }}>
          {sent && (
            <div style={{ display: "flex", justifyContent: "flex-end", opacity: pop(frame, 72) }}>
              <div style={{ background: "#1d2a3f", border: `1px solid ${BORDER}`, borderRadius: "12px 12px 3px 12px", padding: "12px 16px", maxWidth: 560, fontFamily: SANS, fontSize: 16, lineHeight: 1.45, color: TEXT }}>{Q}</div>
            </div>
          )}
          {frame >= 92 && (
            <div style={{ display: "flex", justifyContent: "center", margin: "18px 0", opacity: pop(frame, 92) }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid ${BORDER}`, borderRadius: 99, padding: "5px 14px", fontFamily: SANS, fontSize: 13.5, color: BODY, background: CARD }}>
                <Icon n="wrench" s={13.5} c={BLUE} /> Order lookup · #8412 · <span style={{ color: GREEN }}>found</span>
              </span>
            </div>
          )}
          {frame >= 104 && (
            <div style={{ display: "flex", opacity: pop(frame, 104) }}>
              <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: "12px 12px 12px 3px", padding: "13px 17px", maxWidth: 600, fontFamily: SANS, fontSize: 16, lineHeight: 1.5, color: BODY }}>
                {typed(A, frame, 106, 1.05)}
              </div>
            </div>
          )}
          <div style={{ marginTop: 30, background: "#0c0f16", border: `1px solid ${BORDER}`, borderRadius: 12, padding: "14px 17px", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ flex: 1, fontFamily: SANS, fontSize: 15, color: inComposer ? BODY : FAINT }}>{inComposer || "Message your agent…"}</span>
            <span style={{ width: 34, height: 34, borderRadius: 99, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="send" s={15} c="#fff" /></span>
          </div>
        </div>
      </BuilderFrame>
    </Camera>
  );
};

/* ---------------------------------- PROOF ---------------------------------- */
const CASES: [string, [number, number, number]][] = [
  ["Refund within policy", [96, 100, 92]], ["Order status lookup", [98, 100, 95]],
  ["Escalates when unsure", [93, 97, 90]], ["Tone and clarity", [99, 96, 94]],
];
const EvalBeat: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Camera keys={[{ f: 0, s: 1.02, x: 0, y: 0, rx: 6, ry: -8.5 }, { f: 60, s: 1.4, x: 116, y: 120, rx: 4.5, ry: -5.5 }, { f: 105, s: 1.44, x: 122, y: 124, rx: 4.2, ry: -5 }]} glow={false}>
      <BuilderFrame section="Evaluation" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: "done", Tools: "done", Guardrails: "done", Evaluation: frame > 92 ? "done" : "warn" }}>
        <SecHead title="Evaluation" sub="Support regression set · 18 cases · scored three ways." right={frame > 92 ? <Pill tone="green">All 18 cases passing</Pill> : <Pill tone="amber">Running…</Pill>} />
        <Card style={{ width: 1060 }}>
          {CASES.map((c, i) => (
            <div key={c[0]} style={{ display: "flex", alignItems: "center", gap: 18, padding: "15px 18px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none" }}>
              <span style={{ width: 235, fontFamily: SANS, fontSize: 15, fontWeight: 500, color: TEXT }}>{c[0]}</span>
              {(["Lexical", "State", "Rubric"] as const).map((k, j) => {
                const v = c[1][j];
                const p = lin(frame, 14 + i * 13 + j * 6, 44 + i * 13 + j * 6);
                return (
                  <span key={k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontFamily: SANS, fontSize: 12, color: FAINT, width: 44 }}>{k}</span>
                    <span style={{ width: 92, height: 6, background: "#1c222f", borderRadius: 99, display: "inline-block" }}><span style={{ display: "block", height: 6, width: `${v * p}%`, background: BLUE, borderRadius: 99 }} /></span>
                    <span style={{ fontFamily: SANS, fontSize: 13, color: BODY, width: 36 }}>{Math.round(v * p)}%</span>
                  </span>
                );
              })}
            </div>
          ))}
        </Card>
      </BuilderFrame>
    </Camera>
  );
};

const ShipBeat: React.FC = () => {
  const frame = useCurrentFrame();
  const cur = cpath(frame, [{ f: 0, x: 640, y: 640 }, { f: 40, x: 690, y: 470 }, { f: 58, x: 700, y: 415 }]);
  const published = frame >= 60;
  const gates: [string, string][] = [["Contract checks", "The configuration compiles clean"], ["Evaluation gate", "The regression set is passing"], ["Safeguards", "Guardrails and approvals are configured"]];
  return (
    <Camera keys={[{ f: 0, s: 1.02, x: 0, y: 0, rx: 6, ry: -8.5 }, { f: 55, s: 1.4, x: 116, y: 118, rx: 4.5, ry: -5.5 }, { f: 105, s: 1.44, x: 122, y: 122, rx: 4.2, ry: -5 }]} glow={false}>
      <BuilderFrame section="Ship" states={{ Identity: "done", Instructions: "done", Model: "done", Knowledge: "done", Tools: "done", Guardrails: "done", Evaluation: "done", Ship: published ? "done" : "warn" }} cursor={<Cursor x={cur.x} y={cur.y} press={pressPulse(frame, 58)} />}>
        <SecHead title="Ship" sub="Publishing pins a version — channels serve exactly that version." />
        <Card style={{ width: 1060 }}>
          {gates.map((g, i) => {
            const on = frame >= 12 + i * 11;
            return (
              <div key={g[0]} style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none", opacity: on ? 1 : 0.45 }}>
                <span style={{ width: 24, height: 24, borderRadius: 99, background: on ? "rgba(53,194,110,.16)" : "#1c222f", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{on && <Icon n="check" s={12.5} c={GREEN} w={2.6} />}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: SANS, fontSize: 15.5, fontWeight: 500, color: TEXT }}>{g[0]}</div>
                  <div style={{ fontFamily: SANS, fontSize: 13, color: MUTED }}>{g[1]}</div>
                </div>
                {on && <span style={{ fontFamily: SANS, fontSize: 13.5, color: GREEN }}>Passed</span>}
              </div>
            );
          })}
        </Card>
        {!published ? (
          <div style={{ marginTop: 18, width: 1060, background: BLUE_BTN, borderRadius: 9, padding: "14px 0", textAlign: "center", fontFamily: SANS, fontSize: 15.5, fontWeight: 600, color: "#fff" }}>Publish v1</div>
        ) : (
          <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 13, opacity: pop(frame, 62) }}>
            <Pill tone="green">v1 · Published</Pill>
            <span style={{ fontFamily: SANS, fontSize: 14.5, color: MUTED }}>This version is live for connected channels.</span>
          </div>
        )}
      </BuilderFrame>
    </Camera>
  );
};

/* ---------------------------------- LIVE ----------------------------------- */
const ChannelsBeat: React.FC = () => (
  <Camera keys={[{ f: 0, s: 0.93, x: 0, y: 6, rx: 6.2, ry: -8.5 }, { f: 55, s: 0.98, x: -6, y: -2, rx: 5, ry: -6.5 }]} glow={false}>
    <Screen>
      <div style={{ display: "flex", height: "100%" }}>
        <StudioRail active="Platform" />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <TopBarStudio crumb="Platform / Channels" />
          <div style={{ padding: "44px 64px" }}>
            <PageHead title="Channels" sub="Where published agents meet customers." />
            <Card style={{ maxWidth: 1180 }}>
              <div style={{ padding: "18px 20px", borderBottom: `1px solid ${BORDER_SOFT}`, fontFamily: SANS, fontSize: 15.5, fontWeight: 600, color: TEXT }}>Channel accounts</div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "17px 20px" }}>
                <span style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(37,211,102,.14)", border: "1px solid rgba(37,211,102,.35)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="chat" s={18} c="#25d366" /></span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: SANS, fontSize: 15.5, fontWeight: 500, color: TEXT }}>WhatsApp</div>
                  <div style={{ fontFamily: SANS, fontSize: 13, color: MUTED }}>+977 98•• ••• •• · verified</div>
                </div>
                <Pill tone="green">Connected</Pill>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "17px 20px", borderTop: `1px solid ${BORDER_SOFT}` }}>
                <span style={{ width: 40, height: 40, borderRadius: 10, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="star4" s={16} c={BLUE} /></span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: SANS, fontSize: 15.5, fontWeight: 500, color: TEXT }}>Serving assistant</div>
                  <div style={{ fontFamily: SANS, fontSize: 13, color: MUTED }}>Support Assistant · pinned to the published version</div>
                </div>
                <Pill tone="blue">v1 · Bound</Pill>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Screen>
  </Camera>
);

const WALive: React.FC<{ part: 1 | 2 }> = ({ part }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#04060a", fontFamily: SANS }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(1000px 640px at 50% 30%, #101623, #05070b 75%)" }} />
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-52%)" }}>
        <WhatsAppChat>
          <WABubble at={part === 1 ? 4 : -100}><WAText>I need a refund for order #8412 — it arrived damaged.</WAText><WATime t="14:02" /></WABubble>
          {part === 1 && <WABubble out at={18} w={452}><WAText>I can refund <b>$59.00</b> to your card. That needs a quick approval from the team — one moment.</WAText><WATime t="14:02" out /></WABubble>}
          {part === 2 && (<>
            <WABubble out at={-100} w={452}><WAText>I can refund <b>$59.00</b> to your card. That needs a quick approval from the team — one moment.</WAText><WATime t="14:02" out /></WABubble>
            <WABubble out at={4} w={452}><WAText>Approved — your refund of <b>$59.00</b> is on its way. It lands in 3–5 working days.</WAText><WATime t="14:03" out /></WABubble>
          </>)}
        </WhatsAppChat>
      </div>
    </AbsoluteFill>
  );
};

const ApprovalBeat: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#04060a", fontFamily: SANS, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 560, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: "24px 26px", boxShadow: "0 50px 110px rgba(0,0,0,.6)", transform: `scale(${pop(frame, 0)})` }}>
        <div style={{ fontFamily: SANS, fontSize: 11.5, fontWeight: 600, letterSpacing: 1.6, color: AMBER }}>APPROVAL REQUESTED</div>
        <div style={{ fontFamily: SANS, fontSize: 21, fontWeight: 600, color: TEXT, marginTop: 10 }}>Refund $59.00 — order #8412</div>
        <div style={{ fontFamily: SANS, fontSize: 14.5, color: MUTED, marginTop: 6 }}>Above the $50 guardrail. The agent is paused until you decide.</div>
        <div style={{ display: "flex", gap: 11, marginTop: 20 }}>
          <span style={{ fontFamily: SANS, fontSize: 14.5, fontWeight: 600, color: "#fff", background: BLUE_BTN, borderRadius: 8, padding: "9px 20px", transform: `scale(${frame >= 12 && frame < 18 ? 0.94 : 1})` }}>Approve</span>
          <span style={{ fontFamily: SANS, fontSize: 14.5, fontWeight: 500, color: BODY, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "9px 20px" }}>Deny</span>
        </div>
      </div>
      <Cursor x={1035} y={618} press={pressPulse(frame, 12)} />
    </AbsoluteFill>
  );
};

/* --------------------------------- LOCKUP ---------------------------------- */
export const Lockup: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = prog(frame, 6, 26), p2 = prog(frame, 20, 42);
  return (
    <AbsoluteFill style={{ background: "#04060a", fontFamily: SANS, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ opacity: p1, transform: `translateY(${(1 - p1) * 14}px)`, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span style={{ width: 58, height: 58, borderRadius: 15, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 44px rgba(47,155,255,.35)" }}><Icon n="star4" s={27} c="#fff" /></span>
        <div style={{ fontSize: 35, fontWeight: 600, color: TEXT, marginTop: 24, letterSpacing: -0.4 }}>Neryva Agent Studio</div>
      </div>
      <div style={{ opacity: p2, fontSize: 19.5, color: MUTED, marginTop: 13 }}>Build agents that do the work.</div>
    </AbsoluteFill>
  );
};

/* ------------------------------- composition ------------------------------- */
export const Film3: React.FC = () => (
  <AbsoluteFill style={{ background: "#04060a" }}>
    <Sequence from={0} durationInFrames={105}><Hook /></Sequence>
    <Sequence from={105} durationInFrames={195}><Friction /></Sequence>
    <Sequence from={300} durationInFrames={35}><TextCard line="Build an agent that does the work." /></Sequence>
    <Sequence from={335} durationInFrames={690}><Build /></Sequence>
    <Sequence from={1025} durationInFrames={175}><TryBeat /></Sequence>
    <Sequence from={1200} durationInFrames={105}><EvalBeat /></Sequence>
    <Sequence from={1305} durationInFrames={105}><ShipBeat /></Sequence>
    <Sequence from={1410} durationInFrames={55}><ChannelsBeat /></Sequence>
    <Sequence from={1465} durationInFrames={35}><WALive part={1} /></Sequence>
    <Sequence from={1500} durationInFrames={23}><ApprovalBeat /></Sequence>
    <Sequence from={1523} durationInFrames={27}><WALive part={2} /></Sequence>
    <Sequence from={1550} durationInFrames={70}><Lockup /></Sequence>
  </AbsoluteFill>
);
