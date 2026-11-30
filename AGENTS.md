# Working preferences

- Check `/Users/siddhanttiwary/.claude/skills` for relevant skills in addition to the environment's advertised skills. Read and apply relevant instructions; skip unrelated workflows.
- Never add AI attribution to commit messages, PR titles, PR bodies, or PR comments.
- Preserve existing work. Keep gameplay changes separate from embedding or deployment changes.
- Run `bun run check`, `bun run test`, and `bun run build` for changes affecting the game or its standalone page.
- Close only browser tabs or windows opened for the task. Preserve the user's existing browsing.
- This repository owns gameplay and its reusable Astro component. The parent personal website owns production metadata, analytics, and deployment.

## Source map

- `src/game/engine.mjs`: pure physics, deterministic target motion, round state, and Hard aiming deadlines.
- `src/game/equations.mjs`: bounded numeric/fraction parsing, line equations, and coordinate conversion. Never evaluate input as code.
- `src/game/controller.mjs`: DOM, keyboard/pointer input, rendering, pause/resume, and sharing.
- `src/game/telemetry.mjs`: bounded in-memory events only; no network transport or persistent storage.
- `src/game/*.css`: shared full-page theme and responsive game layout.
- `src/components/Game.astro`: one game instance, with a configurable `homeUrl`; no document shell or analytics.
- `src/pages/index.astro`: standalone preview on port 4176. `tests/` covers physics and equations.

Preserve the same board dimensions across difficulties, native input behavior, per-shot Hard timing, and explicit resume after blur. Read the README before changing the parent/submodule integration. See `llms.txt` for a compact project summary.
