# xOP-STORM — design spec

**Status:** DESIGNED · planned in Opus 4.8 · build handed to Fable · lofi first
**Home:** `labs/xop-storm/` (sibling to `labs/xop-swarm/`)
**One line:** Turn one topic into a verified, xOP-governed, multi-perspective briefing — then translate the verified findings into marketing you can ship *in the wild* (content, copy, wireframes).

---

## What it is (and what it is NOT)

STORM (Stanford) gives the **engine**: five expert lenses → contradiction map → synthesis → adversarial verify. xOP-STORM is that engine with two things bolted on that make it *ours*:

1. **Governance** — verification is an xOP scoring pass, not a vibe. Claims exit stamped `SCORED-eligible` or `HELD` (`standard/SCORECARD.md`, `standard/CONSTITUTION.md`).
2. **Marketing translation (Phase 5)** — plain STORM stops at a briefing. We add a layer that turns *verified* findings into marketing artifacts, governed by our own voice as xOP rules (`site/copy_formula.html`, `site/voice_and_tone.html`, `site/messaging_deck.html`, `site/wireframes/`).

It is NOT a 100-agent deep-research run. Fixed ~11 agents, cheap models on the lenses, zero-token review. Cost is bounded by design.

---

## Pipeline

```
Phase 0  SCOPE        topic + reader + marketing goal            [Opus, 1 call]
Phase 1  LENSES       5 research lenses, parallel                [Haiku/Sonnet ×5]
Phase 2  CONTRADICT   contradiction map — where do they clash    [Sonnet]
Phase 3  SYNTHESIZE   → lofi HTML briefing (V1)                  [Opus]
Phase 4  PEER REVIEW  zero-token gate, then Opus on flags only:
           4a  xop-kit Guards   (deterministic, 0 tokens)
           4b  xhat drift score (did a HELD claim survive?)      (0 tokens)
           4c  Opus adversarial pass — ONLY on Guard/xhat flags  [Opus, bounded]
           → V2 briefing: each claim stamped, sources confirmed/corrected/demoted
Phase 5  TRANSLATE    verified findings → marketing artifact      [Sonnet, xOP voice rules]
           v1: content brief   ← lofi target (this build)
           v2: copy blocks     (later)
           v3: web wireframe    (later)
```

**Research is cached once (Phases 1–4) and reused across every Phase-5 artifact** — don't re-run STORM per asset.

---

## The five lenses (Phase 1)

Kept as Stanford-5, research-truth optimized — they catch factual blind spots that marketing personas miss. Marketing spin is quarantined to Phase 5.

| Lens | Finds the hole in… |
|---|---|
| Practitioner | "does this actually work in the field" |
| Academic | evidence quality, effect sizes, primary sources |
| Skeptic | the too-good claim, the survey-vs-official-data gap |
| Economist | does the money actually move; ROI reality |
| Historian | has this been tried before; what happened |

*Override point:* swap to marketing lenses (buyer / brand-guardian / performance-marketer / competitor / skeptic-customer) or a 3+2 hybrid if truth-catching matters less than positioning for a given run.

---

## Cost & quality stack (all real tools, no mythical "pony")

| Axis | Mechanism | Cost |
|---|---|---|
| Research fan-out | fixed ~11 agents, Haiku/Sonnet on lenses | bounded |
| Ops plumbing | **RTK** on git/file/shell | 60–90% off ops |
| Peer review | **xop-kit** Guards + **xhat** drift, Opus only on flags | ~0 tokens for the sweep |
| Build / lofi | **ponytail** (ultra) on the builder | keeps scaffold minimal |

**Note on ponytail:** it is the third-party skill `DietrichGebert/ponytail` (v4.8.4, MIT) — a minimalism-ladder conduct rule (YAGNI → reuse → stdlib → native → dep → one line → minimum). It governs the **build phase** (keeps the skill files + HTML template lofi), *not* research token burn. Must be installed to run; `xop-labs/.../studies/ponytail` is only our field study *of* it.

---

## Model tiers

| Phase | Model | Why |
|---|---|---|
| 0 Scope | Opus | one call, sets the whole run |
| 1 Lenses | Haiku (Sonnet if topic is hard) | parallel, cheap, breadth |
| 2 Contradict | Sonnet | reasoning over 5 outputs |
| 3 Synthesize | Opus | the load-bearing judgment |
| 4c Opus-on-flags | Opus | only where Guards/xhat flag |
| 5 Translate | Sonnet (Opus optional polish) | voice-rule-bound, not open-ended |

---

## Lofi output (this build): content brief

The v1 artifact is a **content brief** — verified findings + reliability rankings + the marketing angle, in a minimal self-contained HTML. It's the substrate copy and wireframes build from later. Lofi = system fonts, no images, structure + reliability badges only. Ponytail enforces this.

Template lives at `labs/xop-storm/report-template.html` (Fable builds it).

---

## Open decisions (Morgan to confirm or leave as-is)

- [ ] Lens set: **Stanford-5 + Phase-5 marketing layer** (default) vs. marketing lenses vs. hybrid.
- [ ] v1 surface: **content brief** (default) vs. copy blocks vs. wireframe.
- [ ] Do we want a thin `pony`-style wrapper skill chaining RTK + xop-kit + xhat into one call, or invoke them separately?

---

## Fable handoff block

> Paste to Claude Fable. Terse by design.

```
Build the xOP-STORM skill scaffold. LOFI ONLY — run under `ponytail` ultra; no gold-plating.

Home: labs/xop-storm/
Create exactly:
  1. SKILL.md            — the pipeline below as an invokable skill
  2. report-template.html — minimal self-contained lofi briefing template
  3. pipeline.md          — the 6-phase run order (0–5)

Pipeline (0 Scope → 1 five research lenses parallel → 2 contradiction map →
3 synth lofi HTML V1 → 4 peer review: xop-kit Guards + xhat first, Opus ONLY on flags →
5 translate verified findings to a CONTENT BRIEF governed by site/voice_and_tone.html
+ site/copy_formula.html).

Lenses: practitioner, academic, skeptic, economist, historian. Cheap models (Haiku/Sonnet).
Verification stamps each claim SCORED-eligible / HELD per standard/SCORECARD.md.
Reference (don't inline): standard/SCORECARD.md, standard/CONSTITUTION.md,
site/voice_and_tone.html, site/copy_formula.html.

Constraints: RTK on all ops. Fixed ~11 agents, never a dynamic fan-out. Research caches once,
reused across Phase-5 artifacts. Template = system fonts, no images, reliability badges only.

Do NOT run a research report yet. Build the scaffold. Return the 3 files + a one-paragraph
"how to run" note. Keep every file minimal.
```
