# bing bong

A physics puzzle for the browser by Siddhant Tiwary. Turn or move a paddle to bounce the ball into the target, or place it with a line equation. Built with Astro, JavaScript, and SVG.

**[Play live](https://siddhanttiwary.xyz/bing-bong/)** · [Source guide for agents](AGENTS.md) · [Project facts](llms.txt)

[![bing bong: a paddle-and-target physics puzzle with angle, equation, and difficulty controls](docs/images/bing-bong.jpg)](https://siddhanttiwary.xyz/bing-bong/)

## Run locally

Use Node **24.14.1** and Bun **1.3.14**. Astro **7.4.13**, TypeScript **6.0.3**, and `@astrojs/check` **0.9.12** match the personal website.

```sh
bun install --frozen-lockfile
bun run dev
```

Open `http://127.0.0.1:4176/`. The standalone preview has no analytics and is marked `noindex`. Its canonical URL points to the public game. `bun run preview` serves the static build on the same configured port.

```sh
bun run check
bun run test
bun run build
```

The GitHub Actions workflow runs these checks with pinned actions and read-only repository permissions. It does not deploy anything.

## Play

- **Angle:** drag to rotate, or use A/D or Left/Right. W/S or Up/Down moves the paddle vertically. Shift makes 1°/1-unit adjustments instead of 5°/8 units. Inputs and selects retain native arrow-key behavior. Space or Enter takes a shot.
- **Equation:** choose `y = mx + c` or `x = k`, edit the finite paddle's centre, then apply. Signed decimals and fractions are accepted; expressions are never evaluated as code.
- **Easy:** stationary target, no aiming deadline.
- **Medium:** moving target, no aiming deadline.
- **Hard:** moving target with 20 seconds to aim each shot. The clock stops during flight. A miss gives a fresh 20 seconds; an expired allowance uses one shot. Three used shots end the round.

All levels use the same 800×480 board, paddle, and target sizes. Medium and Hard use a deterministic target path before and during shots. Ball speed changes travel time, so arrival time matters against moving targets.

Pause stops target motion, flight, and the aiming clock. Leaving the tab or window pauses until Resume is selected. Editing and shooting are locked while paused, while equation edits are retained. The countdown is not a live region; there is one warning at five seconds and one announcement when a deadline expires.

Retry preserves the paddle and last trail, restarts target motion, and gives three fresh shots. Reset restores the puzzle's initial paddle. New puzzles, mode changes, and difficulty changes restart target motion. Shared links preserve the current origin and path, with `c` (seed), `d` (difficulty), and optional `mode=equation`. They share the starting puzzle, not the player's settings or a claimed win. Waiting before shooting affects a moving target's position. The seed remains in the URL, without being shown in the footer.

## Source and embedding

- `src/game/`: browser controller, pure physics engine, equation parser, local telemetry, and styles.
- `src/components/Game.astro`: complete game interface, styles, and controller import. It has no document shell, metadata, or analytics.
- `src/pages/index.astro`: standalone preview shell.
- `tests/`: physics and equation regression tests.

The personal website consumes this repository through `external/bing-bong` and renders its own page shell. Example integration:

```astro
---
import Game from '../../external/bing-bong/src/components/Game.astro';
---
<html lang="en">
  <head><!-- The host owns metadata and canonical URLs. --></head>
  <body data-mode="angle" data-difficulty="easy" data-analytics="off">
    <Game homeUrl="/" />
  </body>
</html>
```

`homeUrl` defaults to `https://siddhanttiwary.xyz/`; the Experiments link adds `#projects`. Render one game per page: its controller uses document-level selectors and body attributes, and its CSS establishes the full-page theme. The host should not wrap the component in another `main`, since the component provides the main landmark, header, and footer. The component uses no iframe and requires no separate game server when embedded.

The optional `header-actions` named slot places host-owned controls after the Experiments link, aligned in a row. For example: `<Game homeUrl="/"><ThemeToggle slot="header-actions" /></Game>`. The host supplies and imports that component; omitting the slot keeps the standalone header's existing appearance.

The initial extraction preserves all six gameplay/style files byte-for-byte. Tests differ only in their import paths. Future gameplay changes belong here; the personal site's submodule revision controls which version it publishes.

The source was extracted from the personal website at commit `f3f8d1abe56e63d8586d4f7f29beb6926dbd97ab`. This standalone preview is independent of the original local sandbox.

### Update the production version

Cloning the personal website requires its pinned game source:

```sh
git submodule update --init --recursive
```

After a gameplay change is reviewed and merged here, update the personal website to that exact commit:

```sh
git -C external/bing-bong fetch origin
git -C external/bing-bong checkout <reviewed-commit>
bun run test:game
bun run check
bun run build
```

Commit the updated `external/bing-bong` gitlink in the personal website and use its normal review and deployment workflow. Updating this repository alone does not change the live game. The host compiles the component and its assets into the same static site; there is no runtime submodule request or second server.

## Data and assets

The game needs JavaScript. It has no backend, accounts, inference provider, or gameplay network requests. Game events use a bounded in-memory buffer with a new random identifier on each page load. They are not sent to a server or stored persistently. `?debug=1` shows the local session panel and an explicit JSON export. Full URLs, raw typed input, pointer coordinates, and key values are not recorded.

The standalone shell loads the personal site's favicon; all gameplay assets are local. Production page analytics, when present in the personal site's shell, remain separate from local game events. Decorative transitions and live flight trails respect reduced motion; target movement remains part of the Medium/Hard rules.
