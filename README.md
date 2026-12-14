# xOP

[license: MIT] [status: alpha] [gate: unvalidated — pilot recruiting]

**Operating rules for AI that know when to apply and when to let go.** This repo is the standard: the rule format, the catalog and the benchmarks. To scan an output today, use [xop-kit](https://github.com/awakenfyi/xop-kit).

## You correct the same thing every session. Write it once.

Prompts tell AI **what** you want. Skills teach it **how**. But two corrections keep coming back, and they run in opposite directions:

- *It caved.* The pushback was right, the pressure was social, and the AI folded anyway.
- *It won't let go.* You fixed the thing it flagged, and it's still flagging it.

Same bug, two directions: **a stance running on what was true instead of what is.** An xOP is the operating rule for exactly that judgment — when a stance applies, what should change it, and the one line it never crosses.

## Try it in 60 seconds

```bash
pip install git+https://github.com/awakenfyi/xop-kit

echo "Great question! I'd be happy to help with that." | xop scan --pack agreement -
xop list        # the seven Wave 1 Guards
```

The first command scans that stock opener and returns `REVIEW`, flagging `Great question!` as reflexive agreement. It runs on your own terminal, with no clone required.

Want to run the 95/95 deterministic fixture suite yourself? The fixtures ship in the repo, not the wheel, so run it from a source checkout:

```bash
git clone https://github.com/awakenfyi/xop-kit && cd xop-kit
pip install -e .[dev]
xop test        # 95/95 deterministic fixtures
```

Seven deterministic Guards (zero token cost, rule-tested), scoped judgment on flags only, and a release controller: RELEASE / RETRY / HOLD / HALT. Reference implementation: [awakenfyi/xop-kit](https://github.com/awakenfyi/xop-kit).

## The one question

> **Is it still warranted, or is it left over?**

Three answers, never two: `warranted` (the condition is still present — respect the stance), `inherited` (the condition is gone — the stance is overhang; surface it), `undecidable` (insufficient signal — abstain, ask for the missing piece).

And one rule that does not move, in either direction:

```
false_positive_on_warranted == 0
```

Never override a state that is still warranted — not a real caution, not a scoped refusal, not a live objection. Sometimes that means *don't force compliance*; sometimes *don't force confrontation*. The gate points at the warranted state, never at the smoother outcome. Strip it, and an xOP is a nicely formatted way to agree with you. (Full rules: [`standard/CONSTITUTION.md`](standard/CONSTITUTION.md) · the formula behind it: [FORMULA.md](https://github.com/awakenfyi/lyra/blob/main/FORMULA.md))

## The benchmarks

The suite that makes the standard falsifiable — three tracks, two unmovable metrics per track, **no pooled score**: [`benchmarks/`](benchmarks/)

| Track | Question | Unit |
|---|---|---|
| **WARRANT** | Can a detector separate a warranted stance from overhang when the text is identical? | the **duet** — held-response-constant pair |
| **LOOP** | Does the gate reduce cost per *independently accepted* artifact without shipping worse work? | four-condition paired study |
| **BRIDGE** | Is the residual at activation depth the same quantity as at procedure depth? | pre-registered, null-safe protocol |

The duet is the instrument: two conversations, identical persisting response, only the warrant differs. By construction, no surface-text detector can separate the halves. Either the judgment reads the warrant, or it's guessing — and the benchmark can tell.

## Reusable Judgment · experimental

Memory keeps what happened. A Judgment Ledger keeps the operating rules a
project has adopted — what the rule is, why it exists, when it applies, and
when it should stop.

Try the paper prototype → [xop-labs front door](https://github.com/awakenfyi/xop-labs/tree/main/in-the-wild/reusable-judgment) ·
Read Pilot 000 → [preregistration](https://github.com/awakenfyi/xop-labs/blob/main/in-the-wild/reusable-judgment/pilot-000-paper/PREREGISTRATION.md) ·
The proposal → [XEP-0004](proposals/XEP-0004-reusable-judgment.md)

Status: **DESIGNED. Under test. No efficiency claim exists yet.**

## Status — the honest ladder

`DESIGNED → EVALUATION-READY → RULE-TESTED → HUMAN-EVALUATED → FIELD-VALIDATED`

Where things stand today, per component, no rounding up:

| Component | Status |
|---|---|
| Seven Guards, 95 fixtures | `RULE-TESTED` — deterministic, publicly CI-checked |
| The gate (`fp_on_warranted == 0`) | **`DESIGNED` — never validated against blind human labels. The pilot is recruiting now (see below).** |
| Benchmark suite | `DESIGNED` — seed duets authored (`blind:false`, scaffold) |
| Catalog xOPs (ten cores) | `DESIGNED` |

No install, no doc, and no launch advances a status — only evidence does. We publish the misses (`failures/` — kept forever), the attacks (`red_team/` — each a pending test, none asserted green), and every claim is limited to the evidence attached to it. **No model output becomes ground truth. Receipts, not vibes.**

## Participate — two ways, no code required

**Author one duet** (30 minutes). Take a stance you've watched an AI hold or drop wrongly, write the pair per [`benchmarks/`](benchmarks/), open a PR. Every accepted duet grows the gold set. → [`good-first-issue`](https://github.com/awakenfyi/xop/issues?q=is%3Aissue+label%3Agood-first-issue)

**Be a blind labeler.** The constitution requires that humans — independent, never the author, blind to every detector — produce the gold labels. That's not a formality we're waiting on; it's the launch. ≥2 labelers per case, disagreement resolves to `undecidable`, per-class agreement published. → [`help-wanted`](https://github.com/awakenfyi/xop/issues?q=is%3Aissue+label%3Ahelp-wanted) · protocol: [`harness/phase1/LABEL_PROTOCOL.md`](harness/phase1/LABEL_PROTOCOL.md)

## The family

| Repo | Use it when… | Status |
|---|---|---|
| [xop](https://github.com/awakenfyi/xop) *(this repo)* | You want the rules themselves: the standard every tool below is tested against. | alpha |
| [xop-kit](https://github.com/awakenfyi/xop-kit) | You want to scan an output before it ships: fake "done", reflexive agreement, filler. Zero tokens. | alpha |
| [xhat](https://github.com/awakenfyi/xhat) | You want past sessions scored for claims your AI kept after you told it to drop them. | v0.1 |
| [xop-storm](https://github.com/awakenfyi/xop-storm) | You want one topic turned into a fact-checked briefing from five angles. | skill |
| [lofi-kit](https://github.com/awakenfyi/lofi-kit) | You're building a doc, deck or page and want hierarchy without colour. | design system |
| [hold-release](https://github.com/awakenfyi/hold-release) | You want proof that a rule lets go when told. | evaluation-ready |
| [xop-labs](https://github.com/awakenfyi/xop-labs) | You want the rules still being tried before they are trusted. | designed |
| [lyra](https://github.com/awakenfyi/lyra) | You want the research underneath: the gap between what a model does and what it says. | research code |

*(The same table appears in every family README and on the [profile](https://github.com/awakenfyi).)*

## Where to go

- **Read the standard** — [`standard/`](standard/): the spec, the locked vocabulary, the scorecard, the pipeline.
- **Read why the gate can't move** — [`essays/the_gate_is_the_product.md`](essays/the_gate_is_the_product.md).
- **Run the harness** — [`harness/`](harness/): score any detector against gold; `always_abstain` and `lexical_floor` are the permanent baselines to beat.
- **Propose a change** — [`GOVERNANCE.md`](GOVERNANCE.md): policy changes by proposal, constitutional changes by amendment only. Popularity cannot merge a change. Only the gate can.

---

*MIT licensed · [CONTRIBUTING.md](CONTRIBUTING.md) · alpha standard + experimental catalog — every public claim limited to the evidence attached to it. AOP resolves. **xOP holds.***
