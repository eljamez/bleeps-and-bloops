# Claude Code Adapter

Run Bleeps and Bloops directly with Claude Code using `CLAUDE.md`, git worktrees, and fresh read-only subagent passes.

## Setup

1. Copy `examples/bleeps.yaml` to `bleeps.yaml` at your repo root and set `harness: claude-code`, `install`, `test`, `typecheck`, and `target_branch`.
2. Add the snippet from [CLAUDE.md.example](CLAUDE.md.example) to your repository's `CLAUDE.md`.
3. Add `.bleeps/` to `.gitignore`.
4. Start a Claude Code session in the repo and say:
   > **"start this work"** followed by your prompt or a GitHub / Jira / Linear ticket URL.

## How fresh isolation works in Claude Code
- **Build phase:** Runs in a dedicated `git worktree add` branch (or Claude Code's worktree isolation) off `develop`/`staging`, looping on `python3 scripts/fix-loop` until green.
- **Spec review & PR review:** Runs in a fresh read-only subagent (or `claude -p --allowedTools "Read,Grep,Glob"`) that reads `.bleeps/spec.md` and `git diff` without sharing the builder's context.
- **Merge gate:** Runs `python3 scripts/merge-pr check` before merging to `develop`/`staging`.
