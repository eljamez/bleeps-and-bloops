# Flow

One orchestrator (**Bleeps**) drives every piece of work through five deterministic stations from `"start this work"` to a merge on `develop` or `staging`.

## The five stations

1. **Intake & Triage (`framework/phases/01-intake.md`):**
   - Accepts either a direct prompt or a ticket normalized via `scripts/intake` (GitHub, GitHub Projects, Jira, Linear, Discord).
   - Classifies scope: **fast-track** (small 1–4 file fixes/chores touching no guardrails) skips Station 2; everything else takes the **spec** path.
   - Initializes `.bleeps/run.json` via `scripts/run-state init`.
2. **Lightweight Spec + Fresh Spec Review (`02-spec.md`, `03-spec-review.md` — skipped on fast-track):**
   - Drafts a concise 1-page `.bleeps/spec.md` (goal, constraints, non-goals, acceptance criteria, guardrails).
   - Spawns a **fresh read-only reviewer** to challenge the spec against the real codebase before any code is written. Escalates to a human only if ambiguous or high-risk.
3. **Fresh Build + Deterministic Test Loop (`04-build.md`):**
   - Runs an isolated coding worker in a git worktree or sandbox branched from `develop`/`staging`.
   - Runs deterministic gates first via `scripts/fix-loop` (`scripts/orca-verify`: typecheck, lint, tests).
   - Red tests loop back on the spot, capped by `fix_rounds` (default `2`). Exhausting `fix_rounds` exits `2` and escalates. Nothing advances on red.
4. **PR + Independent Review & Fix Loop (`05-review.md`):**
   - Opens a pull request targeting `develop` or `staging`.
   - Only after CI is green, runs a **fresh read-only reviewer** (optionally paired with `review_external: coderabbit | copilot`) against the diff and spec.
   - Evidence-backed change requests route back to the worker, strictly capped by `review_rounds` (default `2`) via `scripts/run-state review-round`. Exhausting `review_rounds` escalates to a human.
5. **Merge Gate (`06-merge.md`):**
   - `scripts/merge-pr check` plus GitHub branch protection gates the merge into `develop` or `staging`.
   - Guardrail areas (`scripts/guardrails`: auth, billing, payments, data deletion, migrations) require explicit human sign-off.
   - Promoting `develop`/`staging` to `main` is always a human action.

## Post-Run: Scripts Before Prompting

Bleeps performs this lightweight check itself immediately after merge or completion of every run, including fast-track runs, and before sending its final report. It is not a separate station and does not require the optional reflection extension.

- Review what the run did and flag repeated or mechanical steps an agent had to do by hand that an existing or new deterministic script in `scripts/` could handle.
- Propose each opportunity as a small follow-up issue or PR, reusing an existing proposal when one matches. If Bleeps cannot open an issue or PR, include the proposal in the final report.
- Never silently change scripts, prompts, rules, adapters, or configuration. Follow-ups go through the normal pipeline.
- If there is nothing to automate, record that in one line. The check does not block or undo the completed merge.

The optional [reflection extension](../framework/extensions/reflect.md) can later group these findings across multiple runs.

## Hard rules
- Never build unticketed or unprompted features.
- The session that writes code never certifies it.
- Deterministic gates always run before AI review.
