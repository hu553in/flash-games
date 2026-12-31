# Flash games

[![CI](https://github.com/hu553in/flash-games/actions/workflows/ci.yml/badge.svg)](https://github.com/hu553in/flash-games/actions/workflows/ci.yml)
[![Vercel Deploy](https://deploy-badge.vercel.app/vercel/flash-games-hu553in)](https://flash-games-hu553in.vercel.app/)

Static browser player for `.swf` games powered by self-hosted Ruffle. The app is installable as a
PWA and keeps the app shell, Ruffle runtime, and listed games available offline after the first
online load.

## What it does

- Runs bundled Flash games from `assets/swf` through the Ruffle runtime
- Keeps the selected game in the `?game=` URL parameter
- Provides PWA metadata, install icons, and an install prompt
- Caches the app shell, Ruffle runtime, and game assets through `sw.js`
- Shows an in-app reload action when a new service worker is ready

## Requirements

- Bun at the version declared in [package.json](package.json)
- Node.js in the range declared in [package.json](package.json)
- `actionlint` and `shellcheck` for local checks and `cog` for commit hooks

## Setup

Install dependencies, build, and serve the site:

```bash
bun ci
bun dev
```

Open <http://127.0.0.1:5173>. Restart `bun dev` after source changes to rebuild the site.

`bun run build` compiles the application and service worker with Bun and copies static assets to
`dist/`. It copies Ruffle from `@ruffle-rs/ruffle`, including its licenses, then generates the
Workbox precache manifest from the published files and their content hashes. Vercel runs this
command and serves `dist/`.

## Usage

- Game choices are static `<option>` entries in `index.html`
- Game files live in `assets/swf`
- Published assets are precached automatically; no file lists or cache versions need manual updates

Workbox updates changed assets and removes obsolete cache entries while reusing unchanged files. A
new service worker waits for the in-app `Reload` action before taking over open pages. Other tabs
keep running their current game until reloaded.

## Development

On Linux, run `bun playwright install-deps chromium` once if Chromium lacks system libraries.

```bash
bun check:all
```

Run `bun check:fix` to apply supported fixes before the full check. For static checks only, use
`bun check:static` or `bun check:static:fix`.

`bun check:offline` installs Playwright Chromium, builds `dist/`, and verifies offline playback and
service-worker updates in Chromium. Failure artifacts are written under `test-results/`.

## License

[MIT](LICENSE)
