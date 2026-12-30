# Bleeps and Bloops

Bleeps and Bloops is a **harness-agnostic software factory framework** built around one orchestrator (**Bleeps**), fresh isolated phase workers, deterministic gates, and an independent read-only reviewer.

Tell Bleeps `"start this work"` with a prompt or a ticket (GitHub, GitHub Projects, Jira, Linear, or Discord). Bleeps drives the work through five deterministic stations to merge into `develop` or `staging`. Promoting `develop`/`staging` to `main` is always a human decision.

Scripts first. Repeated work is a script under `scripts/`. Prefer the script. See [0011](docs/decisions/0011-scripts-first.md).

When you change the system, update the framework, adapters, docs, scripts, and `site/` together, then run `python3 scripts/check-orca` (which runs `scripts/check-framework` and `scripts/check-site`).

Hard rules:
- The session that writes code never certifies it.
- Deterministic gates run before AI review.
- Agents never build unticketed features.
- Both `fix_rounds` and `review_rounds` are strictly capped.

Open the page that owns the task:

- [Framework overview](framework/README.md) — portable core, hard rules, and contracts
- [Orchestrator contract](framework/orchestrator.md) — the `"start this work"` entrypoint and five stations
- [State & handoff contract](framework/state-contract.md) — `.bleeps/run.json`, `.bleeps/spec.md`, and retry caps
- [Harness adapters](adapters/README.md) — Orca, Claude Code, Cursor, and Codex / generic CLI
- [Setup guide](docs/setup.md) — single-source setup steps (mirrored in `README.md` and `/start`)
- [Flow](docs/flow.md) — the five stations and deterministic gates
- [Architecture](docs/architecture.md) — portable core vs. thin adapters and optional extensions
- [Using Bleeps](docs/using-bleeps.md) — day-to-day usage
- [Decisions](docs/decisions/README.md) — veto list, including [0018](docs/decisions/0018-harness-agnostic-single-orchestrator.md)
- [Tickets](docs/tickets.md) — GitHub, GitHub Projects, Jira, Linear, Discord intake
- [Chore lane](docs/decisions/0017-chore-lane.md) — optional opt-in maintenance lane
- [Control CLI](docs/control-cli.md) — `scripts/bleeps`, `scripts/run-state`, `scripts/fix-loop`, `scripts/merge-pr`
