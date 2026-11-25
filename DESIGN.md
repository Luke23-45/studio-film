# Agent Studio film v2 — production design (2026-11-25)

Founder direction, verbatim in substance: a new design that **mimics
the features Agent Studio has**; different from PhaseForge (that was
research; this is the product); beautiful features shown beautifully,
with beautiful transitions; **not slop like PhaseForge**. No
screenshots, no screen recordings, no Archive/ledger treatment.

## Design system — "Studio"

- **Canvas:** 1920×1080, 30fps, 1800 frames (60s master).
- **Ground:** near-black ink `#0a0a0f`, lit from above (soft radial
  light, white ~6%). No decorative colour gradients — light only.
- **Accent:** violet `#7c3aed` (bright `#a78bfa` on dark) — Agent
  Studio's own proof accent, the colour its docs site carries.
  One accent, used for selection, progress, and life (status dot).
- **Cards:** the product's surfaces as designed plates — surface
  `#12121a`–`#17171f`, 1px hairline `rgba(255,255,255,.09)`, radius
  18, deep soft shadow, inner top highlight. Real depth: two
  parallax layers.
- **Type:** Inter (400/500/600, on disk). Display lines 64–72/600;
  UI text 20–26; micro-labels 15px uppercase, letter-spaced, muted
  `#9c9ca8`. Tabular numbers.
- **The hero object:** one persistent **Agent Card** (name, role,
  status dot, model chip) born in Create; feature badges fly to it
  as Configure proceeds; stamped **v1** at Publish; channels bind to
  it; it anchors Operate. One object, carried through — continuity
  is the transition strategy.
- **Step rail:** bottom-left — Create · Configure · Test · Evaluate
  · Publish · Connect · Operate with a filling accent line. The
  step-by-step flow, made literal and visible throughout.
- **Motion grammar (one family, no exceptions):** entrances on
  smooth springs (no cartoon overshoot; stamps/chips may snap);
  beat changes are **camera moves** — the stage translates/scales
  with a long decelerating ease so each beat grows out of the
  previous frame (matched transitions: the card you configured is
  the card that gets tested, stamped, connected); lines draw,
  bars fill, toggles settle; every beat lands and **holds ≥ 18
  frames** before the next move.
- **Copy:** one quiet line per beat, Inter 600, factual:
  "Build an agent that does the work." / "Start from a template, or
  from scratch." / "Every part of the agent, in one builder." /
  "Try it before anyone else does." / "Prove it before you publish
  it." / "Nothing publishes that fails a gate." / "Where your
  customers already are." / "Every action accounted for." /
  End: "Configure. Evaluate. Publish. Operate."

## Storyboard (30fps; 1800f total)

| Beat | Frames | Content |
|---|---|---|
| B0 Cold open | 0–150 (5s) | Darkness. A hairline card outline draws itself; the status dot ignites violet; the line types in. Step rail fades up. |
| B1 Create | 150–330 (6s) | Template cards glide in; one selects (accent ring), flies to centre, becomes the Agent Card; identity fields fill. |
| B2 Configure | 330–750 (14s) | The hero beat. Agent Card docks left; one continuous camera dolly across the builder canvas: Instructions (lines write in) → Model (catalogue rows, one selects; "256 models") → Knowledge (documents stack, "Indexed") → Tools (chips attach) → Guardrails (rules, toggle settles). A section rail at the far left lights in sequence, mirroring the real builder. Each finished section sends a badge to the Agent Card. |
| B3 Test | 750–930 (6s) | Camera pushes into the conversation card: a customer question, a tool chip working ("Order lookup"), the reply typing. Micro-label: "Test run · draft". |
| B4 Evaluate | 930–1110 (6s) | The scorecard: case rows with the three real scoring kinds (lexical · state · rubric) as slim bars filling; ticks land; summary chip. |
| B5 Publish | 1110–1290 (6s) | Gate rows check in sequence; the **v1** stamp presses onto the Agent Card (spring snap + ring pulse); status turns "Published". |
| B6 Connect | 1290–1470 (6s) | Four channel cards — WhatsApp, Messenger, Telegram, Website — slide in; connector lines draw to the Agent Card; "Connected" chips settle. |
| B7 Operate | 1470–1710 (8s) | Three plates compose under a slow push-in: an approval decided; the activity trail writing; spend against budget in credits ("1 credit = $0.01"). |
| B8 End card | 1710–1800 (3s) | Plates fold away; the mark; the closing line; "Neryva Agent Studio". Music resolves. |

Website cut (~28s) is its own composition reusing the same
components: B0 short → B2 compressed → B5 → B6 → B8.

## Truth discipline (unchanged)

Representations mimic real features only (the builder's real
sections, the 256-model catalogue, evaluations with lexical/state/
rubric scoring, gated publishing with pinned versions, the four real
channels, approvals, the hash-chained activity trail, credits at
1 = $0.01). No release/production claim, no orchestration, no Slack,
no trial, no invented performance metrics. Interface contents
(a sample conversation, a scorecard) are representations of the
features, drawn — nothing impersonates a live screen or a real run.

## Pipeline

Remotion 4.0.543, project `~/workspace/agent-studio-film/remotion-app/`
(scaffold from the 2026-11-22 project; node_modules via the existing
symlink chain; Inter fonts + the synthesized music bed reused from
`~/workspace/agent-studio-video/remotion-app/public/`). Music bed
only, no narration (standing order).
