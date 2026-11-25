# Launch-film research — first-hand frame analysis (2026-11-25)

Method: the actual films were downloaded and analysed frame by frame (contact sheets at 2 s
intervals + ffmpeg scene-cut detection), not read about. Corpus in `refs/`, sheets in `sheets/`.

## Corpus

| Film | Length | Source |
|---|---|---|
| Linear — Code Intelligence (Linear Agent) | 0:33 | X launch post (posts.design mirror) |
| Cursor 2.0 — changelog clips ×5 | 0:36 + 0:24 + … | cursor.com direct mp4 |
| Claude Academy (Anthropic) | 0:34 | X launch post (CopyMRR mirror) |
| Airtable Hyperagent | 1:18 | X launch post (CopyMRR mirror) |
| ElevenLabs | 0:44 | downloaded, not sheeted (voice product, different genre) |

YouTube is bot-blocked from this machine; company CDNs and X mirrors were used instead.

## What the films actually do

**Linear (the closest analogue — an agent product, dark UI):**
- Scene detection found **zero hard cuts** in 33 s: one continuous, gliding camera.
- The interface is **never shown whole**. Only fragments: one composer, one answer panel,
  macro chips ("INVITE LINK EXPIRED", "VALIDATE TOKEN") — each surrounded by darkness,
  tilted far harder than feels safe (~30°+ at the open), shallow focus, most of frame black.
- One idea per moment. On-screen text: a single line at a time.
- Structure: title fragment → ask → answer (×3 quick loops, different questions) →
  one sentence on black ("Answers grounded in your codebase") → logo alone.
- 33 seconds for ONE feature.

**Cursor 2.0 (the opposite pole):**
- Flat, straight-on, full-frame **real screen capture** (light UI) on a wallpaper border.
  No tilt, no camera theatre. Pace comes from the work itself running at speed.
- One real task per clip, end to end: prompt → plan → tool calls → diffs → verification.
- Zero text cards in the main clip.

**Claude Academy:** measured cuts — a ~1 s-per-shot montage for 8.5 s, then one long
developing shot (~19 s), then lockup. A single recurring motif (the question bar) carries it.

**Airtable Hyperagent:** presenter-led; but when the product appears, the inserts are
**flat, full-bleed UI** held for seconds — never tilted, never floating cards.

## The grammar (what v4 must obey)

1. **Fragments or one screen — never a tour.** Nobody walks a 16-section builder. The build
   story compresses into macro details: the objective typing, one model row, one toggle.
2. **Darkness is the stage.** The UI is a lit object in a black void, cropped hard. If the
   whole window is legible, the shot is wrong (Linear pole) — or the shot is a flat real
   capture (Cursor pole). No middle ground of "whole screen, slightly tilted".
3. **One job, ask→answer loops.** Already the v3 spine; keep.
4. **One line of text at a time**, alone on black, when text appears at all.
5. **Scope shrinks**: ~40 s. Evaluation and Publish as full beats are tour residue — cut.
   The job completing live is the proof; the lockup is one line + the mark.
6. **Continuous camera** between fragments (Linear) rather than a cut per section.

## What v3 got wrong against this evidence

- Showed the whole console screen after screen — a tour with a fancy camera.
- Tilt too timid; screens fully legible; not enough darkness/cropping.
- 54 s covering build+test+eval+publish+live = too much scope.
- What survives: the faithful replica kit (needed for fragments), the WhatsApp hook
  (already the most Linear-like beat), the one-job spine, the lockup.
