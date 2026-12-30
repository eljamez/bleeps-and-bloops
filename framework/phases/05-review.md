# Phase 05: Independent PR Review + Capped Fix Loop

**Owner:** Independent read-only reviewer (fresh context; optionally a different model or external reviewer like CodeRabbit / Copilot)
**Goal:** Review the PR diff against the spec and codebase only after CI is green, with hard retry caps.

## Preconditions
- Pull request targets `develop` or `staging` (never `main`).
- Deterministic CI checks (typecheck, lint, tests) are green. Never run AI review on a red build.

## Review rules
- **Fresh context, read-only:** The reviewer does not share the builder's chat and does not edit product code.
- **Evidence-backed findings only:** Flag real bugs, spec mismatches, missing edge cases, security/guardrail issues, or broken contracts with exact file paths and reasoning. Ignore stylistic nitpicks.
- If `review_external` is set (`coderabbit` or `copilot`), include its findings only when that reviewer actually ran on the current head commit.

## Verdict & Retry Cap
Record the verdict with:
```bash
python3 scripts/run-state review-round --verdict <approved|changes-requested> --notes "<summary>"
```
- **Exit 0 (`approved` / `Ready to ship`):** Advance to `06-merge.md`.
- **Exit 3 (`changes-requested`, rounds remaining):** Route the concrete findings back to the isolated worker to fix, re-run `python3 scripts/fix-loop` until green, push, and re-review.
- **Exit 2 (`review_rounds` exhausted, default `2`):** Stop the loop and escalate to the human with the remaining findings. Never ping-pong forever.
