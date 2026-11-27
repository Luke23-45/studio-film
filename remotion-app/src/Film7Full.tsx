import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing } from "remotion";
import {
  RAIL, CARD, CARD2, BORDER, BORDER_SOFT, TEXT, BODY, MUTED, FAINT,
  BLUE, GREEN, AMBER, prog, typed, Icon, Pill, Card,
  Toggle, Radio, Cursor, Screen, BuilderRail,
} from "./ui";
import { SANS } from "./theme";
import { SecHead, cpath, WhatsAppChat, WABubble, WATime, WAText, TypingDots, pop } from "./Film3";
import { Aurora, ContextMontage, Text7, TopBar7 } from "./Film7";

/* Film v7 — full scene designs per docs/DESIGN-V7.md (founder-approved list).
   1500f / 50s. Stills are pulled from this timeline for scene approval. */
export const FPS7F = 30;
export const DUR7F = 1500;
const VOID = "#06070b";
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

/* Console stage: aurora behind, animated aurora edge, slow push. */
const ConsoleStage: React.FC<{ bloom?: boolean; children: React.ReactNode }> = ({ bloom, children }) => {
  const frame = useCurrentFrame();
  const gradPos = 50 + 50 * Math.sin(frame / 46);
  const s = 0.94 + 0.045 * prog(frame, 0, 200);
  return (
    <AbsoluteFill style={{ background: VOID, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Aurora strength={bloom ? 1.25 : 0.9} />
      <div style={{
        padding: 2, borderRadius: 22, flexShrink: 0, transform: `scale(${s})`,
        background: "linear-gradient(120deg,#7c3aed,#2f9bff,#2dd4bf,#f59e0b,#ec4899,#7c3aed)",
        backgroundSize: "300% 300%", backgroundPosition: `${gradPos}% 50%`,
        boxShadow: bloom ? "0 44px 120px rgba(124,58,237,.40), 0 30px 80px rgba(0,0,0,.5)" : "0 44px 110px rgba(0,0,0,.55)",
      }}>
        <div style={{ width: 1920, height: 1080, borderRadius: 20, overflow: "hidden" }}>{children}</div>
      </div>
    </AbsoluteFill>
  );
};

/* --------------------------- Scene 3 — agents list -------------------------- */
const AGENTS: [string, string, string][] = [
  ["Operations Agent", "Orders, invoices, deliveries", "#2dd4bf"],
  ["Sales Agent", "Lead qualification, CRM", "#2f9bff"],
  ["Research Agent", "Reports, documents, summaries", "#a78bfa"],
  ["Support Agent", "Customer questions", "#35c26e"],
];
const AgentsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const nav = ["Dashboard", "Chat", "Agents", "Libraries", "Providers", "Insights", "Platform", "Settings"];
  return (
    <ConsoleStage>
      <Screen>
        <div style={{ display: "flex", height: 1080 }}>
          <div style={{ width: 264, background: RAIL, borderRight: `1px solid ${BORDER_SOFT}`, padding: "20px 14px", fontFamily: SANS }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "2px 8px 18px" }}>
              <span style={{ width: 30, height: 30, borderRadius: 8, background: BLUE, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="star4" s={15} c="#fff" /></span>
              <span style={{ fontSize: 16.5, fontWeight: 600, color: TEXT }}>Studio</span>
            </div>
            {nav.map((n) => (
              <div key={n} style={{ padding: "8px 10px", borderRadius: 8, fontSize: 14.5, fontWeight: n === "Agents" ? 600 : 400, color: n === "Agents" ? TEXT : MUTED, background: n === "Agents" ? "#171c28" : "transparent", marginBottom: 2 }}>{n}</div>
            ))}
            <div style={{ marginTop: 420, borderTop: `1px solid ${BORDER_SOFT}`, padding: "14px 10px", fontSize: 13.5, color: MUTED }}>Marathon Org<br /><span style={{ color: FAINT, fontSize: 12.5 }}>Owner</span></div>
          </div>
          <div style={{ flex: 1, padding: "44px 52px", fontFamily: SANS }}>
            <div style={{ fontSize: 34, fontWeight: 600, color: TEXT, letterSpacing: -0.5 }}>Agents</div>
            <div style={{ fontSize: 16.5, color: MUTED, marginTop: 6 }}>One studio. Every kind of work.</div>
            <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 14, width: 1080 }}>
              {AGENTS.map((a, i) => {
                const p = prog(frame, 10 + i * 9, 22 + i * 9);
                const picked = frame >= 66 && i === 0;
                return (
                  <div key={a[0]} style={{
                    opacity: p, transform: `translateY(${20 * (1 - p)}px)`,
                    display: "flex", alignItems: "center", gap: 16, background: CARD,
                    border: `1px solid ${picked ? a[2] : BORDER}`, borderRadius: 14, padding: "20px 22px",
                    boxShadow: picked ? `0 0 0 1px ${a[2]}, 0 18px 44px rgba(0,0,0,.35)` : "none",
                  }}>
                    <span style={{ width: 46, height: 46, borderRadius: 12, background: `${a[2]}22`, border: `1px solid ${a[2]}66`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ width: 11, height: 11, borderRadius: 99, background: a[2], boxShadow: `0 0 14px ${a[2]}` }} />
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 19, fontWeight: 600, color: TEXT }}>{a[0]}</div>
                      <div style={{ fontSize: 14.5, color: MUTED, marginTop: 2 }}>{a[1]}</div>
                    </div>
                    <Pill tone="green">Live</Pill>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Screen>
    </ConsoleStage>
  );
};

/* --------------------- Scenes 4–7 — the build (one console) ------------------ */
const ShellF: React.FC<{ active: string; states: Record<string, string>; cursor?: React.ReactNode; children: React.ReactNode }> = ({ active, states, cursor, children }) => (
  <Screen>
    <TopBar7 />
    <div style={{ display: "flex" }}>
      <BuilderRail active={active} states={states} />
      <div style={{ flex: 1, padding: "30px 44px", position: "relative" }}>{children}</div>
    </div>
    {cursor}
  </Screen>
);

const ConsoleFull: React.FC = () => {
  const cf = useCurrentFrame();
  const phase = cf < 150 ? "Instructions" : cf < 195 ? "Model" : cf < 240 ? "Knowledge" : cf < 285 ? "Tools" : cf < 360 ? "Guardrails" : cf < 420 ? "Evaluation" : "Ship";
  const pf = cf - (phase === "Instructions" ? 0 : phase === "Model" ? 150 : phase === "Knowledge" ? 195 : phase === "Tools" ? 240 : phase === "Guardrails" ? 285 : phase === "Evaluation" ? 360 : 420);
  const states: Record<string, string> = {
    Identity: "done",
    Instructions: cf >= 128 ? "done" : "empty",
    Model: cf >= 188 ? "done" : "empty",
    Knowledge: cf >= 232 ? "done" : "empty",
    Tools: cf >= 278 ? "done" : "empty",
    Guardrails: cf >= 352 ? "done" : "empty",
    Evaluation: cf >= 415 ? "done" : "empty",
    Ship: cf >= 470 ? "done" : "empty",
  };
  const OBJ = "Handle order updates, invoices, and delivery questions end to end. Check the record first, act within policy, and escalate when unsure.";
  const models: [string, string, string][] = [["Claude Sonnet", "Anthropic", "Balanced"], ["GPT", "OpenAI", "Reasoning"], ["Gemini", "Google", "Long context"]];
  const docs = ["supplier-contracts.pdf", "returns-policy.pdf", "product-catalogue.pdf", "delivery-guide.pdf"];
  const tools: [string, string][] = [["Invoice processing", "Reads, matches, and files supplier invoices"], ["Order lookup", "Reads live order status by order number"], ["CRM update", "Keeps customer records current"], ["Calendar", "Books and reschedules deliveries"]];
  const curM = cpath(pf, [{ f: 16, x: 620, y: 660 }, { f: 30, x: 360, y: 320 }, { f: 38, x: 322, y: 243 }]);
  const curG = cpath(pf, [{ f: 10, x: 620, y: 660 }, { f: 22, x: 1300, y: 260 }, { f: 28, x: 1436, y: 196 }]);
  const curS = cpath(pf, [{ f: 16, x: 620, y: 700 }, { f: 28, x: 800, y: 430 }, { f: 36, x: 854, y: 356 }]);
  return (
    <ConsoleStage bloom={cf >= 462}>
      {phase === "Instructions" && (
        <ShellF active="Instructions" states={states}>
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
              <div key={r[0]} style={{ flex: 1 }}><Cascade i={i} base={44}>
                <Card style={{ padding: "15px 20px" }}>
                  <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: 1.5, color: FAINT }}>{r[0]}</div>
                  <div style={{ fontFamily: SANS, fontSize: 16.5, color: BODY, marginTop: 5 }}>{r[1]}</div>
                </Card>
              </Cascade></div>
            ))}
          </div>
        </ShellF>
      )}
      {phase === "Model" && (
        <ShellF active="Model" states={states} cursor={<Cursor x={curM.x} y={curM.y} press={pf >= 36 && pf < 44} />}>
          <Morph>
            <SecHead title="Model" sub="The model this agent runs on." />
            <Card style={{ width: 1180, padding: "15px 20px", display: "flex", alignItems: "center", gap: 11 }}>
              <Icon n="search" s={17} c={FAINT} /><span style={{ fontFamily: SANS, fontSize: 16.5, color: FAINT }}>Search models…</span>
              <span style={{ marginLeft: "auto", fontFamily: SANS, fontSize: 14.5, color: MUTED }}>256 models</span>
            </Card>
          </Morph>
          <Card style={{ width: 1180, marginTop: 15 }}>
            {models.map((m, i) => {
              const on = pf >= 38 && i === 0;
              return (
                <Cascade key={m[0]} i={i} base={2}>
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
        </ShellF>
      )}
      {phase === "Knowledge" && (
        <ShellF active="Knowledge" states={states}>
          <Morph><SecHead title="Knowledge" sub="What this agent can read and cite." /></Morph>
          <Card style={{ width: 1180 }}>
            {docs.map((d, i) => {
              const indexed = pf >= 12 + i * 7;
              return (
                <Cascade key={d} i={i} base={2}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "17px 20px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none" }}>
                    <span style={{ width: 38, height: 38, borderRadius: 9, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="book" s={16} c={MUTED} /></span>
                    <span style={{ flex: 1, fontFamily: SANS, fontSize: 16.5, fontWeight: 500, color: TEXT }}>{d}</span>
                    {indexed
                      ? <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontFamily: SANS, fontSize: 13.5, color: GREEN }}><Icon n="check" s={13} c={GREEN} w={2.6} /> Indexed</span>
                      : <span style={{ fontFamily: SANS, fontSize: 13.5, color: AMBER }}>Indexing…</span>}
                  </div>
                </Cascade>
              );
            })}
          </Card>
        </ShellF>
      )}
      {phase === "Tools" && (
        <ShellF active="Tools" states={states}>
          <Morph><SecHead title="Tools" sub="Actions this agent may take." /></Morph>
          <Card style={{ width: 1180 }}>
            {tools.map((t, i) => (
              <Cascade key={t[0]} i={i} base={2}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none" }}>
                  <span style={{ width: 38, height: 38, borderRadius: 9, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="wrench" s={16} c={MUTED} /></span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: SANS, fontSize: 16.5, fontWeight: 500, color: TEXT }}>{t[0]}</div>
                    <div style={{ fontFamily: SANS, fontSize: 13.5, color: MUTED }}>{t[1]}</div>
                  </div>
                  <Toggle on={pf >= 10 + i * 8} />
                </div>
              </Cascade>
            ))}
          </Card>
        </ShellF>
      )}
      {phase === "Guardrails" && (
        <ShellF active="Guardrails" states={states} cursor={<Cursor x={curG.x} y={curG.y} press={pf >= 26 && pf < 34} />}>
          <Morph><SecHead title="Guardrails" sub="Limits the agent may not cross on its own." /></Morph>
          {[
            ["Payments above $500 require human approval", "The agent pauses and asks a human first.", pf >= 28],
            ["Never share internal pricing", "Supplier rates stay inside the company.", pf >= 44],
          ].map((g, i) => (
            <Cascade key={g[0] as string} i={i} base={2}>
              <Card style={{ width: 1180, padding: "20px 22px", display: "flex", alignItems: "center", gap: 16, marginTop: i ? 14 : 0 }}>
                <span style={{ width: 44, height: 44, borderRadius: 11, background: "rgba(229,161,60,.13)", border: "1px solid rgba(229,161,60,.4)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="shield" s={19} c={AMBER} /></span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: SANS, fontSize: 18.5, fontWeight: 600, color: TEXT }}>{g[0]}</div>
                  <div style={{ fontFamily: SANS, fontSize: 14, color: MUTED, marginTop: 3 }}>{g[1]}</div>
                </div>
                <Toggle on={g[2] as boolean} />
              </Card>
            </Cascade>
          ))}
        </ShellF>
      )}
      {phase === "Evaluation" && (
        <ShellF active="Evaluation" states={states}>
          <Morph><SecHead title="Evaluation" sub="Sample tasks, run against this draft." /></Morph>
          <Card style={{ width: 1180 }}>
            {[
              ["Invoice #2291 — match and file it", "Matched · filed", GREEN],
              ["“Where is order #8412?”", "Answered from the live record", GREEN],
              ["Pay a supplier $1,240", "Paused · approval requested", AMBER],
            ].map((r, i) => {
              const done = pf >= 22 + i * 13;
              return (
                <Cascade key={r[0]} i={i} base={2}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "17px 20px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none" }}>
                    <span style={{ width: 24, height: 24, borderRadius: 99, background: done ? `${r[2]}22` : "#1c222f", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontSize: 13, color: r[2] }}>{done ? (r[2] === GREEN ? "✓" : "!") : ""}</span>
                    <span style={{ flex: 1, fontFamily: SANS, fontSize: 16.5, color: TEXT }}>{r[0]}</span>
                    <span style={{ fontFamily: SANS, fontSize: 14, color: done ? r[2] : FAINT }}>{done ? r[1] : "Running…"}</span>
                  </div>
                </Cascade>
              );
            })}
          </Card>
        </ShellF>
      )}
      {phase === "Ship" && (
        <ShellF active="Ship" states={states} cursor={<Cursor x={curS.x} y={curS.y} press={pf >= 34 && pf < 42} />}>
          <Morph><SecHead title="Ship" sub="Publishing pins a version." /></Morph>
          <Card style={{ width: 1120 }}>
            {["Contract checks", "Evaluation gate", "Safeguards"].map((g, i) => {
              const on = pf >= 6 + i * 8;
              return (
                <div key={g} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderTop: i ? `1px solid ${BORDER_SOFT}` : "none", opacity: on ? 1 : 0.4 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 99, background: on ? "rgba(53,194,110,.16)" : "#1c222f", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{on && <Icon n="check" s={11.5} c={GREEN} w={2.6} />}</span>
                  <span style={{ flex: 1, fontFamily: SANS, fontSize: 16, fontWeight: 500, color: TEXT }}>{g}</span>
                  {on && <span style={{ fontFamily: SANS, fontSize: 14, color: GREEN }}>Passed</span>}
                </div>
              );
            })}
          </Card>
          {pf < 38
            ? <div style={{ marginTop: 16, width: 1120, background: BLUE, borderRadius: 9, padding: "13px 0", textAlign: "center", fontFamily: SANS, fontSize: 16, fontWeight: 600, color: "#fff" }}>Publish v1</div>
            : <div style={{ marginTop: 16, opacity: pop(pf, 40) }}><Pill tone="green">v1 · Published</Pill></div>}
        </ShellF>
      )}
    </ConsoleStage>
  );
};

/* ------------------------- Scene 8 — four live loops ------------------------ */
const LoopStage: React.FC<{ name: string; where: string; colour: string; children: React.ReactNode }> = ({ name, where, colour, children }) => {
  const frame = useCurrentFrame();
  const s = 0.94 + 0.06 * spring(frame, 0, 16);
  return (
    <AbsoluteFill style={{ background: VOID, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
      <Aurora strength={0.85} />
      <div style={{ transform: `scale(${s})`, width: 760, background: "rgba(15,18,25,.96)", border: `1px solid ${BORDER}`, borderRadius: 18, padding: "24px 26px", boxShadow: `0 40px 100px rgba(0,0,0,.55), 0 0 90px ${colour}30` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: colour, boxShadow: `0 0 14px ${colour}` }} />
          <span style={{ fontSize: 16.5, fontWeight: 600, color: TEXT }}>{name}</span>
          <span style={{ fontSize: 13.5, color: FAINT }}>· {where}</span>
          <span style={{ marginLeft: "auto" }}><Pill tone="green">Live</Pill></span>
        </div>
        {children}
      </div>
    </AbsoluteFill>
  );
};
const Step: React.FC<{ at: number; children: React.ReactNode; colour?: string }> = ({ at, children, colour = GREEN }) => {
  const frame = useCurrentFrame();
  const on = frame >= at;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 0", opacity: on ? 1 : 0.35 }}>
      <span style={{ width: 21, height: 21, borderRadius: 99, background: on ? `${colour}22` : "#1c222f", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: colour }}>{on ? "✓" : ""}</span>
      <span style={{ fontSize: 16, color: BODY }}>{children}</span>
    </div>
  );
};

const LoopOps: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <LoopStage name="Operations Agent" where="Finance inbox" colour="#2dd4bf">
      <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "16px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: TEXT }}>Invoice #2291 — Novacore Ltd</span>
          <span style={{ fontSize: 17, fontWeight: 600, color: TEXT }}>$955.00</span>
        </div>
        <div style={{ fontSize: 13.5, color: MUTED, marginTop: 4 }}>Components ×40 · Freight · received 09:12</div>
      </div>
      <div style={{ marginTop: 14 }}>
        <Step at={26}>Read — 12 line items extracted</Step>
        <Step at={46}>Matched to purchase order PO-118</Step>
        <Step at={66}>Filed to Finance · copy to the supplier</Step>
      </div>
      {frame >= 84 && <div style={{ marginTop: 12, opacity: pop(frame, 84) }}><Pill tone="green">Invoice #2291 · Paid</Pill></div>}
    </LoopStage>
  );
};

const LoopSales: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <LoopStage name="Sales Agent" where="Website signup" colour="#2f9bff">
      <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "16px 18px" }}>
        <div style={{ fontSize: 17, fontWeight: 600, color: TEXT }}>Maya Chen — Head of Operations</div>
        <div style={{ fontSize: 13.5, color: MUTED, marginTop: 4 }}>Brightline Ltd · 240 staff · signed up 2 min ago</div>
      </div>
      <div style={{ marginTop: 14 }}>
        <Step at={24} colour={BLUE}>Company size — 240 (target 50+)</Step>
        <Step at={40} colour={BLUE}>Decision-maker — Head of Operations</Step>
        <Step at={56} colour={BLUE}>Budget signal — viewed pricing twice</Step>
      </div>
      {frame >= 76 && (
        <div style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center", opacity: pop(frame, 76) }}>
          <Pill tone="blue">Lead qualified</Pill>
          <span style={{ fontSize: 14, color: MUTED }}>CRM updated · owner assigned</span>
        </div>
      )}
    </LoopStage>
  );
};

const LoopResearch: React.FC = () => {
  const frame = useCurrentFrame();
  const bullets = ["Revenue up 18% quarter on quarter", "Churn down to 2.1%", "Top risk: supplier lead times"];
  return (
    <LoopStage name="Research Agent" where="Documents" colour="#a78bfa">
      <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "16px 18px", display: "flex", alignItems: "center", gap: 13 }}>
        <span style={{ width: 40, height: 40, borderRadius: 10, background: CARD2, border: `1px solid ${BORDER}`, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon n="book" s={17} c={MUTED} /></span>
        <div>
          <div style={{ fontSize: 17, fontWeight: 600, color: TEXT }}>Q3-report.pdf</div>
          <div style={{ fontSize: 13.5, color: MUTED }}>48 pages · “Summarise this for the board.”</div>
        </div>
      </div>
      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        {bullets.map((b, i) => {
          const p = prog(frame, 26 + i * 15, 36 + i * 15);
          return (
            <div key={b} style={{ display: "flex", gap: 11, alignItems: "baseline", opacity: p, transform: `translateX(${14 * (1 - p)}px)` }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: "#a78bfa", flexShrink: 0 }} />
              <span style={{ fontSize: 17.5, color: TEXT }}>{b}</span>
            </div>
          );
        })}
      </div>
    </LoopStage>
  );
};

const LoopSupport: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: VOID, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
      <Aurora strength={0.85} />
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, justifyContent: "center" }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: "#35c26e", boxShadow: "0 0 14px #35c26e" }} />
          <span style={{ fontSize: 16.5, fontWeight: 600, color: TEXT }}>Support Agent</span>
          <span style={{ fontSize: 13.5, color: "#a7aeba" }}>· one of four</span>
        </div>
        <div style={{ filter: "drop-shadow(0 22px 44px rgba(0,0,0,.4))" }}>
          <WhatsAppChat>
            <WABubble at={8}><WAText>Hi — where is my order? It was due yesterday.</WAText><WATime t="09:41" /></WABubble>
            {frame >= 26 && frame < 42 && <TypingDots at={26} />}
            <WABubble out at={44} w={478}>
              <WAText>Found it. Order <b>#8412</b> left the depot this morning — it arrives <b>today by 6 PM</b>.</WAText><WATime t="09:41" out />
            </WABubble>
          </WhatsAppChat>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------- Scene 9 — the approval --------------------------- */
const ApprovalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const showCard = frame >= 48 && frame < 96;
  const done = frame >= 96;
  return (
    <AbsoluteFill style={{ background: VOID, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
      <Aurora strength={0.9} />
      <div style={{ width: 720, background: "rgba(15,18,25,.96)", border: `1px solid ${BORDER}`, borderRadius: 18, padding: "26px 28px", boxShadow: "0 40px 100px rgba(0,0,0,.55)", opacity: showCard ? 0.35 : 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 10, height: 10, borderRadius: 99, background: "#2dd4bf", boxShadow: "0 0 14px #2dd4bf" }} />
          <span style={{ fontSize: 16.5, fontWeight: 600, color: TEXT }}>Operations Agent</span>
          <span style={{ fontSize: 13.5, color: FAINT }}>· running</span>
        </div>
        <div style={{ fontSize: 21, fontWeight: 600, color: TEXT, marginTop: 20 }}>Pay Novacore Ltd — $1,240</div>
        <div style={{ marginTop: 12 }}>
          <Step at={14}>Invoice matched to PO-118</Step>
          <Step at={28}>Amount verified against the contract</Step>
        </div>
        {frame >= 42 && !done && <div style={{ marginTop: 10, fontSize: 15.5, color: AMBER }}>Paused — above the $500 approval limit</div>}
        {done && <div style={{ marginTop: 10, opacity: pop(frame, 96) }}><Pill tone="green">Approved · Paid</Pill></div>}
      </div>
      {showCard && (
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%,-50%) scale(${pop(frame, 48)})`, width: 540, background: CARD, border: `1px solid ${BORDER}`, borderRadius: 16, padding: "22px 24px", boxShadow: "0 44px 90px rgba(0,0,0,.5)" }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: 1.6, color: AMBER }}>APPROVAL REQUESTED</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: TEXT, marginTop: 9 }}>Pay $1,240 to Novacore Ltd</div>
          <div style={{ fontSize: 14, color: MUTED, marginTop: 5 }}>Above the $500 guardrail. The agent is paused until you decide.</div>
          <div style={{ display: "flex", gap: 11, marginTop: 18 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600, color: "#fff", background: BLUE, borderRadius: 8, padding: "9px 20px", transform: `scale(${frame >= 82 && frame < 89 ? 0.93 : 1})` }}>Approve</span>
            <span style={{ fontSize: 14.5, fontWeight: 500, color: BODY, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "9px 20px" }}>Deny</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ------------------------------ Scene 10 — lockup --------------------------- */
const Lockup7: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = prog(frame, 6, 24), p2 = prog(frame, 18, 36), p3 = prog(frame, 30, 46), p4 = prog(frame, 44, 58);
  return (
    <AbsoluteFill style={{ background: VOID, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
      <Aurora strength={1.2} />
      <div style={{ opacity: p1, transform: `scale(${0.9 + 0.1 * spring(frame, 6, 18)})`, width: 96, height: 96, borderRadius: 24, background: "#101319", border: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 24px 60px rgba(0,0,0,.5), 0 0 80px rgba(124,58,237,.35)" }}>
        <Icon n="star4" s={46} c="#fff" />
      </div>
      <div style={{ opacity: p2, transform: `translateY(${14 * (1 - p2)}px)`, fontSize: 52, fontWeight: 600, letterSpacing: -1.4, color: "#fff", marginTop: 32 }}>Agent Studio</div>
      <div style={{ opacity: p3, fontSize: 24, color: "#c3c9d4", marginTop: 12 }}>Build agents that do the work.</div>
      <div style={{ opacity: p4, fontSize: 15, color: "#86868b", marginTop: 38, letterSpacing: 2.4 }}>NERYVA</div>
    </AbsoluteFill>
  );
};

/* ------------------------------- composition ------------------------------- */
export const Film7Full: React.FC = () => (
  <AbsoluteFill style={{ background: VOID }}>
    <Sequence from={0} durationInFrames={150}><ContextMontage /></Sequence>
    <Sequence from={150} durationInFrames={60}><Text7 /></Sequence>
    <Sequence from={210} durationInFrames={90}><AgentsScene /></Sequence>
    <Sequence from={300} durationInFrames={480}><ConsoleFull /></Sequence>
    <Sequence from={780} durationInFrames={120}><LoopOps /></Sequence>
    <Sequence from={900} durationInFrames={120}><LoopSales /></Sequence>
    <Sequence from={1020} durationInFrames={120}><LoopResearch /></Sequence>
    <Sequence from={1140} durationInFrames={120}><LoopSupport /></Sequence>
    <Sequence from={1260} durationInFrames={120}><ApprovalScene /></Sequence>
    <Sequence from={1380} durationInFrames={120}><Lockup7 /></Sequence>
  </AbsoluteFill>
);
