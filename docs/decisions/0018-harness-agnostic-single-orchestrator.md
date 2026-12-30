# 0018: Harness-agnostic framework with a single orchestrator

- **Status:** accepted
- **Date:** 2026-12-30
- **Supersedes:** [0007](0007-bleeps-is-built-for-orca.md) (Orca-only lock-in), [0010](0010-bleeps-runs-the-crew-bloops-reflects.md) (mandatory 8-bot crew), [0016](0016-orca-bots.md) (multi-bot Orca group setup)

## Context

Running an 8-bot crew (Beep, Buzz, Blip, Ping, Bloops, Boop, Chip, Zap) in a group chat added heavy setup overhead and coordination friction for the core software delivery loop. Meanwhile, real autonomous pipelines have converged on a simpler, higher-signal pattern: one orchestrator driving deterministic stations with fresh isolated workers, lightweight reviewed specs, deterministic test gates before AI review, and hard retry caps.

Tying the core workflow strictly to Orca also prevented teams from running the same framework in Claude Code, Cursor, or Codex / generic CLI harnesses.

## Decision

Bleeps and Bloops is now a **harness-agnostic software factory framework** structured around two layers:

1. **Portable core (`framework/` + `scripts/`):**
   - **Single orchestrator (`Bleeps`):** Invoked with `"start this work"` from a prompt or ticket (GitHub, GitHub Projects, Jira, Linear, or Discord).
   - **Five deterministic stations:**
     1. Intake & Triage (`fast-track` for small 1–4 file fixes/chores vs. `spec` for features/multi-file work)
     2. Lightweight 1-page Spec + Fresh Read-Only Spec Review (skipped on fast-track)
     3. Fresh Isolated Build + Deterministic Test Loop (`scripts/fix-loop`, capped by `fix_rounds`)
     4. PR + Independent Read-Only Review & Fix Loop (only after CI is green; capped by `review_rounds` via `scripts/run-state`)
     5. Deterministic Merge Gate (`scripts/merge-pr` into `develop` or `staging`; human promotes `main`)
   - **One independent read-only reviewer:** Fresh context, never edits product code, used for both spec review and PR review.
   - **Optional extensions (`framework/extensions/`):** Chore auto-merge lane, scheduled scout patrol, post-run reflection, and release note drafting are opt-in extensions, not required setup.
   - **Project config:** `bleeps.yaml` (with backwards-compatible fallback to `orca.project.yaml`).

2. **Thin harness adapters (`adapters/`):**
   - **Orca** (first-class adapter via `orca.yaml` + single lead bot), **Claude Code**, **Cursor**, and **Codex / generic CLI**.

## Consequences

- Adopting Bleeps on a repository takes one config file, one adapter snippet, and one orchestrator entrypoint instead of configuring 8 bots and a group chat.
- All deterministic scripts (`scripts/intake`, `scripts/fix-loop`, `scripts/guardrails`, `scripts/merge-pr`, `scripts/run-state`, `scripts/chore-lane`) stay the source of truth across every harness.
- The hard rules remain unchanged: no unticketed features, no merging on red, writer never certifies its own code, human promotes `main`.
- **Revisit if:** a project genuinely needs separate persistent bots with distinct external credentials beyond the optional extensions.
