# Orca Adapter (First-Class)

Orca is a first-class adapter for Bleeps and Bloops. Instead of creating an 8-bot crew, you run **one lead Bleeps orchestrator** per project (either via `orca.yaml` `issueCommand` or as a single Orca bot) and let Orca spawn fresh isolated worktree workers for each phase.

## Setup

1. Symlink `orca.yaml` from the Bleeps and Bloops repo into your project root:
   ```bash
   ln -s /path/to/bleeps-and-bloops/orca.yaml orca.yaml
   ```
2. Copy `examples/bleeps.yaml` to `bleeps.yaml` (or `orca.project.yaml`) and set `install`, `test`, `typecheck`, `target_branch`, and `harness: orca`.
3. Choose how to trigger Bleeps in Orca:
   - **Default (`runtime: issue-command`):** Open any GitHub issue in Orca; `orca.yaml`'s `issueCommand` drives the 5-station pipeline automatically.
   - **Single Orca bot (`runtime: bots`):** Create **one** lead bot named `Bleeps - <Project>` linked to the repo, with `framework/orchestrator.md` as its instructions. Tell it **"start this work"** with a prompt or ticket link.
4. For independent spec review and PR review, Bleeps spawns a fresh read-only worker (`orca orchestration worker-start --repo <selector> --worktree new-child`) so the code writer never certifies its own work.
5. Optional extensions (chore lane, scheduled scout, release notes) can be added later as individual Orca automations or GitHub Actions workflows — never required for the core loop.

See [bootstrap.md](bootstrap.md) for the quick checklist.
