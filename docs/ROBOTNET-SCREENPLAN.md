# Neryva RobotNet — Selected Work & Product Film Master Plan

**Document Status:** Final Production Screenplan `v1.2` (`2026-11-28` · Locked for `G1–G4`) — Hybrid Cinema-Grade AI Plates + Deterministic Remotion Vector & Workcell Compositing
**Revision Note (`v1.1 → v1.2`):** Surgical patch pass applied and verified line-by-line against production evidence — responsive social geometry replaces the false crop-safe claim (§1.1); deterministic Remotion void + anti-banding dither + BT.709 plate normalization (§1.2, §2); split dark/light contrast tokens with `#F8FAFC` sheets (§1.2); tracking gate `G2.5`, `RN-P2` panorama slide, `RN-P1a`/`RN-P1b` split (§2, §7); clamp springs with `overshootClamping` (§1.3); pacing rebalance `S02` `3.5s` / `S07` `5.0s` holding the `1,440`-frame lock (§3, §4, §5). `Bundle: v0.1` retained per §6 — no fabricated release versions.
**Target Placements:** Home `Selected Work` Stage · `/products/neryva-robotnet` · Social Cutdowns (`9:16`, `1:1`, `4:5`)
**Master Spec:** `48.0s` · `1920×1080` (`16:9`) · `30 fps` (`1,440 frames`) · Website Loop Cut: `24.0s` (`720 frames`, `§5`)
**Audio Mode:** Crisp servo-pneumatic micro-foley + tactile industrial sub-pulses + clean glass harmonic lock tones. **No voiceover.**

---

## 0. Hybrid Production Philosophy & Visual Direction

Neryva RobotNet governs physical robotic arms, sensors, and edge controllers operating inside strict industrial envelopes. Flat abstract diagrams lose the physical reality of steel inertia, optical occlusion, and fixture tolerances; conversely, raw generative video hallucinates jittery limbs, illegible telemetry, and fake sci-fi laser cages.

This master plan pairs **Photoreal Industrial Workcell Cinema (`Track A`)** with **Deterministic Precision Vector Envelopes & Control UI (`Track B`)**:

1. **Photoreal Physical Context (`Track A` — 4 `I2V` Clips + 1 Panorama Still; the Void Is Deterministic):**
   Generated strictly via **Still-First (`T2I Keyframe → Gate G1/G2 Review → I2V Motion`)**. Real twilight architectural lighting inside precision automation environments—a brushed-slate 6-axis assembly arm over machined aluminum (`RN-P1a`/`RN-P1b`), offset industrial fixtures under shifting illumination (`RN-P2`, a `3840×1080` panorama still slid deterministically in Remotion — zero tracking drift), co-located Edge compute hardware wired into a safety PLC cabinet (`RN-P3`), and a symmetrical multi-cell assembly hall (`RN-P4`)—supplies unmistakable physical gravity with **0% baked-in text, screens, or HUDs**. The shared obsidian void (`RN-P0`) is **not** an AI clip: it is rendered deterministically in Remotion (§1.2), so plate-to-void transitions can never seam.
2. **Spatial Vector Envelopes, Skill Graphs & Diagnostics (`Track B` — Remotion + SVG/Canvas Engine):**
   Spatial collision bounds, cross-fixture task-transfer layers, the 5-stage embodied skill graph (`approach → grasp → align → insert → inspect`), live animated perturbation micro-charts, deterministic force/velocity clamps anchored over moving arm kinematics, `#F8FAFC` Controlled-Stop operator handoff cards, co-located Edge resilience loops, execution traces, and brand typography render cleanly in Remotion—camera-tracked over physical hardware with clean depth scrims (`S01`, `S03`, `S06`, `S08`, `S09`, `S11`) or staged on high-contrast void/white canvases (`S02`, `S04`, `S05`, `S07`, `S10`, `S12`).
3. **Core Thesis Enforced Visually:**
   Every frame hammers home RobotNet's real architectural truths without a single line of voiceover:
   - **Learned policies propose trajectories; deterministic bounds govern execution.**
   - **Modular embodied skills replace opaque black-box end-to-end trajectories.**
   - **Hardware safety PLC interlocks & e-stops remain untouched and unbypassable.**

---

## 1. Visual Design System, Motion Physics & Safe Geometry

### 1.1 Safe Composition Grid — Responsive Compositions, Never Flat Crops
- **Why not crops:** a `9:16` center crop of `1920×1080` is only `607.5px` wide (`x: 656..1264`) and a `4:5` crop only `864px` (`x: 528..1392`) — any card wider than that is clipped. Social versions are therefore **parameterized Remotion compositions sharing the same scene/frame data**, reframed natively per aspect — never flat crops of the master.
- **`16:9` Master (`1920×1080`):** Safe hero stage **`1120×880`** (`x: 400..1520`, `y: 100..980`). Physical hardware in `Track A` keyframes (`RN-P1a/b`, `RN-P2`, `RN-P4`) occupies the **lower 45% (`y > 580`)** with the **upper 55%** composed as clean dark industrial shadow/void so `Track B` vector telemetry reads crisply.
- **`1:1` (`1080×1080`) & `4:5` (`1080×1350`):** Rendered natively at `1080` width; `Track A` plates positioned in the lower half; `Track B` cards max-width **`920px`**.
- **`9:16` (`1080×1920`):** Never upscale a `608px` center slice. Either vertical `Track A` plates (native vertical `T2I` / `4K` crops) **or** the `16:9` plate framed across the middle band (`y: 660..1260`) on the `#050811` void. `S04` (5-node DAG), `S05` (50/50 split), and `S10` (4 gates) reflow into **vertical / `2×2` stacks** inside the **universal social safe box (`x: 80..860`, `y: 290..1240`)**, clear of platform UI overlays (top ~14%, bottom ~35%, right action column).

### 1.2 Surface, Type & Semantic Color Tokens
- **Stage Void & Backdrop Scrim:** `#050811` (relative luminance `Y ≈ 0.25%`, `L* ≈ 2.5%`). The void is **rendered 100% deterministically in Remotion** (SVG radial gradient: center bloom `#0F192E`, `L* ≈ 10%` → edge `#050811`) — never an AI clip, so no color-space seam can appear at plate transitions. A **monochromatic blue-noise / fine film grain overlay (`1.2%–1.5%` opacity, `soft-light`)** is composited across the entire film before encoding as mandatory anti-banding dither (an undithered dark radial spans only ~10–15 luma steps in `yuv420p` and bands under platform compression). Dark frosted scrim `rgba(5, 8, 17, 0.72)` behind vector overlays on live footage.
- **Precision Surfaces:** Frosted dark slate glass `#0B111E` @ `90%` (`1px` specular top edge `rgba(255,255,255,0.14)`, outer hairline `rgba(148,163,184,0.22)`, radius `16px`), alternating cleanly with light inspector sheets on fault-injection verification (`S05`) and Controlled Stop / Operator Handoff (`S07`).
- **Light Sheets (`S05`, `S07`):** Base **`#F8FAFC`** (never clipped pure `#FFFFFF` — avoids the OLED flash out of `#050811` and H.264 bitrate spikes), `1px solid #CBD5E1` border, soft `#0B1324` ambient halo behind the card.
- **Role Accents (Strictly Semantic — Zero Decorative Neon), Dark Surfaces (`#050811` / `#0B111E`):**
  - **Embodied Skill Flow / Local Edge Loop / Normal Motion:** Cyan `#38BDF8` (`9.4:1`) · Azure `#2563EB`
  - **Shared Representation / Verified Bundle / Completed Skill / Safe Resume:** Emerald `#34D399` (`10.5:1`)
  - **Controlled Stop / Clamp Event / Retry Threshold / Drift Alert:** Amber `#FBBF24` (`11.5:1`)
  - **Collision / Unmet Precondition / WAN Loss Marker / Hardware E-Stop Guard:** Rose `#FB7185` (`7.3:1`)
- **Role Accents, Light Sheets (`#F8FAFC`)** — the dark-theme accents fail on white (Amber `2.15:1`, Emerald `2.54:1`, Cyan `2.77:1`, Rose `3.67:1`), so sheets use dedicated foreground tokens:
  - Cyan `#0369A1` (`5.7:1`; badge bg `#E0F2FE`)
  - Emerald `#047857` (`5.3:1`; badge bg `#ECFDF5`, border `#A7F3D0`; solid CTA `#047857` with `#FFFFFF` text)
  - Amber `#B45309` (`4.8:1`; badge bg `#FFFBEB`, border `#FDE68A`)
  - Rose `#BE123C` (`6.0:1`; badge bg `#FFF1F2`, border `#FECDD3`)
  - Primary Azure CTA `#1D4ED8` (`6.7:1` with `#FFFFFF` text)
- **Typography:** Display & UI labels in `Inter` (`tabular-nums`); skill identifiers, bounds, preconditions, clamp diagnostics, and rollout versions in `IBM Plex Mono`. Fonts are **self-hosted** (`Inter` + `IBM Plex Mono` woff2 via `@remotion/fonts` `loadFont`, awaited before any layout) — no CSS `@import`, no runtime font fetching.

### 1.3 Kinetic Language & Shot-to-Shot Match-Cuts
- **Camera Curves:** Macro pushes and lateral arcs use Apple keynote easing **`cubic-bezier(0.16, 1, 0.3, 1)`**; cards and preconditions stagger cleanly at **`4 frames` (`0.13s`)** via `spring({ damping: 24, stiffness: 210, mass: 0.9 })` for floating UI. **Deterministic safety clamps (`S01`, `S06`, `S08`) use a rigid spring — `spring({ damping: 32, stiffness: 280, mass: 0.8, overshootClamping: true })`** — a safety wall never bounces. All SVG path strokes are driven purely from `useCurrentFrame()` (zero CSS transitions); every `<OffthreadVideo>` carries `muted`.
- **Parallax Layering (`Track A` vs. `Track B`):** Video plates translate/scale at `0.35×` foreground UI motion delta so tracked bounds feel physically anchored in 3D space.
- **Continuous Visual Threads:** Every shot passes an active visual element (a clamped boundary line, the `align` node, a `#F8FAFC` confirmation card, a glowing co-located sensor loop, or a skill trace timeline) seamlessly into the next scene.

---

## 2. Track A — Cinema Plates & Textless AI Footage (`4 I2V Clips + 1 Panorama Still`)

> **Critical Prompt Guardrail:** Render every `Key Still` (`T2I`, `1920×1080`) first and pass Gate `G1` before spending `I2V` motion tokens. **Zero baked text, zero holographic UI, zero screens, zero glowing sci-fi grids in any AI clip.** All HUD vectors belong strictly to `Track B`.
> **Prompt hygiene:** main prompts carry **positive material truth only** (`unlit matte anodized aluminum, raw bare steel fixture, clean empty dark studio wall, physical tripod slider`); the Strict Negative Block is passed **only as a separate negative field**, never inlined into a main prompt (models without a negative field read forbidden nouns as content). Motion language is concrete physics, never abstractions.
> **Color normalization:** every `Track A` plate is normalized to `BT.709` in FFmpeg before Remotion (`-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv`) and played via `<OffthreadVideo muted />`.

### Shared Prompt Fragments
- **Cinematography & Color Block:**
  `"Shot on ARRI Alexa 35, 35mm Master Anamorphic lens, cool architectural industrial studio lighting, deep desaturated cobalt slate shadows (#050811), crisp natural brushed steel and anodized aluminum reflections, shallow depth of field, clean unobstructed dark upper half negative space, minimalist Apple hardware film grade, ultra-realistic cinema plate."`
- **Strict Negative Block:**
  `"text, letters, numbers, logos, watermarks, screens, monitors with UI, holograms, glowing wireframe mesh, laser grid lines, sci-fi HUD, faces, people, handheld shake, lens dirt, sparks, strobe, flicker, cartoon, 3D render"`

### Plate Generation Table (`I2V` from Locked Keyframes)

| ID | Anchored Shots | Keyframe Still Prompt (`T2I · 1920×1080`) | Motion Prompt (`I2V · 30fps`) | Length & Reuse |
|---|---|---|---|---|
| **`RN-P0` · Optical Void** | `S02` (tail), `S04`, `S05`, `S07`, `S10`, `S12` | **Not generated.** Rendered deterministically in Remotion: SVG radial gradient, center bloom `#0F192E` → edge `#050811`, plus the §1.2 grain dither. | — | Infinite seamless stage. Behind all graph, perturbation, inspector, and lockup shots. |
| **`RN-P1a` · 6-Axis Arm & Fixture (Hero)** | `S01`, `S02` (bokeh rack out) | **`stills/rn-p1a-workcell.png`**: Low architectural framing inside a quiet dark precision automation bay; lower 45% shows a sleek matte-charcoal 6-axis robotic manipulator arm poised above a machined aluminum assembly fixture with an integrated wrist depth-camera lens; upper 55% clean deep slate shadow. | `Cinematography Block` + `"Smooth stabilized robotic camera arc pushing slowly rightward toward the wrist effector and aluminum fixture; the matte-charcoal 6-axis wrist rotates smoothly 6 degrees downward toward the aluminum fixture then holds steady; zero camera shake."` + `Strict Negative Block` (separate field). | `~5s` clip. Opens `S01`; racks into bokeh for `S02`. |
| **`RN-P1b` · Wrist Approach (Clamp Pass)** | `S06` (defocused clamp pass) | **`stills/rn-p1b-wrist.png`**: Tight side-angle macro of the same matte-charcoal 6-axis wrist and effector approaching the aluminum fixture, dark-blurred workcell depth behind; upper frame clean slate shadow. | `Cinematography Block` + `"Slow side-angle wrist approach toward the fixture, decelerating into a clean hold in the final second; zero camera shake."` + `Strict Negative Block` (separate field). | `~5s` clip, used dark-blurred (`10px`) behind `S06` AR clamp; its natural hold lands at the `+44f` clamp. Split from `RN-P1a` because `S01`+`S02`+`S06` demand ~`7.7s` — more than one `5s` clip holds. |
| **`RN-P2` · Offset Fixtures & Calibration (Panorama Still)** | `S03` | **`stills/rn-p2-fixtures-wide.png`** (`3840×1080` panorama): Crisp studio macro framing along an industrial worktable holding brushed aluminum and dark polymer mechanical sub-assemblies set in distinct slightly rotated fixture trays under subtle cool side-lighting across lower half; clean dark space above. | **No `I2V`.** The lateral dolly is a deterministic Remotion camera slide (`translateX`, `cubic-bezier(0.16, 1, 0.3, 1)`) across the panorama — `0.00px` tracking error, zero texture shimmer, instant multi-aspect reframing. | Panorama still. Grounds cross-fixture task transfer under pose/lighting variance (`S03`). |
| **`RN-P3` · Co-Located Edge & PLC Cabinet** | `S08` | **`stills/rn-p3-edge-plc.png`**: Close macro architectural shot inside an industrial automation cabinet bay: matte aluminum finned DIN-rail edge chassis with braided stainless M12 vision & force-sensor leads on right-center, mounted adjacent to a rugged industrial safety PLC enclosure with a yellow industrial safety relay module behind a clear cover and hardwired relay bus in soft background depth. | `Cinematography Block` + `"Slow precise rack-focus push from the braided stainless M12 sensor leads onto the finned DIN-rail edge chassis; quiet industrial steel depth."` + `Strict Negative Block` (separate field). | `~5s` clip. Physically anchors co-located inference & unbypassable PLC interlocks (`S08`). |
| **`RN-P4` · Precision Workcell Hall** | `S09`, `S11` (dissolve out) | **`stills/rn-p4-cell-hall.png`**: Symmetrical perspective down a clean dark precision automation hall lined with identical matte-graphite robotic assembly enclosures in serene blue-hour architectural light across lower half, vast clean dark upper ceiling void. | `Cinematography Block` + `"Slow dignified elevated backward dolly moving smoothly down the center aisle between aligned workcells; crisp symmetry, zero jitter."` + `Strict Negative Block`. | `~5s` clip. Grounds multi-cell traces/drift observation (`S09`) and Act IV pull-back (`S11`). |

---

## 3. Track B — Frame-Accurate Shot List & Choreography (`48.0s` = `1,440 frames @ 30 fps`)

### ACT I · THE CONSTRAINT & THE ARCHITECTURE (`0:00–0:07.0`)

#### **S01 · Mechanical Motion vs. Boundary Authority (Hybrid AR Hook)**
- **Window:** `0:00.0–0:03.5` (`3.5s` · `Fr 0–105`) · **Track:** `R motion-tracked over RN-P1a`
- **Camera:** `RN-P1a` gimbal arc pushes briskly toward the 6-axis wrist effector and aluminum fixture (`Remotion parallax scale 1.0 → 1.05`).
- **Motion-Tracked Vector Choreography:**
  - `+0f`: One crisp `1px` white spatial capsule locks cleanly around the wrist effector (anchored via the `G2.5` motion track, never a linear guess): **`CELL-04 · Edge Inference Active`**. No other badges — the hook carries a single label.
  - `+32f`: An unconstrained raw policy trajectory curve streaks dynamically inward from top-right toward an occluded fixture corner (`RAW POLICY TRAJECTORY · POSE + FORCE SPIKE`).
  - `+52f`: A concentric **Cyan + Rose (`#F43F5E`) deterministic workspace capsule** snaps shut around the wrist & fixture before contact (rigid clamp spring, §1.3), truncating the raw curve cold: **`LEARNED ≠ SAFE`** (sub-tag: `Clamped outside model weights`).
- **Match-Cut Out:** As `RN-P1a` racks softly into `18px` bokeh, the horizontal upper edge of the safety capsule narrows into the centered white hairline rule opening `S02`.
- **Audio:** Subtle brushless servo whine (`0:00`) → crisp vision shutter snap (`+14f`) → solid electromagnetic brake lock (`+52f`).
- **Continuity:** Introduces `CELL-04` and the exact pose-shift/force-clamp scenario tested through simulation (`S05`), runtime (`S06–S08`), and drift telemetry (`S09`).

#### **S02 · Thesis Turn & Four-Layer Separation**
- **Window:** `0:03.5–0:07.0` (`3.5s` · `Fr 105–210`) · **Track:** `R over RN-P1a bokeh → RN-P0`
- **Camera:** Fast optical pull-back (`scale 1.12 → 1.0`) clearing the defocused workcell cleanly into obsidian void (`RN-P0`).
- **Typography & Architecture Choreography:**
  - `+4f`, `+26f`, `+48f` (staccato centered `Inter Medium 52px`, `#FFFFFF`, tracking `-0.035em`):
    - **`Compose in skills.`**
    - **`Stress-test in sim.`**
    - **`Enforce at the edge.`**
  - `+66f`: Title ascends smoothly upward as RobotNet's **Four-Layer Architecture Stack** lands from shallow perspective tilt (`rotateX(10deg) scale(0.92) → 1.0`) and holds `39f` (`1.3s`) — four titles only, **no sub-tags** (each layer is explained visually by `S04–S08`):
    - **`Simulation & Validation`** · **`Coordination & Workflows`** · **`Edge Runtime`** · **`Hardware & Safety`**
- **Match-Cut Out:** Upper layer compresses upward cleanly into a frosted top bar as camera whip-slides onto `RN-P2` (`S03`).

---

### ACT II · TRANSFER, EMBEDDED SKILLS & SIM VALIDATION (`0:07.0–0:22.5`)

#### **S03 · Cross-Fixture Task Transfer Under Distribution Shift**
- **Window:** `0:07.0–0:11.0` (`4.0s` · `Fr 210–330`) · **Track:** `R synced with RN-P2`
- **Camera:** Deterministic Remotion lateral slide (`translateX`, keynote ease) across the `RN-P2` `3840×1080` panorama — the calibration brackets are locked to the same transform, so tracking error is exactly zero; dark upper scrim (`rgba(5,8,17,0.72)`) locks UI clarity.
- **Vector & Transfer Choreography:**
  - `+0f`: Top horizontal Cyan track locks cleanly steady across screen: **`Shared Perceptual & Motor Representations`** *(zero re-training per part)*.
  - `+30f`: As each offset physical fixture glides underneath (`4f` stagger), localized site calibration brackets automatically auto-align onto part orientation:
    1. `Pose Variance` (`Δθ Aligned ✓`)
    2. `Surface & Lighting Shift` (`Normalized ✓`)
    3. `Site Calibration Profile` (`Bound ✓`)
  - `+72f`: Right-hand status card confirms cleanly: **`Transfer Verified Across Fixtures · Ready for Skill Graph`**.
- **Match-Cut Out:** The steady Cyan top track narrows into the main horizontal pipeline spine of `S04`'s Embodied Skill Graph as `RN-P2` blurs out cleanly.
- **Audio:** Smooth lateral slider whisper (`+0f`) → three crisp optical alignment chimes (`+34f, +46f, +58f`).

#### **S04 · Embodied Skill Composition vs. Opaque Policies**
- **Window:** `0:11.0–0:14.5` (`3.5s` · `Fr 330–435`) · **Track:** `R over RN-P0`
- **Camera:** Tight macro glide (`1.0 → 1.18×`) stepping across a modular visual DAG.
- **UI & Graph Choreography:**
  - The Cyan track from `S03` snaps directly into the pipeline spine — no ghost track, no crossed-out copy; the modular graph itself makes the argument against the black box.
  - Hero center illuminates RobotNet's **5-Stage Embodied Skill Pipeline** (`4f` stagger):
    `approach` → `grasp` → **`align`** → `insert` → `inspect`
  - `+42f`: Active node **`align`** expands cleanly downward into three crisp structured contract tiles (2–3 word specs):
    - **`Preconditions`**: `Sensor Valid · Workspace Clear`
    - **`Execution Bounds`**: `Force · Torque · Velocity`
    - **`Recovery Transitions`**: `Bounded Retry · Safe Pose`
- **Match-Cut Out:** Camera zooms straight down through **`Preconditions & Bounds`** into `S05`'s Simulation Validation Matrix.
- **Audio:** Five rhythmic sequential clicks (`approach..inspect`) → solid crisp contract unfold snap (`+42f`).

#### **S05 · Sim-to-Real Perturbation & Deterministic Fault Injection**
- **Window:** `0:14.5–0:19.0` (`4.5s` · `Fr 435–570`) · **Track:** `R over RN-P0`
- **Camera:** Crisp asymmetric 50/50 split stage snapping macro-tight (`scale 1.0 → 1.08`).
- **Simulation Choreography (Animated Vector Micro-Charts):**
  - Left Grid (**`Offline Simulation · Perturbation & Fault Injection`**) animates four live adversarial stress cases **concurrently** across `0..+42f` (two-word labels, so the verification card gets the room):
    1. **`Vision Dropout`** *(brief frustum frame-drop flicker stays tracked)*
    2. **`Pose Drift`** *(offset crosshair snaps cleanly onto datum)*
    3. **`Latency Jitter`** *(delayed step response waveform damped)*
    4. **`Blocked Path`** *(Rose blockage pin triggers safe halt ✓)*
  - `+50f`: Right panel bursts cleanly into the **`#F8FAFC` Verification Card** (light-sheet tokens, §1.2; `10f` reveal) and holds `85f` (`2.83s`): nominal cycle completes, injected faults trigger clean **Bounded Recovery**, and versioned artifact locks Emerald:
    **`Policy + Skill Bundle Verified · Cleared for Test Cell`**.
- **Match-Cut Out:** The Emerald bundle pill propels rightward across center screen as blurred dark robot kinematics (`RN-P1b`) sweep back in behind `S06`.
- **Audio:** Rapid fault-injection stress ticks → bright crisp confirmation chord (`+78f`).

#### **S06 · Learned Inference vs. Deterministic Boundary Control**
- **Window:** `0:19.0–0:22.5` (`3.5s` · `Fr 570–675`) · **Track:** `R AR-layered over defocused RN-P1b`
- **Camera:** Vertical depth tilt (`rotateY(-8deg) → 0deg`, `scale 1.08`) slicing cleanly over a dimmed `10px`-blurred silhouette of the moving 6-axis wrist (`rgba(5,8,17,0.68)`).
- **Vector Physics Choreography:**
  - Left stream (soft curved indigo spline): **`Learned Model Weights`** *(proposes trajectory delta & skill pick)*.
  - Vertical illuminated glass plane anchored right ahead of the moving mechanical wrist: **`Deterministic Safety Guardrails (Outside Weights)`** (`Kinematic Reach · Collision Zones · Velocity · Torque`).
  - Right stream (crisp straight quantized cyan ribbon): **`Hardware-Safe Actuation Envelope`**.
  - `+44f`: An aggressive out-of-bounds velocity/force surge shoots out of the learned model—slams dead onto the deterministic vertical wall, visually arresting the wrist trajectory with a sharp Amber clamp tag: **`CONSTRAINT INTERVENTION · Force & Velocity Clamped`**. Only the safely bounded vector exits right.
- **Match-Cut Out:** The bounded vector slides cleanly left-to-right straight into the **`S07` Live Cell Inspector** window.
- **Audio:** Smooth analog swell left → crisp hard mechanical stop/clamp ping (`+44f`).

---

### ACT III · EDGE RUNTIME, BOUNDED RECOVERY & HARDWARE SAFETY (`0:22.5–0:41.0`)

#### **S07 · Bounded Retry, Controlled Stop & Operator Handoff**
- **Window:** `0:22.5–0:27.5` (`5.0s` · `Fr 675–825`) · **Track:** `R over RN-P0`
- **Camera:** Bold visual contrast shift! Crisp **`#F8FAFC` Workcell Recovery & Diagnostics Sheet** (light-sheet tokens, §1.2; center-locked inside the §1.1 master stage) snaps forward (`scale 0.94 → 1.06`).
- **UI & Recovery Choreography:**
  - Header: **`CELL-04 · Step: align → insert`** · Status badge: **`BOUNDED RECOVERY`**.
  - `+14f`: Optical occlusion / contact resistance hits mid-step -> executes **`Retry 1 (Attempt & Force Capped)`** (`Amber` progress bar halts strictly at cap).
  - `+48f`: Second mismatch prevents blind thrashing -> Status flips cleanly **Amber/Rose**: **`CONTROLLED STOP · Safe Pose Reached`**.
  - `+78f`: Bottom pane isolates the exact cause & guided operator action (`step-level fault isolation`):
    - Cause: **`Unmet Precondition · Fixture Offset Detected`**
    - Guided Workflow: **`Inspect Fixture Alignment → Verify Workspace Clear`**
  - `+104f`: Operator clicks the Azure CTA **`Workspace Clear · Resume`** *(enforcing explicit human verification before resumption)* — and the status badge immediately flips Emerald: **`RESUMING · VERIFIED ✓`**, held for at least `14f` before the camera moves. The button is never left in a frozen state.
- **Match-Cut Out:** At `+124f`, camera punches smoothly down the confirmation button straight into physical workcell hardware cabling (`RN-P3` in `S08`).
- **Audio:** Mechanical retry attempt click (`+14f`) → calm authoritative halt tone (`+48f`) → solid tactile operator resume latch (`+104f`).

#### **S08 · Co-Located Edge Runtime, Zero-WAN Resilience & Safety PLC**
- **Window:** `0:27.5–0:32.0` (`4.5s` · `Fr 825–960`) · **Track:** `R tracked over RN-P3`
- **Camera:** `RN-P3` rack-focus dolly pushes past armored vision/force-torque cables onto the brushed aluminum Edge compute hardware & industrial safety PLC enclosure (`parallax 0.35×`).
- **Vector Isolation Choreography:**
  - Top bar shows **`Control Plane (WAN Link)`**: at `+26f`, it snaps **Rose (`CONNECTIVITY INTERRUPTED`)** and drops cleanly offline.
  - Center **Local Co-Located Loop** directly over the brushed aluminum Edge hardware (`Cameras + Force-Torque ↔ Edge Runtime ↔ Robot Controller`) pulses uninterrupted **Emerald (`Zero-WAN Deterministic Loop · Task Continues Safely`)**.
  - `+64f`: Across the physical PLC enclosure below, a bold unbreakable Amber/White structural bar locks cleanly: **`Controller Limits & Hardware Safety PLC E-Stops · Intact & Unbypassable`**.
- **Match-Cut Out:** Camera glides upward out of the steel cabinet silhouette into the wide symmetrical workcell hall (`RN-P4` in `S09`).
- **Audio:** Remote disconnect blip (`+26f`) completely ignored by steady, calm deterministic local heartbeat (`+30f–+135f`).

#### **S09 · Structured Execution Traces & Continuous Drift Detection**
- **Window:** `0:32.0–0:36.5` (`4.5s` · `Fr 960–1095`) · **Track:** `R tracked over RN-P4`
- **Camera:** `RN-P4` dignified backward crane dolly down the precision automation aisle; upper 55% dark scrim (`rgba(5,8,17,0.66)`) frames clean telemetry ribbons floating above workcells.
- **UI & Drift Choreography:**
  - Top strip renders clean step-by-step **`Structured Execution Trace`** (`CELL-04 · Pilot`):
    `approach (✓) → grasp (✓) → align (Clamp logged) → insert (✓) → inspect (✓)`
  - `+42f`: Right-hand **Continuous Drift Monitor** contrasts `CELL-01 / CELL-02 (Baseline Steady)` against `CELL-04 (Rising Clamp & Retry Variance)`—flagging fixture wear **before** breakdown: **`EARLY DRIFT DETECTED · Sensor Recalibration Queued`**.
- **Match-Cut Out:** Execution trace segments fold horizontally into a clean 4-stage gated promotion pipeline card (`S10`), isolating healthy cells from drifting ones.
- **Audio:** Crisp trace step chimes → gentle diagnostic sonar ping (`+54f`).

#### **S10 · Versioned Staged Rollout (`Sim → Test Cell → Shadow → Production`)**
- **Window:** `0:36.5–0:41.0` (`4.5s` · `Fr 1095–1230`) · **Track:** `R over RN-P0`
- **Camera:** Crisp macro slide rightward (`1.18×`) along four interlocking rollout gate capsules.
- **UI & Governance Choreography:**
  - Bundle Tag: **`Bundle: v0.1 (Weights + Skill Config + Workspace Bounds)`**.
  - Four governance gates illuminate sequentially (`+18f, +38f, +58f, +78f`):
    1. **`Simulation Gate`** (`Perturbations Passed ✓`)
    2. **`Single Test Cell`** (`Verified ✓`)
    3. **`Shadow Observation`** (`Healthy Calibration Verified ✓`)
    4. **`Production Workcells`** (`Qualified Cells Promoted ✓` · `CELL-04 Held for Calibration`)
  - Bottom confirmation strip locks cleanly: **`Rollback Ready · Full Cell Audit Trail Preserved`**.
- **Match-Cut Out:** The four rollout stages pull gently backward in Z-space (`scale 1.18 → 0.88`) becoming the four quiet Horizon pillars of `S11`.
- **Audio:** Four progressive precision gate clicks ascending cleanly to resolution.

---

### ACT IV · ARCHITECTURE HORIZON & BRAND LOCKUP (`0:41.0–0:48.0`)

#### **S11 · Control Horizon Pull-Back**
- **Window:** `0:41.0–0:44.0` (`3.0s` · `Fr 1230–1320`) · **Track:** `R over RN-P4 → RN-P0`
- **Camera:** Wide majestic pull-out (`scale 1.08 → 0.90`) as `RN-P4` workcell hall fades seamlessly downward into quiet `#050811` optical void (`RN-P0`).
- **Choreography:** Four frosted slate architectural pillars align cleanly across the §1.1 master stage before converging peacefully toward center horizon:
  `Task Transfer` → `Embodied Skills` → `Edge Runtime` → `Safety & Diagnostics`.

#### **S12 · Brand Close Lockup**
- **Window:** `0:44.0–0:48.0` (`4.0s` · `Fr 1320–1440`) · **Track:** `R over RN-P0 (settled static hold)`
- **Camera:** Static, wide, motionless equilibrium (`0:45.0–0:48.0` held completely still `≥ 3.0s`).
- **On-Screen Lockup Copy (Centered):**
  - Eyebrow (`IBM Plex Mono`, `#93C5FD`): **`NERYVA ROBOTNET`**
  - Headline (`Inter Medium`, `#FFFFFF`, `56px`, tracking `-0.03em`): **`Edge runtime. Embodied skills. Constraint-first safety.`**
  - Sub-line (`Inter Regular`, `#94A3B8`, `18px`): **`Bring verifiable AI execution to physical robotic workcells.`**
  - Brand Mark (`Inter SemiBold`, tracking `0.18em`, `#FFFFFF`): **`NERYVA`**
- **Audio:** Clean warm industrial harmonic chord (`0:45–0:48`), dissolving softly to true silence.

---

## 4. Complete Beat & Frame Timing Ledger (`48.0s` = `1,440 frames`)

| Shot | Beat | Window | Frames | Duration | Track A Plate | Core RobotNet Reality & Kinetic Handoff |
|---|---|---|---|---|---|---|
| `S01` | Hook | `0:00.0–0:03.5` | `0–105` | `3.5s` | `RN-P1a` (6-Axis Arm) | Real workcell + raw trajectory clamped outside weights -> `S02` rule |
| `S02` | Thesis | `0:03.5–0:07.0` | `105–210` | `3.5s` | `RN-P1a → RN-P0` | Staccato thesis copy + 4-layer stack (`Sim / Coord / Edge / Hardware`) |
| `S03` | Transfer | `0:07.0–0:11.0` | `210–330` | `4.0s` | `RN-P2` (Fixtures) | Offset physical parts + shared representation vs. site calibration |
| `S04` | Skill Graph | `0:11.0–0:14.5` | `330–435` | `3.5s` | `RN-P0` (Void) | `approach→grasp→align→insert→inspect` + Preconditions/Bounds/Recovery |
| `S05` | Sim Stress | `0:14.5–0:19.0` | `435–570` | `4.5s` | `RN-P0` (`#F8FAFC` Card) | Vision dropout, drift, latency jitter, occlusion injection -> verified |
| `S06` | Guardrail | `0:19.0–0:22.5` | `570–675` | `3.5s` | `RN-P1b` (Defocused) | Learned inference output clamped directly over moving wrist kinematics |
| `S07` | Safe Handoff | `0:22.5–0:27.5` | `675–825` | `5.0s` | `RN-P0` (`#F8FAFC` Card) | Bounded retry -> Controlled Stop -> Guided Recovery & Operator Resume |
| `S08` | Edge & PLC | `0:27.5–0:32.0` | `825–960` | `4.5s` | `RN-P3` (Edge/PLC) | Co-located Edge survives WAN drop; hard safety PLC e-stops untouched |
| `S09` | Trace/Drift | `0:32.0–0:36.5` | `960–1095` | `4.5s` | `RN-P4` (Cell Hall) | Step execution trace + clamp/retry drift catches fixture wear early |
| `S10` | Staged Rollout | `0:36.5–0:41.0` | `1095–1230` | `4.5s` | `RN-P0` (Void) | Versioned bundle: `Simulation → Test Cell / Shadow → Production` |
| `S11` | Horizon | `0:41.0–0:44.0` | `1230–1320` | `3.0s` | `RN-P4 → RN-P0` | Symmetrical multi-cell hall dissolves into 4 horizontal layers |
| `S12` | Lockup | `0:44.0–0:48.0` | `1320–1440` | `4.0s` | `RN-P0` (Settled) | `Neryva RobotNet` lockup & closing headline (`≥3.0s` static hold) |

---

## 5. Website Selected Work Card Cut (`24.0s` Preview Edit)

Edited directly from the `48.0s` master Remotion timeline with zero extra plates:
- **`0:00.0–0:03.0` (`S01` trim)** 6-axis workcell push + raw trajectory clamped outside weights (`3.0s`)
- **`0:03.0–0:05.5` (`S02` trim)** Thesis turn + 4 architectural layers (`2.5s`)
- **`0:05.5–0:09.0` (`S03→S04` blend)** Cross-fixture transfer (`RN-P2`) morphing into 5-skill graph (`3.5s`)
- **`0:09.0–0:13.0` (`S05→S06` blend)** Sim perturbation test + deterministic force/velocity clamp (`4.0s`)
- **`0:13.0–0:16.5` (`S07` trim)** High-contrast `#F8FAFC` Controlled Stop -> Operator Resume handoff (`3.5s`)
- **`0:16.5–0:19.5` (`S08` trim)** Co-located Edge survives WAN drop + Hardware PLC boundary (`3.0s`)
- **`0:19.5–0:21.5` (`S09→S10` bridge)** Step trace/drift detection -> Versioned staged rollout (`2.0s`)
- **`0:21.5–0:24.0` (`S12` lockup)** `Neryva RobotNet` final brand lockup (`2.5s`)
**Total Preview Cut:** `24.0s` (`720 frames @ 30 fps`).

---

## 6. Product Truth & Continuity Audit (Strict Fact Lock)

Every claim, phrase, and architectural boundary maps strictly to verified repository files (`src/neryva_data/docs/robotnet/*`, `src/neryva_data/products/robotnet/*`):

- **Hero & Closing Copy (`products/robotnet/section1.json`, `closing.json`):** Exact verified lines (`"Edge runtime. Embodied skills. Constraint-first safety."`, `"Learned intelligence bounded by deterministic control."`, `"Bring verifiable AI execution to physical robotic workcells."`).
- **Four Architectural Layers (`docs/robotnet/architecture/index.mdx`, `pipeline.json`):** `Simulation & Validation` (offline/lab), `Coordination & Workflows` (control plane), `Edge Runtime` (local edge compute adjacent to cameras & force-torque sensors), `Hardware & Safety Controllers` (robot controller / safety PLC with intact e-stops and firmware interlocks).
- **Embodied Skills & Transfer (`docs/robotnet/concepts/index.mdx`, `use_cases.json`):** Exact primitives (`approach`, `grasp`, `align`, `insert`, `inspect`), skill triad (`Preconditions`, `Execution Bounds`, `Recovery Transitions`), distribution-shift testing (lighting, pose variance, surface differences), bounded retries, controlled stops to safe pose, and explicit operator clearance before resuming.
- **Perturbations, Traceability & Rollout (`docs/robotnet/operations/index.mdx`, `capabilities.json`):** Depth/vision dropout, calibration offsets, actuator jitter/backlash, occluded cameras, blocked paths, step-level fault isolation, clamp interventions, continuous drift tracking, and `Simulation → Single Test Cell / Shadow → Production` bundle promotion.
- **Strict Non-Fabrication Boundaries (`v0.1` Draft Status Discipline):** Zero invented cycle-time percentages, zero invented control-loop frequencies (`Hz`/`ms`), zero unverified robot OEM names or framework claims.
- **Illustrative Scenario Fixtures (fictional demo story telemetry — never benchmark claims):** `CELL-01 / CELL-02 / CELL-04`, `align → insert`, `Retry 1`, `Bundle: v0.1`.

---

## 7. Pre-Generation & Remotion Compositing Gates (`G1–G4`)

1. **`G1` · Still-Keyframes First (`T2I` Only, 5 Stills):** Generate `rn-p1a-workcell.png`, `rn-p1b-wrist.png`, `rn-p2-fixtures-wide.png` (`3840×1080` panorama), `rn-p3-edge-plc.png`, and `rn-p4-cell-hall.png`. (No `RN-P0` still — the void is deterministic, §1.2.) Verify unobstructed dark upper-55% framing (`RN-P1a/b`, `RN-P2`, `RN-P4`), zero text/HUD hallucinations, and §1.1 aspect geometry before any `I2V` generation.
2. **`G2` · Motion Plate QC (`Track A`, `I2V`):** Reject any clip exhibiting arm morphing, extra/warped joints, cable melting, flicker, or baked-in graphics. Normalize accepted plates to `BT.709` (§2).
3. **`G2.5` · Motion Track Extraction:** For every shot whose `Track B` anchors ride a moving plate (`S01`, `S08`, and the `S06` clamp pass), extract per-frame anchor tracks (`x, y, scale, rotation`) from the locked clip — tracker-exported or hand-keyframed against it — and bind anchors to that data. No anchor may be driven by an assumed linear velocity.
4. **`G3` · Spatial Tracking, Match-Cuts & Contrast (`Track B`):** Render keyframe verification stills (`S01–S12`) in Remotion checking scrim contrast over `RN-P1..P4`, skill-graph legibility, match-cut alignment, and the §1.1 geometry (master stage `1120×880`; social safe box on the `9:16` composition) across desktop (`1920×1080` / `1440px` player) and mobile (`1080×1920` `9:16` / `390px` viewport).
5. **`G4` · Master Export Deliverables:** Render captioned `16:9` master (`48.0s`), `24.0s` Selected Work Website loop cut, textless `Track A` archival stems, and the §1.1 responsive social compositions (`9:16`, `1:1`, `4:5`) — reframed natively, never flat crops.
