# Bleeps and Bloops Framework

Bleeps and Bloops is a **harness-agnostic software factory framework** built around a single orchestrator, fresh isolated phase workers, deterministic test/merge gates, and an independent read-only reviewer.

You tell **Bleeps** `"start this work"` with work defined either in your prompt or in a ticket (GitHub Issues, GitHub Projects, Jira, Linear, or Discord). Bleeps drives the work through a deterministic five-station pipeline all the way to a merge into `develop` or `staging`. Promoting `develop`/`staging` to `main` stays a human decision.

## Core model

- **One orchestrator (`Bleeps`):** Tracks run state in `.bleeps/run.json`, classifies scope, invokes each phase in a fresh isolated session, enforces hard retry caps, and escalates when blocked. See [orchestrator.md](orchestrator.md).
- **One independent read-only reviewer:** Runs in a fresh context with no edit permissions on product code. Used twice: once to challenge the lightweight spec against the codebase before implementation, and once to review the PR diff against the spec after CI is green.
- **Portable phase prompts (`phases/`):** Plain Markdown instructions that any coding-agent harness can load on demand.
- **Deterministic gates (`scripts/`):** Python CLIs that run install, typecheck, lint, tests, guardrails, retry-cap tracking, and merge checks. Gates live in code, not in agent memory.
- **Thin harness adapters (`adapters/`):** Wire the portable core into Orca, Claude Code, Cursor, or Codex / any CLI runner.
- **Optional extensions (`extensions/`):** Opt-in routines for chore auto-merge, scheduled scouting, retrospectives, and release note drafting. None are required to run the core pipeline.

## Hard rules

1. **No unticketed features.** Agents never invent or build features unless explicitly prompted or ticketed.
2. **Deterministic gates before AI review.** Typechecks, linters, and tests run first in an isolated worktree or sandbox. An AI reviewer never looks at a red build.
3. **Fresh eyes for review.** The session that writes code never certifies it. Spec review and PR review always run in a fresh read-only context.
4. **Hard retry caps.** Both the test fix loop (`fix_rounds`, default `2`) and the PR review fix loop (`review_rounds`, default `2`) are strictly capped. Exhausted loops escalate to a human.
5. **Human promotes `main`.** Automated merges target `develop` or `staging` only. Guardrail areas (auth, billing, payments, data deletion, migrations) require explicit human sign-off.
