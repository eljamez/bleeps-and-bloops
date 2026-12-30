# Harness Adapters

Bleeps and Bloops keeps the pipeline, phase prompts, state contract, and deterministic gates portable under `framework/` and `scripts/`. Each adapter below is a thin wrapper that connects those portable pieces to a specific coding-agent harness.

| Adapter | How it runs Bleeps | Fresh worker isolation |
| --- | --- | --- |
| [Orca](orca/README.md) | First-class: `orca.yaml` `issueCommand` or one lead Bleeps bot per project | Orca git worktrees (`orca orchestration worker-start`) |
| [Claude Code](claude-code/README.md) | `CLAUDE.md` entrypoint + fresh read-only subagent / `claude -p` | `git worktree add` or Claude Code worktree isolation |
| [Cursor](cursor/README.md) | `.cursor/rules/bleeps.mdc` + local/cloud agent or subagents | Git worktree or isolated cloud sandbox |
| [Codex / Generic CLI](codex/README.md) | `AGENTS.md` entrypoint + fresh CLI invocations | `git worktree add` + any CLI coding agent |

## Switching harnesses

Because `bleeps.yaml`, `.bleeps/run.json`, `framework/phases/*.md`, and `scripts/*` never depend on a single harness, you can switch between Orca, Claude Code, Cursor, and Codex without rewriting your project workflow or deterministic gates.
