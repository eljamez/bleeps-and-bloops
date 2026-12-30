# Cursor Adapter

Run Bleeps and Bloops inside Cursor (local agent, background/cloud agent, or multi-worktree workspaces) using a single rule file.

## Setup

1. Copy `examples/bleeps.yaml` to `bleeps.yaml` at your repo root and set `harness: cursor`, `install`, `test`, `typecheck`, and `target_branch`.
2. Copy [bleeps.mdc.example](bleeps.mdc.example) to `.cursor/rules/bleeps.mdc`.
3. Add `.bleeps/` to `.gitignore`.
4. In Cursor Agent chat, say:
   > **"start this work"** with your prompt or ticket link.

## How fresh isolation works in Cursor
- **Build phase:** Runs in a fresh git worktree or isolated cloud sandbox branched from `develop`/`staging`, looping on `python3 scripts/fix-loop` until green.
- **Spec review & PR review:** Runs in a separate read-only subagent (or a fresh review pass / configured external reviewer via `review_external`) with no edit permissions on product code.
- **Merge gate:** Runs `python3 scripts/merge-pr check` before merging to `develop`/`staging`.
