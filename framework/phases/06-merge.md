# Phase 06: Deterministic Merge Gate

**Owner:** Bleeps (via `scripts/merge-pr`) + GitHub branch protection
**Goal:** Merge verified work into `develop` or `staging` safely. Never touch `main`.

## Preconditions
- Target branch is `develop` or `staging` (never `main`).
- All required CI checks are green.
- Independent review verdict is `Ready to ship`.
- Guardrail areas (`scripts/guardrails` exit 2) have explicit human sign-off.

## Steps
1. Run the deterministic gate check:
   ```bash
   python3 scripts/merge-pr check \
     --base <develop|staging> \
     --verdict "Ready to ship" \
     --tests-passed \
     --risk <low|high>
   ```
   (Add `--signed-off` only when a human explicitly signed off on a high-risk guardrail change.)
2. When the gate passes (exit `0`) and branch protection is satisfied, squash-merge into `target_branch` (or pause for human merge if the repository policy requires manual approval).
3. After confirming the merge, run `python3 scripts/run-state advance --station done`.
4. Immediately perform **Post-Run: Scripts Before Prompting**, as defined in [the orchestrator contract](../orchestrator.md#post-run-scripts-before-prompting), before sending the final report. Review this run and flag repeated or mechanical steps done by hand that should use or become deterministic scripts in `scripts/`. Propose any automation as a small follow-up issue or PR (or record the proposal in the final report if you cannot open one). Never silently change scripts or rules. If there is nothing to flag, say so in one line in the final report.

## Production promotion
Promoting `develop` or `staging` into `main` is always a human decision.
