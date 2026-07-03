# Repo cleanup plan — for Fable

**Status:** PLAN · hand to Fable · pairs with `ORG-CLEANUP-PROPOSAL.md` (audit, running now)
**One rule above all:** Build for common folks, not engineers. If a non-technical person can't tell what a repo is in one sentence and one glance, it's not done.

---

## The problem, plainly

Nobody can find anything. `awakenfyi` has ~20 repos with no hierarchy, `awakenfyi/xop` alone has 16+ top-level folders, and the good stuff (the STORM tool, the ponytail field study) is buried 4 folders deep in `xop-labs/in-the-wild/hold-release/studies/…`. It reads like a filesystem an AI greps, not a shelf a person browses.

---

## The fix: fewer front doors, plain language

### Org level — what a stranger sees at github.com/awakenfyi

A short, ordered list where each repo answers one question. Everything else gets folded in or archived.

| Repo | The one sentence a non-engineer reads | Kind |
|---|---|---|
| `xop` | "A standard for how AI should behave — and when to stop." | the standard |
| `xop-kit` | "Free tool that catches when AI fakes 'done' or just agrees with you." | tool you run |
| `xhat` | "Scores whether your AI kept a claim you already told it to drop." | tool you run |
| **`xop-storm`** | "Turn one topic into a fact-checked briefing from five expert angles." | **tool you run (promote)** |
| **`hold-release`** | "A real-world test: does an AI rule know when to let go?" | **proof / In the Wild (promote)** |
| `awaken-site` | The public website. | site |

Everything `lyra-*` collapses into **one** `lyra` repo (or a `lyra/` family with a README that lists the parts). Kill every `-readme` repo and loose `.zip`/`.tar.gz` — release artifacts belong in GitHub Releases, not the file tree.

### "In the Wild" = the showcase, not a folder path

Right now "In the Wild" is a 4-deep folder nobody reaches. Make it a **front-page section** in the org profile README that links straight to the two things worth showing off:
- **xop-storm** — the tool, in action.
- **hold-release** — the ponytail study, the receipts.

A person clicks one link and lands on a clean repo, not `.../in-the-wild/hold-release/studies/ponytail`.

---

## The two promotions (the heart of this)

### 1. `awakenfyi/xop-storm` — new standalone repo
The STORM tool currently lives only on Morgan's disk at `labs/xop-storm/SPEC.md` (untracked, not on GitHub). Promote it:
```
xop-storm/
  README.md          ← "Five expert angles, one fact-checked briefing." + a 30-sec demo gif/screenshot
  SKILL.md           ← the pipeline (built by Fable per labs/xop-storm/SPEC.md handoff)
  report-template.html
  pipeline.md
  examples/          ← one finished lofi briefing so people SEE the output before installing
```

### 2. `awakenfyi/hold-release` — pull the study out of xop-labs
Move `xop-labs/in-the-wild/hold-release/` up to its own top-level repo (Morgan's earlier SWEEP already planned this). The org profile links here, so it goes live **last** or the front door 404s.
- Keep the plain-language README on top ("Does an AI rule know when to let go?").
- **Do NOT** republish DietrichGebert's ponytail skill — this repo is the *study of* it. Link out to the real skill; don't copy it in.

---

## README standard — every repo, no exceptions

The first screen a person sees, in this order:
1. **One sentence**, no jargon. ("Catches when AI fakes 'done'.")
2. **A picture** — screenshot or gif of it working. Show, don't tell.
3. **"Try it" in 2 lines** — copy-paste install, one command.
4. Then, and only then, the technical detail.

If it opens with architecture or acronyms, it fails the common-folks test.

---

## What Fable does (order matters — no dead links mid-move)

> Pairs with `ORG-CLEANUP-PROPOSAL.md` for the full inventory. Nothing destructive without Morgan's sign-off.

```
1. Read ORG-CLEANUP-PROPOSAL.md (inventory + exact link map).
2. Build xop-storm scaffold from labs/xop-storm/SPEC.md (lofi, under ponytail-ultra).
3. Create awakenfyi/xop-storm; push the scaffold + a real example briefing.
4. Create awakenfyi/hold-release; move the study out of xop-labs; fix every internal link.
5. Rewrite each surviving repo's README to the standard above (plain sentence + picture + try-it).
6. Fold lyra-* into one; delete -readme repos and loose release artifacts (into Releases).
7. Update the org profile README: "In the Wild" section → links to xop-storm + hold-release.
   Do the profile link LAST so nothing 404s.
8. Report back the before/after tree + every link changed. Do not force-push. Wait for sign-off on deletes.
```

**Test before calling it done:** hand the org page to someone non-technical. If they can't say what xOP is and click to something they'd try — it's not done.
