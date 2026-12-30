# Optional Extension: Post-Run Reflection

**Default:** manual / opt-in

After a batch of runs, `scripts/bloops-reflect` summarizes cycle times, test fix loops, review rounds, and recurring friction, then proposes concrete improvements to scripts, skills, or docs as normal issues or PRs. It never silently rewrites rules in place.

This deeper retrospective is optional. Every completed run, including fast-track runs, already gets the lightweight **Post-Run: Scripts Before Prompting** check from Bleeps immediately after merge or completion; see [the orchestrator contract](../orchestrator.md#post-run-scripts-before-prompting). When reflection is enabled, review those post-run findings and any follow-up issues or PRs across runs, group recurring manual steps, and propose missing or improved deterministic scripts in `scripts/`. Do not duplicate existing proposals, and never silently change rules.
