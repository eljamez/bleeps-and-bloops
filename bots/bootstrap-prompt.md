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
