# Test Portfolio

A simple, hand-coded UX/product designer portfolio. Plain HTML, CSS and JavaScript: nothing to install or build.

## How to run it

1. Open PowerShell in this folder (in File Explorer: click the address bar, type `powershell`, press Enter).
2. Run:

   ```powershell
   powershell -ExecutionPolicy Bypass -File tools/serve.ps1
   ```

3. Open <http://localhost:5173> in your browser.
4. Edit any file, save, and refresh the browser to see the change.
5. Press **Ctrl+C** in the PowerShell window to stop the server.

> Why a server? The JavaScript uses ES modules, which browsers refuse to load when you double-click an HTML file.

## What each folder is for

| Path | What lives there |
|---|---|
| `index.html` | The home page: hero with the hanging ID card, two highlighted projects, and an Experiments tile grid. |
| `pages/about.html`, `pages/experiments.html`, `pages/contact.html` | About, all Experiments (tiles that open a details dialog, plus Writing) and Contact (Get in touch cards and a short-note form that opens your email app). |
| `DESIGN-SYSTEM.md` | The Tabfolio design system: colours, text styles, spacing and components. Read it before changing styles. |
| `pages/work/` | One HTML file per case study (`updeed.html`, `upsc-pro.html`). |
| `docs/templates/` | `case-study-template.html`: copy it to start a new case study. |
| `assets/css/` | Styles. `tokens.css` (colours, fonts, spacing), `base.css` (resets), `layout.css` (page grid), `main.css` (imports all). |
| `assets/css/components/` | One CSS file per piece of UI: `nav.css`, `rows.css`, `tabs.css`, `id-card.css`, `footer.css` and so on. |
| `assets/js/` | `main.js` is the entry point that switches on each behaviour. |
| `assets/js/modules/` | One JS file per behaviour: `theme.js` (light/dark), `nav.js`, `reveal.js`, `id-card.js`, `image-fallback.js`. |
| `assets/images/profile/` | Your portrait (`srijan-portrait-cutout.png`) and a placeholder. |
| `assets/images/projects/` | Case-study images, one folder per project (`updeed/`, `upsc-pro/`). |
| `assets/images/icons/` | Small icons and logos. |
| `assets/fonts/` | Self-hosted fonts (empty for now). |
| `content/` | The words for the site, as plain text/JSON: the source of truth for copy. |
| `docs/research/` | Research notes about reference sites and the old Framer site. |
| `docs/references/` | Inspiration screenshots (e.g. the ID card reference). |
| `docs/decisions/` | Short notes explaining *why* we chose things. |
| `tools/` | Helper scripts, e.g. the local server. |
| `CONTEXT.md` | Project memory: goals, decisions, status and a log of what's been done. |

## Common tasks

- **Change colours, fonts, spacing:** edit `assets/css/tokens.css`: everything else reads from it. Dark theme values live under `[data-theme="dark"]`. Rules are in `DESIGN-SYSTEM.md`.
- **Add a new project:** copy `docs/templates/case-study-template.html` into `pages/work/`, rename it, and add a card in the "Selected work" section of `index.html`.
- **Change your photo:** replace `assets/images/profile/srijan-portrait-cutout.png`.
- **New component:** add `assets/css/components/thing.css` and an `@import` line in `assets/css/main.css`.

Anything marked `TODO` in an HTML comment is waiting for the owner to confirm.
