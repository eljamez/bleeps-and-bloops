# Phase 04: Fresh Build + Deterministic Test Loop

**Owner:** Fresh isolated coding worker (in a git worktree or sandbox)
**Goal:** Implement the approved spec (or fast-track fix) and make every deterministic gate green before opening a PR.

## Rules
- Work in an isolated git worktree or sandbox branched from `target_branch` (`develop` or `staging`).
- Implement only what the spec or fast-track prompt asks for. No drive-by features.
- Deterministic gates run **before** any AI review.

## Steps
1. Run project setup if needed: `python3 scripts/bleeps install`.
2. Implement the changes and add or update tests covering the acceptance criteria.
3. Run the deterministic test loop:
   ```bash
   python3 scripts/fix-loop
   ```
   - **Exit 0:** All deterministic checks (typecheck, lint, tests) are green. Continue to step 4.
   - **Exit 3:** Red suite with fix rounds remaining. Read the failure output, fix the code or broken test, and re-run `python3 scripts/fix-loop`. Never skip or delete a failing test to force green.
   - **Exit 2:** `fix_rounds` (default `2`) is exhausted. Run `python3 scripts/run-state advance --station escalated`, summarize the failing checks for the human, and stop.
4. Check guardrails:
   ```bash
   python3 scripts/guardrails
   ```
   Record whether any guardrail paths were touched (`risk: high` vs `risk: low`).

## Next station
Push the branch, open a pull request targeting `target_branch`, run `python3 scripts/run-state advance --station review`, and proceed to `05-review.md`.
