# Codex / Generic CLI Adapter

Run Bleeps and Bloops with OpenAI Codex CLI or any command-line coding agent that reads `AGENTS.md` and can execute shell scripts.

## Setup

1. Copy `examples/bleeps.yaml` to `bleeps.yaml` at your repo root and set `harness: codex`, `install`, `test`, `typecheck`, and `target_branch`.
2. Add the snippet from [AGENTS.md.example](AGENTS.md.example) to your repository's `AGENTS.md`.
3. Add `.bleeps/` to `.gitignore`.
4. Launch your CLI agent and say:
   > **"start this work"** followed by your prompt or ticket link.

## How fresh isolation works in any CLI harness
- **Build phase:** Create a clean branch/worktree (`git worktree add ../work-<slug> -b feat/<slug> origin/develop`) and run `python3 scripts/fix-loop` until green.
- **Spec review & PR review:** Launch a fresh non-interactive CLI session in read-only mode (for example `codex exec --sandbox read-only ...`) with `.bleeps/spec.md` and `git diff`.
- **Merge gate:** Run `python3 scripts/merge-pr check` before merging to `develop`/`staging`.
