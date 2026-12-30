# Architecture

Bleeps and Bloops separates **what the factory does** (portable core) from **where the agents run** (thin harness adapters).

## Layer 1: Portable framework core (`framework/` + `scripts/`)

- **Orchestrator contract (`framework/orchestrator.md`):** One entrypoint (`Bleeps`) triggered by `"start this work"`.
- **Phase skills (`framework/phases/`):** Six plain-Markdown phase prompts (`01-intake.md` through `06-merge.md`) loaded on demand.
- **State & handoff contract (`framework/state-contract.md`):** Local `.bleeps/run.json` and `.bleeps/spec.md` so every fresh worker and reviewer operates without relying on chat history.
- **Project config (`bleeps.yaml` / `orca.project.yaml`):** Flat key-value configuration schema in `framework/project-config.schema.yaml`.
- **Deterministic scripts (`scripts/`):** Python CLIs for intake, setup, verify, test fix-loop, run-state & review retry cap, guardrails, PR classification, chore-lane gating, merge-pr gating, and drift checks.

## Layer 2: Thin harness adapters (`adapters/`)

- **Orca (`adapters/orca/`):** First-class adapter using `orca.yaml` (`issueCommand` or one lead Bleeps bot) and Orca git worktrees.
- **Claude Code (`adapters/claude-code/`):** `CLAUDE.md` entrypoint + git worktrees + read-only subagent review passes.
- **Cursor (`adapters/cursor/`):** `.cursor/rules/bleeps.mdc` + worktree or cloud sandbox + read-only review pass.
- **Codex / Generic CLI (`adapters/codex/`):** `AGENTS.md` entrypoint + `git worktree add` + fresh read-only CLI invocations.

## Layer 3: Optional extensions (`framework/extensions/`)

Off by default and never required to run the core pipeline:
- **Chore auto-merge lane** (`chore_lane: on`, `scripts/chore-lane`, `.github/workflows/chore-lane.yml`)
- **Scheduled scout patrol** (`proactive: on`, `scripts/bleeps-scout`)
- **Post-run reflection** (`scripts/bloops-reflect`)
- **Release notes drafting** (`zap: on`)

See [decision 0018](decisions/0018-harness-agnostic-single-orchestrator.md).
