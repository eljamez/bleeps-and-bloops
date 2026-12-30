# Bleeps and Bloops

**Bleeps and Bloops** is a harness-agnostic software factory framework built around a single orchestrator (**Bleeps**), fresh isolated phase workers, deterministic test and merge gates, and an independent read-only reviewer.

Tell Bleeps **"start this work"** with a prompt or a ticket (GitHub, GitHub Projects, Jira, Linear, or Discord). It drives the work through five deterministic stations — intake & triage, lightweight reviewed spec (skipped on small fast-track fixes), isolated build & deterministic test loop, independent read-only PR review with hard retry caps, and a merge gate into `develop` or `staging`. Promoting to `main` is always a human decision.

- **Portable core:** [`framework/`](framework/README.md) (orchestrator contract, 6 phase prompts, state contract, config schema, optional extensions) + [`scripts/`](docs/control-cli.md) (deterministic Python CLIs).
- **Thin harness adapters:** [`adapters/`](adapters/README.md) for **Orca** (first-class), **Claude Code**, **Cursor**, and **Codex / generic CLI**.
- **Public site:** [bleepsandbloops.com](https://bleepsandbloops.com) lives in [`site/`](site/) (Next.js on Vercel; set Root Directory to `site/`).

```bash
cd site
npm install
npm run dev
```

`npm run build` builds the site; `npm run test:e2e` runs the Playwright smoke suite.

Agents start at [AGENTS.md](AGENTS.md). Architecture and decisions live in [docs/](docs/README.md) (see [decision 0018](docs/decisions/0018-harness-agnostic-single-orchestrator.md)).

## Set it up on your project

<!-- setup:start -->
Do these in order on any repository you administer. GitHub holds the code, pull requests, and CI. The same steps are on the site at `/start`. The bootstrap prompt lives in `framework/bootstrap-prompt.md` (print it with `python3 scripts/bots prompt` or copy it below on the site).

## Prerequisites

- **Git and a GitHub repository** with an integration branch (`develop` or `staging`) and a production branch (`main`).
- **Python 3.10+** for the deterministic scripts (`scripts/bleeps`, `scripts/fix-loop`, `scripts/run-state`, `scripts/guardrails`, `scripts/merge-pr`).
- **Any supported coding-agent harness:** [Orca](https://orca.dev), Claude Code, Cursor, or Codex / any CLI coding agent that can read Markdown instructions and run shell commands.

## Add the project config

Copy `examples/bleeps.yaml` to `bleeps.yaml` at your repository root (or `orca.project.yaml` if you already use Orca — `scripts/bleeps` reads `bleeps.yaml` first and falls back to `orca.project.yaml`).

Set the commands your repository already runs:

```yaml
install: npm ci
test: npm test
typecheck: npm run typecheck
target_branch: develop
harness: any
fast_track_max_files: 4
fix_rounds: 2
review_rounds: 2
review_external: none
ticket_sources: github
chore_lane: off
proactive: off
zap: off
```

Add `.bleeps/` to `.gitignore` so local run state (`.bleeps/run.json`, `.bleeps/spec.md`, `.bleeps/fix-loop.json`) is never committed.

## Pick your harness adapter

The framework core (`framework/` and `scripts/`) is identical across harnesses. Wire the thin adapter that matches how you work:

| Harness | What to wire | Fresh worker isolation |
| --- | --- | --- |
| **Orca** (`adapters/orca/`) | Symlink `orca.yaml`, keep `bleeps.yaml` or `orca.project.yaml`, use `issueCommand` or one lead `Bleeps - <Project>` bot | Orca git worktrees (`orca orchestration worker-start`) |
| **Claude Code** (`adapters/claude-code/`) | Add `adapters/claude-code/CLAUDE.md.example` to your repo's `CLAUDE.md` | `git worktree add` + read-only subagent / `claude -p` |
| **Cursor** (`adapters/cursor/`) | Copy `adapters/cursor/bleeps.mdc.example` to `.cursor/rules/bleeps.mdc` | Git worktree or isolated cloud sandbox + read-only review pass |
| **Codex / Generic CLI** (`adapters/codex/`) | Add `adapters/codex/AGENTS.md.example` to your repo's `AGENTS.md` | `git worktree add` + fresh read-only CLI invocation |

No 8-bot crew is required. You run **one orchestrator (Bleeps)** and **one fresh read-only reviewer pass** for spec review and PR review.

## Branches and protection

1. Keep `develop` (or `staging`) as the integration branch that agent PRs target and merge into.
2. Protect `develop`/`staging` on GitHub so your deterministic CI checks must pass before merge.
3. Keep `main` protected and human-promoted. Bleeps and `scripts/merge-pr` always refuse `main`.

## Paste the bootstrap prompt

Open your chosen harness in your repository and paste the bootstrap prompt from `framework/bootstrap-prompt.md` (or print it with `python3 scripts/bots prompt`). It inspects your repo, writes `bleeps.yaml`, wires your adapter, and verifies the deterministic gates.

<!-- site-prompt -->

## Start work

Once set up, start any task by telling Bleeps:

```text
start this work: <prompt or GitHub / Jira / Linear / Discord ticket link>
```

Bleeps runs the five stations end to end:

1. **Intake & Triage:** Normalizes the prompt or ticket (`scripts/intake`), records state in `.bleeps/run.json` (`scripts/run-state`), and classifies `fast-track` (small 1–4 file fixes/chores, no guardrails) vs. `spec`.
2. **Lightweight Spec + Fresh Spec Review (skipped on fast-track):** Drafts a 1-page `.bleeps/spec.md` (goal, constraints, non-goals, acceptance criteria) and spawns a fresh read-only reviewer to challenge it against the real codebase before code is written.
3. **Fresh Build + Deterministic Test Loop:** Spawns an isolated worker in a worktree or sandbox to implement the change and loop on `scripts/fix-loop` (typecheck, lint, tests) until green, capped by `fix_rounds`. Nothing advances on red.
4. **PR + Independent Review & Fix Loop:** Opens a PR targeting `develop`/`staging`. Once CI is green, runs a fresh read-only reviewer (optionally paired with CodeRabbit or Copilot via `review_external`) with evidence-backed findings. Fix cycles are strictly capped by `review_rounds` via `scripts/run-state review-round`.
5. **Merge Gate:** `scripts/merge-pr check` plus GitHub branch protection gates the merge into `develop`/`staging`. Guardrail areas (auth, billing, payments, data deletion, migrations) wait for human sign-off. Promoting to `main` is always your call.

## Optional extensions

Everything outside the core loop is off by default and completely optional:

- **Chore lane (`chore_lane: on`):** Auto-merges qualifying low-risk maintenance PRs (dependency patches, docs drift) via `.github/workflows/chore-lane.yml` and `scripts/chore-lane`. Requires GitHub App secrets `BLEEPS_APP_ID` and `BLEEPS_APP_PRIVATE_KEY` plus repo variable `BLEEPS_AUTOMERGE=on`. Features never enter this lane.
- **External PR reviewer (`review_external: coderabbit | copilot`):** Pairs an external PR reviewer with the independent read-only reviewer. Defaults to `none`.
- **Scheduled scout (`proactive: on`):** Runs `scripts/bleeps-scout` on a schedule to file `bleeps:found` issues for failing tests, CI breaks, advisories, or debt. Never builds unticketed features.
- **Post-run reflection & release notes (`zap: on`):** Use `scripts/bloops-reflect` to study runs or `zap: on` to draft `develop` → `main` release notes (never merges `main`).

## Check it worked

Run the deterministic checks from your repository (or from the Bleeps and Bloops factory repo):

```bash
python3 scripts/bleeps test
python3 scripts/run-state --self-check
python3 scripts/check-framework
python3 scripts/check-orca
```

Every command should exit `0`.

## Pause or stop

- Pause a single run by stopping the active harness session or adding the `bleeps:hold` label to its PR.
- Pause automated chore merges immediately by setting the repository variable `BLEEPS_AUTOMERGE` to `off` (or setting `chore_lane: off` in `bleeps.yaml`).
- Pause scheduled scouting by setting `proactive: off` in `bleeps.yaml`.

## When something fails

- **Red tests after `fix_rounds`:** `scripts/fix-loop` exits `2` and stops before opening a PR. Read the failure summary, fix the blocker or clarify the test, and resume.
- **Review findings after `review_rounds`:** `scripts/run-state review-round` exits `2` and marks the run `escalated` so agents never ping-pong forever. Review the remaining findings and decide.
- **Guardrail hit:** `scripts/guardrails` exits `2` when auth, billing, payments, data deletion, or migrations change. Review and explicitly sign off before merging.
<!-- setup:end -->
