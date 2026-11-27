# Product Video Methodology — AI-Generated Films for Neryva's Three Products

**The plan for producing enterprise-level launch films for Agent Studio, Neryva FlexCore, and Neryva RobotNet using AI video generation as the production engine.**

Researched 2026-11-27 against the late-2026 state of the art (vendor documentation and practitioner production data; key sources at the end). Written for our exact situation: the generation capability is already in-house, clips are ~10 seconds, and Remotion — our proven finishing tool — stays in the pipeline where it is strongest.

---

## 1. The core idea

The professional pipeline in late 2026 is **not** "prompt a 60-second film." It is:

> **Lock identity in stills → animate approved stills shot-by-shot → stitch the best seconds → composite all text, UI, logos and data in post → grade and master once → derive every format from the master.**

Our version of it, with the tools at home:

| Layer | Tool | What it does |
|---|---|---|
| Keyframes & reference stills | **Muse Image** (generate + edit) | Every shot exists first as an approved still |
| Motion | **Muse Video** | ~10s clips from text + image prompts; earlier generations can be referenced by snapshot so visual context carries across clips; clips arrive with synthesized sound |
| Stitch & finish | **Remotion** (+ ffmpeg) | Edit, titles, designed UI, data overlays, logos, end cards, captions, format variants |
| Sound finish | Post (music bed + mix) | One music identity per series; loudness-mastered |

Why this split is the state of the art, not a compromise: AI video models are excellent at environments, light, motion and mood — and unreliable at exactly the things an enterprise film cannot get wrong (words, logos, real UI, data, fine mechanics). The researched professional rule is absolute: **the model never renders text, logos, UI or numbers. Those are composited in post, where a typo is a 10-second fix instead of a full regeneration.**

One correction to older advice: **Sora is gone.** OpenAI closed the Sora app on 26 April 2026 and shut the Sora 2 API on 24 September 2026, with no replacement. Any plan or tutorial still recommending Sora is out of date.

---

## 2. Non-negotiables (carried from our existing film rules)

1. **Designed representations, never fake reality.** No generated "real UI", no invented dashboards with readable data, no fake screenshots. UI is drawn deliberately in Remotion.
2. **Claims discipline.** Any number, capability or figure appears only as a post-composited overlay sourced from the product's own documentation — never implied by generated imagery, never invented.
3. **No release/production claims** the products' actual state does not support.
4. **The screenplan is approved before generation, and the keyframe board is approved before any video is generated.** Approvals happen where they are cheap: paper first, stills second, motion last.
5. **One action per shot, one camera move per shot.** Complexity is created in the edit, not inside a generation.

---

## 3. The pipeline — seven stages, five gates

```
G0 Brief → Screenplan → G1 → Style bible + reference sheets → Keyframes → G2
→ Generation (per shot, batched) → Rough cut → G3 → Finish (composite/grade/sound)
→ G4 Master → Derivatives → G5
```

### Stage 0 — Brief and claims lock (Gate G0)

One page per product, frozen before anything is drawn:

- **One-sentence promise** — what the viewer should believe after 60 seconds.
- **Audience** and where the film will live (product page hero, docs, LinkedIn).
- **Claims list** — every factual claim that may appear on screen, each traced to its source document. Anything not on this list does not appear.
- **Call to action** — exactly one.
- **Length and formats** — master 50–60s, 16:9; derivatives planned from the start (§8).

### Stage 1 — The screenplan (Gate G1)

The screenplan is the control document for the whole production — the founder's "fine control" layer. Every shot is a row; the film does not exist until this table is approved.

**Beat structure for 50–60s** (reconciled from two timing datasets: a six-beat script template and 421 timed product launches, where the 45–60s band has a median of 8 beats at ~5s each):

| Beat | Timing | Job |
|---|---|---|
| 1. Hook | 0:00–0:05 | The result or the problem, on screen immediately. No logo, no "introducing". |
| 2. Problem | 0:05–0:13 | The world before the product — cost, chaos, risk. |
| 3. Solution | 0:13–0:20 | The product arrives; name appears by ~10–15s, logo lockup on a music hit. |
| 4–6. How it works | 0:20–0:42 | **Maximum 3 feature beats**, one idea each, usually 2 shots each (establish + detail). |
| 7. Proof | 0:42–0:50 | One proof point, composited as data in post — from the claims list only. |
| 8. Close | 0:50–0:60 | End card: logo + one CTA + URL, held 3–5s, music resolves. Built in Remotion, never generated. |

**10–14 shots total**, each edited to **3–6 seconds** regardless of generation length — generate longer than needed and harvest the best window (artefacts cluster at clip heads and tails; the middle is usually cleanest). Vary shot lengths: uniform pacing is the #1 machine-generated tell. Visible change every 2–5 seconds.

**Fields per shot (the screenplan template):**

| Field | Rule |
|---|---|
| Shot ID + beat | e.g. `S07 — Feature 2` |
| Purpose (one line) | The take is selected against this line, not against prettiness |
| Duration in edit / generation length | e.g. edit 4s, generate ~10s |
| Framing + aspect safety | Wide/medium/close; action kept centre-safe for the 9:16 derivative |
| Camera move | One per shot |
| Action | One clear action; split complex actions across two shots |
| Subject + location + reference assets | File IDs from the reference sheets (§4) |
| First frame | The approved keyframe's file ID — not a description |
| Prompt | Motion-only prompt + locked description block + negative block, pasted verbatim (§5) |
| On-screen text / data overlay | Exact words/numbers for Remotion; **never** part of the generation prompt |
| Audio cue | Music hit, ambience, SFX |
| Continuity checkpoints | Screen direction, prop state, palette, time of day — what must match the neighbouring shots |
| Status | Draft → keyframe approved → generated → take selected → finished |

Document header: film promise, audience, duration, formats, palette, locked blocks, constraints. If constraints change mid-production, earlier frames may no longer fit — the header is where that is caught.

### Stage 2 — Style bible and reference sheets

Consistency is an **asset problem, not a prompt problem**. Models carry no memory between generations; everything that must stay the same has to be re-supplied every time. Before any video:

**The style bible** (one document per film, plain text, paste-able into prompts):

- **Locked description blocks** — one verbatim paragraph per recurring subject (a machine, a room, a person, a landscape): geometry, materials, colours, distinctive features, what must never change. Reused word-for-word in every prompt that features the subject.
- **Palette** — 3–5 dominant colours, named. Off-palette colours go in the negative block.
- **Lighting rules** — named setup per location, colour temperature as a number (e.g. "5600K daylight", "3200K tungsten"), not a mood word.
- **Camera language** — one lens/depth feel and a short list of allowed moves for the whole film (e.g. "slow dolly-in and locked-off only; no handheld, no drone fly-through except S01").
- **Negative block** — per film: no text, no logos, no watermark, no morphing, no extra parts, no [off-palette colour], etc.

**Reference sheets** (generated/edited with Muse Image, kept untouched in one folder):

- Per recurring subject: **5–8 images** — front, three-quarter, profile, full view, detail, in-context.
- Per location: one **hero image** in the exact lighting the story needs; reused as the first frame every time the location returns.
- Per film: one **hero shot** designated as the colour reference for the grade (§7).

### Stage 3 — Keyframe-first (Gate G2 — the money gate)

**Every shot is generated first as a still, from its reference sheet, and the full board of stills is approved before a single video is generated.**

- Stills are fast and cheap to iterate; a board of 12–14 stills reviews in minutes. Video iteration is where time and credits burn.
- The approved keyframe does double duty: it is the approval artefact **and** the literal first-frame image fed into the video generation.
- This gate is where composition, identity, palette and framing are decided — the expensive decisions, made at still prices.

### Stage 4 — Generation

- **Image-to-video from the approved keyframe.** The picture is already locked; the model only supplies motion.
- **Motion-only prompts, ~20–40 words:** camera move + subject action + timing. Do not re-describe the picture — re-description fights the keyframe.
- **Carry context across clips:** reference the previous generation (snapshot) and/or feed the previous clip's final frame as the next clip's starting image wherever two shots must join seamlessly. Generate a scene's establishing wide first and use it as the reference for the closer angles in that scene.
- **Batch per shot, not per film:** generate a shot's batch, select, move on. Budget **~3 generations per usable shot** (documented productions land at ~25% clip selection; locking identity first is what keeps it at 3 instead of 8–10).
- **Batching rhythm at home:** up to 6 clips per working round — one shot's full batch, or two shots' batches, per round. A 12-shot film is roughly 6 rounds of generation at the planned ratio.
- **Time-box rule:** after the budgeted attempts on a shot, do not keep re-rolling. Change the shot design — framing, route, or a hybrid exception (§6) — the way a director re-stages a scene that isn't working.
- **Take log:** every selected clip is logged with its shot ID, prompt, reference assets and generation round, so any shot can be reproduced or varied later (a follow-up film, a corrected claim) without starting over.

### Stage 5 — Stitch and rough cut (Gate G3)

- Assemble selected takes in screenplan order against scratch music (and scratch voiceover if the film has one).
- Cut on action and on music beats; use match cuts and motion-graphic bridges between generated worlds; ~40% of final shots in documented productions are composites stitched from 2+ generations of the same shot — plan for that, don't fear it.
- Gate G3 decides pacing, take selection and shot order. Regeneration after this gate is only for named shots with named reasons.

### Stage 6 — Finish (Gate G4)

In this order (the order matters):

1. **Composite graphics (Remotion).** All titles, lower thirds, designed-UI beats, data overlays, logos, end card. Design rules: ≤7 words on screen at once; one number per screen, held ≥1.5s after it lands; tabular digits for count-ups so they don't jitter.
2. **Colour match, then look.** Every generated clip arrives with its own white balance and contrast — nothing matches by default. Per clip: neutralise cast, match black/white points and contrast against the film's hero shot. **Only then** apply one shared look over the whole timeline. A shared look applied first makes every per-clip correction fight it.
3. **Sound.** Music bed + designed hits on reveals/transitions + ambience. Generated clips' native sound is texture (harvest ambience where useful), never the master. Voiceover, if used, is recorded/generated separately and the final cut is timed to the real read (~140–150 words per minute for technical audiences; a 60s film ≈ 150 words maximum).
4. **Master loudness:** −14 LUFS integrated, true peak ≤ −1 dBTP for web. (Broadcast, if ever needed, is a separate −23 LUFS pass — not a reuse of the web master.)

### Stage 7 — Derivatives (Gate G5)

Planned in the screenplan, not cropped as an afterthought:

- **16:9 master** (website hero, YouTube, decks, events) — 1080p minimum, 4K where the source supports it.
- **9:16** (LinkedIn mobile, Shorts/Reels) and **4:5 / 1:1** (feeds; 4:5 is the usual B2B feed default) — action was framed centre-safe from Stage 1.
- **Cutdowns:** 15s and 6s (one feature beat + end card), edited from the master, not re-generated.
- **Captioned + textless masters** of each — captions are essential for silent autoplay; the textless master is what lets a future claims correction happen without regenerating footage.

---

## 4. What generation must never be asked to do

| Failure | Why | Our route |
|---|---|---|
| Readable text, titles, labels | Models produce plausible text-shaped marks — "glyph soup" — and re-render them every frame | Text-free plates; all typography composited in Remotion |
| Exact logos / brand marks | Same mechanism as text; marks warp | Logo tracked on in post; logo moments are designed cards, not "photographed" |
| Real product UI | Invented dashboards: wrong labels, shifting layouts, unreadable data | **Designed representation** built in Remotion — few large elements, one action, one number per screen; generated screens are prompted "blank glowing display, no readable text" to give compositing a clean plate |
| Fine mechanical detail / exact geometry | Parts merge, counts change, geometry drifts frame to frame | Lock geometry in approved stills; product large and centred; one simple move per shot; short takes; CAD render or real photo as first frame where exactness is contractual |
| Hands, contact, crowds | Hand drift in close-up; physical contact is the documented worst case | Medium framing, no extreme hand close-ups, no contact shots, one person doing one action; people as context, machines/products as heroes |
| Lip-sync / scripted speech | Native dialogue is generic; it cannot deliver our script in a brand voice | No speaking presenters in the generated layer; voice lives in post |

---

## 5. Model routing — the external state of the art

Our in-house generation (Muse Video) covers the pipeline above. The researched external landscape matters for two reasons: it defines the techniques the home stack implements (references, keyframe-first, chaining), and it is the escalation route for a shot the home stack cannot land. Route **per shot type, not per film**:

| Shot type | Route | Why |
|---|---|---|
| Hero photoreal environment / people + native audio | **Google Veo 3.1** (Quality) | Best out-of-box photorealism and audio; 4K. Constraint: clips are only 4/6/8s; Ingredients take 1–3 reference images; first+last frame control; Extend exists but degrades after ~3–4 hops |
| Machine/product in precise motion; a matched mini-sequence | **Kling 3.0 / 3.0 Omni** | 3–15s clips, up to 6 cuts in one generation, Elements references, **Motion Control** (copies motion/camera from a reference video), first+last frame, native audio |
| Reference-heavy continuity sequence | **ByteDance Seedance 2.0** | Richest reference system: up to 9 images + 3 videos + 3 audio, @-named per asset; 4–15s; native audio. (Plan at 1080p — sources conflict on 4K) |
| Tightly directed insert; fixing a near-miss | **Runway Gen-4.5 + Aleph 2.0** | 2–10s, References (up to 3, @-named), strongest prompt camera choreography; Aleph edits an existing clip (relight, remove object, new angle) instead of re-rolling. Native output 720p and silent in creator docs — plan upscale + post sound |
| HDR plate for heavy compositing | **Luma Ray3.2** | Up to 16 keyframes per clip, native HDR / 16-bit EXR — uniquely compositing-friendly. No native audio |
| Commercial-safety / Adobe-governed B-roll | **Adobe Firefly Video** | 5s / 1080p, explicit shot-size/angle/motion controls; value is licensing posture and the Adobe ecosystem, not specs |
| Drafts / cheap B-roll | Hailuo 2.3, Wan 2.7 | Strong physics/stylised motion at low cost; Wan is open-weight (self-host = unlimited retries) |
| **Not used** | Sora (retired Sep 2026); Pika (effects-led, not cinematic); Meta Movie Gen (research only, no commercial API) | — |

**Consistency features, ranked by what actually carries a film:** (1) named reusable references/ingredients, (2) image-to-video from an approved first frame, (3) first+last frame control, (4) video/motion reference and video-to-video fixing, (5) extension (weakest — degrades), (6) native audio, (7) raw resolution/duration.

*Caveats from the research: late-2026 successor models (Gemini Omni Flash, Kling 4.0, Seedance 2.5) are reported by hosts/resellers but not yet stable in vendor documentation — verify live before designing a locked pipeline around any of them. Prices below are a November 2026 snapshot and vendors repriced repeatedly during 2026.*

---

## 6. Hybrid exceptions — planned, not improvised

Some shots should not be generated at all. They are named in the screenplan at G1, which keeps them honest instead of desperate:

- **Exact product geometry shot** → CAD render or real photography, composited into the film.
- **Real UI moment** → never; designed representation instead (§4). This is a rule, not an exception.
- **A mechanically exact hero move** (robotics) → real shoot or 3D render for that one shot.
- **The end card and all data overlays** → always Remotion.

---

## 7. The three products — same pipeline, three visual grammars

The three films share a **finishing identity** — typography, end card, music family, grade philosophy, voice — and differ in generated world. One Remotion template system, three tokensets. That is what makes them a series.

### 7.1 Agent Studio (software platform)

- **Grammar:** the most graphic of the three. A calm, designed workspace world; agent workflows shown as Remotion motion graphics (nodes connecting, a task card moving through stages, one result landing) alternating with generated context shots (person at a desk, team reviewing — medium shots, screens blank/glowing for compositing).
- **Starting point already in hand:** the V7 aurora design (10 scenes / 50s, founder-approved scene list) becomes this film's screenplan directly — its scenes map to beats, its stills become the keyframe board.
- **Pitfalls:** prompting "show the dashboard" (guaranteed glyph soup); more than 3 feature beats (build → test/deploy → observe is the cap); generic "AI network/blob" clichés — anchor the abstraction to one concrete workflow story with a named outcome and one proof number, composited.

### 7.2 Neryva FlexCore (energy / VPP orchestration)

- **Grammar:** this category plays to generation's strengths — large environments, weather, light; no text or fine detail needed in the generated layer. Hero establishing shots: solar field at golden hour, battery containers, transmission lines, a city at dusk as lights come on.
- **Narrative device: time of day.** Generation → storage → evening peak → orchestration balancing, told as dawn → midday → dusk → night. Lock time-of-day per beat in the bible; generate in story order, each beat's hero frame becoming the next beat's colour reference.
- **Control-room beats:** generated room, people in medium/wide — **every screen composited**: the grid map, the demand curve, the dispatch event are Remotion pieces tracked onto blank screens or shown full-frame.
- **Pitfalls:** panel/battery geometry warping on long moves (short moves, cut on beats); geographically implausible infrastructure mixing (one locked location bible — panel type, terrain, vegetation, sky); **claims discipline is sharpest here** — MW, homes-powered and percentage figures only as approved post overlays from the FlexCore documentation, never as imagery implying measurement.

### 7.3 Neryva RobotNet (robotics platform)

- **Grammar:** highest risk, highest payoff. **The robot is the film's character** and gets a character bible: multi-angle reference sheet, locked geometry and materials, one signature accent colour.
- **Shot design:** one robot, one clear action per shot (reach, pick, place, navigate); medium shots; clean lab/factory worlds; precise mechanical camera language (locked-off, slider, slow dolly — no handheld). Rhythmic, loop-like cutting suits robotics and forgives short clips.
- **Motion reference:** for complex movement, shoot the motion on a phone (a person miming, a model arm, a dolly move) and transfer it (Kling Motion Control / video-reference route) instead of prompting kinematics in words.
- **Pitfalls:** fine mechanics are the #1 generation failure — extra joints, morphing grippers, changing link counts in close-up. No extreme close-ups of mechanisms in motion, no fast multi-axis moves, no robot+hand contact in one frame. Design shots so the edit can cut *before* a move completes if the tail warps, completing the action from a chained frame in the next shot. If RobotNet's documentation names no exact machine geometry (it is an unreleased scaffold), the film's robot is a **designed representation** and is labelled as such in the production record — never presented as the real hardware.

---

## 8. Gates — who approves what, and what freezes

| Gate | Artefact | Decided and frozen |
|---|---|---|
| G0 Brief | One-page brief + claims list | Message, audience, CTA, every claim that may appear |
| G1 Screenplan | Shot table + script draft | Beats, shot count, hybrid exceptions |
| G2 Keyframe board | Approved still per shot + reference sheets + palette | **Look, identity, composition. No video generation before this gate** |
| G3 Rough cut | Selected takes + scratch music/VO | Pacing, take selection, shot order |
| G4 Master | Composited, graded, mixed film | Text/data/logo accuracy (all fixable in post), loudness, captions |
| G5 Derivatives | 9:16 / 4:5 / 1:1 / cutdowns | Framing safety, caption legibility, CTA per placement |

Process rules: batch generation per shot; select against the written shot purpose; time-box re-rolls (redesign the shot instead); keep the take log so the film is reproducible.

---

## 9. Cost and time realities (researched, November 2026)

- **Iteration:** plan ~3 generations per usable shot, ~25% selection rate. Locking identity first (reference sheets + keyframes) is what holds the ratio there.
- **Generation cost is small:** at API list prices (Veo Lite $0.05–0.08/s, Veo Fast and Runway Gen-4.5 $0.12/s, Veo Quality $0.40/s, Kling ~$0.13–0.17/s), one 55s film at 3× over-generation is roughly **$35–115 of generation**. Our in-house generation carries no per-clip API cost at all — the constraint there is rounds, not credits.
- **All-in reality:** documented finished films run **$315–750 per finished minute** once selection, compositing, sound, grade and revisions are counted. Labour and approval cycles dominate — generation is typically under 10% of true cost. The schedule is set by gate reviews, not by rendering.
- **Upscaling note:** where a route delivers 720p (Runway), Topaz Video (Proteus/Artemis; the legacy "Topaz Video AI" desktop app is discontinued in favour of the subscription product) takes it to a clean 4K delivery. Test 2 seconds before committing a whole film, and decide once per film whether grading happens before or after upscaling — never mix.

---

## 10. The working order

1. **Agent Studio first** — the V7 screenplan already exists and its scene list is approved; it proves the pipeline end to end.
2. **FlexCore second** — generation's easiest world (environments and light), and its documentation set is the deepest, so the claims list is straightforward to lock.
3. **RobotNet third** — hardest generation problem (mechanics), deliberately last, with the pipeline already proven twice; its screenplan leans on medium shots and motion reference.

Per product, the deliverable sequence is identical: brief → screenplan (founder approval) → bible + reference sheets → keyframe board (founder approval) → generation → rough cut → finish → master + derivatives.

---

## Sources (load-bearing)

- Model specs: [Google Cloud — Veo 3.1](https://cloud.google.com/vertex-ai/generative-ai/docs/models/veo/3-1-generate) · [Adobe Firefly Help — Firefly Video](https://helpx.adobe.com/firefly/web/firefly-video-editor/generate-videos/generate-video-using-firefly-models.html) · [Kling](https://kling.ai/llms.txt) · [Runway Gen-4 guide](https://flora.ai/academy/runway-gen-4) · [Seedance 2.0](https://predis.ai/ai-models/seedance-2-0/)
- Sora shutdown: [Layer3 Labs](https://www.layer3labs.io/guides/is-sora-shutting-down) · [Soku comparison](https://soku.ai/compare/sora-vs-veo)
- Consistency workflow: [Domer — consistent shots, director workflow](https://domer.io/blog/consistent-ai-video-shots-director-workflow) · [Domer — image + video workflow](https://domer.io/blog/ai-image-generation-video-editing-workflow)
- Film structure: [Scrollsnacks — 421 timed product launches](https://scrollsnacks.com/blog/product-launch-video-template) · [Jusnod — 60s script template](https://jusnod.com/video-script-template)
- Limits & text workaround: [HackerNoon — adding text to AI video](https://hackernoon.com/how-to-add-text-to-ai-generated-video-without-it-looking-broken) · [Seedance limitations](https://videoai.me/blog/seedance-2-0-limitations)
- Finishing: [InVideo — colour grading AI footage](https://invideo.io/blog/davinci-color-grading-ai/) · [Hollyland — loudness normalisation](https://store.hollyland.com/apps/arenza/blogs/creator-hub/normalize-audio-in-premiere-pro)
- Iteration & cost data: [InVideo — generations per usable shot](https://invideo.io/faq/how-many-ai-video-generations-do-you-need-per-usable/) · [Built This Week — AI video pricing](https://www.builtthisweek.com/stacks/ai-video-generation)

*The full research report (47 KB — all seven questions, in-line sources, flagged conflicts) is kept with the project's research notes.*
