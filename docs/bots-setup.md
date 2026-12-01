# Set up the crew as Orca bots

The full walkthrough, in order, is [Set it up on your project](setup.md). This page is the bots detail that walkthrough pastes.

Optional. This is part of [Using Bleeps](using-bleeps.md), after the repository has `develop`, the `orca.yaml` symlink, and `orca.project.yaml`. The default runtime stays `issue-command`. Set `runtime: bots` only when this project's group exists.

Several projects share one crew. Each project gets its own lead bot, named `Bleeps - <project>`, and its own group. Beep, Buzz, Blip, Chip, Ping, Boop, Bloops, and Zap (only when `zap: on`) are created once. A later project reuses them. Differences (`chore_lane`, `zap`, `review_external`, `ticket_sources`, and any pipeline tweak) stay in that project's `orca.project.yaml`. The souls stay generic and read that file on each run.

[Run the crew as Orca bots](bots.md) is the command reference. `python3 scripts/bots print` prints those commands and does not run them. `orca bot list` shows the bots that already exist. The paste in step 2 is [bots/bootstrap-prompt.md](../bots/bootstrap-prompt.md). This page includes that file. `python3 scripts/bots check` fails when the two copies differ. `python3 scripts/bots prompt` prints the file.

On this repo the scripts still say James where they escalate to the owner. On your project, you are the owner.

The GitHub settings for the lane are [chore lane setup](chore-lane-setup.md). This page does not repeat them.

## What Orca allows

`orca` was not installed on the machine that wrote this page, so these lines are the CLI spec that `orca --help` is built from, in `stablyai/orca` (`src/cli/specs/bot.ts`, `src/cli/specs/orchestration.ts`, `src/cli/specs/orchestration-worker-specs.ts`, and `src/shared/bots/bot-record-schemas.ts`).

- Skills → Link a project stores a list of repository ids, `skillProjects`, capped at 20. Every linked project's skills load when a chat starts. A bot is not limited to one project, and it does not switch projects one at a time.
- `orca orchestration worker-start` takes `--repo <selector>` and `--worktree new-child` or `new-top-level`. `--repo` is rejected for a worktree that already exists. A task can run in a chosen repository without that repository being the bot's only link.
- A group has a name and members. It has no project field. Creating a group refuses a duplicate bot in that group. Nothing in the create path refuses a bot that is already in another group, and deleting a bot removes it from every group. Groups are not per project. You can still make one group per project and put the same crew in each.
- An automation belongs to one bot (`--bot`). A GitHub or Linear rule takes `in=`, and for GitHub that is `owner/name`. Without `in`, the rule listens wherever the bot hears. A schedule has no `in`. One schedule per project, with the checkout named in the prompt, is how a shared Chip or Boop tells projects apart.
- `orca orchestration send --to bot:<name>` mails that bot's chat. `orca bot list` prints the address. The other bot does not have to be linked only to this project. Inside a group you mention it with `@Name`.
- Each bot has one `SOUL.md` and one `MEMORY.md` in its home folder. They are not per project. Do not put a project's settings there.

The fallback, if the 20 project cap is full or you do not want this project to share the crew, is a separate crew with different names. Do not start that unless you mean to. The shared crew is the default.

## Before the three steps

Orca on the latest version, on the computer `host` names. Claude Code is signed in there. The bot's work counts against that plan. Sign in to Orca before a GitHub or Linear connector. Read [Bot security](https://orca.dev/docs/bots/security) before anyone else can ask a bot.

If the sidebar has no Bots section, turn on Settings → Bots → Enable bots. Bots are on by default.

A bot runs only while that computer is awake and Orca is running. Requests wait up to a day. To keep the group reachable, pair a server you leave on and create the bots on that machine. A paired window cannot create a bot on the server yet. See [where it runs](where-it-runs.md).

## Step 1. Create this project's lead by hand

The lead is the only bot you create in the app for this project. Name it `Bleeps - <project>`, so a second project can have its own lead. The shared crew is proposed from this lead's chat in step 2, and only the bots `orca bot list` does not already show. Nothing exists until you press Create.

In the sidebar's Bots section, select + (New bot or group), then New bot → Start from scratch. The dialog title is New bot.

| What you see | What to enter |
| --- | --- |
| Name | `Bleeps - <project>` |
| Picture | The picture control sits beside Name. The [quickstart](https://orca.dev/docs/bots) says to give it a name and a picture. |
| Who it is and what it does | `Coordinates this project's crew and does not do their jobs.` The field's accessible name is Identity. This becomes the first line of `SOUL.md`. The rest of the soul stays the generic file in step 2. |
| Computer | The computer `host` names. The label is Computer. Select Change to pick another. A bot stays on the computer you pick. |
| Agent | Claude Code. That is the menu name for the provider `claude` in `orca.yaml`. Select Change on the same row if another agent is showing. |
| Model | `orca.yaml` `providers` has no Bleeps row. The lead coordinates. It does not take a worker model. The Agent row shows the selected model beside Claude Code. Leave that model. Worker models come from `python3 scripts/providers show <role>`. |
| Handle | The New bot dialog has no Handle field. You mention this lead with `@` and the name you typed. After a connector is on, How to ask shows the short name. |
| Folder | The Folder line is this lead's folder on that computer, where its own `SOUL.md` lives. It is not the git repository, and it is not shared with another project's lead. |

Select Create.

Then, on this lead, set the things the dialog does not ask for. Open the bot's settings. The same pages are under Settings → Bots.

- Permissions. Switch off Full access. Choose Ask for approval. Orca's default chat permission is Full access, so a new bot starts there. There is no CLI flag for the mode. Accept edits is for a worker session that writes the repository, not for the lead's own chat. Leave Who can ask as only you.
- Agent and model. Confirm the agent is Claude Code. Do not pin a model in memory.
- Skills → Link a project. Link this project, and the checkout that contains `.agents/skills` when that is a different repository. Search projects filters the list. `orca repo list` shows the projects Orca already knows. There is no CLI flag for the link. Stop at 20. Every linked project's skills load on every chat, so leave the shared crew linked to the factory checkout unless you need this project's skills on that bot.
- Soul. If the file is still the starter line, replace it with `bots/bleeps/SOUL.md`. Do not add this project's settings to it.
- Connectors. Sign in to Orca first. Open Connectors, Add a connector, GitHub, then Connect GitHub. Select Install the Orca app on this repository, then Turn on for your bot. From the lead's own chat, `orca bot connectors --offer github` shows a Connect card instead. If `ticket_sources` includes `linear`, connect Linear the same way. Jira, Discord, and a GitHub Project stay on `scripts/intake`.
- Look around. Leave it on for the lead. The default is every 4 hours from 8 AM to 8 PM on weekdays.
- Triggers. None on the create dialog. This project's `bleeps:go` automation is in the prompt, saved disabled, with `in=` set to this repository.

## Step 2. Paste one prompt into the lead

Open the lead in the sidebar so you are in its Home chat, not a group room. Paste this whole prompt. It is the file `bots/bootstrap-prompt.md`. The first time, it creates the missing crew and asks you for this project's group. The next project, it leaves the existing bots and their souls alone and only adds that project's lead work, automations, and group.

<!-- bootstrap-prompt:start -->
```text
You are setting up Bleeps and Bloops for this checkout. Several projects share one crew. Each project has its own lead bot. Do not build a feature. Do not merge. Do not edit product code. Do not edit a skill in place.

Read orca.yaml and orca.project.yaml in this checkout. Then run both of these and use what they print:

python3 scripts/bots print
orca bot list

The print output is the source of truth for command flags. If a flag is not in that output, do not invent it. Where a printed command names a person, that person is the owner of this checkout. Do not edit the scripts to rename them. orca bot list is how you tell which bots already exist. What each is for is the first paragraph of its SOUL.md.

The lead for this project is already created. Its name is Bleeps - <project>, with this project's name in place of <project>. Do not create a second lead. Do not rename it. The print output addresses a lead as bot:bleeps. When this lead's name is not bleeps, use the address orca bot list shows for it.

The shared crew uses the short names in the print output: beep, buzz, blip, chip, ping, boop, bloops. Add zap only when this checkout's orca.project.yaml sets zap: on. Echo is a fresh Claude Code worker for each verify, not a bot and not a member of any group. Do not create an Echo bot. When a verify is needed later, start Echo with the echo line from that print output (orca orchestration worker-start), a new worktree, read-only on product code. verify.md names the writer and the verifier.

If orca bot list already shows a crew bot, that bot exists. Do not run orca bot create --offer for it. Do not replace its SOUL.md. Do not change its permissions, agent, or Look around. Ask me before you change an existing bot at all.

Create a missing crew bot from this lead's Home chat, not from a group room. A room does not show the card. One bot at a time. Skip zap when zap is off.

1. Run that bot's orca bot create --offer line from the print output. The card creates nothing until I press Create bot. Stop and wait. Then go on.
2. Open that bot's settings, Soul, and replace SOUL.md with bots/<name>/SOUL.md from the Bleeps and Bloops checkout. --purpose is only the first line. Do not add this project's name, chore_lane, zap, review_external, or ticket source to the soul or to MEMORY.md. Those live in this checkout's orca.project.yaml. A bot has one SOUL.md and one MEMORY.md. Read the project's file on each run.
3. Permissions: Ask for approval. Do not leave Full access. There is no CLI flag for the mode. Accept edits is for a worker session that writes the repository, not for the bot's own chat. Approve for me is not the setting.
4. Agent: Claude Code. The provider in orca.yaml is claude. The model for a worker is whatever python3 scripts/providers show <role> prints. Pass that model on the worker-start line. Do not store a model in the bot's memory.
5. Skills, Link a project: link the checkout that contains .agents/skills. A bot can link up to 20 projects. Every linked project's skills load when a chat starts, so do not link every project onto every crew bot. Link this project on the lead. Link it on a crew bot only when I ask. Work in a project is orca orchestration worker-start with --repo for that project and --worktree new-child (or new-top-level). --repo is rejected for a worktree that already exists.
6. From that new bot's own chat, run orca bot connectors --offer github and wait while I finish the Connect card. If ticket_sources in this checkout includes linear, also run orca bot connectors --offer linear. Do not connect Slack, Google, or a webhook unless I ask. Jira, Discord, and a GitHub Project are ticket sources the scripts read. They are not values of orca bot connectors --offer.

Do this for this project even when the crew already exists.

Automations belong to a bot. A GitHub or Linear rule can be limited with in=<owner/repo>. Absent that, it listens wherever the bot hears. Create this project's automations from the print output, with in= set to this repository, and save them with --disabled. Put this repository in the automation name so a later project does not reuse it. Do not delete another project's automation. Before each one, run orca automations trigger-options --bot <name>. If trigger-options does not list the event, leave the automation disabled and put it on the checklist. Do not invent an event name. A schedule is not limited by in=. Give Chip, Boop, Blip, and Zap one schedule per project, and name this checkout in that schedule's prompt so the bot reads this orca.project.yaml. Skip Zap unless zap is on. Do not send the handoff lines during setup.

The group is not tied to a project. There is no command that creates one. A bot can be in more than one group. A bot cannot be listed twice in the same group. Tell me to do this in the app, then wait until I say it exists:

In the sidebar's Bots section, select + (New bot or group), then New group. Name the group for this project. Members: this lead, then beep, buzz, blip, chip, ping, boop, bloops. Add zap only when zap is on. Do not add Echo. Do not remove these bots from any other group. Names in one group have to be distinct. At least one member lives on the computer that hosts the group. A bot on another computer can be added only from a paired computer. Post from the hosting computer's window.

On the lead, confirm Permissions is Ask for approval, Skills links this project, and GitHub includes this repository. Paste bots/bleeps/SOUL.md only when I say the soul is still the starter line. Do not overwrite a soul I have already edited.

When I say the group exists, run python3 scripts/bots check and paste the result.

If the 20 project cap is full, or I tell you this project must not share the crew, stop. Say which limit you hit. The fallback is a separate crew with different names. Do not create that fallback unless I ask.

Then report this checklist, one line each, done or still waiting:

- Lead: Bleeps - <project>, already created, not duplicated
- Each crew bot: already existed, created, or skipped (Zap, Echo)
- Existing souls left as they were
- New souls pasted from bots/<name>/SOUL.md, with no project settings added
- Permissions on new bots set to Ask for approval
- Factory checkout linked for skills; this project linked on the lead
- GitHub connected for this repository, and Linear only if ticket_sources includes linear
- This project's automations saved disabled, other projects' automations kept
- Group for this project exists, and other groups were left in place
- python3 scripts/bots check
- runtime in orca.project.yaml is still issue-command until I set bots. Tell me to set runtime: bots. Do not edit the file unless I ask.

Still mine, not yours:

- The chore lane GitHub App, secrets, and repository settings in docs/chore-lane-setup.md. The workflow merges a pass. You do not.
- Renovate, from that same page. review_external stays none unless this checkout's orca.project.yaml says coderabbit or copilot. none installs nothing.
- Enabling this project's automations after trigger-options lists the events.
- Pausing: turn Active off on a bot, pause an automation in its panel, or turn off Settings, Bots, Enable bots. Delete bot removes one bot. Setting the repository variable BLEEPS_AUTOMERGE to anything but on stops the lane. The label bleeps:hold stops one pull request.

Rules you keep while you do this and after:

- Read orca.project.yaml in the checkout for the task on every run. chore_lane, zap, review_external, ticket_sources, and any pipeline tweak come from that file, not from a soul.
- No feature without an explicit ticket. Chip and Boop file bleeps:found and stop. scripts/classify-pr is the check. scripts/chore-lane refuses a feature.
- A merge happens only when I ask, through scripts/merge-pr, or when the chore lane workflow merges a pass from scripts/chore-lane. Never main. Nothing merges while the suite is red.
- Echo verifies independently. Echo does not share the writer's chat.
- Do not start a second crew from issueCommand while this group is the runtime.
- Pull requests target develop.
```
<!-- bootstrap-prompt:end -->

Press Create bot on each card. The offer creates nothing until you do. `orca bot create` without `--offer` refuses.

When the prompt asks for the group: Bots, + (New bot or group), New group. Name it for this project. Members are this lead and the shared crew. Zap only if `zap: on`. Echo is not a member. Select Create. Do not remove the crew from a group that already has them.

After you tell the lead the group exists, it runs `python3 scripts/bots check` and reports the checklist. Set `runtime: bots` in this project's `orca.project.yaml` when that check is ok.

## Step 3. Check, then the settings only you can turn on

`python3 scripts/bots check` has to print `ok`. A miss is a soul, a skill link, or a command on [the bots page](bots.md) that drifted. The check does not look at the Orca bots you created. It checks this repository.

These stay manual. The lane page has the clicks. Do not ask a bot to create the GitHub App or the secrets. Each project has its own.

1. Chore lane. Follow [chore lane setup](chore-lane-setup.md) in order when this project sets `chore_lane: on`: branch protection on `develop`, the `merge-gate` check, Allow auto-merge, the GitHub App (`BLEEPS_APP_ID`, `BLEEPS_APP_PRIVATE_KEY`), the variable `BLEEPS_AUTOMERGE` set to `on`, and the `bleeps:hold` label. The workflow merges. Bloops does not.
2. Renovate. Install the Renovate GitHub App on this repository, from that same page. Renovate's own automerge stays off.
3. `review_external`. The default is `none`, which installs nothing. Set `coderabbit` or `copilot` in this project's `orca.project.yaml` only when that reviewer is installed on this repository.
4. Enable this project's automations after `orca automations trigger-options --bot <name>` lists the event. Leave other projects' automations as they are. Your own GitHub login does not start a label or a comment. Someone else applies `bleeps:go`. A pull request you open wakes Ping only on the rule that says `from=me`.
5. Labels this repository uses, if it does not have them: `bleeps:go`, `bleeps:found`, `bleeps:ready`, `bleeps:hold`, `friction`.

## Pause or stop

- One bot: in its settings, turn Active off. That pauses it for every project that shares it. Delete bot… removes it from every group.
- One automation: pause it in the bot's panel. That is the way to stop one project's schedule without stopping the bot.
- Every bot: Settings → Bots → Enable bots, off. That hides them and stops new messages and new automation runs. Folders, memory, and chats stay.
- This project's lane: set `BLEEPS_AUTOMERGE` to anything other than `on`, or add `bleeps:hold` to one pull request.

No single kill command showed up in the bot CLI or the docs. Use the switches above.

## What the labels do not show

Checked against the [bots quickstart](https://orca.dev/docs/bots), [security](https://orca.dev/docs/bots/security), [connectors](https://orca.dev/docs/bots/connectors), the [1.4.265 changelog](https://orca.dev/changelog/1-4-265), and the CLI spec cited above. `orca` itself was not run here.

- The New bot dialog has no Handle field, and no model field of its own. The model is the one shown on the Agent row. The later settings page is titled Agent and model. The names inside that model submenu are not listed here.
- Permission mode is not on the create dialog, and the bot CLI has no flag for it.
- No command creates a group. `orca bot create` without `--offer` does not create a bot either.
- A public doc says a group can include bots from paired computers. The create path still refuses a non-local bot as a local member and adds a paired computer's bot as a remote member.
