# Apple film grammar — first-hand findings (2026-11-25, after v5 rejection)

Corpus (downloaded from apple.com, in research/apple/):
- `playground.mp4` — Apple Newsroom "Image Playground" feature film, 39s.
- `siri.mp4` — Apple Intelligence page anim clip, 5.5s.
- `reframe.mp4` — Apple Intelligence page anim clip, 4.5s.

## What the frames actually show

1. **The staging IS still and clean** — device straight-on, large, centred on a light
   seamless background (Playground). V5 got the stage right.
2. **But the screen content never stops moving.** In Playground, every ~2s the UI
   state has fully transformed: prompt typed → generating orb → image materialises →
   new prompt → orb → new image → edit mode → candles appear. Each state change is
   itself animated (orb pulses, images scale in, keyboards slide). There is no dead
   air anywhere in 39 seconds.
3. **One persistent frame, states morph.** The phone never leaves; the UI inside it
   morphs from state to state. Continuity comes from the persistent product, not
   from camera moves.
4. **Motion is fluid and physical** — the Siri clip is one continuous morph
   (glass sphere → wave), light refracting. Apple's signature is transformation,
   not cuts.
5. **Speed:** interactions run at 2–3× human speed. A full ask→generate→result
   loop takes ~4 seconds.

## Why v5 failed, in these terms

V5's beats sat still: one typing line over 5s, one toggle over 3s, a 7.7s Try beat
for a single question and answer, push-ins of 5% that read as static. The stage
was Apple; the life inside the product was missing. "Not dynamic" is precise.

## V6 grammar (build rule)

- Keep the Apple stage: light seamless, product straight-on and whole, clean type.
- ONE persistent console frame for the whole build: rail + topbar stay on stage;
  the content area morphs between sections (swift slide/crossfade); the rail's
  status badges cascade to green as each section completes — the build is visible
  as the product filling up.
- Every beat is a chain of micro-animations: cards cascade in (4f stagger), rows
  populate, typing at ~0.5 frames/char, replies stream fast, toggles flip with a
  spring. No frame sits static for more than ~1 second.
- Transitions are morphs inside the persistent frame, not cuts to new screens.
- Same story, same honesty rules, version-free model names.
