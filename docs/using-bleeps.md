# Using Bleeps

Bleeps and Bloops is a single-orchestrator software factory framework you can run on Orca, Claude Code, Cursor, or Codex / any CLI harness.

## Starting work

Tell **Bleeps**:

```text
start this work: <prompt or GitHub / Jira / Linear / Discord ticket link>
```

- **Small fixes (1–4 files, no guardrails):** Fast-track straight past the spec phase into an isolated build and deterministic test loop.
- **Features and multi-file work:** Drafts a concise 1-page `.bleeps/spec.md` and runs a fresh read-only spec review against the codebase before writing code.

## Deterministic gates and retry caps

- **Test loop (`scripts/fix-loop`):** Runs `install`, `typecheck`, and `test` from `bleeps.yaml` (or `orca.project.yaml`). Red tests loop back up to `fix_rounds` (default `2`), then escalate.
- **Independent PR review (`scripts/run-state review-round`):** Runs only after CI is green, in a fresh read-only context (optionally paired with `review_external: coderabbit | copilot`). Fix cycles are capped at `review_rounds` (default `2`), then escalate.
- **Merge gate (`scripts/merge-pr`):** Targets `develop` or `staging` only. Refuses `main`. Guardrail areas (`scripts/guardrails`) require human sign-off.

## Optional extensions

Leave them off until you want them:
- `chore_lane: on` for automated low-risk chore merges (dependency patches, docs drift)
- `proactive: on` for scheduled scouting (`scripts/bleeps-scout`; files issues, never builds unticketed features)
- `zap: on` for release note drafting on `develop` → `main` PRs
- `scripts/bloops-reflect` for post-run retrospectives

Full setup steps: [docs/setup.md](setup.md).
