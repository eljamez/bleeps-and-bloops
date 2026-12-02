# Bleeps and Bloops

This repository is the home of Bleeps, the orchestrator behind [bleepsandbloops.com](https://bleepsandbloops.com). Bleeps runs the crew. Bloops merges and reflects. Outputs do not need a name.

The public site lives in [`site/`](site/). It is a Next.js app. On Vercel, set the project **Root Directory** to `site/`.

```bash
cd site
npm install
npm run dev
```

`npm run build` runs in `site/` as well. `npm run test:e2e` builds the site and runs the Playwright smoke test.

It is being rebuilt from scratch. The previous website code lives on the `legacy` branch.

The plan is in [docs](docs/README.md). Agents start at [AGENTS.md](AGENTS.md). The building blocks are the [primitives](docs/primitives.md). To adopt Bleeps on a repository of your own, read [Using Bleeps](docs/using-bleeps.md).

## Set it up on your project

<!-- setup:start -->
Do these in order on a repository you administer. GitHub holds the code, the pull requests, and CI. The same steps are on the site at `/start`. The bootstrap prompt is not copied here. Print it with `python3 scripts/bots prompt`. The site shows that same file, with a copy button, in the paste step.

## Prerequisites

You need all of these on the computer named by `host` (the default is `local`, the computer in front of you).

- [Orca](https://orca.dev), current version, from [orca.dev](https://orca.dev) or [stablyai/orca](https://github.com/stablyai/orca). Sign in. Bots run only while that computer is awake and Orca is running.
- Claude Code, installed and signed in on that computer. The crew's provider in `orca.yaml` is `claude`. The bot's work counts against that plan. Pick Claude Code or Codex when you need an approval prompt. Some agents have no approval modes and always run in Full access.
- GitHub access. Run `gh auth login` once on that computer. The token stays there.
- Python 3. The scripts use `python3`. The factory check installs PyYAML (`python3 -m pip install pyyaml`). CI uses Python 3.12.
- Node.js when this project's `install` command is `npm`. The site workflow uses Node 22.
- 8 GB of RAM is the floor. 16 GB is comfortable. Steps for a machine you leave on are in [where it runs](https://github.com/eljamez/bleeps-and-bloops/blob/develop/docs/where-it-runs.md).

Open Orca. If the sidebar has no Bots section, turn on Settings → Bots → Enable bots. Bots are on by default.

Check: `orca bot list` runs from a terminal on that computer and prints the bots you can reach, or an empty list. `gh auth status` shows you are logged in. `python3 --version` prints a 3.x version.

## Add the project

Clone your repository and the Bleeps and Bloops repository. From your project root, point Orca at the shared factory file and commit a project file. Orca does not merge a second yaml. The setup hook follows the `orca.yaml` symlink to find `scripts/`.

```bash
ln -s /path/to/bleeps-and-bloops/orca.yaml orca.yaml
cp /path/to/bleeps-and-bloops/examples/orca.project.yaml orca.project.yaml
```

Edit `orca.project.yaml`. One flat `key: value` line each. A line starting with `#` is a comment. A key ending in `_env` is the name of an environment variable. Do not commit a token.

Set at least `install`, `test`, and `typecheck` to the commands this repository already runs. Then set the switches you mean to use:

```yaml
install: npm ci
test: npm test
typecheck: npm run typecheck
host: local
runtime: issue-command
proactive: on
chore_lane: off
chore_lane_classes: deps-patch,docs-drift
review_external: none
zap: off
ticket_sources: github
scout_cap: 2
scout_schedule: daily
scout_time: "09:00"
```

- `runtime` omitted means `issue-command`. Leave it there until the group in this guide exists, then set `runtime: bots`.
- `chore_lane: on` lets the workflow merge a chore `scripts/chore-lane` accepts. `off` merges nothing automatically. The classes that start enabled are `deps-patch` and `docs-drift`.
- `review_external` is `none`, `coderabbit`, or `copilot`. `none` installs nothing.
- `zap: on` adds the release-notes bot. `off` leaves Zap out.
- `ticket_sources` omitted means `github`. GitHub is required either way. Add `github-project`, `jira`, `discord`, or `linear` for the trackers this project uses.
- `host` is `local`, `cloud`, or `home`. GitHub Actions is not a host.

The full commented example is [examples/orca.project.yaml](https://github.com/eljamez/bleeps-and-bloops/blob/develop/examples/orca.project.yaml).

Commit `orca.project.yaml`. Do not commit secrets.

Check: `python3 /path/to/bleeps-and-bloops/scripts/check-ticket-sources` from this project, on the machine that will do the work, fails when GitHub access is missing and prints nothing when the sources you listed can be reached. `python3 /path/to/bleeps-and-bloops/scripts/bleeps test` runs the test command you set and fails when no test command is set.

## Branches and protection

Agent pull requests target `develop`. You merge `develop` into `main`. Agents do not open a pull request against `main`.

If `develop` does not exist:

```bash
git checkout -b develop
git push -u origin develop
```

In the repository settings, set the default branch to `develop`.

On `develop`, require the status checks named `check`, `e2e`, and `merge-gate`. Those are the jobs in `.github/workflows/orca.yml`, `.github/workflows/site.yml`, and `.github/workflows/merge-gate.yml`. Copy those workflows into this project, or keep the checks you already run and add these names when you want the same gate. This page does not invent a GitHub button for that list. The control is the required status checks on the branch protection rule.

When you turn the chore lane on, the lane page also names two controls to use as written: **Do not allow bypassing the above settings**, and **Allow auto-merge**. Protect `main` so you are the person who can merge into it.

Check: `git ls-remote --heads origin develop` prints a line. A pull request into `develop` shows the required checks waiting. A pull request into `main` is not how the crew ships.

## Create the lead

The lead is the only bot you create by hand for this project. Several projects share one crew. Each project has its own lead.

In the sidebar's Bots section, select + (New bot or group), then New bot → Start from scratch. The dialog title is New bot.

| What you see | What to enter |
| --- | --- |
| Name | `Bleeps - <project>` using this project's name. |
| Picture | The picture control sits beside Name. The [quickstart](https://orca.dev/docs/bots) says to give it a name and a picture. |
| Who it is and what it does | `Coordinates this project's crew and does not do their jobs.` The field's accessible name is Identity. |
| Computer | The computer `host` names. The label is Computer. Select Change to pick another. A bot stays on the computer you pick. |
| Agent | Claude Code. That is the menu name for the provider `claude`. |
| Model | `orca.yaml` has no lead row. Leave the model shown beside Claude Code. |
| Handle | The dialog has no Handle field. You mention this lead with `@` and the name you typed. |
| Folder | The Folder line is this lead's folder, where its `SOUL.md` lives. It is not the git repository. |

Select Create. Nothing exists until you do.

Then open the lead's settings. The same pages are under Settings → Bots.

- Permissions. Choose Ask for approval. A new bot starts at Full access, because that is Orca's default chat permission. There is no CLI flag for the mode. Accept edits is for a worker session that writes the repository, not for this chat. Leave Who can ask as only you.
- Skills → Link a project. Link this project. Also link the Bleeps and Bloops checkout, the one that contains `.agents/skills`, when it is a different repository. A bot can link up to 20 projects. Every linked project's skills load when a chat starts, so do not link every project onto the shared crew. Search projects filters the list. `orca repo list` shows the projects Orca knows. There is no CLI flag for that link.
- Soul. When the file is still the starter line, replace it with `bots/bleeps/SOUL.md` from the Bleeps and Bloops checkout. Do not add this project's `chore_lane`, `zap`, `review_external`, or ticket source. Those stay in `orca.project.yaml`. A bot has one `SOUL.md` and one `MEMORY.md`.
- Connectors. Sign in to Orca first. Open Connectors, Add a connector, GitHub, Connect GitHub. Select Install the Orca app on this repository, then Turn on for your bot. From the lead's own chat, `orca bot connectors --offer github` shows a Connect card. Nothing connects until you finish it. If `ticket_sources` includes `linear`, connect Linear the same way (`orca bot connectors --offer linear`). Jira, Discord, and a GitHub Project stay on `scripts/intake`. They are not bot connectors.
- Look around. Leave it on for the lead. The default is every 4 hours from 8 AM to 8 PM on weekdays.

Check: `orca bot list` includes this lead. Its settings show Permissions as Ask for approval, and Skills lists this project. The GitHub connector shows connected after you finish the card.

## Paste the prompt

Open the lead so you are in its Home chat, not a group room. A room does not show the Create bot card.

Print the prompt from the Bleeps and Bloops checkout and paste the whole thing:

```bash
python3 scripts/bots prompt
```

The site renders that file under this step and puts a copy button on it.

<!-- site-prompt -->

The file is [bots/bootstrap-prompt.md](https://github.com/eljamez/bleeps-and-bloops/blob/develop/bots/bootstrap-prompt.md). `python3 scripts/bots check` fails when [docs/bots-setup.md](https://github.com/eljamez/bleeps-and-bloops/blob/develop/docs/bots-setup.md) embeds a different copy.

What it does:

1. It reads `orca.yaml` and `orca.project.yaml`, then `python3 scripts/bots print` and `orca bot list`.
2. The first project: for each crew bot that `orca bot list` does not show (beep, buzz, blip, chip, ping, boop, bloops, and zap only when `zap: on`), it runs that bot's `orca bot create --offer` line. Echo is not a bot. You press Create bot on each card. The card creates nothing until you do. `orca bot create` without `--offer` refuses.
3. A later project: bots that already exist are left alone. It does not replace a soul, and it does not change permissions, the agent, or Look around, unless you ask.
4. It asks you to create this project's group and this project's automations, saved disabled.

After each offer, wait until the card says the bot exists, then let the prompt continue. It will tell you to paste `bots/<name>/SOUL.md` for a bot you just created.

Check: `orca bot list` shows beep, buzz, blip, chip, ping, boop, and bloops. It shows zap only when this project's file sets `zap: on`. It does not show an Echo bot. A second run of the prompt does not offer those names again.

## Create the group

There is no command that creates a group. When the prompt tells you to, do this in the app.

In the sidebar's Bots section, select + (New bot or group), then New group. The dialog title is New group. The name field's placeholder is Name your group. Name the group for this project.

Members, in this order: this lead, beep, buzz, blip, chip, ping, boop, bloops. Add zap only when `zap` is on. Do not add Echo. A bot cannot be listed twice in the same group. Names in one group have to be distinct. Select Create.

A bot can be in more than one group. Do not remove the crew from a group another project already uses. At least one member lives on the computer that hosts the group. A bot on another computer can be added only from a paired computer. Post from the hosting computer's window.

Inside the room, mention a bot with `@Name`. The same handoff from a bot's own chat is `orca orchestration send --to bot:<name> --type handoff`. `orca bot list` prints the address. The print output addresses a single-project lead as `bot:bleeps`. When this lead's name is not bleeps, use the address the list shows.

Check: the sidebar shows the group, and its members are the lead plus the shared crew. Opening the room and typing `@` lists those members.

## Automations

Automations belong to one bot. The prompt creates this project's rules from `python3 scripts/bots print` and saves them with `--disabled`. Do not enable them in the same step.

A GitHub rule can be limited with `in=<owner/repo>`. Without `in`, it listens wherever the bot hears. Put this repository in the automation's name so the next project does not reuse it.

A schedule has no `in`. Chip, Boop, Blip, and Zap each get one schedule per project, and that schedule's prompt names this checkout so the bot reads this `orca.project.yaml`. Skip Zap's schedule when `zap` is off.

Before you enable one, run:

```bash
orca automations trigger-options --bot <name>
```

Enable it in the bot's panel only after that list includes the event. Your own GitHub login does not start a label or a comment. Someone else applies `bleeps:go`. A pull request you open wakes Ping only on the rule that says `from=me`.

Check: each new automation shows as paused or disabled in the bot's panel. Another project's automation is still there.

## Optional: the chore lane

Skip this until you set `chore_lane: on`. The clicks, the app permissions, and the weekday window are in [chore lane setup](https://github.com/eljamez/bleeps-and-bloops/blob/develop/docs/chore-lane-setup.md). Do them in that order. The short list:

1. On `develop`, turn on **Do not allow bypassing the above settings**.
2. Require `merge-gate` next to `check` and `e2e`.
3. Turn on **Allow auto-merge**.
4. Create a GitHub App. Permissions: Contents (read and write), Pull requests (read and write), Issues (read and write), and Administration (read and write). Install it on this repository. Put the app id in the secret `BLEEPS_APP_ID` and the private key in `BLEEPS_APP_PRIVATE_KEY`.
5. Create the repository variable `BLEEPS_AUTOMERGE` and set it to `on`. Create a `bleeps:hold` label. Adding it to one pull request stops that pull request.
6. Install the Renovate GitHub App. `renovate.json` in the factory repo requests patch and lockfile updates only. Renovate's own automerge stays off.

Until the secrets exist, the merge job skips and logs why. The workflow merges a pass. The bot does not. `scripts/merge-pr --apply` does not merge.

Check: with `BLEEPS_AUTOMERGE` unset, a chore pull request is not merged. After it is `on`, a pull request that `scripts/chore-lane` accepts can merge. A feature pull request does not.

## Optional: an outside reviewer

`review_external` defaults to `none`. That installs nothing. Ping still posts one summary and does not approve or merge.

Set `coderabbit` or `copilot` in `orca.project.yaml` only after that reviewer is installed on this repository. Ping gathers those findings only then. Commit the file. Do not put the choice in a soul.

Check: a pull request into `develop` gets one summary comment from Ping when the review automation is enabled. With `none`, that comment does not wait on CodeRabbit or Copilot.

## Check it worked

From the Bleeps and Bloops checkout:

```bash
python3 scripts/bots check
```

You want the single line `ok`. A miss is a soul file, a skill link, or a command in this repository that drifted. It does not see the Orca bots on your computer. For those, `orca bot list` is the check.

Then set `runtime: bots` in this project's `orca.project.yaml` and commit it.

First ticket, end to end:

1. Create a small issue.

```bash
gh issue create --title "Prove the crew" --body "A docs-only change. Pull requests target develop."
```

2. Wake the lead. A label you add yourself does not start the bot, because the bot acts as your GitHub login. Either someone else adds `bleeps:go`, or from the lead's chat you send the handoff `orca bot list` prints for that bot, with the issue number in the body: run the crew on that issue, and do not start a second crew from `issueCommand`.
3. Expect, in order: the lead hands the issue to Beep, Beep writes a spec and does not write product code, Buzz opens a pull request into `develop`, Blip runs the tests, Echo is a fresh worker and writes `verify.md`, Ping posts one summary when that automation is enabled, and Bloops does not merge unless you asked. `main` does not move.
4. Expect a pull request whose base is `develop`. The checks `check`, `e2e`, and `merge-gate` are the ones you required, when those workflows are on this repository.

If `runtime` is still `issue-command`, the same issue starts when you launch an Orca workspace from it. Orca sends `issueCommand`. You do not need the bots for that path.

## Pause or stop

- One project's schedule or GitHub rule: pause that automation in the bot's panel. The bot keeps running for other projects.
- This project's lane: set `BLEEPS_AUTOMERGE` to anything other than `on`, or add `bleeps:hold` to one pull request.
- One bot, everywhere it is used: in its settings, turn Active off. That pauses it for every project that shares it. Delete bot… removes it from every group.
- Every bot: Settings → Bots → Enable bots, off. New messages and new automation runs stop. Folders, memory, and chats stay.

No single kill command is in the bot CLI. Use the switches above.

## When something fails

- The Create bot card never appears. You pasted into a group room. Open the lead's Home chat and run the offer there.
- A bot still has Full access. The create dialog does not ask. Set Permissions to Ask for approval after Create.
- Your label or comment does nothing. Your own GitHub login does not start those events. Use `from=me` only on the pull-request rule that is meant to hear you, or have someone else apply `bleeps:go`.
- The crew does not start while the computer sleeps. Wake the computer `host` names and leave Orca running. Requests wait up to a day.
- `python3 scripts/bots check` is not `ok`. Read the lines it prints. Fix the file it names in this repository. Do not edit a bot's soul to silence it.
- The prompt wants to link another project and the list is full. The cap is 20. Stop. A separate crew with different names is the fallback. Do not start that fallback unless you mean to.
- Zap was created on a project where `zap` is off. Skip Zap's offer unless this project's file sets `zap: on`. Do not delete a Zap another project uses.
<!-- setup:end -->
