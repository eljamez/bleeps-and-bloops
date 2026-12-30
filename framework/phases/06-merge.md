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
3. Run `python3 scripts/run-state advance --station done`.

## Production promotion
Promoting `develop` or `staging` into `main` is always a human decision.
