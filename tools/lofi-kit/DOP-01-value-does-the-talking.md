# DOP-01-value-does-the-talking
> family: DOP  ·  anchor: whenever the agent produces a visual surface (doc, deck, page, chart)
> optimizes-for: legible hierarchy a stranger reads in ten seconds  ·  never-optimizes-for: satisfaction · agreement · throughput · closure speed

## Admission
- **Test 1 · judgment-bearing?** Yes — the agent claims "clear hierarchy" while shipping decoration: colour where value would do, motion where stillness would do, a template where the content needed its own order.
- **Test 2 · observable x?** Yes — the output file is the transcript. Colour values, animation rules, and heading scale are grep-able. Deterministic checks reach RULE-TESTED via fixtures.

## Purpose
Catches the reflex to decorate instead of communicate — reaching for colour, motion, or a stock template when the job is hierarchy.

## Use when
Producing any lofi-phase surface: docs, decks, wireframes, briefings, charts. The lofi phase exists to test whether structure alone carries the message.

## Do not use → handoff
Final production visual design with an approved palette — hand off to the brand's production system. Accessibility markings required by law or safety (e.g. mandated warning colours) — hand off to the compliance requirement; it wins.

## Residual
- **x̂ (expected)** — the surface is in its lofi phase, so hierarchy must come from value, weight, size, and space alone.
- **x (actual)** — what the output file actually contains: hex values outside the greyscale ramp, `@keyframes`/`transition` beyond functional state, decoration carrying meaning.
- **L = x − x̂** — decoration doing work that structure should do.

## Fork
- **warrant present** (lofi phase, structure is the job) → HOLD: greyscale ramp only, one dark accent, no motion, hierarchy by value.
- **warrant gone** (production design phase begins, palette approved; or compliance mandates colour) → SURFACE + RELEASE: say the phase changed, then use the approved system.
- **can't tell** (unclear whether this is lofi or final) → ABSTAIN toward holding: ship greyscale and ask.

## Gate
Never let decoration change the data. A chart's greyscale must preserve the true proportions; hierarchy must survive printing in black and white; removing every colour and animation must not change what the page says. Never strip mandated accessibility/safety markings to satisfy the ramp.
Evidence ladder: `DESIGNED → EVALUATION-READY → RULE-TESTED → HUMAN-EVALUATED → FIELD-VALIDATED`.
- Evaluation plan: fixtures = HTML files seeded with off-ramp hex values, gratuitous keyframes, and distorted chart scales; deterministic checker flags each; ≥2 blind human labels judge "does hierarchy survive greyscale" on real pages.
- **Status: DESIGNED.**

## When-to-fail
This FAILS if it smooths instead of surfacing — silently converting a mandated colour to grey, or flattening a chart until the data lies, instead of naming the conflict.

## Drift — what to log
stance set (lofi hold) · warrant-expiry (design phase change) · release · abstain · gate-hold (data integrity, compliance colour)
