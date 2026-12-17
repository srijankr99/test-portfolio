# Design reference: madebyadi.cc

Research snapshot, 2026-12-17, by the Research session.
Source: https://madebyadi.cc/ (raw HTML plus the three linked stylesheets, read in memory; no files downloaded).
Case-study pages linked from the home page were noted but not read in full: `/work/defund-capital` and `/work/coltzan-capital`.

This is a study of patterns only. No copy from the site is reproduced beyond a few words needed to name a section.

---

## 1. Page structure and section order (top to bottom)

The page is one column, no hero image, no full-bleed section. It reads like a document.

1. **Header block**: page title line ("Aditya — Product & Brand Designer"), a small avatar (an illustrated portrait, shown at two sizes for light/dark), and an "Updated" date line in mono type.
2. **Intro**: about four short paragraphs. Key roles and places are inline links. The last line holds the contact row (X profile and email).
3. **Section nav**: three text labels, Case Study · Projects · Terminal. These sit as plain text links, not a bar.
4. **Recent Clients**: a heading and a horizontal rule, then a list of client rows (see §4).
5. **Work galleries**: each case study is a full-width sequence of images under the client row. Two are linked; each gallery has around 8 to 10 images.
6. **Footer**: not clear from the raw HTML. The contact row in the intro may do the job.

Layout constants read from the CSS:
- Content column: `max-width: 506px` (used twice), so the text column is narrow and the images are wider than the text.
- Page padding: `padding: 80px 20px 150px` on the main block, so the bottom gets more space than the top.
- Padding changes at `max-width: 768px` and `max-width: 600px`.

## 2. Navigation

- A text-only nav in the form of three labels. No logo bar, no hamburger in the markup. Sticky state and position are not visible in the static HTML.
- Theme toggle: a small sun/moon switch, 53 × 28 px, pill-shaped (`border-radius: 999px`), on a surface colour. This is a real UI control that other pages could borrow.

## 3. Hero treatment

- No big display headline. The first thing on the page is a small title line and an avatar, then running body copy. The hero is text-led.
- Avatar: an illustration, not a photo, shown small.
- The heading size and typeface for the title line are not set in the body rules I could read, so I cannot confirm them. The body text is set at **14px / 18px line-height**.

## 4. Work list and cards

- Work is a **text list**, not a card grid. Each row is: year (2026) + client name. Linked rows go to a case page. Five rows are marked "Coming soon" with a small tag and no link.
- Rows are separated by space and a rule, not by boxes.
- Case studies are **image-first**: galleries of large images with almost no text, stacked vertically. Images are requested at full width (srcset up to 3840 px) and lazy-loaded.
- No hover card, no shadow, no image overlay. Hover feedback, where it exists, is opacity.

## 5. Type

- **Family:** Geist (sans) for everything in body, and **Geist Mono** for small labels (tags, dates, the "Updated" line, annotation tags). No serif.
- **Sizes seen in CSS:** 14px (body, most common), 12px (most common secondary), 16px and 10px in a few places. Line heights 13, 16, 18 and 21 px.
- **Weights:** a variable font range `100 900`; body uses 400.
- **Feel:** small and tight, very little size contrast. Hierarchy comes from space and mono labels rather than large headings. Font smoothing is set to antialiased.
- `text-rendering: optimizelegibility` on body.

## 6. Colour palette (approximate hex)

Light (default):
| Role | Value |
|---|---|
| Background | `#fcfbfc` |
| Foreground text | `#1d1d1d` (set as RGB triplet `29 29 29`; text is `rgb(var(--fg-rgb))`) |
| Surface (raised panels, toggle) | `#f5f5f5` |
| Raised | `#fcfbfc` |
| Hairline inset | `#00000040` |
| Foreground at 50 / 40 / 20 / 15 / 10 % | alpha steps of the text colour (for rules, muted text, borders) |

Dark (`data-theme=dark`):
| Role | Value |
|---|---|
| Background | `#0a0a0a` |
| Foreground text | `#ededed` |
| Surface | `#161616` |
| Raised | `#242424` |
| Hairline inset | `#ffffff4d` |

Accent theme (`data-theme=blue`): background `#417dff`, text white, surface `#366ee8`, raised `#5a8fff`. Accent set: pink `#ff41d0`, blue `#417dff`, orange `#ff7328`. The accents appear mostly as small highlights and are not used for big areas.

Key lesson: the palette is one neutral pair with alpha steps for everything else. There are no decorative colours in the base theme.

## 7. Spacing rhythm

- Vertical gap between items in a stack: **30px** (the most common gap, used seven times), with smaller gaps of **12px** and **5px** for tight groups.
- Top padding of blocks: **32px** (seen twice).
- Page padding: 80px top, 20px sides, 150px bottom.
- Column width: **506px** text column. Gallery images are wider than the text column.

Overall rhythm: generous vertical breathing room between sections, tight line-height for text, very few boxes.

## 8. Motion and hover

- Shared easing: `cubic-bezier(.2, .8, .2, 1)` and an ease-out `cubic-bezier(.16, 1, .3, 1)`.
- Durations: **.12s** for opacity on small controls, **.22s** for opacity + transform, **.24s** for theme colour changes, **.18s** for transform on tags.
- Fade-in keyframe at **.2s** on the page's interactive layers.
- Theme switch: when the theme changes, `background-color`, `colour`, `border-color` and `box-shadow` transition together over .24s, and only during the change (a `theme-transition` class is applied briefly).
- There is an annotation/draw layer: crosshair cursor, mono tags that fade in with a small delay (`--delay`), and a caret element. This is an interactive extra, not essential to the layout.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` is present and sets durations to 1 ms. Good practice to copy.

## 9. Footer

- Not visible as a separate block in the raw HTML. The intro's contact row (X and email) acts as the contact area.

## 10. Mobile

- Breakpoints in the CSS: **768px** and **600px**. At 768px and below the page padding changes. At 600px a further padding change applies.
- The avatar uses `sizes` that drop from 128 px to 64 px on small screens.
- Images are fluid (`width: 100%`), so galleries stack naturally.

---

## 11. Patterns most worth borrowing for a simple UX portfolio

1. **Text-led hero with a small title line and short bio.** No giant headline; the intro carries the weight. Fits a calm, UX-first portfolio.
2. **Narrow text column (around 500px) with wider image galleries.** Keeps reading comfortable and lets the work breathe.
3. **Work as a plain list of rows with year and client name.** Clear, scannable, and easy to extend with "Coming soon" rows.
4. **Image-first case studies, one image per screen.** Let the work do the talking; add minimal copy around it.
5. **One neutral background and text pair, plus alpha steps for borders and muted text.** Makes theming and dark mode almost free, and fits the "tokens in CSS custom properties" decision in CONTEXT.md.
6. **Mono labels for metadata** (dates, tags, "Updated" line) against a sans body. Adds a quiet, technical texture without a second display face.
7. **A theme toggle as a small pill switch** in the header or footer, with a colour transition over about .24s.
8. **Generous vertical spacing (about 30px between stacked items, 80px top padding), with few boxes.** Whitespace does the structural work.
9. **Respect `prefers-reduced-motion`** by cutting transitions to near-zero, as this site does.
10. **Short, quick transitions** (.12s to .24s, one shared ease curve) rather than long decorative animations. Matches the calm tone the ID-card brief asks for.

## 12. What could not be confirmed

- Exact hero title size and weight (not set in the body rules I could read).
- Whether the nav is sticky, and its exact position.
- The footer's visual treatment.
- Hover treatment on work rows (no hover rule found for those rows in the CSS I read).
- The case-study layout beyond its image gallery (the two linked pages were not read in full).

To settle these, a rendered-page check in a browser with devtools would be needed.
