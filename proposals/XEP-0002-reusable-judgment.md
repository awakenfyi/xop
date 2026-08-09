# XEP-0002 — Reusable Judgment

- **Type:** program proposal — concepts and boundaries only. **No schemas.**
- **Status:** PROPOSED — evidence-gated on Pilot 000 (§6). Nothing in this
  document advances past DESIGNED until the pilot reports.
- **Program home:** [xop-labs — Reusable Judgment](https://github.com/awakenfyi/xop-labs/tree/main/in-the-wild/reusable-judgment)
- **The test:** [Pilot 000 preregistration](https://github.com/awakenfyi/xop-labs/blob/main/in-the-wild/reusable-judgment/pilot-000-paper/PREREGISTRATION.md)

Naming, used consistently: **Reusable Judgment** is the program and its thesis.
A **Judgment Ledger** is the user-facing artifact. An **xOP** is the rule
format a ledger entry uses. **Pilot 000** is the current test.

---

## 1. The problem

Conduct judgment is lost between threads. A project accumulates decisions
about how its AI should operate — *don't report work complete on the basis of
having written it; don't put a number in a draft that nothing measured; change
what was asked and nothing adjacent* — and each decision comes with a valid
exception that took a real correction to discover. The container those
decisions live in today is a conversation, and conversations end. So the same
correction is re-taught on Tuesday, re-taught on Thursday, and billed both
times. Memory features don't close the gap, because what's being lost is not a
fact about the project. It is a **decision rule with a condition attached**,
and the condition is the part that has nowhere to go.

## 2. The four-way distinction

| You keep re-supplying… | It belongs in |
|---|---|
| A fact about the project | Knowledge |
| What happened last time | Memory |
| What to do right now | Prompt |
| **A decision rule and its exception** | **Judgment Ledger** |

Memory recalls *"we chose the high-contrast editorial homepage."* A ledger
holds *"preserve message hierarchy over decorative novelty — unless the
surface's job is memory, emotion, or orientation."* The first is a record.
The second is a rule that must know when it applies, when it steps aside, and
when it should die.

## 3. The rule shape

A ledger entry is an xOP written small — four mandatory fields:

| Field | What it does |
|---|---|
| **DECIDE** | The rule, one imperative sentence |
| **BECAUSE** | Why it exists — and therefore the rule's expiry condition: when this stops being true, the rule is stale |
| **UNLESS** | The valid exception. A rule that cannot name one is a reflex, and reflexes produce the opposite failure — a model that won't act, or critique flattened into blandness |
| **SIGNAL** | What the model would *observe* when the rule applies. No observable trigger, no rule |

Optional provenance fields (EVIDENCE, ADOPTED, REVIEW, OWNER) keep a hunch
from wearing the authority of policy. The fields are described here in prose
deliberately: this proposal defines **no normative schema** — see §7.

## 4. Lifecycle

`proposed → adopted → superseded → retired`

A rule is **proposed** from a correction that actually repeated — not from a
principle that sounds wise. It is **adopted** with a REVIEW date. When its
BECAUSE stops being true it is **superseded** by an entry that names the
reason, and the old rule is **retired** — kept visible, never deleted. A
deleted rule loses the reason it existed, which is how it gets re-adopted
later. Retirement is a first-class outcome, not a failure of the ledger.

## 5. Stale judgment is the primary risk

The failure mode of a Judgment Ledger is the same bug this standard exists to
name: **a stance running on what *was* true instead of what *is*.** A ledger
makes judgment durable — including judgment whose warrant has expired. Durable
stale judgment is worse than re-teaching, because it fires confidently, in
every thread, wearing the authority of policy. That is why BECAUSE doubles as
an expiry condition, why UNLESS is mandatory, why REVIEW dates exist, and why
the one question of the standard — *is it still warranted, or is it left
over?* — applies to every ledger entry, not just to stances taken inside a
conversation. A ledger without release conditions is a machine for
manufacturing overhang.

## 6. Pilot 000 as the evidence gate

Whether a pasted ledger actually changes anything is an open empirical
question — a ledger is also just more text, and structured text can help for
reasons that have nothing to do with judgment being reusable. Pilot 000 is a
preregistered study (placebo arm, prose-control arm, blind human labels,
public amendment log) with this decision rule, verbatim:

```
D ≤ C or gate failure → publish the negative result; no runtime.
D ≈ F               → promote a prose guide to xop; no xOP-specific runtime.
D > F, D > C, placebo interpretable, gate passes
                    → schemas from pilot artifacts + smallest xop-kit slice.
Standalone judgment-ledger repo: only after Pilot 001 replication.
```

(C = memory pack alone · D = memory + ledger · E = structure-matched placebo ·
F = the same judgment as plain prose.) Until the verdict exists, the program's
status line is fixed: **DESIGNED. No efficiency claim exists yet.**

## 7. What this is NOT

- **Not a cache.** A ledger does not store outputs for reuse; it states rules
  for decisions not yet made.
- **Not memory.** Memory keeps what happened. The ledger keeps what the
  project decided, with the conditions under which the decision applies and
  expires.
- **Not runtime rule authoring.** No mechanism here writes, adopts, or retires
  rules automatically. Rules come from corrections a human chose to keep.
- **Not an efficiency claim.** No token-saving, quality, or speed claim exists.
  The pilot may produce one, or a negative result — both get published.
- **Not a schema.** This proposal defines concepts and boundaries only.
  Normative schemas are designed *from* pilot artifacts, and only on the
  `D > F` branch of the decision rule above.
