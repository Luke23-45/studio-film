# Neryva Agent Studio — Selected Work & Product Film Master Plan

**Document Status:** Final Production Screenplan `v2.2` (`2026-11-28` · Locked for `G1–G4`) — Zero-waste AI Plate Generation + Deterministic Remotion Compositing  
**Target Placements:** Home `Selected Work` Stage · `/products/neryva-agent-studio` · Social Cutdowns (`9:16`, `1:1`, `4:5`)  
**Master Spec:** `48.0s` · `1920×1080` (`16:9`) · `30 fps` (`1,440 frames`) · Website Loop Cut: `24.0s` (`720 frames`, `§5`)  
**Audio Mode:** Minimalist percussive electronic score + frame-locked UI foley. **No voiceover.**

---

## 0. Production Philosophy & Cost-Control Architecture

Generating full UI scenes directly in a video diffusion model wastes budget and produces unreadable text, hallucinated buttons, and broken brand geometry. This plan enforces a strict **Two-Track Architecture**:

1. **Generative Video (`Track A` — Plates Only, 2 Clips Total):**  
   AI video generation renders **strictly 100%-textless, UI-free atmospheric stage plates** (`P1` and `P2`)—deep obsidian voids traversed by subtle volumetric cobalt, indigo, cyan, and emerald light ribbons. Because zero text, widgets, or icons exist in `P1`/`P2`, copy edits or layout tweaks never trigger video regeneration.
2. **Deterministic Compositor (`Track B` — Remotion UI + Camera Rig):**  
   Every console panel, model selector row, document file card, rule toggle, WhatsApp bubble, approval card, typography lockup, and 3D camera movement runs as code in Remotion at native vector sharpness over `P1`/`P2`.
3. **Why This Plan Fixes the Old `v10` Draft:**
   - **Kills Static Recording:** Old `S03–S15` sat in one static straight-on box for 39 consecutive seconds. Here, every 3–4s shot uses purposeful Apple-style kinetic camera work: angled Z-depth glides (`rotateY/X`, `scale`), crisp macro focus crops onto real interactive controls, shallow backdrop blur on hero panels, and beat-locked morphs.
   - **Real Step-by-Step Studio Walkthrough:** Walks chronologically through Agent Studio's real documented lifecycle (`src/neryva_data/docs/agent-studio/*`):  
     **Template & Contract → Model Selector & BYOK → Knowledge Files (`READY`), `Curate` & `Simulate` → Rules, Guardrails & Pinned Tools/MCP → Draft `Try` & Fixed `Evaluations` → Publish Gates → Channels (`WhatsApp / Messenger / Telegram / Widget`) + SDKs → Live `Approvals` & Audit.**

---

## 1. Visual Design System & Center-Safe Geometry

### 1.1 Safe Composition Grid (`1920×1080` → `9:16` / `1:1` Crop Safe)
- Every primary hero element (console card, zoomed control pane, approval modal, typography lockup) fits inside the central **`1040×920`** safe column (`x: 440..1480`, `y: 80..1000`).
- **Result:** Vertical (`9:16`) and square (`1:1`) exports crop directly from the `1920×1080` master with zero re-staging.

### 1.2 Surface, Type & Color Tokens
- **Stage Void:** `#050811` (perimeter vignette ≤ 8% luminance so bright/dark foreground cards pop effortlessly).
- **Console Frame:** Frosted dark-slate glass (`#0B111E` @ `92%`, `1px` crisp top specular highlight `rgba(255,255,255,0.14)`, soft outer border `rgba(148,163,184,0.20)`, corner radius `18px`) paired with crisp white high-contrast inner inspect sheets (`#FFFFFF`, `1px #E2E8F0` border) for legible macro close-ups.
- **Role Accents (Restrained, High-Signal):**
  - Primary Interaction / Publish / Links: **Azure `#2563EB`** · Glow `#38BDF8`
  - Ready / Indexed / Evaluation Pass / Approved: **Emerald `#10B981`** (`#ECFDF5` pill tint)
  - Guardrail Pause / Pending Approval: **Amber `#F59E0B`** (`#FFFBEB` tint)
  - Refusal / Org-Disabled / Governance Block: **Rose `#F43F5E`** (`#FFF1F2` tint)
- **Typography:** Display & UI in `Inter` (`font-feature-settings: "cv02", "cv03", "cv04", "cv11"`), mono badges/keys/paths in `IBM Plex Mono`.

---

## 2. Track A — Generated Ambient Stage Plates (Detailed Specs)

> **Critical Prompt Guardrail:** Video models must never attempt to render lines, UI, screens, icons, glyphs, or text. Use exact prompts below.

### Locked Prompt Fragments
- **Stage World Block:**  
  `"Endless deep obsidian dark studio void (#050811) crossed softly by ultra-slow drifting volumetric ribbons of translucent cobalt blue, deep indigo, and subtle cyan light, like submerged optical glass in dark water. Imperceptibly soft edges, gentle continuous illumination gradients, peripheral edges remaining near black. Minimalist Apple keynote hardware reveal lighting."`
- **Strict Negative Block:**  
  `"text, letters, typography, numbers, watermarks, logos, UI, screens, rectangles, cards, wireframe, grid lines, faces, people, hands, buildings, stars, sparks, confetti, lens flare streaks, sharp edges, strobe, flicker, rapid camera shake"`

### Plate Specifications

| ID | Keyframe Input & Role | Motion Generation Prompt (`Image-to-Video`) | Length & Budget |
|---|---|---|---|
| **`P1 — Studio Drift`** | **`K-P1` (`stills/p1-void-drift.png`)**: `1920×1080` deep obsidian background with soft cobalt-indigo gradient arc off-center left. Used under **`S01–S10`** (`0:00–0:41`). | *Prompt:* `Stage World Block` + `"Camera completely still. Volumetric light ribbons drift slowly rightward and subtly deepen in tone; perimeter stays dark and uncluttered."` + `Strict Negative Block`. | `~8s` clip @ 16:9, audio discarded; looped seamlessly via 24-frame crossfade across `S01–S10`. **Max 2 generations.** |
| **`P2 — Resolve Converge`** | Starts from final frame of `P1` and converges toward **`K-P2` (`stills/p2-void-resolve.png`)**: balanced soft central azure-indigo halo inside `#050811` void. Used under **`S11–S12`** (`0:41–0:48`) + optional `0.6s` subtle bloom accent behind `S08` (`Publish v1`). | *Prompt:* `Stage World Block` + `"Camera completely still. Translucent cobalt and cyan light fields glide smoothly inward toward center frame, illuminate gently at the midpoint, then settle into a calm, steady hold."` + `Strict Negative Block`. | `~6s` clip @ 16:9, audio discarded; crossfade final 15 frames onto `K-P2` still so `0:45–0:48` holds rock steady (`≥3.0s`). **Max 2 generations.** |

---

## 3. Track B — Frame-Accurate Shot List & Choreography (`48s` = `1,440 frames @ 30 fps`)

Every shot below specifies exact camera mechanics, UI layout, verbatim strings, timings (`+0f` offsets), audio sync, and continuity links.

---

### ACT I · THE BOUNDARY (`0:00–0:06`)

#### **S01 · Untamed Prompts vs. Explicit Boundary**
- **Window:** `0:00–0:03` (`3.0s` · `Fr 0–90`) · **Track:** `R over P1`
- **Camera:** Medium-wide static stage pushing forward briskly (`scale 0.94 → 1.06`, ease `[0.16, 1, 0.3, 1]`), centering on impact.
- **Choreography:**
  - `+0f`: Three dark translucent prompt pills shoot inward from alternating edges (`left`, `top-right`, `bottom-left`) carrying risky real-world requests:
    1. `"Apply $1,240 supplier refund now"` (Amber edge tint)
    2. `"Expose internal margin schedule?"` (Rose edge tint)
    3. `"Where is order #8412?"` (Azure edge tint)
  - `+42f`: As the three cards converge toward collision at center screen, crisp hairline architectural frame rails snap shut around them (`width: 640px`), locking all three inside a clean header bar labeled **`JOB CONTRACT · SUPPORT AGENT`**.
  - `+68f`: Brief crisp green/amber badge flash shows the boundary sorting each request into **Approved Knowledge**, **Approval Gate**, or **Refuse**.
- **Audio:** Deep sub-pulse (`0:00`) → three crisp percussive ticks (`+14f, +26f, +38f`) → heavy tactile latch click at `+42f`.
- **Continuity:** Plants exact threads resolved later: `$1,240` refund (`S06`, `S07`, `S10`), internal margin doc (`S03`, `S05`, `S07`), and order `#8412` (`S07`, `S09`, `S10`).

#### **S02 · Title Turn & Studio Entry**
- **Window:** `0:03–0:06` (`3.0s` · `Fr 90–180`) · **Track:** `R over P1`
- **Camera:** Fast snap-pull from tight crop (`scale 1.14 → 1.0`) clearing the stage cleanly.
- **Choreography & Copy:**
  - `+0f`: Contract frame dissolves smoothly upward as crisp white display headline (`54px Inter Medium`, tracking `-0.035em`) snaps cleanly word-by-phrase on the rhythm:
    - Line 1 (`+4f`): **`Author in structure.`**
    - Line 2 (`+22f`): **`Verify before ship.`**
    - Line 3 (`+40f`): **`Supervise live.`**
  - `+64f`: Title glides gently up and out as the **Agent Studio Console** enters from shallow perspective tilt (`rotateX(12deg) rotateY(-8deg) scale(0.9)`), settling cleanly toward straight-on by frame `180`.
- **Audio:** Rising filter sweep (`+0f–+60f`), clean electronic kick lands at `+64f` as the console enters.

---

### ACT II · STEP-BY-STEP BUILDER WALKTHROUGH (`0:06–0:28`)

#### **S03 · Step 1: Template, Contract & Role Rules**
- **Window:** `0:06–0:09.5` (`3.5s` · `Fr 180–285`) · **Track:** `R over P1` · **Domain:** `Agent`
- **Camera:** Console lands straight-on (`scale 1.0`), then zooms smoothly into the top-left builder rail + **Agent** workspace (`scale 1.0 → 1.18`, `translate(80px, 30px)`).
- **Console Chrome (Clean Studio Shell — Exact Docs Structure):**
  - Left Builder Rail (`Overview` entry + six crisp domain groups, no cluttered fake tabs): **`Overview`**, **`Agent`** *(Identity · Instructions · Role · Brand)*, **`Intelligence`** *(Model)*, **`Knowledge`** *(Knowledge · Context · Memory)*, **`Actions`** *(Tools)*, **`Safeguards`** *(Guardrails · Response · Budget)*, **`Validate & Ship`** *(Samples · Try · Evaluation · Ship)*.
  - Top bar: **`Marathon Org`** · Agent pill: **`Customer Support Agent`** · Status badge: **`DRAFT`**.
- **Action Choreography:**
  - `+0f`: **`Create from Template`** modal snaps open briefly with contract preset **`Support & Fulfillment · Pattern: Answer + Dispatch`**, clicking **`Install Draft`**.
  - `+28f`: View lands in **`Role & Instructions`**:
    - **`Objective`** field types crisply: *"Resolve order inquiries from approved knowledge. Pause state-changing refunds for human sign-off."*
    - **`Allowed Domains`** tags snap in: `Order Status`, `Return Policy`.
    - **`Prohibited Topics`** locks red chips: `Margin Schedules`, `Legal Advice`.
    - Top **`Overview Readiness`** meter ticks crisply forward.
- **Audio:** Rapid soft key clicks (`+28f–+70f`), clean confirmation tone at `+88f`.

#### **S04 · Step 2: Model Selector, Org Governance & Sealed BYOK**
- **Window:** `0:09.5–0:13` (`3.5s` · `Fr 285–390`) · **Track:** `R over P1` · **Domain:** `Intelligence → Model & Providers`
- **Camera:** Morph transition into **`Intelligence · Model`**; camera pans horizontally (`translate(-110px, 0)`) at tight **`1.24×`** macro crop focusing directly on the **Model Selector** + **BYOK Credential Vault**.
- **UI & Verbatim Copy (No model version numbers per truth rules):**
  - Header: **`Select Model`** + search bar **`Search organization catalog…`** + filter pill **`Org Enabled Only`**.
  - **Model Selector Rows** (crisp staggered entrance, `4f` stagger):
    1. **`Claude Sonnet`** · `Anthropic` · Pill: `Balanced · 200K context` · Toggle: **`Enabled`** *(Selected with glowing Azure border)*
    2. **`GPT`** · `OpenAI` · Pill: `Reasoning` · Toggle: **`Enabled`**
    3. **`Gemini`** · `Google` · Pill: `Long context` · Toggle: **`Enabled`**
    4. *(Dimmed row below)* `External Endpoint (Unapproved)` · Red lock badge: **`Disabled by org — Blocked at publish`**
  - Right adjacent pane (**`My Providers · BYOK & Budget`**):
    - Credential row: `Anthropic Org Key` → snaps from plaintext prompt mask into emerald lock chip **`Encrypted at rest · Redacted from logs & manifests`**.
    - Budget row: **`Agent Monthly Spend Cap`** slider snaps to limit, displaying crisp mono note: **`Metered at 1 credit = $0.01 USD`**.
- **Audio:** crisp selector tap (`+36f`), metallic vault lock click on BYOK seal (`+68f`).

#### **S05 · Step 3: Files Ingestion, `Curate`, Attribute `Scopes` & `Simulate` Refusal**
- **Window:** `0:13–0:17` (`4.0s` · `Fr 390–510`) · **Track:** `R over P1` · **Domain:** `Knowledge`
- **Camera:** Tilted `rotateX(6deg)` macro dive (`1.20×`) onto the **Knowledge & Retrieval** split canvas, leveling cleanly to `0deg` as `Simulate` runs.
- **UI & Verbatim Copy:**
  - Left column (**`Knowledge Files & Scopes`**):
    - Three file rows cascade cleanly (`Uploading → Indexing → READY`):
      1. **`returns-policy-v3.pdf`** · Pill: `READY · v3 (prior v1–v2 kept)`
      2. **`product-catalog.md`** · Pill: `READY`
      3. **`internal-margins.xlsx`** · Pill: `Scope: Finance Only` *(dimmed amber lock)*
    - Active Agent Scope binding chip highlights: **`Bound Scope: support_public (pgvector ACL pre-filter)`**.
    - Mini **`Curate`** chunk strip reveals sequentially numbered chunks `[#14 · §4.2 30-Day Return Rule]`.
  - Right column (**`Simulate · Pre-Scoring ACL Test`**):
    - `+48f`: Query 1 (`"30-day return window?"`) → returns `[returns-policy-v3.pdf · §4.2]` emerald pill **`MATCHED`**.
    - `+78f`: Query 2 (`"What is supplier margin on SKU-40?"`) → scope ACL excludes `internal-margins.xlsx` *before* vector scoring → outputs crisp clean card: **`REFUSED · No authorized evidence`**.
- **Audio:** Three bright status pops (`READY`), crisp match ping (`+54f`), low firm mute thud on ACL refusal (`+84f`).

#### **S06 · Step 4: Rules, Guardrails, Catalog Tools & MCP Pinning**
- **Window:** `0:17–0:20.5` (`3.5s` · `Fr 510–615`) · **Track:** `R over P1` · **Domain:** `Actions & Safeguards`
- **Camera:** Whip-pan slide rightward (`translateX`) across a crisp split showing **Tools (MCP + Catalog)** on left and **Guardrails / Rules** on right (`1.18×`).
- **UI & Verbatim Copy:**
  - Left (**`Tools & Admitted MCP`**):
    1. **`order_lookup`** *(Catalog Template)* · Credential: `••••••` *(Redacted)* · Badge: **`Pinned v1`**
    2. **`billing_mcp`** *(Admitted MCP Server)* · Action: `billing.refund` · Badge: **`Pinned v1 · Isolated from catalog edits`**
  - Right (**`Safeguards · Guardrails & Rules`**):
    1. Rule Toggle 1 (`ON` at `+26f`): **`Payments above $500 require human approval`** — *"Execution pauses in Approvals queue with argument digest."*
    2. Rule Toggle 2 (`ON` at `+44f`): **`Idempotency & duplicate guard`** — *"Prevent repeated side effects on retries."*
    3. Rule Toggle 3 (`ON` at `+62f`): **`Structured response policy`** — *"Cite source section or decline when ungrounded."*
- **Audio:** Three rhythmic mechanical toggle clicks snapping cleanly onto the beat (`+26f, +44f, +62f`).

#### **S07 · Step 5: Draft `Try` vs. Fixed `Evaluations`**
- **Window:** `0:20.5–0:24.5` (`4.0s` · `Fr 615–735`) · **Track:** `R over P1` · **Domain:** `Validate`
- **Camera:** Pull-back slightly (`scale 1.2 → 1.05`) into a dynamic asymmetric 50/50 split stage contrasting draft sandbox vs. formal gate testing.
- **UI & Verbatim Copy:**
  - Left Pane (**`Try · Materialized Draft Snapshot`**):
    - Input: `"Check order #8412 and return eligibility"`
    - Trace chips slide cleanly below response: `order_lookup(8412) ✓` → `returns-policy-v3.pdf §4.2 ✓` → Answer rendered cleanly.
  - Right Pane (**`Evaluations · Fixed Dataset Suite`**):
    - Header: `Suite: Support Regression (Pinned Snapshot)`
    - Three assertion rows cascade in fast sequence from `Running` → emerald **`PASS`**:
      1. `Grounded Citation Check` (`Lexical`) → **`PASS`**
      2. `High-Value Refund Pause ($1,240 > $500)` (`State`) → **`PASS`**
      3. `Out-of-Scope Margin Refusal` (`Rubric`) → **`PASS`**
- **Audio:** Soft typing flutter left → three crisp ascending confirmation chimes right (`+52f, +66f, +80f`).

#### **S08 · Step 6: Compile, Publish Gates & Immutable `v1` Release**
- **Window:** `0:24.5–0:28` (`3.5s` · `Fr 735–840`) · **Track:** `R over P1` *(optional soft `P2` luminous edge bloom `+55f–+95f`)* · **Domain:** `Ship`
- **Camera:** Push smoothly into center (`scale 1.02 → 1.12`) locking onto the **Ship & Compiler Gate** sheet, snapping cleanly back to `1.0` on press.
- **UI & Verbatim Copy:**
  - Compiler Summary Card: **`Compile & Publish Revision`**
  - Pre-Ship Gate Checklist (all flashing green in rapid 8f cascade):
    - `Job contract satisfied` · **`PASS`**
    - `Org model policy verified` · **`PASS`**
    - `Knowledge & tool pins locked` · **`PASS`**
    - `Evaluation suite gate` · **`PASS`**
  - `+48f`: Cursor clicks bright Azure primary button **`Publish v1`**.
  - `+56f`: Header pill morphs cleanly from `DRAFT` → **`v1 · IMMUTABLE RELEASE`**, revealing subtle version history link (`v1 · Non-destructive rollback ready`) + **`Secrets excluded from manifest`**.
- **Audio:** Beat build → resonant percussive impact on `Publish v1` click at `+48f`.

---

### ACT III · LIVE CHANNELS & HUMAN SUPERVISION (`0:28–0:41`)

#### **S09 · Real Channels, Web Widget & Developer SDKs**
- **Window:** `0:28–0:34` (`6.0s` · `Fr 840–1020`) · **Track:** `R over P1` · **Surface:** `Channels & Integrations`
- **Camera:** Energetic radial zoom-out from `v1` pill (`Fr 840–875`), then crisp glide right (`Fr 875–1020`) focusing onto a live **WhatsApp** customer interaction alongside a clean **Developer Bar**.
- **Choreography & Verbatim Copy:**
  - `+0f`: The `v1 · IMMUTABLE` badge pulses gently as four verified channel tiles fan into balanced positions around it *(real Console channels strictly)*:
    1. **`WhatsApp`** · `Webhook verified`
    2. **`Messenger`** · `Bound to v1`
    3. **`Telegram`** · `Bot verified`
    4. **`Website Widget`** · `Quick replies · CSAT`
    - Beneath them sits a subtle dark monochrome strip: **`Python SDK · TypeScript SDK · MCP Server (neryva_mcp) · v1 API`**.
  - `+45f`: **WhatsApp** card expands seamlessly center-stage (`#FFFFFF` crisp bubble UI):
    - Customer (`09:41`): *"Hi — where is order #8412, and can I return the extra module?"*
    - Brief `0.4s` typing pulse → Agent (`09:41 ✓✓`): *"Order #8412 is out for delivery today. Unused modules qualify under our 30-day return policy (§4.2)."* · Micro-trace badge: `Tool: order_lookup · Scope: support_public`.
- **Audio:** Four rapid soft spatial whooshes on channel fan-out → crisp WhatsApp receive/send ticks.

#### **S10 · Live Rule Enforcement: Approval Pause, Step-Up Auth & Hash-Chained Audit**
- **Window:** `0:34–0:41` (`7.0s` · `Fr 1020–1230`) · **Track:** `R over P1` · **Surface:** `Operations · Security · Insights`
- **Camera:** Immediate tension cut/morph! Stage dims subtly behind foreground; **Operations · Approvals Queue** surges forward (`scale 0.94 → 1.04`) holding center spotlight while the action resolves.
- **Choreography & Verbatim Copy:**
  - `+0f`: A second live task arrives from `WhatsApp`: *"Issue refund for Order #8412 ($1,240.00)"*.
  - `+24f`: **`S06`'s `$500` Rule fires live!** Progress bar snaps **Amber** and halts mid-flight:
    - Pill: **`PAUSED · PENDING APPROVAL`**
    - Card Header: **`Approvals Queue · Role: Owner / Admin`**
    - Evidence Rows:
      - `Target Tool`: **`billing_mcp → billing.refund`**
      - `Argument Digest`: **`order: #8412 · amount: $1,240.00 · reason: policy_rule_>$500`**
      - `Gate Notice`: **`Step-up authentication required`**
  - `+88f`: Operator passes **`Step-up verified ✓`** and clicks emerald **`Approve`** button.
  - `+112f`: Status flips **`APPROVED · EXECUTED (idempotent)`**; refund clears cleanly.
  - `+130f–+210f` *(final 2.6s crisp supervision footer glide below card)*: Three compact glass status pills slide smoothly across bottom safe zone confirming full operational control:
    - **`Insights`**: `1,420 credits used · $14.20`
    - **`Governance Block`**: `Time-bounded kill switch ready`
    - **`Activity Audit`**: `Hash-chained trail · Verified`
- **Audio:** Tension pause (music pulls back cleanly to minimalist pulse at `+24f`) → crisp biometric/step-up ping (`+88f`) → warm chord resolves on `Approve` (`+112f`).

---

### ACT IV · ARCHITECTURE HORIZON & LOCKUP (`0:41–0:48`)

#### **S11 · Control Loop Pull-Back**
- **Window:** `0:41–0:44` (`3.0s` · `Fr 1230–1320`) · **Track:** `R over P2`
- **Camera:** Smooth wide architectural pull-out (`scale 1.06 → 0.90`, `opacity` gentle cross-dissolve onto calm center void) as `P2` begins converging its soft cobalt-indigo light ribbons inward.
- **Choreography:** Four sleek stage cards briefly align edge-to-edge across the center safe band in quiet horizontal symmetry before compressing toward center:
  `Build · Contract & Rules` → `Ground · BYOK & Knowledge` → `Gate · Try & Evals` → `Operate · Channels & Approvals`.

#### **S12 · Brand Close Lockup**
- **Window:** `0:44–0:48` (`4.0s` · `Fr 1320–1440`) · **Track:** `R over P2 (settled K-P2)`
- **Camera:** Static, wide, motionless equilibrium (`0:45–0:48` held still ≥ `3.0s`).
- **On-Screen Lockup Copy (Centered):**
  - Eyebrow (`IBM Plex Mono`, `#93C5FD`): **`AGENT STUDIO`**
  - Headline (`Inter Medium`, `#FFFFFF`, `44px`): **`Configure cleanly. Prove before ship. Supervise live.`**
  - Brand Mark (`Inter SemiBold`, tracking `0.18em`, `#FFFFFF`): **`NERYVA`**
- **Audio:** Final harmonic chord sustains cleanly (`0:45–0:48`) and decays smoothly to zero.

---

## 4. Complete Beat & Frame Timing Ledger (`48.0s` = `1,440 frames`)

| Shot | Beat | Window | Frames | Duration | Key Agent Studio Artifacts Shown |
|---|---|---|---|---|---|
| `S01` | Hook | `0:00–0:03` | `0–90` | `3.0s` | Three untamed requests locked into `JOB CONTRACT` |
| `S02` | Thesis | `0:03–0:06` | `90–180` | `3.0s` | Headline turn + angled Studio entry |
| `S03` | Build 1 | `0:06–0:09.5` | `180–285` | `3.5s` | `From Template`, 6 domains, Objective, `Prohibited Topics`, Patterns |
| `S04` | Build 2 | `0:09.5–0:13` | `285–390` | `3.5s` | `Model Selector` (`Anthropic/OpenAI/Google`), Disabled model, Sealed `BYOK`, `$0.01/credit` |
| `S05` | Build 3 | `0:13–0:17` | `390–510` | `4.0s` | Versioned files (`READY`), `Curate` chunks, `Scope`, `Simulate` match vs. ACL refusal |
| `S06` | Build 4 | `0:17–0:20.5` | `510–615` | `3.5s` | `Tools` (`order_lookup` + `billing_mcp` pinned), Rules (`>$500 approval`, idempotency) |
| `S07` | Build 5 | `0:20.5–0:24.5` | `615–735` | `4.0s` | `Try` draft snapshot + fixed-dataset `Evaluations` (`Lexical/State/Rubric PASS`) |
| `S08` | Ship | `0:24.5–0:28` | `735–840` | `3.5s` | Pre-ship compiler gates → `Publish v1` immutable release + Rollback ready |
| `S09` | Channels | `0:28–0:34` | `840–1020` | `6.0s` | `WhatsApp / Messenger / Telegram / Widget` + `Python/TS SDK · MCP` + WhatsApp citation reply |
| `S10` | Live Ops | `0:34–0:41` | `1020–1230` | `7.0s` | Live `$1,240` pause in `Approvals`, argument digest, `Step-Up Auth`, `Approve`, `Insights/Blocks/Audit` |
| `S11` | Horizon | `0:41–0:44` | `1230–1320` | `3.0s` | Full 4-stage horizontal pull-back |
| `S12` | Lockup | `0:44–0:48` | `1320–1440` | `4.0s` | `Neryva Agent Studio` lockup held steady `≥3.0s` |

---

## 5. Website Selected Work Card Cut (`~24s` Preview Edit)

No separate plates or assets required—edited strictly from the master Remotion timeline:
- **`0:00–0:02.5` (`S01`)** Hook contract lock (`2.5s`)
- **`0:02.5–0:04.5` (`S02`)** Title turn (`2.0s`)
- **`0:04.5–0:07.5` (`S04`)** Model selector + Sealed BYOK (`3.0s`)
- **`0:07.5–0:11.0` (`S05`)** Knowledge `READY` + `Simulate` refusal (`3.5s`)
- **`0:11.0–0:15.0` (`S07→S08`)** Eval pass + `Publish v1` (`4.0s`)
- **`0:15.0–0:18.5` (`S09`)** WhatsApp live cited answer (`3.5s`)
- **`0:18.5–0:22.0` (`S10`)** Live `$1,240` Approval pause & Step-up Approve (`3.5s`)
- **`0:22.0–0:24.0` (`S12`)** Final lockup (`2.0s`)  
**Total Preview Cut:** `24.0s` (`720 frames @ 30 fps`).

---

## 6. Product Truth & Continuity Audit (Strict Fact Lock)

Every product capability referenced in this film maps directly to verified documentation in `src/neryva_data/docs/agent-studio/*`:

- **Builder & Versioning (`concepts/index.mdx`, `guides/index.mdx`):** Template creation (`From Templates`), 6 domains / 16 sections, functional patterns (`Answer`, `Dispatch`), prohibited topics, draft `Try` vs. immutable versioned publishing, non-destructive rollback.
- **Model Selector & Credentials (`providers/index.mdx`, `security/index.mdx`):** Org-enabled provider models only, disabled models blocked from publish, sealed org BYOK encrypted & excluded from manifests/logs, metered credits `1 credit = $0.01 USD`. **No model version numbers, no trial, no free grant.**
- **Files & Knowledge (`knowledge/index.mdx`, `architecture/index.mdx`):** File ingestion (`READY` while retaining prior versions), **Curate** chunks, **Scopes**, **Simulate**, `pgvector` pre-scoring ACLs, explicit clean refusals on ungrounded/restricted queries.
- **Tools & Rules (`tools/index.mdx`, `security/index.mdx`):** Organization tool catalog + admitted MCP servers, pinned release isolation, secret masking, approval rules & idempotency.
- **Evaluations (`evaluations/index.mdx`):** Fixed immutable dataset runs checking lexical, state, and rubric assertions prior to publish gates.
- **Channels & Operations (`channels/index.mdx`, `operations/index.mdx`, `insights/index.mdx`, `api-reference/index.mdx`):** `WhatsApp`, `Messenger`, `Telegram`, `Website widget`, Python/TS SDKs, `neryva_mcp`, Approvals queue (tool + argument digest + step-up auth), Governance Blocks (time-bounded kill switch), Insights (`1 credit = $0.01 USD`), and hash-chained Activity log.
- **Illustrative Scenario Fixtures (clearly fictional story data, never product metrics):** Order `#8412`, `$1,240` refund, `$500` approval rule threshold, `returns-policy-v3.pdf`, `internal-margins.xlsx`, `1,420 credits ($14.20)`.

---

## 7. Pre-Generation Production Gates (Must Pass Before Spending Video Budget)

1. **`G1` · Storyboard & Copy Lock (Cost: `$0`):** Render crisp static stills (`S01`–`S12` keyframe boards) directly from Remotion first; review every model selector line, file pill, rule string, and center-safe `9:16` boundary visually.
2. **`G2` · Backdrop Plate QC (`P1`, `P2` only):** Inspect generated clips against `§2` negative criteria—reject immediately if any text glyph, hard shape, flicker, or bright edge appears.
3. **`G3` · Kinetic Pacing & Audio Sync:** Verify `0.4s` typing bursts, `4f` card staggers, smooth camera easing (`[0.16, 1, 0.3, 1]`), and frame-accurate foley hits (`±1 frame`) across desktop (`1920×1080` / `1440px` player) and mobile (`1080×1920` `9:16` center crop / `390px` viewport).
4. **`G4` · Master Export Checklist:** Export captioned master (`16:9`), textless/backdrop-only archive, and `24s` Selected Work loop cut for `HomePage` (`selected_work.json`).
