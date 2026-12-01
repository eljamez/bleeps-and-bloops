import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { CopyPrompt } from "../../copy-prompt";
import system from "../../system";
import { Section, SiteShell, Step, links, wrap } from "../../shell";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Set up the bots",
  description:
    "Create the Bleeps bot in Orca, paste one prompt to add the rest of the crew, then finish the checks only you can turn on.",
  alternates: { canonical: "/start/bots" },
};

const prompt = readFileSync(join(process.cwd(), "..", "bots", "bootstrap-prompt.md"), "utf8");

export default function StartBotsPage() {
  return (
    <SiteShell current="bots">
      <header className={`${wrap} hero page pt-10 pb-4 md:pt-16`}>
        <h1>Set up the bots</h1>
        <p className="lede">
          Optional. Do this after <a href="/start/new">a new project</a> or{" "}
          <a href="/start/existing">an existing one</a> already has{" "}
          <code>develop</code>, the <code>orca.yaml</code> symlink, and{" "}
          <code>orca.project.yaml</code>. Several projects share one crew.
          This project gets its own lead, named <code>Bleeps - &lt;project&gt;</code>,
          and its own group. <code>runtime</code> defaults to{" "}
          {system.defaults.runtime}. Set <code>runtime: bots</code> only when
          this project&apos;s group exists. The same steps are in{" "}
          <a href={links.botsSetup}>the setup notes</a>. The command list is{" "}
          <a href={links.bots}>how to run the crew as bots</a>.{" "}
          <code>python3 scripts/bots print</code> prints that list and does not
          run it. <code>orca bot list</code> shows the bots that already exist.
        </p>
      </header>

      <Section id="bleeps" index="01" title="Create this project's lead by hand">
        <ol className="flow" aria-label="Create this project's lead bot">
          <Step title="Open New bot">
            <p>
              In the sidebar&apos;s Bots section, select + (New bot or group),
              then New bot, then Start from scratch. The dialog title is New
              bot. If the sidebar has no Bots section, turn on Settings, Bots,
              Enable bots.
            </p>
          </Step>
          <Step title="Fill the dialog">
            <ul className="tasks">
              <li>
                Name: <code>Bleeps - &lt;project&gt;</code>. A second project
                gets its own lead. There is no Handle field.
              </li>
              <li>
                Who it is and what it does: Coordinates this project&apos;s crew
                and does not do their jobs. The field&apos;s accessible name is
                Identity.
              </li>
              <li>
                Computer: the machine <code>host</code> names. Select Change to
                pick another. The agent is Claude Code, the provider{" "}
                <code>claude</code> in <code>orca.yaml</code>.
              </li>
              <li>
                Model: <code>orca.yaml</code> has no lead row. Leave the model
                shown beside Claude Code. Worker models come later from{" "}
                <code>python3 scripts/providers show &lt;role&gt;</code>.
              </li>
            </ul>
            <p>
              Select Create. The Folder line is this lead&apos;s folder, where
              its own <code>SOUL.md</code> lives. A soul is per bot, not per
              project. Project settings stay in <code>orca.project.yaml</code>.
            </p>
          </Step>
          <Step title="Link this project">
            <p>
              Open the lead&apos;s settings. Permissions: Ask for approval. A
              new bot starts at Full access, and there is no command that
              changes it. Skills, Link a project: this project, and the checkout
              that contains <code>.agents/skills</code> when that is a different
              repository. A bot can link up to 20 projects. Every linked
              project&apos;s skills load on every chat, so leave the shared crew
              on the factory checkout unless you need this project&apos;s skills
              there. Soul: paste <code>bots/bleeps/SOUL.md</code> only while the
              file is still the starter line.
            </p>
            <p>
              Connectors: sign in to Orca, then Add a connector, GitHub, Connect
              GitHub, Install the Orca app on this repository, Turn on for your
              bot. Or from this lead&apos;s chat,{" "}
              <code>orca bot connectors --offer github</code>. Connect Linear
              the same way only when <code>ticket_sources</code> includes{" "}
              <code>linear</code>. A worker in another repository is{" "}
              <code>orca orchestration worker-start --repo</code> with{" "}
              <code>--worktree new-child</code>. <code>--repo</code> is rejected
              for a worktree that already exists.
            </p>
          </Step>
        </ol>
      </Section>

      <Section id="prompt" index="02" title="Paste one prompt">
        <div className="stack">
          <p>
            Open the lead so you are in its Home chat, not a group room. Paste
            this prompt. It is <code>bots/bootstrap-prompt.md</code>, the same
            file the setup notes include. <code>python3 scripts/bots prompt</code>{" "}
            prints it. <code>python3 scripts/bots check</code> fails when the
            notes and the file disagree.
          </p>
          <p>
            The prompt reads <code>orca.yaml</code> and{" "}
            <code>orca.project.yaml</code>, then <code>orca bot list</code>. The
            first project creates any missing crew bot with{" "}
            <code>orca bot create --offer</code> and waits until you press
            Create bot. A later project reuses those bots and does not replace
            a soul. Echo stays a fresh Claude Code worker, not a bot. Zap is
            included only when <code>zap</code> is on. You create this
            project&apos;s group when it asks: New group, members are this lead
            and the shared crew. A bot can be in more than one group.
          </p>
          <CopyPrompt text={prompt} />
          <pre>
            <code className="whitespace-pre-wrap">{prompt}</code>
          </pre>
        </div>
      </Section>

      <Section id="check" index="03" title="Check, then what only you can turn on">
        <div className="stack">
          <p>
            <code>python3 scripts/bots check</code> has to print <code>ok</code>.
            Then set <code>runtime: bots</code>. These stay in your hands. The
            clicks for the lane are the{" "}
            <a href={links.lane}>chore lane setup</a>.
          </p>
          <ul className="tasks">
            <li>
              Chore lane: branch protection on <code>develop</code>, the{" "}
              <code>merge-gate</code> check, Allow auto-merge, the GitHub App
              secrets, and <code>BLEEPS_AUTOMERGE</code> set to <code>on</code>.
              The workflow merges a pass. A bot does not.
            </li>
            <li>
              Renovate: install the Renovate GitHub App, from that same page.
              Its own automerge stays off.
            </li>
            <li>
              <code>review_external</code> defaults to {system.defaults.review_external}.
              That installs nothing. Set <code>coderabbit</code> or{" "}
              <code>copilot</code> only when that reviewer is installed.
            </li>
            <li>
              Enable this project&apos;s automations after{" "}
              <code>orca automations trigger-options</code> lists the event. A
              GitHub rule takes <code>in=owner/name</code>. A schedule does not,
              so each project gets its own schedule whose prompt names that
              checkout. Leave another project&apos;s automation in place.
            </li>
          </ul>
          <p>
            To pause one bot, turn Active off in its settings. That pauses it
            for every project that shares it. Pause one automation in its panel
            to stop one project&apos;s schedule. To stop every bot, turn off
            Settings, Bots, Enable bots. Delete bot removes one bot from every
            group. Set <code>BLEEPS_AUTOMERGE</code> to anything other than{" "}
            <code>on</code> to stop this project&apos;s lane, or add{" "}
            <code>bleeps:hold</code> to one pull request. No single kill command
            is documented.
          </p>
          <p>
            The New bot dialog has no Handle field and no separate model field.
            The model names inside the Agent submenu are not listed here.
            Permission mode is not on that dialog, and no bot command sets it.
            No command creates a group. If the 20 project cap is full, or this
            project must not share the crew, use a separate crew with different
            names. Do not start that unless you mean to.
          </p>
          <p>
            <a href="/using-bleeps">Day to day with Bleeps</a>
          </p>
        </div>
      </Section>
    </SiteShell>
  );
}
