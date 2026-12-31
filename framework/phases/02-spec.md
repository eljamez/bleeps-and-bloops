# Phase 02: Lightweight Spec

**Owner:** Bleeps (orchestrator) or a fresh planning session
**Skipped when:** `path == fast-track`
**Goal:** Write a concise, concrete 1-page spec to `.bleeps/spec.md` before any product code is written.

## Rules
- Keep it under one page. No boilerplate ceremony.
- Inspect the real codebase first so file paths, symbols, and constraints are grounded in reality.
- Write no product code in this phase.

## Required sections in `.bleeps/spec.md`
1. **Goal:** One short paragraph describing the exact outcome and why it matters.
2. **Constraints:** Existing contracts, schemas, backwards-compatibility rules, or performance limits.
3. **Non-goals:** Explicit list of what this change will *not* do.
4. **Acceptance criteria:** Concrete, verifiable checks (unit/integration/e2e behavior or CLI outputs).
5. **Guardrails:** Note whether auth, billing, payments, data deletion, or migrations are touched.

## Next station
Run `python3 scripts/run-state advance --station spec-review` and invoke `03-spec-review.md` in a **fresh read-only session**.
