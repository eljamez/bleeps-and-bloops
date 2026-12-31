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
  title: "Add to an existing project",
  description:
    "Adopt the Bleeps and Bloops harness-agnostic framework on an existing repository without rewriting your tests or CI.",
};

export default function StartExistingPage() {
  return (
    <SiteShell current="existing">
      <header className={`${wrap} hero page pt-10 pb-12 md:pt-16`}>
        <h1>Add to an existing project</h1>
        <p className="lede">
          Keep your existing tests, CI, and ticket tracker. Point{" "}
          <code>bleeps.yaml</code> at the commands you already run and wire one
          thin harness adapter.
        </p>
      </header>

      <Section id="steps" index="01" title="Adopt without disruption">
        <ol className="steps">
          <Step title="Point bleeps.yaml at your existing checks">
            <p>
              Copy <a href={links.example}>examples/bleeps.yaml</a> to{" "}
              <code>bleeps.yaml</code> (or keep <code>orca.project.yaml</code>{" "}
              if you already run Orca). Set <code>install</code>,{" "}
              <code>test</code>, and <code>typecheck</code> to your current
              commands, and set <code>target_branch</code> to{" "}
              <code>{system.defaults.target_branch}</code> or{" "}
              <code>staging</code>. Add <code>.bleeps/</code> to{" "}
              <code>.gitignore</code>.
            </p>
          </Step>
          <Step title="Connect your ticket sources">
            <p>
              GitHub is required for code, pull requests, and CI. You can also
              pull tickets from {sourceList()} via <code>scripts/intake</code>{" "}
              without moving your backlog.
            </p>
          </Step>
          <Step title="Wire one harness adapter">
            <p>
              Drop in the adapter for the harness your team already uses:
            </p>
            <AdaptersList />
          </Step>
          <Step title="Keep guardrails and optional extensions safe">
            <p>
              <code>scripts/guardrails</code> flags changes to auth, billing,
              payments, data deletion, and migrations for human sign-off.
              Optional extensions (<code>chore_lane</code>,{" "}
              <code>proactive</code>, <code>zap</code>) stay off until you
              explicitly opt in.
            </p>
          </Step>
        </ol>
      </Section>

      <Section id="config" index="02" title="Project keys" band>
        <div className="stack">
          <ConfigKeys />
          <p>
            Ready to configure it automatically? Use the bootstrap prompt on the{" "}
            <a href="/start">setup guide</a>.
          </p>
        </div>
      </Section>
    </SiteShell>
  );
}
