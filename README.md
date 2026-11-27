# Studio Film — the Agent Studio product film

The promotional film for Neryva Agent Studio, built with
[Remotion](https://www.remotion.dev) 4.0.543. Private product, private
repository.

**Approach (founder direction, 2026-11-25):** no screenshots and no
screen recordings. The film *draws* the product — designed
representations of Agent Studio's real features, shown as a step-by-step
flow: Create → Configure → Test → Evaluate → Publish → Connect →
Operate. Music bed only, no narration. No release or production-ready
claim anywhere; representations cover real features only.

## Current state

**V7 (aurora) is the current design.** All ten scenes are designed in
[`docs/DESIGN-V7.md`](docs/DESIGN-V7.md) and implemented as the
`AgentStudioFilmV7` composition (`remotion-app/src/Film7Full.tsx`)
from the founder-approved scene list, with a short motion proof in
`Film7.tsx`. The rendered scenes are awaiting the founder's approval.

Earlier iterations live alongside it in `remotion-app/src/`, one entry
file per version (`Film.tsx` = v2, with its later beats in
`Film2.tsx`, … `Film6.tsx` = v6 proof), plus shared modules:
`theme.ts` (used across versions), `kit.tsx` (the V2 design kit),
and `ui.tsx` — the V3 faithful-replica kit that every version from
V3 on builds on.
V2, V4 and V5 were built in full and rejected; V3's film, a faithful
console replica, was dropped when the 2026-11-25 direction ruled out
replicas and recordings. All are kept as the iteration record, not
as candidates.

## Repository layout

| Path | What |
|---|---|
| `docs/DESIGN-V7.md` | Current design: aurora system, all ten scenes |
| `docs/DESIGN.md` | The V2 production design (superseded, kept for reference) |
| `docs/PRODUCT-VIDEO-METHODOLOGY.md` | The production methodology for all three product films: AI generation + Remotion finishing, screenplan-first |
| `docs/SCREENPLAN.md` | The film's production screenplan (v10, review loop closed at 0 issues): 16 shots, plate prompts, claims register, and the open-decision list (§8) |
| `remotion-app/` | The Remotion project — source, fonts, music bed |
| `research/` | First-hand research: `FINDINGS-APPLE.md`, `FINDINGS.md`, frame sheets and cut analyses |
| `stills/` | Review stills per version (`v2/`, `v3/`, `v4/`, `v5/`, `v7/` — v6 was a motion proof, no stills) — local only, not tracked |
| `exports/` | Renders and audit frames — local only, not tracked |

## Build and render

```sh
cd remotion-app
npm install

# one still (exports/ is git-ignored)
npx remotion still src/index.ts AgentStudioFilmV7 ../exports/out.png --frame=480

# the full film
npx remotion render src/index.ts AgentStudioFilmV7 ../exports/agent-studio-v7.mp4
```

Every composition is registered in `remotion-app/src/Root.tsx`.
Deliverables are handed over outside the repo; renders are never
tracked (see `.gitignore`).
