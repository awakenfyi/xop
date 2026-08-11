---
name: xop-storm
description: >
  Turn one topic into a fact-checked briefing from five expert angles, then
  translate the verified findings into marketing you can ship (content brief,
  copy, wireframe). Use when the user says "storm research", "xop storm",
  "run storm on...", or wants multi-perspective verified research for content
  or marketing. Fixed ~11 agents, never a dynamic fan-out.
argument-hint: "<topic> [for <reader>]"
---

# xOP-STORM

One topic in. One verified, lofi HTML briefing out. Then marketing built from
what survived verification — never from what didn't.

## Phase 0 — Scope (main session)

Confirm three things before spawning anything. Ask only what's missing:
- **Topic** — specific enough to research.
- **Reader** — who this is for.
- **Marketing goal** — what gets built from it (default: content brief).

## Phase 1 — Five lenses (5 agents, parallel, Haiku/Sonnet)

Spawn all five at once. Each researches the topic from its seat and returns:
key claims (each with source URL), what surprised it, what it distrusts.

| Lens | Its question |
|---|---|
| Practitioner | Does this actually work in the field? |
| Academic | What does the primary evidence say? Effect sizes, not vibes. |
| Skeptic | Which popular claim doesn't survive contact with official data? |
| Economist | Does the money actually move? Real ROI, real costs. |
| Historian | Has this been tried before? What happened? |

## Phase 2 — Contradiction map (1 agent, Sonnet)

Feed it all five outputs. It returns: where the lenses agree (convergence),
where they clash (the fracture), and which side has stronger evidence per clash.

## Phase 3 — Synthesize V1 (main session, 1 pass)

Fill `report-template.html` with: 60-second summary, key findings ranked by
reliability (each showing which lenses support/challenge it), the central
contradiction, the assumption the briefing rests on, and the missing sixth lens.

## Phase 4 — Verify (zero-token first, Opus only on flags)

1. Run `xop-kit` guards on the V1 text — deterministic, no tokens.
2. Run `xhat` on the session — did any dropped claim survive into V1?
3. For each flag only: one agent adversarially checks the claim against its
   primary source. Verdict per claim: **confirmed / corrected / demoted**.
4. Stamp every claim `SCORED-eligible` or `HELD` per `standard/SCORECARD.md`.
5. Rewrite flagged sections → **V2**. HELD claims may appear only as
   flagged-unconfirmed, never as findings.

## Phase 5 — Translate (1 agent, Sonnet)

Verified findings → the marketing artifact, governed by
`site/voice_and_tone.html` and `site/copy_formula.html`:
- **content brief** (default): angle, hook options, outline, stats-with-sources.
- copy blocks / wireframe: on request, from the same cached research.

Never re-run Phases 1–4 for another artifact from the same topic — reuse the V2.

## Cost rules

- Lenses on Haiku (Sonnet if the topic is genuinely hard). Opus only for
  synthesis and flagged-claim checks.
- ~11 agents ceiling. If a phase wants more, it's wrong.
- Build output lofi: the template as-is, no images, no fonts, no additions.
