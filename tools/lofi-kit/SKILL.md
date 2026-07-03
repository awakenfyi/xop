---
name: web-to-lofi
description: >-
  Turn any live web page into a black-and-white lo-fi wireframe in the Lo-Fi
  Wireframe System style. Use when the user gives a URL (or says "wireframe",
  "lo-fi", "greyscale mockup", "snapshot this page", "strip the design off X")
  and wants a structural HTML wireframe that preserves the layout, section order,
  and every CTA — with no colour and no real imagery. Captures the page in Chrome,
  maps each region to the shared component library, and outputs one self-contained
  HTML file plus design-team annotations.
---

# Web → Lo-Fi Wireframe

Convert any web page into a greyscale structural wireframe using the shared
**Lo-Fi Wireframe System** (`reference/lofi-system.css`). The output looks and
behaves like the PolyAI reference wireframes: black-and-white only, hatch
placeholders for media, every CTA preserved, wireframe annotations for the team.

## The one rule

**No colour. Ever.** Hierarchy comes from greyscale value, weight, size, and
space. The darkest value (`--t1`, #111) is the only accent. If something needs to
stand out, make it dark / big / bold — never coloured.

## Workflow

### 1. Get the target
The user provides a URL. If they gave a company name instead, confirm the exact
URL first. Ask (once, only if unclear) whether they want a **single page** or a
**multi-page prototype** (uses the `.switcher` component).

### 2. Capture the page (Claude in Chrome)
Load the Chrome tools via ToolSearch, then:
- `navigate` to the URL and let it fully render.
- `read_page` / `get_page_text` to pull the real DOM structure.
- Walk the page top to bottom and record, in order:
  - **Nav** — logo text, nav links, right-side CTAs.
  - **Hero** — eyebrow, headline (note any cycling/animated words), sub-copy, all CTAs, and what the hero visual is (image / product UI / video).
  - **Every section** — its purpose, heading, and layout shape (split, grid, table, cards, accordion, stat band, quote, etc.).
  - **Every CTA / button** on the page, with its exact text and hierarchy (primary vs secondary).
  - **Logos / social proof**, stats, testimonials/quotes, FAQ.
  - **Footer** — columns, links, legal line.
- If Chrome isn't connected, tell the user and offer to fall back to a raw fetch (less accurate on JS-rendered sites). Do not silently guess.

See `reference/extraction-checklist.md` for the full capture checklist.

### 3. Map regions → components
Translate each captured region to a component from the system. Full table in
`reference/component-map.md`. The common mappings:

| Source region                     | Lo-fi component |
|-----------------------------------|-----------------|
| Top nav                           | `.nav` + `.logo-lockup` + `.nav-links` + `.nav-right` |
| Hero (split)                      | `.hero` + `.hero-grid` |
| Hero product screenshot / dashboard | UI primitives: `.ui-card`, `.metric-tiles`, `.account-list`, `.compare-table` |
| Hero photo / video                | `.ph` hatch placeholder + `.ph-label` |
| Logo wall                         | `.marquee` + `.logo-item` |
| Stats / results                   | `.bento` grid (use `.bento-dark` for the standout) |
| Feature list / benefits           | `.pillars-3` or `.acc-list` accordion |
| Comparison / pricing table        | `.compare-table` |
| Testimonial / quote               | `.pq-quote` + `.pq-attr` |
| Big single number                 | `.interlude` |
| Bold statement band               | `.dark-strip` + `.strip-grid` |
| FAQ                               | `.faq-list` |
| Lead-gen form                     | `.form-card` |
| Final CTA                         | `.cta-section` |
| Footer                            | `.footer` (+ `.dark` if the source footer is dark) |

### 4. Render one self-contained HTML file
Start from `reference/starter-template.html`. Build the page in captured order.
Rules:
- **Inline the full contents of `reference/lofi-system.css`** into a `<style>` block so the output is a single portable file (don't `<link>` to it).
- **Preserve every CTA's text and hierarchy** exactly as on the source.
- **Replace all imagery** with `.ph` hatch placeholders labelled with what belongs there (e.g. "Hero image · 16:9").
- **Rebuild product UI as greyscale primitives** — never a flat grey box for a dashboard.
- Copy is directional: keep real headlines where useful, but where you're inventing filler add a `<!-- CONTENT BRIEF: ... -->` comment describing intent.
- Add `.wf-label` tags on non-obvious regions.
- Include the fixed `.wf-banner` at the top of `<body>`.
- Close with a `.page-annotation` summarising the structure and flagging any `[CONFIRM]` items.
- Recreate light interactions with the vanilla JS in `reference/interactions.js` (accordion toggle, cycling words, marquee clone, page switcher, scroll-jack) only where the source actually had them.

### 5. Save & present
- Save the `.html` to the user's selected folder (name it `<site>-lofi.html`).
- Present it with the file card and a one-line summary. Offer to iterate on any section.

## Files
- `reference/lofi-system.css` — the complete design system (tokens + components).
- `reference/component-map.md` — every source pattern → component, with snippets.
- `reference/extraction-checklist.md` — what to capture from the page.
- `reference/starter-template.html` — page skeleton to build into.
- `reference/interactions.js` — optional vanilla-JS behaviours.
