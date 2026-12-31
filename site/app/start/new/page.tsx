import type { Metadata } from "next";
import {
  AdaptersList,
  ConfigKeys,
  Section,
  SiteShell,
  Step,
  links,
  wrap,
} from "../../shell";
import system, { sourceList } from "../../system";

export const metadata: Metadata = {
  title: "Start a new project",
  description:
    "Set up the Bleeps and Bloops harness-agnostic software factory on a new repository.",
};

export default function StartNewPage() {
  return (
    <SiteShell current="new">
      <header className={`${wrap} hero page pt-10 pb-12 md:pt-16`}>
        <h1>Start a new project</h1>
        <p className="lede">
          Give a new repository deterministic test and merge gates, lightweight
          reviewed specs, and a single orchestrator from day one.
        </p>
      </header>

      <Section id="steps" index="01" title="Four steps to start">
        <ol className="steps">
          <Step title="Create develop (or staging) and protect branches">
            <p>
              GitHub is required for code, pull requests, and CI. Set{" "}
              <code>{system.defaults.target_branch}</code> (or{" "}
              <code>staging</code>) as the branch agent PRs target, require your
              CI checks to pass, and keep <code>main</code> human-promoted.
            </p>
          </Step>
          <Step title="Add bleeps.yaml">
            <p>
              Copy <a href={links.example}>examples/bleeps.yaml</a> to{" "}
              <code>bleeps.yaml</code> (or <code>orca.project.yaml</code> for
              Orca) and fill in <code>install</code>, <code>test</code>, and{" "}
              <code>typecheck</code>. Add <code>.bleeps/</code> to{" "}
              <code>.gitignore</code>.
            </p>
          </Step>
          <Step title="Pick your harness adapter">
            <p>
              Connect Orca, Claude Code, Cursor, or Codex / any CLI using the
              thin adapters in <a href={links.adapters}>adapters/</a>. No 8-bot
              crew is required.
            </p>
            <AdaptersList />
          </Step>
          <Step title="Say “start this work”">
            <p>
              Hand Bleeps a prompt or a ticket from {sourceList()}. Small fixes
              fast-track; features get a 1-page spec reviewed by a fresh
              read-only pass before implementation.
            </p>
          </Step>
        </ol>
      </Section>

      <Section id="config" index="02" title="Project keys" band>
        <div className="stack">
          <ConfigKeys />
          <p>
            Want the copy-paste bootstrap prompt? Open the{" "}
            <a href="/start">full setup guide</a>.
          </p>
        </div>
      </Section>
    </SiteShell>
  );
}
