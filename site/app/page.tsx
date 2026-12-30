import {
  AdaptersList,
  ExtensionsNote,
  Section,
  SiteShell,
  links,
  wrap,
} from "./shell";
import system, { fill, sourceList } from "./system";

export default function Home() {
  return (
    <SiteShell>
      <header className={`${wrap} hero pt-10 pb-14 md:pt-16 md:pb-20`}>
        <h1>
          One orchestrator.
          <br />
          Fresh workers, deterministic gates.
        </h1>
        <p className="lede">
          Tell <strong>{system.orchestrator.name}</strong>{" "}
          <code>&ldquo;{system.orchestrator.trigger}&rdquo;</code> with a prompt
          or a ticket from {sourceList()}. It drives the work through five
          stations — lightweight reviewed specs, isolated builds, deterministic
          test loops, independent read-only PR review with hard retry caps, and
          a merge gate into <code>{system.defaults.target_branch}</code> or{" "}
          <code>staging</code>.
        </p>
        <p className="lede">
          Harness-agnostic by design: keep the portable core and plug in Orca,
          Claude Code, Cursor, or Codex / any CLI.{" "}
          <a href="/start">Set it up on your project</a> or{" "}
          <a href={links.repo}>read the repository on GitHub</a>.
        </p>
      </header>

      <Section id="line" index="01" title="From prompt or ticket to merge">
        <p>
          This is the five-station pipeline into{" "}
          <code>{system.defaults.target_branch}</code> or <code>staging</code>.
          GitHub holds the code, pull requests, and CI. The{" "}
          <a href="/using-bleeps">how it works page</a> covers every phase and
          script.
        </p>
        <p className="legend mt-5">
          <span className="key">
            <span className="swatch" aria-hidden="true" /> Station
          </span>
          <span className="key">
            <span className="swatch diamond" aria-hidden="true" /> Gate
          </span>
          <span className="key">
            <span className="swatch dashed" aria-hidden="true" /> Escalates
          </span>
        </p>
        <ol className="flow" aria-label="Prompt or ticket to merge">
          {system.pipeline.map((station) => (
            <li key={station.title} className={station.kind}>
              <h3>{station.title}</h3>
              <p>{fill(station.body)}</p>
              {station.hold ? (
                <p className="hold">
                  <strong>Escalates.</strong> {fill(station.hold)}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="adapters" index="02" title="Bring your own harness" band>
        <div className="stack">
          <p>
            The portable core lives in <code>framework/</code> and{" "}
            <code>scripts/</code>. Thin adapters connect it to whichever coding
            agent harness your team runs — no mandatory 8-bot crew required.
          </p>
          <AdaptersList />
          <p>
            See <a href={links.adapters}>all harness adapters</a> or follow the{" "}
            <a href="/start">setup guide</a>.
          </p>
        </div>
      </Section>

      <Section id="extensions" index="03" title="Optional extensions">
        <ExtensionsNote />
      </Section>

      <Section id="start" index="04" title="Start using it" band>
        <div className="stack">
          <p>
            Add <code>bleeps.yaml</code> (or <code>orca.project.yaml</code>),
            wire your adapter, and paste the bootstrap prompt.
          </p>
          <p>
            <a href="/start">Full setup guide</a>
            {" · "}
            <a href="/start/new">Start a new project</a>
            {" · "}
            <a href="/start/existing">Add to an existing project</a>
            {" · "}
            <a href="/using-bleeps">How it works</a>
          </p>
        </div>
      </Section>
    </SiteShell>
  );
}
