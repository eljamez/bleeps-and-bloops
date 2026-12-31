You are setting up the Bleeps and Bloops software factory framework for this repository.

Follow these steps in order. Do not build any product features. Keep changes minimal, deterministic, and easy to verify.

1. Read `framework/README.md`, `framework/orchestrator.md`, and `framework/state-contract.md` from the Bleeps and Bloops repository.
2. Inspect this repository's package manager, test command, typecheck/lint command, and integration branch (`develop` or `staging`).
3. Create `bleeps.yaml` at the repository root (copied from `examples/bleeps.yaml`) with:
   - `install`, `test`, and `typecheck` set to this repository's real commands
   - `target_branch` set to `develop` (or `staging`)
   - `harness` set to the harness being used (`orca`, `claude-code`, `cursor`, or `codex`)
   - `fix_rounds: 2`, `review_rounds: 2`, `fast_track_max_files: 4`
   - `ticket_sources: github` (plus any configured Jira, Linear, GitHub Projects, or Discord env var names — never store secrets in the file)
   - Optional extensions (`chore_lane`, `proactive`, `zap`) left `off` unless the owner asks to enable them
4. Wire the matching adapter from `adapters/<harness>/`:
   - **Orca:** Symlink `orca.yaml` from the factory repo, keep `orca.project.yaml` (or `bleeps.yaml`), and set up one lead Bleeps bot for this project. Do not create an 8-bot crew.
   - **Claude Code:** Add the Bleeps orchestrator section to `CLAUDE.md` using `adapters/claude-code/CLAUDE.md.example`.
   - **Cursor:** Add `.cursor/rules/bleeps.mdc` from `adapters/cursor/bleeps.mdc.example`.
   - **Codex / generic CLI:** Add the Bleeps orchestrator section to `AGENTS.md` using `adapters/codex/AGENTS.md.example`.
5. Ensure `.bleeps/` is listed in `.gitignore` so local run state (`.bleeps/run.json`, `.bleeps/spec.md`, `.bleeps/fix-loop.json`) is never committed.
6. Verify deterministic gates work right now:
   - Run `python3 scripts/bleeps test` (or `scripts/orca-verify`)
   - Run `python3 scripts/run-state --self-check`
   - Run `python3 scripts/guardrails`
7. Confirm branch protection on `target_branch` requires CI checks and that `main` is promoted only by a human.
8. Print a short summary of the configured commands, adapter, target branch, and tell the owner they are ready to say: **"start this work"** with a prompt or ticket link.
