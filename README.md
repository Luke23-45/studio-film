# Agent Studio — product film

The promotional film for Neryva Agent Studio, built in Remotion
(4.0.543). Private repository — Agent Studio is a private product.

**Approach (founder direction, 2026-11-25):** no screenshots and no
screen recordings. The film *draws* the product: designed
representations that mimic Agent Studio's real features, shown as a
step-by-step flow — Create → Configure → Test → Evaluate → Publish
→ Connect → Operate — in a dark product-launch register with the
product's violet proof accent (`#7c3aed`). Music bed only, no
narration. No release or production-ready claim anywhere; the
representations cover real features only.

- `DESIGN.md` — the production design: design system, storyboard,
  truth discipline, pipeline.
- `remotion-app/` — the Remotion project (`src/Film.tsx` is the 60s
  master composition `AgentStudioFilmV2`; `src/kit.tsx` is the
  design kit; `src/Film2.tsx` holds beats B4–B8).
- Renders are not tracked (see `.gitignore`); deliverables are
  handed over outside the repo.

Render a still:

```sh
cd remotion-app
npx remotion still AgentStudioFilmV2 out.png --frame=480
```
