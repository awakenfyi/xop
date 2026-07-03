---
name: xop-lofi
description: >
  Build any visual surface — doc, deck, website page, or chart — in the
  awaken.fyi lofi system: greyscale only, hierarchy from value, no motion.
  Use when the user asks for a lofi doc, briefing, deck, slides,
  presentation, wireframe, landing page, chart, or graph, or says
  "make it lofi", "in our style", "brand style". Not for final production
  visual design with an approved colour palette.
argument-hint: "<doc|deck|site|chart> <what it's about>"
---

# xop-lofi

One design system, four surfaces. Governed by `DOP-01-value-does-the-talking`
(same folder): greyscale ramp only, one dark accent per page, no animation,
hierarchy from value, weight, size, and space. Every output is a single
self-contained HTML file — inline the styles you use, link nothing.

## Route by surface — load only what you need

| Surface | Start from | Use for |
|---|---|---|
| **doc** | `tools/xop-storm/report-template.html` | briefings, reports, long-form docs |
| **deck** | `tools/lofi-kit/deck-template.html` | presentations · fixed stage, TOC + arrow keys, no motion |
| **site** | `site/wireframes/home-lofi.html` | landing pages, wireframes (or run web-to-lofi on a URL) |
| **chart** | `tools/lofi-kit/lofi-charts.css` | columns, h-bars, stacked, line/spark SVG, donut, big stat |

Design canon (read when judgment is needed, not by default):
`tools/lofi-kit/brand-guidelines-lofi-v0.1.html` — voice, hierarchy, the deck
that defines the look.

## The tokens — never invent others

```
paper #f6f6f3 · bg #fff · ink #111 · muted #555 · soft #888
line #d8d8d4 · line2 #bfbfba · dark #0b0b0b
mono for labels/data · sans for prose · dark specimen = the one accent
```

## Chart rules (the Gate)

- Series ramp dark→light: `#111 → #555 → #999 → #ccc` + 45° hatch for "other".
- Heights/widths ARE the data — never truncate an axis or restyle a
  proportion to look better. Greyscale must keep the numbers true.
- Every chart: title, mono sub (source · period), and the number printed
  on or beside the mark.

## Ship checklist

- [ ] Renders correct with no network (self-contained one file)
- [ ] Zero hex values outside the ramp; zero `@keyframes`/`transition`
- [ ] One dark specimen max per page/slide
- [ ] Prints legibly in black and white
- [ ] A stranger gets the point in ten seconds

If the user asks for colour or motion: that's the production-design phase —
surface the phase change (DOP-01 release), don't silently comply or refuse.
