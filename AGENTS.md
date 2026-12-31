# AGENTS.md

Personal portfolio site by Germán J.E. Dieser. Static HTML/CSS + vanilla JS, no build step, no package manager.

## Files

- `index.html` — main page: hero with interactive blocks, projects, about, certificates, C++ tutorials, game dev preview, contact. No Bootstrap.
- `css/sitio.css` — shared by `index.html` and `gamedev.html`. Colours and fonts are variables at the top; `--veil` sets how much the blocks show behind sections.
- `js/sitio.js` — shared: language switch, menu, video facade, canvas background. Load it before the page script.
- `js/principal.js`, `js/gamedev.js` — content arrays of each page.
- `gamedev.html` — red-themed page (`data-page="gamedev"` on `<html>`): Unity games, playable demos viewer, 3D models, contact.
- `demos/` — one standalone HTML file per small game, shown in an iframe on `gamedev.html#demos`. To add one: create `demos/<name>.html` and add a line to `demos` in `js/gamedev.js`. Optional shared `demo.css` and `demo.js` (language and height sync).
- `games.html` — original arcade page (old design), not linked. Its games now live in `demos/`.
- `propuesta/index.html` — self-contained redesign demo (own CSS/JS, no Bootstrap) with four switchable looks: `?look=fusion|faro|bloques|snake`, `?lang=es|en`. Not linked from the live pages.
- `estilos.css` — old design, only used by `games.html`.
- `icons/`, `images/` — static assets. `images/certificate/` feeds the carousel. `images/3D/web/` holds light copies of the renders; pages use those.

## Conventions

- **Bilingual on `index.html`, `gamedev.html` and demos**: write each text twice with `class="es"` and `class="en"` (`two(es, en)` in JS); `data-lang` on `<html>` picks one and the choice is saved.
- **Bilingual on the old pages**: duplicate each block with `class="lang es active"` and `class="lang en"`. `switchLang()` in each page toggles `.active`; `.lang { display: none }` lives in `estilos.css`. If you add text, add both languages, or the other language keeps stale/empty content.
- Old pages: Bootstrap 5.3 comes from CDN and is the base for navbar/carousel/buttons. Custom styles go in `estilos.css`; avoid new inline `style=""` (there is legacy inline styling in `games.html`).
- Visual language: `index.html` background `#101114`, accent `#00AFDB`; `gamedev.html` background `#130d0e`, accent `#ff4d4d`; both use `Familjen Grotesk` titles, `Instrument Sans` body, `--nav` (`Chakra Petch`) for the whole navbar and brand. `propuesta/tipografias.html` compares navbar fonts.
- `DEV / G-DEV` switch (`.modo`) links both pages; the transition is CSS cross-document view transitions (section 8 of `sitio.css`), with plain navigation as fallback.
- Text over the canvas goes inside `.txt`: `js/sitio.js` dims the cubes behind it so it stays readable.
- Never name a function like a window method (`open`, `close`…) in page scripts: it broke the demos in Chrome with extensions.
- Visual language (old pages): dark animated gradient body, `Press Start 2P` for headings/brand, `Gowun Dodum` for body copy, accent `#00AFDB`, translucent black cards with blur/glow.
- Anchor navigation (`#inicio`, `#proyectos`, …) and `id` targets are shared with the CSS selectors — renaming an `id` breaks styling.

## Working on it

- VS Code with the Live Server extension is installed ("Go Live" on `index.html`).
- No Node/Python/PHP toolchain installed on this machine. Verify by opening the HTML directly, or serve statically and check with Chrome (installed at `C:\Program Files\Google\Chrome\Application\chrome.exe`, supports `--headless=new --screenshot`).
- Preview one page: `start index.html` (Windows). For relative assets and iframe-based responsive checks, use a static server.
- There are no tests or linters. Verification is manual: click through the flow, resize to ~360 px, and confirm both languages.
- `AGENTS.md` is the only instruction file; keep it in sync when adding a page.
