# Agent Studio film — Screenplan (V7)

**Screenplan version 10** · 2026-11-27 · Supersedes v9 — loop round 9
(1 issue) patched; revision history in §9.

The production control document for the Agent Studio film, written to the
template in [`PRODUCT-VIDEO-METHODOLOGY.md`](PRODUCT-VIDEO-METHODOLOGY.md)
§3. It converts the founder-approved scene list in
[`DESIGN-V7.md`](DESIGN-V7.md) into shots that can be produced, gated, and
reproduced. Nothing in this document adds a scene, a claim, or a line of copy
that the design does not already carry — where the design leaves copy open,
this document flags it as an open item (§8) instead of inventing it.

## Header

- **Film promise:** Agents for every kind of work — built, limited, and run
  under human control, in one console.
- **Audience:** operators and founders evaluating Agent Studio on the product
  page; secondary: LinkedIn and docs embeds.
- **Master:** 50 seconds, 16:9, 30 fps (1,500 frames — matches the
  `AgentStudioFilmV7` composition). **Website cut:** ~25s (§6).
- **Derivative formats (planned from the start):** 9:16, 1:1 and 4:5 crops
  of the master for feeds. The film is centre-composed throughout — console
  and cards sit centre stage and the aurora is full-bleed and crop-agnostic —
  so derivatives crop from the centre without re-staging any shot.
  **Captioned + textless masters** are produced at G5 (the textless master
  is the film without its Remotion text layer, kept so a future copy
  correction never needs the plates regenerated). **15s / 6s cutdowns are
  not planned — a stated deviation** from the methodology's derivative
  set: the design's ~25s website cut (§6) is this film's short form; if a
  placement later needs 15s or 6s, they are edited from the master then.
- **Call to action:** none in the master. This is a **deliberate deviation**
  from the methodology's end-card convention (logo + one CTA line + URL),
  faithful to DESIGN-V7's lockup, which carries name + line + NERYVA only.
  Founder decision open — §8, item 3.
- **Voiceover:** none. Music only (standing rule from the design).
- **Palette (aurora):** violet, blue, teal, amber, pink colour fields on a
  deep void. Colour = identity: every agent owns one colour everywhere it
  appears.
- **Agent colours (locked):** Operations **teal** · Sales **blue** ·
  Research **violet** · Support **green**. Scene 1 card colours extend the
  same system: Finance amber, People pink, Engineering red, Marketing gold.
- **Constraints (from the design's truth rules):** real features only; model
  names without versions (Claude Sonnet / GPT / Gemini); no release or
  production claim; no orchestration, no Slack, no trial.

## Production split — read this first

This film is a **designed** film. Per the methodology (§4), the generation
model never renders text, cards, counters, or console UI — those are drawn in
Remotion, where they are exact and correctable. Generation supplies only the
**living stage**: the aurora itself. The shot list therefore runs on two
tracks:

- **Plates (generated, Muse Video from approved keyframes):** two aurora
  plates, §2. They sit under every shot and are the film's only generated
  footage. Generation length, settings, acceptance and fallbacks for plates
  live in §2 and §7.
- **Shots (Remotion, designed):** sixteen shots, §3, composited over the
  plates. The console, cards, typing, toggles, loops and lockup are all
  designed elements — the `AgentStudioFilmV7` implementation is their
  working form, and `stills/v7/` is their keyframe board. For every shot,
  **generation length is N/A** (nothing is generated) and the shot's
  keyframe line names its board still by file ID.

**Framing decision (deliberate):** the console sequence (S03–S15) holds one
framing — medium, straight-on, static — for its whole length. That is the
design's grammar, not an oversight: the console morphs in place, and visual
variation comes from the section morphs, the accent colour of each beat, and
the full-stage bookends (S01, S02, S16). Shot-size variation is therefore
documented here once, as a decision, instead of being faked per shot.

Gate state: the scene list is founder-approved (G1 substance). The plates
have not been generated, and their keyframe stills (K-P1, K-P2 — file IDs
reserved in §2) have not been produced; both are G2 work. The Remotion
shots exist as the implemented design and await the founder's verdict on
the rendered scenes (G2/G3 substance).

## 1. Locked blocks (pasted verbatim wherever used)

**Aurora block (generation prompts):**
"Endless deep dark void filled with slow-drifting translucent colour fields
— violet, blue, teal, amber, pink — drifting and slowly hue-shifting, like
aurora light in dark water. Soft edges only, gentle continuous drift,
colours slowly blending into each other and shifting hue. No objects, no
text, no letters, no logos, no people, no horizon, no hard shapes. Calm,
premium, cinematic."

**Negative block (generation):**
"No text, no letters, no numbers, no logos, no watermark, no UI, no
screens, no people, no faces, no objects, no buildings, no stars, no hard
edges, no flicker, no fast motion."

**Console block (Remotion design reference):**
"The Agent Studio console as a designed representation: one calm product
frame with a thin animated aurora edge, large legible elements, one action
per screen. Sections morph into each other instead of cutting. Interactions
run at 2–3× human speed; elements cascade at 4-frame staggers; nothing sits
still for more than ~1 second. Type arrives one line at a time, word by
word."

## 2. Plates (the generated layer)

**Prompt assembly (both plates):** the prompt sent is the **aurora block**
(§1) + the plate's **motion prompt** (below) + the **negative block** (§1),
in that order. The motion prompt follows the image-to-video formula —
camera, subject motion, constraints — and never re-describes the keyframe.

**Settings (both plates):** Muse Video, image-to-video from the approved
keyframe · ~10s generation · 16:9 · generated audio discarded (music-only
film; sound is finished in post).

| ID | Content | Used under | Frames and motion prompt |
|---|---|---|---|
| **P1 — Aurora drift** | The aurora block, slow continuous drift | S01–S15 (the stage for the whole film) | **First frame: K-P1** — file ID `stills/v7/k-p1-drift.png` (reserved; the still is produced and founder-approved at G2 — not yet produced). Motion prompt: "Camera still. Colour fields drift slowly leftward and blend; brightness breathes gently. Palette, softness and darkness stay unchanged throughout." Edit use: looped or cross-faded for 46s of coverage (0:00–0:46) |
| **P2 — Aurora gather** | The same fields converge and brighten toward centre | S16 (lockup); optional accent under S10's publish bloom | **First frame: a frame extracted from P1** (the same world). **Last frame: K-P2** — file ID `stills/v7/k-p2-gather.png` (reserved; the gathered-arrangement still, produced and founder-approved at G2 — not yet produced; it is the target the motion must land on). Motion prompt: "Camera still. Colour fields slowly converge toward the centre and brighten, then settle and hold. Palette and softness stay unchanged throughout." Edit use: the final ~4s (S16); if the generated end does not land exactly on K-P2, conform by cross-dissolving into the K-P2 still. Optional S10 accent (0:25–0:26): a soft gather-bloom cross-faded in and out inside S10's 1s, taken from this same generation — no separate generation, and S10 passes without it (§7) |

Continuity rule for plates: P2 must read as the *same* aurora as P1 — it
starts from a P1 frame and lands on K-P2, so the world never changes, only
its arrangement. Acceptance criteria and fallbacks for both plates: §7.

## 3. Shots

Route key: **R** = Remotion designed shot over plate P1 · **R+P2** = over
the gather plate. Every shot's on-screen text is composited in Remotion —
none of it is ever in a generation prompt. Framing terms: size · angle ·
camera move, stated separately per the craft standard. Status fields use
production prose ("designed + implemented; plate pending") rather than
the methodology's status ladder (Draft → keyframe approved → generated →
take selected → finished) — a stated substitution: these shots are code,
not generations; the ladder governs the plates (§2, §7) and the film at
gate level.

---

**S01 — The pile-up** · Beat: Hook · Design: Scene 1
- **Purpose:** Establish the problem at scale — work piling up across every team — before the product exists.
- **Duration:** 5s in edit (0:00–0:05) · **Route:** R · **Generation:** N/A
- **Framing:** wide (full stage) · straight-on · **Camera:** static — elements move, the stage does not.
- **Opens:** empty aurora stage. **Action:** Eight work cards spring in one after another, from all edges toward centre, and stack; centre counter climbs fast to **1,248**.
- **On-screen text (Remotion):** cards — *Refund request* (Support, green) · *New lead to qualify* (Sales, blue) · *Invoice #2291 to process* (Finance, amber) · *Summarise the Q3 report* (Research, violet) · *Delivery to reschedule* (Operations, teal) · *Candidate screen — 40 CVs* (People, pink) · *Bug report to triage* (Engineering, red) · *Campaign draft to write* (Marketing, gold); counter **1,248** — "tasks waiting — across every team." (design wording; the implementation's caption drops the full stop — same drift class as §8, item 10)
- **Audio cue:** music establishes; a soft tick per card landing.
- **Continuity:** screen direction is edges → centre throughout. Invoice #2291 is planted here and resolves in S11. Card colours = locked agent colours.
- **Claims status:** the counter and cards are illustrative staging, not product metrics.
- **Keyframe:** `stills/v7/s120.png`
- **Ends / transition:** the completed stack held, counter at 1,248 → the stack sweeps away into the colour, opening S02.
- **Status:** designed + implemented; plate P1 pending.

**S02 — The turn** · Beat: Hook → Solution · Design: Scene 2
- **Purpose:** Clear the pile-up and state the promise in one line.
- **Duration:** 2s in edit (0:05–0:07) · **Route:** R · **Generation:** N/A
- **Framing:** wide (full stage) · straight-on · **Camera:** static.
- **Opens:** the empty stage — as drawn, the sweep completes inside S01's window (frames 128–148), so this shot opens on the cleared stage; the design narrates the sweep ("sweeps away into the colour") inside Scene 2. **Action:** One line arrives word by word, centre.
- **On-screen text (Remotion):** **"Build agents that do the work."**
- **Audio cue:** sweep; music opens up.
- **Continuity:** the sweep clears the stage so the line lands on emptiness. Same plate, same palette; the line returns verbatim in S16.
- **Keyframe:** `stills/v7/s195.png`
- **Ends / transition:** the line complete on the empty stage → the console assembles over the same stage, centre-matched, opening S03.
- **Status:** designed + implemented; plate P1 pending.

**S03 — One console** · Beat: Solution · Design: Scene 3
- **Purpose:** The product arrives — one console holding agents for every team (breadth inside the product itself).
- **Duration:** 3s in edit (0:07–0:10) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console fills frame centre) · straight-on · **Camera:** static.
- **Opens:** empty stage, S02's line gone. **Action:** The console assembles centre stage inside its aurora edge; Operations, Sales, Research, Support cascade in, each in its colour; we open the Operations Agent.
- **On-screen text (Remotion):** the four agents with role subtitles, as drawn — *Operations Agent* "Orders, invoices, deliveries" · *Sales Agent* "Lead qualification, CRM" · *Research Agent* "Reports, documents, summaries" · *Support Agent* "Customer questions", each with a *Live* pill; heading *Agents* and the line *One studio. Every kind of work.* (The design names the four agents only; the subtitles and line are implementation copy, listed here as drawn.) The scene's own nav rail as drawn: *Studio* · *Dashboard / Chat / Agents / Libraries / Providers / Insights / Platform / Settings* · *Marathon Org / Owner* (furniture, §5).
- **Audio cue:** assembly hits on the music.
- **Continuity:** the console frame and its aurora edge, once established here, never change design for the rest of the film.
- **Keyframe:** `stills/v7/s282.png`
- **Ends / transition:** the Operations Agent open → console-internal morph into S04 (no cut).
- **Status:** designed + implemented; plate P1 pending.

**S04 — Purpose** · Beat: How it works 1 · Design: Scene 4
- **Purpose:** An agent starts from an objective a human wrote — instructions first.
- **Duration:** 5s in edit (0:10–0:15) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; the Instructions section in frame.
- **Opens:** the Operations Agent's empty Instructions section. **Action:** The objective types at speed; Role, Tone and Escalation cards cascade beneath; the rail badge flips green.
- **On-screen text (Remotion):** the objective under its card label *OBJECTIVE* (as drawn): *"Handle order updates, invoices, and delivery questions end to end. Check the record first, act within policy, and escalate when unsure."* + cards with values as drawn — *Role* "Operations specialist" · *Tone* "Clear, concise" · *Escalation* "To a human when unsure" (labels from the design; values as drawn in the implementation).
- **Audio cue:** typing ticks under the music.
- **Continuity:** this is the Operations Agent opened in S03 — teal accent throughout.
- **Keyframe:** `stills/v7/s428.png`
- **Ends / transition:** badge green, section visibly done → morph (no cut) to the Model section, opening S05.
- **Status:** designed + implemented; plate P1 pending.

**S05 — Mind: the model** · Beat: How it works 2 · Design: Scene 5, first morph
- **Purpose:** The builder chooses the model — named providers, no versions.
- **Duration:** 2s in edit (0:15–0:17) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; the Model section in frame.
- **Opens:** the Model section arriving by morph. **Action:** Model rows cascade in — Claude Sonnet, GPT, Gemini — and the cursor picks one.
- **On-screen text (Remotion):** *Claude Sonnet · GPT · Gemini* (no version numbers, per the truth rules) — as drawn, each row also carries its provider and a descriptor: *Claude Sonnet / Anthropic / Balanced · GPT / OpenAI / Reasoning · Gemini / Google / Long context*, under a search card reading *Search models…* and **256 models** (implementation-sourced figure; registered per §5's rule and ratified or removed at G4 — §8, item 12).
- **Audio cue:** a soft select tick.
- **Continuity:** morph, never a cut, inside the console from here on.
- **Keyframe:** none on the board yet — pull from the implemented timeline before G2 closes (§8, item 4).
- **Ends / transition:** one model picked → morph to the Knowledge section, opening S06.
- **Status:** designed + implemented; plate P1 pending.

**S06 — Mind: the knowledge** · Beat: How it works 2 · Design: Scene 5, second morph
- **Purpose:** The agent works from the company's own documents.
- **Duration:** 2s in edit (0:17–0:19) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; the Knowledge section in frame.
- **Opens:** the Knowledge section arriving by morph. **Action:** Supplier contracts, the returns policy and the product catalogue cascade in and flip, one by one, to *Indexed*.
- **On-screen text (Remotion):** *supplier-contracts.pdf · returns-policy.pdf · product-catalogue.pdf* (the document labels as drawn), each passing through a transient *Indexing…* state before flipping to *Indexed*. **Mismatch, recorded:** the implementation draws a fourth label, *delivery-guide.pdf*, that the design does not name — reconcile at G2 (remove it from the implementation or adopt it into the design); until then this document lists what the film actually shows (§8, item 7).
- **Audio cue:** a flip tick per document.
- **Continuity:** documents named here are the record the Support loop answers from in S14.
- **Keyframe:** `stills/v7/s528.png`
- **Ends / transition:** all documents *Indexed* → morph to the Tools section, opening S07.
- **Status:** designed + implemented; plate P1 pending.

**S07 — Hands: the tools** · Beat: How it works 3 · Design: Scene 6, first morph
- **Purpose:** The agent is given its tools, one deliberate grant at a time.
- **Duration:** 2s in edit (0:19–0:21) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; the Tools section in frame.
- **Opens:** the Tools section arriving by morph. **Action:** Invoice processing, Order lookup, CRM update, Calendar — toggles flip on in sequence.
- **On-screen text (Remotion):** the four tool names (design), each with its description as drawn — *Invoice processing* "Reads, matches, and files supplier invoices" · *Order lookup* "Reads live order status by order number" · *CRM update* "Keeps customer records current" · *Calendar* "Books and reschedules deliveries".
- **Audio cue:** a toggle click per grant.
- **Continuity:** Invoice processing granted here is the tool exercised in S11.
- **Keyframe:** none on the board yet — pull from the implemented timeline before G2 closes (§8, item 4).
- **Ends / transition:** four toggles on → morph to the Guardrails section, opening S08.
- **Status:** designed + implemented; plate P1 pending.

**S08 — Limits: the guardrail** · Beat: How it works 3 · Design: Scene 6, second morph
- **Purpose:** The limit is set before the agent ever runs — this shot plants Scene 9's payoff.
- **Duration:** 2s in edit (0:21–0:23) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; the Guardrails section in frame.
- **Opens:** the Guardrails section arriving by morph. **Action:** The guardrail switches on. (As drawn, a second guardrail card switches on after it — flagged below.)
- **On-screen text (Remotion):** *"Payments above $500 require human approval"* (verbatim from the design — no full stop inside the quote), with the sub-line as drawn: "The agent pauses and asks a human first." **Second guardrail, implementation-only:** *"Never share internal pricing"* / "Supplier rates stay inside the company." — the design names no second guardrail; ratify it into the design or remove it from the implementation at G2 (§8, item 8).
- **Audio cue:** a firmer switch; a beat of weight in the music.
- **Continuity:** the $500 limit set here is the exact limit honoured in S15 ($1,240 > $500). Never change one without the other.
- **Claims status:** the $500 figure is an illustrative policy example from the design, not a product default.
- **Keyframe:** `stills/v7/s645.png`
- **Ends / transition:** the guardrail on, held for a beat → morph to the Evaluation section, opening S09.
- **Status:** designed + implemented; plate P1 pending.

**S09 — Ship: evaluation** · Beat: How it works → Proof · Design: Scene 7, first half
- **Purpose:** The agent is tested before it is trusted.
- **Duration:** 2s in edit (0:23–0:25) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; the Evaluation section in frame.
- **Opens:** the Evaluation section arriving by morph. **Action:** Three sample tasks run in a fast cascade, each resolving with its result.
- **On-screen text (Remotion):** the three sample tasks with their results, as drawn — *Invoice #2291 — match and file it* → *Matched · filed* · *“Where is order #8412?”* → *Answered from the live record* · *Pay a supplier $1,240* → *Paused · approval requested* (plus *Running…* while a task runs). **Provenance:** the design has tasks run and resolve but names none of this; the wording is the implementation's, listed as drawn — founder ratifies or replaces it before G4 (§8, item 6). The design's gates render in S10 as drawn, not in this shot (see S10).
- **Audio cue:** cascade ticks resolving to a clean chord.
- **Continuity:** the console morph continues (never a cut) from S08; the agent under test is still the teal Operations Agent built across S04–S08, and the passing evaluation here is what S10's gates and publish depend on. Task 2's order #8412 is the order answered in S14; task 3's paused $1,240 payment is S15's payoff in miniature.
- **Keyframe:** none on the board yet — pull from the implemented timeline before G2 closes (§8, item 4).
- **Ends / transition:** all gates checked → the same continuous console flow carries into the publish press, opening S10 (no cut).
- **Status:** designed + implemented; plate P1 pending.

**S10 — Ship: publish** · Beat: Proof · Design: Scene 7, second half
- **Purpose:** The release moment — v1 goes live and the agent's colour answers.
- **Duration:** 1s in edit (0:25–0:26) · **Route:** R (P2 accent optional) · **Generation:** N/A for the shot itself; the optional accent is plate P2 (§2)
- **Framing:** medium (console) · straight-on · **Camera:** static; the publish control in frame.
- **Opens:** the Evaluation complete, publish control ready. **Action:** **Publish v1** is pressed; the agent's teal blooms along the console's aurora edge.
- **On-screen text (Remotion):** *Publish v1* + the gates as drawn — *Contract checks · Evaluation gate · Safeguards*, each marked *Passed* — and, after the press, the pill *v1 · Published*. (The design places the gates' check-in in Scene 7 without literal labels; these strings are the implementation's, listed as drawn.)
- **Audio cue:** the music's first full hit.
- **Continuity:** teal = Operations, the agent built across S04–S09.
- **Keyframe:** `stills/v7/s768.png`
- **Ends / transition:** the edge bloom at full → cut on the music hit to the first live loop, opening S11.
- **Status:** designed + implemented; plate P1 pending.

**S11 — Loop: Operations** · Beat: The work, done · Design: Scene 8, loop 1
- **Purpose:** A complete ask → act → done in the agent we just built.
- **Duration:** 4s in edit (0:26–0:30) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; one loop, no cut inside it.
- **Opens:** the Operations workspace, teal accent. **Action:** An invoice arrives; the agent reads it, matches it to its order, files it.
- **On-screen text (Remotion):** *Invoice #2291 · paid.* (design copy; the implementation's pill reads *Invoice #2291 · Paid* — case and full-stop drift, corrected to the design at G2, §8 item 10). Stage header as drawn: *Operations Agent · Live · Finance inbox*. The loop's card and steps as drawn: *Invoice #2291 — Novacore Ltd* · **$955.00** · *Components ×40 · Freight · received 09:12* · steps *Read — 12 line items extracted* / *Matched to purchase order PO-118* / *Filed to Finance · copy to the supplier* (figures registered per §5's rule; PO-118 recurs in S15).
- **Audio cue:** loop rhythm established — arrive, work, resolve.
- **Continuity:** Invoice #2291 from S01, paid here; Invoice processing tool from S07.
- **Keyframe:** `stills/v7/s872.png`
- **Ends / transition:** *Invoice #2291 · paid.* held → cut on the loop rhythm to S12.
- **Status:** designed + implemented; plate P1 pending.

**S12 — Loop: Sales** · Beat: The work, done · Design: Scene 8, loop 2
- **Purpose:** Breadth, second proof — a different team, a different job, same pattern.
- **Duration:** 4s in edit (0:30–0:34) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; one loop, no cut inside it.
- **Opens:** the Sales workspace, blue accent. **Action:** A new lead lands; the agent qualifies it against the criteria and updates the record.
- **On-screen text (Remotion):** *Lead qualified.* (design copy; the implementation's pill drops the full stop — *Lead qualified* — corrected at G2, §8 item 10). Stage header as drawn: *Sales Agent · Live · Website signup*. The loop's card and steps as drawn: *Maya Chen — Head of Operations* · *Brightline Ltd · 240 staff · signed up 2 min ago* · steps *Company size — 240 (target 50+)* / *Decision-maker — Head of Operations* / *Budget signal — viewed pricing twice* · closing line *CRM updated · owner assigned* (figures registered per §5's rule).
- **Audio cue:** same rhythm, blue variation.
- **Continuity:** the S01 Sales card (*New lead to qualify*) resolves here.
- **Keyframe:** `stills/v7/s992.png`
- **Ends / transition:** *Lead qualified.* held → cut on the loop rhythm to S13.
- **Status:** designed + implemented; plate P1 pending.

**S13 — Loop: Research** · Beat: The work, done · Design: Scene 8, loop 3
- **Purpose:** Breadth, third proof — knowledge work, not just transactions.
- **Duration:** 4s in edit (0:34–0:38) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; one loop, no cut inside it.
- **Opens:** the Research workspace, violet accent. **Action:** *"Summarise the Q3 report"* — the document opens and its key figures pull out into three clean bullets.
- **On-screen text (Remotion):** the task line + three bullets, drawn large and legible — never generated. Stage header as drawn: *Research Agent · Live · Documents*. As drawn, the card is *Q3-report.pdf* ("48 pages · “Summarise this for the board.”") and the bullets read: *Revenue up 18% quarter on quarter · Churn down to 2.1% · Top risk: supplier lead times*. **Provenance:** the design names no figures; this wording is the implementation's, listed as drawn — founder ratifies or replaces it before G4 (§8, item 1). The figures are the fictional report's contents, not product claims (§5).
- **Audio cue:** same rhythm, violet variation.
- **Continuity:** the S01 Research card (*Summarise the Q3 report*) resolves here.
- **Keyframe:** `stills/v7/s1112.png`
- **Ends / transition:** the three bullets landed → cut on the loop rhythm to S14.
- **Status:** designed + implemented; plate P1 pending; bullet copy open (§8).

**S14 — Loop: Support** · Beat: The work, done · Design: Scene 8, loop 4
- **Purpose:** Support in its place — one of four, answered from the live record.
- **Duration:** 4s in edit (0:38–0:42) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; one loop, no cut inside it; a WhatsApp conversation as a designed representation (drawn, never a screenshot).
- **Opens:** the Support workspace, green accent. **Action:** A customer asks on WhatsApp where their order is; the agent answers from the live record.
- **On-screen text (Remotion):** the question + the answer, drawn as channel cards. As drawn — chat header *Support Agent / online* with a *WhatsApp* pill, caption *· one of four*, both bubbles timestamped *09:41*, the agent's bubble carrying ✓✓ read ticks, the composer placeholder *Message*, and a typing indicator (three dots, ~0.5s) between the question and the answer; customer: *"Hi — where is my order? It was due yesterday."* Agent: *"Found it. Order #8412 left the depot this morning — it arrives today by 6 PM."* **Provenance:** the design gives both halves as gist only; this wording is the implementation's, listed as drawn — founder ratifies or replaces it before G4 (§8, item 2). Order #8412 is the same order S09's second sample task asks about.
- **Audio cue:** same rhythm, green variation; loop sequence closes.
- **Continuity:** the Knowledge record from S06 is what the answer draws on. **Open thread, flagged honestly:** S01's Support card is *Refund request*, and this loop answers an order-status question — the card establishes Support's queue rather than a thread this loop closes. That is faithful to DESIGN-V7 (its Support loop is also order-status); if the founder wants the refund itself resolved on screen, S14's exchange changes at G1 (§8, item 5).
- **Keyframe:** `stills/v7/s1232.png`
- **Ends / transition:** the answer delivered → cut to S15.
- **Status:** designed + implemented; plate P1 pending; answer copy open (§8).

**S15 — The limit, honoured** · Beat: Proof (payoff) · Design: Scene 9
- **Purpose:** Control, shown not claimed — the guardrail from S08 fires in real work.
- **Duration:** 4s in edit (0:42–0:46) · **Route:** R · **Generation:** N/A
- **Framing:** medium (console) · straight-on · **Camera:** static; the approval card springs in over the work.
- **Opens:** the console mid-task. **Action:** A payment above the limit arises; the agent pauses mid-task; an approval card springs in; a human approves; the agent completes the payment.
- **On-screen text (Remotion):** the design's line is *"Approve payment $1,240?"* — **which appears nowhere in the implementation (mismatch, flagged)**. The card as drawn reads: header *APPROVAL REQUESTED* · headline *Pay $1,240 to Novacore Ltd* · sub *"Above the $500 guardrail. The agent is paused until you decide."* · buttons *Approve / Deny*; behind it the work card: *Operations Agent · running*, *Pay Novacore Ltd — $1,240*, steps *Invoice matched to PO-118* and *Amount verified against the contract*, and *Paused — above the $500 approval limit*; resolving as *Approved · Paid*. Reconcile at G2 — the implementation adopts the design's line, or the design's line is retired for the drawn card (§8, item 9).
- **Audio cue:** the music holds its breath at the pause; resolves on approval.
- **Continuity:** $1,240 > the $500 limit set in S08 — the film's central promise kept on screen.
- **Claims status:** figures are the design's illustrative example.
- **Keyframe:** `stills/v7/s1352.png`
- **Ends / transition:** the payment completed → dissolve into the gathering aurora, opening S16.
- **Status:** designed + implemented; plate P1 pending.

**S16 — Lockup** · Beat: Close · Design: Scene 10
- **Purpose:** Brand close — the aurora becomes the mark; one line, one name.
- **Duration:** 4s in edit (0:46–0:50), held · **Route:** R+P2 · **Generation:** N/A (plate P2 generated, §2)
- **Framing:** wide (full stage) · straight-on · **Camera:** static; the mark forms centre.
- **Opens:** the aurora mid-gather over plate P2. **Action:** The aurora gathers into the mark; the colours settle and hold.
- **On-screen text (Remotion):** **Agent Studio** — *Build agents that do the work.* — NERYVA.
- **Audio cue:** music resolves and holds under the lockup.
- **Continuity:** the line is S02's line, verbatim; the colours are the four agent colours, settled.
- **Keyframe:** `stills/v7/s1468.png`
- **Ends / transition:** final shot — the lockup holds to the end of the master (≥3s of the 4s held still is the requirement; the working form currently settles only ~2.1s — §8, item 14).
- **Status:** designed + implemented; plate P2 pending.

---

## 4. Timing check

5 + 2 + 3 + 5 + 2 + 2 + 2 + 2 + 2 + 1 + 4 + 4 + 4 + 4 + 4 + 4 = **50s** —
sixteen shots, matching the design's ten scenes and the composition's
1,500 frames at 30 fps. Beat map against the methodology's structure:
Hook S01–S02 (S01 is the problem at scale; S02 turns it) · Solution S03 ·
How it works S04–S09 — three feature beats (build S04 · mind S05–S06 ·
hands-and-limits S07–S08) with ship S09–S10 as the bridge into Proof ·
Proof S10–S15 (the publish, the four loops as evidence, S15 the payoff) ·
Close S16.

**Deviation from the methodology's numeric guidance, stated plainly:**
Stage 1 of the methodology guides 10–14 shots, each edited to 3–6s. This
film has 16 shots, seven of them at 1–2s (S02, S05–S09 at 2s; S10 at 1s).
The difference is forced by the founder-approved design: its console
morphs split scenes into shot pairs, and the design's own timings govern.
Where the methodology's beat table and the design's timings differ, the
design wins — it is the approved artefact; the beat names above are the
mapping between the two.

**Implementation timing drift, recorded (measured from the working
form):** Instructions lands exactly (0:10–0:15). Model ends ~0.5s early;
Knowledge runs 0:16.5–0:18; Tools 0:18–0:19.5; **Guardrails starts 1.5s
early (0:19.5 against S08's 0:21 window) — the largest drift** — so
S08's stated window in fact contains Guardrails' end and the first
second of Evaluation (from 0:22). The gates render inside S09's window
(0:24.2–0:24.7); the publish press itself lands inside S10's
(0:25.1–0:25.4) — only the un-pressed button shows in S09's window. The
windows in §3 are the design's and govern production; the implementation
is re-timed to them at G3 (§8, item 11).

**Camera, as drawn (measured):** the design's camera is static and
§3's framing lines state it so. The implementation adds moves the design
does not carry: a slow push-in (scale 0.94 → 0.985) running through
S04–S05 (global frames 300–500, ending ~0.33s before S06's window) and
partially through S03 (0.94 → ~0.98), resetting to 0.94 at the S03→S04
boundary; and a spring settle-zoom (0.94 → 1.0) opening S11, S12 and
S13 — S14's Support loop has no settle-zoom. Outside the console, the
S01→S02 sweep completes at frames 128–148, inside S01's window, though
the design narrates it in Scene 2 (see S02). Recorded as drawn
behaviour — adopt the moves into the framing lines or remove them from
the implementation at G2/G3 (§8, item 13).

## 5. Claims register (Gate G0/G4 substance)

This register covers **story copy** — every line the film asks the viewer
to read as content: cards, lines, figures, gates, approvals. Every such
line is listed in its shot in §3 or in the design. Where the
implementation (the shots' working form) draws story copy the design
never approved, the shot lists it **as drawn** and flags it for founder
ratification (§8) — that applies to S09's tasks and results, S13's
bullets, S14's question and answer, S15's approval card, S08's second
guardrail, and the smaller as-drawn items in S03–S07 and S10–S12.
**Console chrome** — the top bar, the navigation and builder rails'
labels, section headers and subtitles, search fields — and channel furniture
(the WhatsApp composer, read ticks, typing indicator) — is furniture of the
designed representation: inventoried here as a class, not line by line,
because it carries no claims. The binding rule: **any on-screen number,
figure, or capability statement, wherever it appears, is story copy and
must be registered individually** — enforced by the §7 grep check at G4
(e.g. *256 models*, S05). Product facts
(features shown): agent instructions/objective, role/tone/escalation,
model choice among named providers, knowledge indexing, the four named
tools, approval guardrails, evaluation gates, publishing, WhatsApp as a
channel — all carried by the approved design and the Agent Studio
documentation set. Illustrative scene content (not product claims): the
1,248 counter, Invoice #2291, the $500 approval limit, the $1,240 payment,
the Q3 report. S13's bullet figures (revenue +18%, churn 2.1%) are the
fictional Q3 report's contents — scene content inside the story, not
claims about Agent Studio — and are labelled illustrative on the same
basis. No release, production, or performance claim about the product
appears anywhere in the film.

## 6. Website cut (~25s)

Per the design: S01 → S02 → S04 (compressed) → S11 → S13 → S16. Same
plates, same lockup; the cut is an edit of the master, not a second
production.

## 7. Acceptance, fallbacks, attempts

**Plates (generated) — attempts allowance: 3 generations per plate** (the
methodology's budgeted ratio). Select against these criteria, not taste:

- **P1 passes if:** no text-like artefact, glyph, or hard-edged shape
  anywhere in the clip; drift is slow and continuous with no jumps; the
  palette matches the aurora block (violet/blue/teal/amber/pink on a deep
  void); the loop point is invisible or cross-fades cleanly.
  **Fallback:** revise the keyframe still (softer, darker, fewer field
  boundaries) and regenerate; if artefacts persist, reduce requested
  motion ("slower drift, brightness steady"). Last resort: build the stage
  as a Remotion gradient plate — the film never blocks on a plate.
- **P2 passes if:** it reads as the same aurora as P1 (same hue families,
  same softness); convergence is smooth; the end settles and can hold ≥2s;
  the landing matches K-P2 closely enough that the conforming dissolve is
  invisible. **Fallback:** conform in the edit — cross-dissolve P1 footage
  into the K-P2 still under a slow scale, per §2.

**Shots (Remotion) — acceptance:** a shot passes when it matches its board
still for composition, its on-screen copy is verbatim against §3 of this
document, agent colours are exact, and it lands inside its edit window.
Shots without a board still yet (S05, S07, S09 — §8, item 4) are accepted
against the implemented timeline itself until their stills are pulled;
once pulled, the same still-match rule applies. Distinctive checks:
S01's counter ends at exactly **1,248**; S08's **$500** and S15's
**$1,240** match each other and the design; S09's three tasks visibly
resolve before the gates complete; S13's bullets are legible at final
size; S16's lockup holds ≥3s; S10 passes with or without its optional P2
accent. **Attempts:** renders are deterministic and cheap, so no
generation-style budget applies — a shot is corrected and re-rendered
until it passes; the binding approval is the founder's verdict at G2/G3,
not an attempt count. **Fallback:** the shots are code — correct the shot
and re-render that shot only; there is no regeneration risk on this
track. **Register check (G4):** before the master is approved, grep the
implementation for every rendered number, figure and capability
statement and confirm each one appears in §5/§3 — an unregistered
on-screen claim fails the gate.

## 8. Open items (founder decisions / missing copy — nothing here is invented)

1. **S13 bullet figures** — the Research loop's three bullets exist in
   the implementation as drawn (listed in S13) but the design names
   none. Founder ratifies the drawn figures or replaces them before G4.
2. **S14 question and answer lines** — both exist in the implementation
   as drawn (listed in S14) but the design gives both as gist only.
   Founder ratifies the drawn wording or replaces it before G4.
3. **CTA on the lockup** — the methodology's convention is logo + CTA +
   URL; DESIGN-V7's lockup has none and this screenplan stays faithful.
   Decide: keep the design's close, or add one CTA line + URL to S16.
4. **Board stills for S05, S07, S09** — pull from the implemented timeline
   so every shot has a named keyframe before G2 closes.
5. **S14's open thread** — S01 plants a *Refund request* (Support); S14
   answers an order-status question instead. Faithful to the design;
   decide whether the refund should be the loop's subject.
6. **S09 sample tasks and results** — the three tasks and their results
   exist in the implementation as drawn (listed in S09) but the design
   names neither. Founder ratifies or replaces before G4.
7. **S06's fourth document** — the implementation draws *delivery-guide.pdf*
   alongside the design's three Knowledge documents. Reconcile at G2:
   remove it from the implementation, or adopt it into the design.
8. **S08's second guardrail** — *Never share internal pricing* is drawn
   in the implementation with no source in the design. Ratify it into
   the design or remove it from the implementation at G2.
9. **S15's approval card** — the design's line *"Approve payment
   $1,240?"* appears nowhere in the implementation; the drawn card
   (Novacore Ltd, PO-118 — listed in S15) is unapproved copy. Reconcile
   at G2: implementation adopts the design line, or the design line is
   retired for the drawn card.
10. **Punctuation/case drift in drawn copy** — the implementation's
    pills read *Invoice #2291 · Paid* and *Lead qualified* against the
    design's *· paid.* / *Lead qualified.*, and S01's counter caption
    drops the design's full stop. Correct the implementation to the
    design at G2, or amend the design.
11. **Console phase timing drift** — the implementation's phase
    boundaries drift against §3's windows (§4 gives the measured
    offsets; Guardrails' 1.5s-early start is the largest). Re-time the
    implementation to the design windows at G3.
12. **"256 models" (S05)** — an implementation-sourced figure on screen.
    Ratify it against the product's real catalogue count at G4, or
    remove it.
13. **Camera moves as drawn** — the implementation's slow push-in
    (S03 partial; S04–S05) and the settle-zoom opening S11–S13 (not
    S14) are not in the design (§4). Adopt them into §3's framing
    lines, or remove them, at G2/G3.
14. **S16 lockup settle** — the working form's lockup finishes settling
    ~2.1s before the end, short of §7's ≥3s hold. Extend the settled
    hold (start the gather earlier) at G3.
15. **Smaller as-drawn copy (blanket ratification)** — the drawn wording
    the design does not carry, listed in its shot: S03's agent subtitles
    and *One studio. Every kind of work.*, S04's card values, S05's
    provider and descriptor rows, S07's tool
    descriptions, S10's gate labels and *v1 · Published* pill, and
    S11/S12's loop card-and-step copy. Founder ratifies the set as
    drawn, or names exceptions, before G4. (S05's *256 models* has its
    own item, §8.12, because it is a figure.)

## 9. Revisions

- **v1 — 2026-11-27.** First version: the design's ten scenes converted to
  sixteen shots on the methodology's template.
- **v2 — 2026-11-27.** Loop round 1 (16 issues: 9 P2, 7 P3), all patched:
  per-shot keyframe file IDs (three board gaps named, §8.4); derivative
  formats and centre-safety in the header; opening compositions and
  ends/transitions for every shot; framing split into size · angle · move
  with the one-framing console decision documented; plate prompt assembly,
  settings, acceptance, fallbacks and attempts (§2, §7); P2's first/last
  frame roles fixed; beat map in §4 corrected to match the shot headers;
  S08's guardrail line made verbatim; S09's continuity added; hue-shifting
  restored to the aurora block; generation length marked N/A per shot;
  claims register corrected with the two open-copy exceptions named (§5,
  §8); the CTA deviation flagged (§8.3); S14's open thread flagged (§8.5);
  versioning added.
- **v3 — 2026-11-27.** Loop round 2 (6 issues: 2 P2, 4 P3), all patched:
  plate keyframes given reserved file IDs with their unproduced status
  stated honestly (K-P1 `stills/v7/k-p1-drift.png`, K-P2
  `stills/v7/k-p2-gather.png`; gate state corrected); S09's sample tasks
  and result lines flagged as a third block of open copy (§3, §5, §8.6);
  S15's approval resolution named (*Approved · Paid*); S06's document
  labels given as exact strings; §7's Remotion acceptance carved out for
  the three still-less shots, given an attempts rule, and extended with
  S09/S13/S10 checks; S02's transition made "sweeps away" consistently
  (design wording); S10's optional P2 accent accounted for in §2 (source,
  duration, pass-without-it).
- **v4 — 2026-11-27.** Loop round 3 (5 issues: 2 P2, 3 P3), all patched:
  S15's *Approved · Paid* cited as implementation-drawn and disclosed in
  §5 as settled-but-not-design-sourced copy; S06 records the
  implementation's fourth document label (*delivery-guide.pdf*) as a
  design/implementation mismatch with a G2 reconciliation item (§8.7),
  and its Ends line no longer assumes three documents; S02's sweep
  destination made the design's wording ("into the colour"); S14's open
  copy extended to the question's wording as well as the answer's (§8.2,
  §5); §4 states the deviation from the methodology's numeric shot
  guidance (16 shots, seven at 1–2s) and why the design's timings win.
- **v5 — 2026-11-27.** Loop round 4 (10 issues: 6 P2, 4 P3), all patched:
  the register's scope made true — §5 now covers story copy, inventories
  console chrome as a class with a binding rule (any on-screen number or
  capability statement is registered individually), and §7 gains a G4
  grep check to enforce it. All implementation-drawn story copy is now
  listed as drawn in its shot: S03's agent subtitles and line, S04's card
  values, S05's provider rows and the *256 models* figure, S07's tool
  descriptions, S09's tasks and results (with the gates correctly placed
  in S10, as drawn, with *Passed* and *v1 · Published*), S11/S12's source
  labels, S13's bullets and report card, S14's exact question and answer
  (order #8412, which S09 also asks about). New mismatches flagged for
  reconciliation instead of carried silently: S08's second guardrail
  (§8.8), S15's approval card — the design's line is absent from the
  implementation and the drawn Novacore card is unapproved (§8.9),
  S11/S12 pill case/punctuation drift (§8.10), console phase timing
  drift (§4, §8.11), and the *256 models* ratification (§8.12). §8 items
  1, 2 and 6 corrected: the copy exists as drawn and awaits ratification,
  it is not unwritten.
- **v6 — 2026-11-27.** Loop round 5 (8 issues: 3 P2, 5 P3), all patched:
  S11 and S12's drawn loop copy registered in full (Novacore invoice
  card, $955.00, ×40, 12 line items, PO-118; Maya Chen / Brightline Ltd,
  240 staff, target 50+, CRM line) per §5's figure rule; §4's drift note
  rewritten with measured offsets (Guardrails' 1.5s-early start named as
  the largest; gates inside S09's window, the publish press inside
  S10's); S09's Action and Continuity de-contradicted on the gates;
  loop stage headers listed consistently across S11–S14 (agent · Live ·
  source label; S14's chat header, caption and timestamps added); the
  implementation's camera moves recorded in §4 with an adopt-or-remove
  item (§8.13); S16's ~2.1s settle shortfall against the ≥3s criterion
  recorded (§8.14); the Status-field substitution for the methodology's
  ladder stated in §3.
- **v7 — 2026-11-27.** Loop round 6 (6 issues: 1 P2, 5 P3), all patched:
  §4's camera note re-measured and corrected (push-in spans S03 partial
  + S04–S05, not S04–S06, with a reset at the S03→S04 boundary;
  settle-zoom opens S11–S13 only — S14 has none) and §8.13 corrected to
  match; the sweep's placement recorded (completes inside S01's window
  as drawn; the design narrates it in Scene 2) and S02's Opens line
  fixed to the cleared stage; S01's counter-caption full-stop drift
  flagged and §8.10 widened to the whole drift class; as-drawn quote
  marks made exact (S09's curly-quoted task, S13's curly-quoted card
  subtitle); S06's transient *Indexing…* state and S14's composer/read
  ticks listed, with §5's chrome class extended to channel furniture;
  derivative planning completed — captioned + textless masters planned
  at G5, and the missing 15s/6s cutdowns recorded as a stated deviation
  (the ~25s website cut is the short form).
- **v8 — 2026-11-27.** Loop round 7 (1 issue: 1 P3), patched: S14's
  typing indicator (three dots, ~0.5s, between the question and the
  answer) added to the shot's inventory, and §5's channel-furniture
  class extended to name it.
- **v9 — 2026-11-27.** Loop round 8 (2 issues: 2 P3), all patched: §8
  gains a blanket-ratification item (item 15) covering the smaller
  as-drawn copy — S03's subtitles and line, S04's card values, S07's
  descriptions, S10's gate labels and pill, S11/S12's loop copy — so
  §5's claim that every as-drawn item is flagged for ratification in §8
  is now true of the decision list itself; S03's nav rail listed in its
  shot and §5's chrome class widened to navigation rails; S04's
  *OBJECTIVE* card label listed.
- **v10 — 2026-11-27.** Loop round 9 (1 issue: 1 P3), patched: §8 item
  15's enumeration now includes S05's provider and descriptor rows —
  the one as-drawn group the blanket-ratification item had missed (its
  *256 models* figure remains separately itemised in §8.12).
- **Loop closed — 2026-11-27.** Round 10, a fresh reviewer auditing
  first-hand against the design, the methodology and the implementation:
  **0 issues.** Across rounds 1–9, 55 issues were found and patched
  (16 · 6 · 5 · 10 · 8 · 6 · 1 · 2 · 1); v10 is the converged version.
  What remains open is not error but decision: §8's fifteen items are
  the founder's list.
