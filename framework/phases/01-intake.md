# Phase 01: Intake & Triage

**Owner:** Bleeps (orchestrator)
**Goal:** Normalize incoming work from a prompt or ticket, classify fast-track vs. full spec, and initialize `.bleeps/run.json`.

## Inputs
- Either a direct user prompt (`"start this work: ..."`) or a ticket reference (GitHub issue, GitHub Project item, Jira key, Linear issue, or Discord thread).

## Steps
1. **Normalize the work item:**
   - For a ticket, run `python3 scripts/intake <source> <id>` to fetch the normalized ticket payload.
   - For a direct prompt, extract a concise title, problem statement, and any stated constraints.
   - If the work is completely unrequested or unticketed, stop. Never invent features.
2. **Classify the path:**
   - Choose **`fast-track`** when all of the following hold:
     - Small, clear bug fix, test fix, or chore
     - Expected to touch at most `fast_track_max_files` files (default `4`)
     - Touches no guardrail areas (auth, billing, payments, data deletion, migrations)
     - Requirements are unambiguous
   - Choose **`spec`** for everything else (features, multi-file changes, architectural work, or guardrail areas).
3. **Initialize state:**
   ```bash
   python3 scripts/run-state init \
     --source <prompt|ticket> \
     --title "<concise title>" \
     --path <fast-track|spec> \
     --target <develop|staging>
   ```
4. **Next station:**
   - `fast-track` → advance directly to `04-build.md`.
   - `spec` → advance to `02-spec.md`.
