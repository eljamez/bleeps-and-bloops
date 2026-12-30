# Orca Adapter Quick Checklist

1. Symlink `orca.yaml` into your repository root.
2. Add `bleeps.yaml` (or `orca.project.yaml`) with `harness: orca`, `install`, `test`, `typecheck`, and `target_branch: develop` (or `staging`).
3. Verify the setup:
   ```bash
   python3 scripts/bleeps test
   python3 scripts/run-state --self-check
   ```
4. In Orca, either:
   - Launch a workspace from a GitHub issue (`issueCommand`), or
   - Create one `Bleeps - <Project>` bot with `framework/orchestrator.md` and send it **"start this work"** with a prompt or ticket link.
