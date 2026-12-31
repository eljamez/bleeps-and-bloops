# Phase 03: Fresh Read-Only Spec Review

**Owner:** Independent read-only reviewer (fresh context — never the session that wrote the spec)
**Skipped when:** `path == fast-track`
**Goal:** Challenge `.bleeps/spec.md` against the actual codebase before any implementation begins.

## Rules
- **Fresh context:** Do not inherit the spec author's conversation history.
- **Read-only:** Do not edit files or write product code.
- **Evidence-backed:** Every critique must point to real files, symbols, or missing acceptance criteria.

## Checklist
1. Does the spec match the codebase's actual architecture, types, and conventions?
2. Are edge cases, error paths, and backwards-compatibility constraints addressed?
3. Are the non-goals clear enough to prevent scope creep?
4. Are the acceptance criteria concrete and testable by deterministic checks?
5. Does it touch a guardrail area (auth, billing, payments, data deletion, migrations) that requires human sign-off before coding?

## Output
Return one of:
- **`Approved`** — proceed to `04-build.md`.
- **`Revise`** — list concrete gaps for Bleeps to fix in `.bleeps/spec.md` (max 1 revision pass).
- **`Escalate`** — requirements are ambiguous or touch a high-risk guardrail; pause for human confirmation.
