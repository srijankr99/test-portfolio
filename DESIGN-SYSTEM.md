# Design system

A lean system. **Everything visual comes from `assets/css/tokens.css` (values) and `assets/css/base.css` (text styles).** Components only reference those. When something new is needed, add it here first, then use it.

## The rules

1. **No raw values in components.** No hex colours, no pixel font sizes, no one-off spacing. Use `var(--token)`. (The only exceptions are the alpha mask stops in `id-card.css`, which are not colours.)
2. **Need something new?** Add a token in `tokens.css` (and its dark value if it is a colour), add a line to this file, then use it.
3. **Reuse before you build.** Check the component list below. A list of things is a `.rows`; a switcher is `.tabs`; a big number is a `.tile` or `.stats`.
4. **Serif is for headings only** (`h1` to `h3`). Everything else is sans, with mono for small labels.
5. **Themes:** light is the default, dark overrides live under `[data-theme="dark"]` in `tokens.css`. Never write theme-specific CSS in a component unless a token cannot do it.
6. **Mobile first.** Breakpoints: 640px and 1024px.
7. **Space is the hierarchy.** Prefer more space over borders, boxes and colour.

## Colour tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-bg` | `#FAF7F2` | `#151312` | Page background |
| `--color-surface` | `#FFFFFF` | `#1E1B19` | Cards, active tab, chips |
| `--color-track` | 6% ink on bg | same | Tab switcher track |
| `--color-ink` | `#151312` | `#F3EEE8` | Main text |
| `--color-ink-soft` | `#4D4743` | `#CFC7BF` | Body and lead text |
| `--color-ink-faint` | `#6B6460` | `#A39A93` | Meta, labels, muted text |
| `--color-line` | `#E6E0D8` | `#332E2B` | Hairlines, borders |
| `--color-accent` | `#E84343` | `#FF6B5E` | Signature coral: buttons, panels, highlights |
| `--color-accent-ink` | `#FFFFFF` | `#151312` | Text on coral |
| `--color-accent-text` | `#C92F2F` | `#FF6B5E` | Coral for small text (readable) |
| `--color-mint` | `#A8C8BE` | `#7FB3A5` | Secondary: swash, contact image panel |
| `--color-focus` | `#2457FF` | `#8AA4FF` | Focus ring |
| `--color-shine` | white 40% | white 40% | Shine band on the ID card photo |
| `--color-shadow` | rgb triplet | rgb triplet | Used as `rgb(var(--color-shadow) / 0.2)` |
| `--color-card`, `-card-ink`, `-card-soft` | cream | cream | ID card (same in both themes) |
| `--color-green`, `--color-blue` | project tints | | Work cards and case studies |
| `--color-on-green`, `--color-on-blue` | | | Text on those tints |
| `--swatch-*` | | | Real brand colours shown in case studies |
| `--color-stage`, `-stage-ink`, `-stage-faint`, `-stage-line` | near black | darker | Stage panel for dark Figma renders |

Use coral with restraint: the primary button, the portrait panel, eyebrow labels, small highlights.

## Text styles

Set in `base.css`. Headings get their style from the element; the classes give the same style to anything else.

| Style | Element / class | Font | Size token |
|---|---|---|---|
| Display | `.t-display` (page titles, Contact) | Serif | `--text-display` |
| H1 | `h1`, `.t-h1` | Serif | `--text-hero` |
| H2 | `h2`, `.t-h2` | Serif | `--text-2xl` |
| H3 | `h3`, `.t-h3` | Serif | `--text-xl` |
| Lead | `.t-lead` | Sans | `--text-lg` |
| Body | `.t-body` (default) | Sans | `--text-base` |
| Small | `.t-small` | Sans | `--text-sm` |
| Label | `.t-label`, `.eyebrow` | Mono, uppercase | `--text-xs` |
| Muted | `.t-muted` | any | colour only |

Other tokens: `--lh-tight`, `--lh-body`, `--weight-regular`, `--weight-medium`, `--tracking-label`.
Fonts: `--font-serif` (Instrument Serif), `--font-sans` (Inter), `--font-mono` (system mono).

## Spacing, shape, motion

- **Space scale:** `--space-1` (0.25rem), `-2` (0.5), `-3` (0.75), `-4` (1), `-5` (1.5), `-6` (2), `-7` (3), `-8` (4.5), `-9` (7).
- **Case study sizes:** `--measure` (42rem reading column), `--stage-max` (70rem), `--progress-h` (2px).
- **Layout:** `--gutter` (page side padding, grows at 640 and 1024), `--section-gap` (space between sections), `--container` (72rem), `--nav-h`.
- **Radius:** `--radius-sm` 6, `-md` 12, `-lg` 20, `-xl` 32, and `999px` for pills.
- **Motion:** `--ease-out`, `--dur-fast` 180ms, `--dur-base` 320ms, `--dur-slow` 700ms. Animate `transform` and `opacity`. Always honour `prefers-reduced-motion` (already global in `base.css`).

## Components

| Component | Class | File | Notes |
|---|---|---|---|
| Nav | `.nav` | `nav.css` | Sticky, opaque, theme toggle inside. Links: Work, About, Contact. |
| Buttons and links | `.btn`, `.link-arrow`, `.tag` | `button.css` | One primary button style (coral). |
| Rows | `.rows` > `.row` | `rows.css` | The list pattern: muted meta left, content right. Use `details.row-wrap` for expandable rows. Used for experience, side projects, writing, contact. |
| Tabs | `.tabs` + `.tabpanel` | `tabs.css`, `modules/tabs.js` | Pill switcher. Add a tab by adding a button and a panel. |
| Project card | `.project-card` | `project-card.css` | Set `--tint` inline to the project colour. |
| Portrait card | `.hero-visual` | `portrait-card.css` | Coral panel, portrait, mint swash, chips. Used on About. |
| ID card | `.id-stage` | `id-card.css`, `modules/id-card.js` | Hangs from the nav on Home, drops in, sways. |
| Stats | `.stats` | `stats.css` | Big number plus mono label. |
| Case study | `.case`, `.case-section`, `.tile`, `.swatch`, `.screens`, `.case-next` | `case-study.css` | Set `--tint` and `--on-tint` on `<main class="case">`. |
| Contact page | `.contact` | `contact.css` | Uses `.rows` for the detail lines. |
| Footer | `.footer` | `footer.css` | Heading links to the contact page. |
| Case story layout | `.story`, `.story-section`, `.cols`, `.insights`, `.tradeoff`, `.steps` | `case-story.css` | Process-led case study: narrow reading column (`--measure`), `.stage`/`.tiles`/`.cols` break out to `--stage-max`. Section heads are `.story__head` (eyebrow number, claim h2, one-line sub). |
| Stage | `.stage` | `stage.css` | Dark rounded panel (`--color-stage`) for Figma renders, with a verb-led `figcaption`. Image slots use `data-fallbacks` so dropping a file in makes it appear. |
| Timeline | `.timeline` | `timeline.css` | Vertical on mobile, horizontal from 1024px. `li` holds `time`, `h3`, `p`. |
| Flow diagram | `.flow`, `.flow__node`, `.flow__branch` | `flow.css` | Information architecture as nested lists. Put it in a `.stage`; scrolls sideways on mobile. |
| Side index and progress | `.case-index`, `.case-progress` | `case-index.css`, `modules/case-index.js` | Fixed numbered index (1200px and up, coral dot on the current section) and a 2px reading bar under the nav. |
| Sound | `#sound-toggle` | `modules/sound.js` | Synthesized hover, click and ID card sounds (no files). Mute button in the nav, choice saved. |
| Reveal | `[data-reveal]` | `reveal.css` | Fade up on scroll. |

## How to add things

- **A new colour:** add `--color-name` to `:root` and to `[data-theme="dark"]` in `tokens.css`, then add a row to the colour table above.
- **A new text style:** add the size token, add a `.t-name` class in `base.css`, add a row to the text table above.
- **A new project:** copy `docs/templates/case-study-template.html` to `pages/work/`, set `--tint`, add its colour as a token, add a card on Home.
- **A new side project, job or hobby:** add a `.row` to the matching panel in `index.html`. Nothing else changes.
- **A new component:** create `components/name.css`, use tokens only, add it to `main.css` and to the table above.
