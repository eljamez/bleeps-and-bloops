# Run State, Spec, and Handoff Contract

All harness adapters share the same local files inside `.bleeps/` (gitignored in the working tree) so every phase worker and reviewer can operate without depending on chat history.

## 1. Run state (`.bleeps/run.json`)

Managed deterministically by `python3 scripts/run-state`:

```json
{
  "version": 1,
  "source": "prompt",
  "title": "Add rate limiting to webhook endpoint",
  "path": "spec",
  "target_branch": "develop",
  "station": "build",
  "review_round": 0,
  "max_review_rounds": 2,
  "status": "in_progress",
  "history": []
}
```

### Stations
- `intake` — work normalized and classified (`fast-track` or `spec`)
- `spec` — lightweight 1-page spec drafted
- `spec-review` — fresh read-only review of the spec
- `build` — isolated worker implementing + deterministic `scripts/fix-loop`
- `review` — PR open, CI green, independent read-only PR review + capped fix loop
- `merge` — `scripts/merge-pr` gate passed and merged to `develop`/`staging`
- `done` — pipeline complete
- `escalated` — human input required (ambiguous spec, guardrail touch, or retry cap reached)

## 2. Lightweight spec (`.bleeps/spec.md`)

Required for `path: spec`, skipped for `path: fast-track`. Keep it under one page:

- **Goal:** What user-visible or system behavior changes, and why.
- **Constraints:** Existing APIs, performance bounds, compatibility requirements.
- **Non-goals:** Explicit boundaries so the worker does not expand scope.
- **Acceptance criteria:** Concrete, testable checks that prove the work is done.
- **Guardrails:** Whether auth, billing, payments, data deletion, or migrations are touched.

## 3. Verification and review verdicts

- **Spec review verdict:** `Approved` or `Revise` (with concrete codebase evidence).
- **PR review verdict:** `Ready to ship` or `Changes requested` (each finding must cite file path, line/symbol, and concrete evidence — no vague style nits).

## 4. Retry caps

- **Deterministic test loop:** `fix_rounds` (default `2`, integer `0-20`), enforced by `scripts/fix-loop`.
- **PR review fix loop:** `review_rounds` (default `2`, integer `0-10`), enforced by `scripts/run-state review-round`.
- Reaching either cap exits `2` and moves the run to `escalated`.
