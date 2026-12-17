# 0001: Plain HTML, CSS and JavaScript (no build step)

- **Date:** 2026-12-17
- **Status:** Accepted

## Context
The portfolio is moving from Framer to hand-coded files. This machine has no Node, npm, Python or Git
installed, and this is the owner's first coded project, so the setup should be as easy to understand as possible.

## Decision
Use plain HTML, CSS (custom properties + `@import`) and vanilla JavaScript ES modules. No bundler,
no framework. Preview with `tools/serve.ps1`, a small PowerShell static server.

## Consequences
- **Good:** nothing to install; every file is readable; what you write is what the browser runs.
- **Good:** the folder layout (`assets/css`, `assets/js/modules`, `content`, `pages`) carries over if we
  later adopt Vite or Astro.
- **Trade-off:** no minification, no shared HTML partials (nav/footer are repeated per page), and CSS
  `@import` costs a few extra requests. Fine at this size.
- **Revisit when:** there are many pages, or we need a CMS, image optimisation or a deploy pipeline.
