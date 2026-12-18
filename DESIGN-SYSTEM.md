# Design system

The site uses the "Tabfolio" system, measured from the reference site plum-rectangle-244758.framer.app and adopted on 2026-12-18. Every value below lives in `assets/css/tokens.css`. Components read tokens only, so a change there changes the whole site.

## The rules

1. **One typeface.** Manrope, weights 500 and 600 only. No serif anywhere.
2. **Every colour is a token.** No hex values in component CSS. The one exception is standalone SVG logo files (tools, socials).
3. **Calm and quiet.** Pale canvas, near-black ink, muted grey for body text, one red accent (the red of the ID card) used sparingly: focus rings, hovers, text selection, the copy toast and the current-page mark in the nav.
4. **Dashed lines divide lists and sections**, not boxes or shadows. Surfaces are flat tints.
5. **Round, but consistent.** Cards 20px, buttons 44px tall pills, chips fully round.
6. **Motion is short and soft.** 200ms for hovers, 400ms for UI, 700ms for reveals. Everything respects `prefers-reduced-motion`.
7. **No em dashes or en dashes in site files.** Use commas, colons, full stops, or "to" for ranges.
8. **Light is the reference theme.** Dark is derived and lives under `[data-theme="dark"]`.

## Colour tokens

| Token | Light | Use |
|---|---|---|
| `--color-bg` | #FAFAFA | Page, active nav tab, text on dark buttons |
| `--color-ink` | #04111F | Headings, primary text, primary button |
| `--color-text-muted` | #717880 | Body copy, meta, descriptions |
| `--color-text-nav` | #5B5F63 | Inactive nav tabs, footer links |
| `--color-border` | #E8EAED | Dividers, dashed lines, outlines |
| `--color-surface` | #F0F1F3 | Secondary button, tool cards, contact cards |
| `--color-surface-2` | #F0F2F5 | Skill chips, form tags |
| `--color-nav-glass` | rgb(218 218 230 / 0.5) | Nav pill, with a 10px blur |
| `--color-accent` | #E84343 (dark: #FF6B6B) | The one portfolio colour: focus rings, row hovers, selection, toast, form status, current nav item. `--color-nav-current` is an alias. |
| `--grad-orchid`, `--grad-sky` | #D7A9EB, #C0D8ED | Hero glow and the "glow" experiment tile |
| `--tag-violet-*`, `--tag-green-*`, `--tag-blue-*` | pastel bg plus deep ink | Experiment tiles and tags |
| `--color-card*` | white card, `--color-card-photo` red | The ID card (a light card in both themes; the red photo is a deliberate exception) |
| `--color-stage*` | near-black | Dark frames for Figma renders in case studies |
| `--color-green`, `--swatch-*` | brand colours | Case-study tints and swatches |

Dark values for bg, ink, muted, border, surfaces, accent and the glow are defined in `[data-theme="dark"]`.

## Text styles

| Style | Size | Notes |
|---|---|---|
| Display (h1) | 40px, 36px tablet, 34px mobile | Line height 1.1 |
| Page heading (`.t-h2`) | 20px | Name in ink plus a `.muted` second half, the pattern for every section head |
| h3 / h4 | 20px / 17px | Card titles |
| Body | 16px | Line height 1.45 |
| Meta | 15px | Descriptions, facts |
| UI | 14px | Buttons, nav, chips |
| Caption | 12px | Labels, tile kind chips |

## Spacing, shape, layout

- **Spacing scale:** 4, 8, 12, 16, 20, 32, 40, 80, 120 px (`--space-1` to `--space-9`). Mobile shrinks the two largest.
- **Radius:** 8, 10, 12, 16, 20 px and full (`--radius-xs` to `--radius-full`).
- **Container:** 1280px max, page padding 64px (40px tablet, 20px mobile). Section padding 80px (40px mobile).
- **Breakpoints:** mobile up to 809px, tablet 810 to 1279px, desktop 1280px and up.
- **Hero top padding:** `--hero-pad-top` (140px) clears the floating nav.
- **Reading column:** `--measure` 42rem on case studies, with wide stages up to `--stage-max`.

## Components

| Component | Class | File | Notes |
|---|---|---|---|
| Nav | `.nav`, `.nav__links`, `.nav__home` | `nav.css` | Plain text, fixed to the top: the name "Srijan" in the left margin (from 1280px), Work, Experiments, About and Contact in the centre. The current page is the darker text with a small red dot (`--color-nav-current`) under it (it glides between pages with View Transitions). No pill or label. After scrolling, a soft page-coloured wash sits behind it. From 1280px the sound and theme buttons move to the bottom left. |
| Buttons | `.btn--primary`, `--secondary`, `--inverse` | `button.css` | 44px, radius 20. Inverse is for dark cards. |
| Section head | `.section-head`, `.page-head` | `layout.css`, `craft.css` | Heading in ink, second half `.muted`. |
| Project card | `.project-card` | `project-card.css` | Selected work on Home. |
| Experiment tile | `.craft-tile` | `craft.css`, `modules/craft.js` | Square tinted tile. Hover shows a "View details" pill; click opens a dialog with the details. `.craft-grid--feature` makes the first tile large. Drop an image or video into `.craft-tile__media` to replace the lettering. |
| Tool card | `.tool-card` | `tool-card.css` | Icon, name, subtitle. 3 columns on desktop, 2 on tablet, 1 on mobile. |
| Chips | `.chip` | `tool-card.css` | Skill groups on About. |
| Experience accordion | `.exp` | `about.css`, `modules/accordion.js` | Company left, dates and chevron right, details expand left aligned. |
| Contact cards | `.reach`, `.reach-card`, `.reach__cta` | `about.css` | Surface cards with icon, label and value, beside a dark call-to-action card. |
| Form | `.form`, `.field` | `contact.css`, `modules/contact-form.js` | Opens the visitor's email app with the note filled in. |
| ID card | `.id-card` | `id-card.css`, `modules/id-card.js` | Hanging card that fits the first screen, with sound. |
| Rows and roles | `.rows`, `.roles` | `rows.css` | Dashed-divider lists. |
| Footer | `.footer` | `footer.css` | Four columns, copy-email button with a red toast. |
| Case study | `.story`, `.stage`, `.stats`, `.tiles`, `.timeline`, `.flow` | `case-story.css`, `stage.css`, `stats.css`, `timeline.css`, `flow.css` | Process-led layout, a dashed line opens each section. |
| Page rails | `.scroll-ticks`, `.case-index`, `.case-progress` | `case-index.css`, `modules/case-index.js` | From 1280px. Right: tick ruler that fills as you scroll, on every page. Left: numbered "On this page" index, case studies only. A thin reading bar sits under the nav. |
| Reveal | `[data-reveal]` | `reveal.css` | Fade up on scroll. |
| Theme, sound | `#theme-toggle`, `#sound-toggle` | `modules/theme.js`, `modules/sound.js` | Circle reveal theme switch; synthesized hover and click sounds. |

## How to add things

- **A new colour:** add `--color-name` to `:root` and to `[data-theme="dark"]` in `tokens.css`, then add a row to the table above.
- **A new text style:** add the size token and a `.t-name` class in `base.css`, then a row above.
- **A new project:** copy `docs/templates/case-study-template.html` to `pages/work/`, add a card on Home.
- **A new experiment:** copy an existing `<li>` (a `.craft-tile` button plus its `<template class="craft-detail">`) in both the Home grid and `pages/experiments.html`. Change the name, kind chip, tint class (`craft-tile--violet`, `--green`, `--blue`, `--glow`), details and link.
- **A new component:** create `components/name.css`, use tokens only, `@import` it in `main.css`, and add it to the table above.
