import type { Metadata } from "next";
import {
  AdaptersList,
  ConfigKeys,
  ExtensionsNote,
  Section,
  SiteShell,
  links,
  wrap,
} from "../shell";
import system, { sourceList } from "../system";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How the Bleeps and Bloops single-orchestrator framework runs from prompt or ticket to merge on any harness.",
};

export default function UsingBleepsPage() {
  return (
    <SiteShell current="using">
      <header className={`${wrap} hero page pt-10 pb-12 md:pt-16`}>
        <h1>How the framework works</h1>
        <p className="lede">
          One orchestrator (<strong>{system.orchestrator.name}</strong>), fresh
          isolated workers per phase, deterministic gates before AI review, and
          an independent read-only reviewer.
        </p>
      </header>

      <Section id="roles" index="01" title="One orchestrator, one independent reviewer">
        <div className="stack">
          <p>
            Instead of maintaining an 8-bot crew, the core loop needs only two
            responsibilities:
          </p>
          <ul className="tasks">
            <li>
              <strong>{system.orchestrator.name}</strong> —{" "}
              {system.orchestrator.job}
            </li>
            <li>
              <strong>{system.reviewer.name}</strong> — {system.reviewer.job}
            </li>
          </ul>
          <p>
            The session that writes code never certifies it. Agents never build
            unticketed or unprompted features.
          </p>
        </div>
      </Section>

      <Section id="phases" index="02" title="Portable phase prompts" band>
        <div className="stack">
          <p>
            Every station is a plain Markdown prompt under{" "}
            <code>framework/phases/</code> that any harness loads on demand.
            Small fixes touching at most {system.fastTrackMaxFiles} files with
            no guardrails fast-track past the spec phase.
          </p>
          <ul className="cards phases">
            {system.phases.map((phase) => (
              <li key={phase.path}>
                <strong>{phase.title}</strong>
                <code>{phase.path}</code>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="gates" index="03" title="Deterministic scripts and retry caps">
        <div className="stack">
          <p>
            Gates live in scripts, not in chat history.{" "}
            <code>scripts/fix-loop</code> caps red test loops at{" "}
            <code>fix_rounds</code> (default {system.fixRounds}).{" "}
            <code>scripts/run-state</code> tracks <code>.bleeps/run.json</code>{" "}
            and caps PR review fix cycles at <code>review_rounds</code> (default{" "}
            {system.reviewRounds}). Exhausting either cap exits <code>2</code>{" "}
            and escalates to a human.
          </p>
          <p>
            Tickets come from {sourceList()} via <code>scripts/intake</code>.
            GitHub is required for code, pull requests, and CI.
          </p>
          <ul className="tasks">
            {system.scripts.map((script) => (
              <li key={script.path}>
                <code>{script.path}</code> — {script.who}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="adapters" index="04" title="Harness adapters" band>
        <div className="stack">
          <p>
            <code>harness</code> defaults to {system.defaults.harness}. Pick the
            thin adapter for your environment:
          </p>
          <AdaptersList />
          <p>
            Full contract: <a href={links.orchestrator}>orchestrator.md</a> and{" "}
            <a href={links.stateContract}>state-contract.md</a>.
          </p>
        </div>
      </Section>

      <Section id="extensions" index="05" title="Optional extensions">
        <ExtensionsNote />
      </Section>

      <Section id="config" index="06" title="Project configuration" band>
        <div className="stack">
          <ConfigKeys />
          <p>
            Copy <a href={links.example}>examples/bleeps.yaml</a> to your
            repository root, or follow the <a href="/start">setup guide</a>.
          </p>
        </div>
      </Section>
    </SiteShell>
  );
}
