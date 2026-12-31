import type { ReactNode } from "react";
import system from "./system";

export const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export const REPO = "https://github.com/eljamez/bleeps-and-bloops";

const blob = (path: string) => `${REPO}/blob/develop/${path}`;

export const links = {
  repo: REPO,
  docs: `${REPO}/tree/develop/docs`,
  framework: blob("framework/README.md"),
  orchestrator: blob("framework/orchestrator.md"),
  stateContract: blob("framework/state-contract.md"),
  adapters: blob("adapters/README.md"),
  agents: blob("AGENTS.md"),
  template: blob(".github/pull_request_template.md"),
  using: blob("docs/using-bleeps.md"),
  flow: blob("docs/flow.md"),
  architecture: blob("docs/architecture.md"),
  lane: blob("docs/chore-lane-setup.md"),
  example: blob("examples/bleeps.yaml"),
  tickets: blob("docs/tickets.md"),
  decision0018: blob("docs/decisions/0018-harness-agnostic-single-orchestrator.md"),
};

const nav = [
  { href: "/start", id: "setup", label: "Set up" },
  { href: "/start/new", id: "new", label: "New project" },
  { href: "/start/existing", id: "existing", label: "Existing project" },
  { href: "/using-bleeps", id: "using", label: "How it works" },
] as const;

export type PageId = (typeof nav)[number]["id"];

export function SiteShell({
  current,
  children,
}: {
  current?: PageId;
  children: ReactNode;
}) {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-20 focus:bg-amber focus:px-3 focus:py-2 focus:font-bold focus:text-ink hover:text-ink"
      >
        Skip to content
      </a>

      <header className="border-b border-line">
        <div className={`${wrap} site-bar`}>
          <a href="/" className="brand">
            <img src="/brand/mark.svg" alt="" width={704} height={264} />
            <span className="brand-name">
              bleeps <span className="amp">&amp;</span> bloops
            </span>
          </a>
          <nav className="site-nav" aria-label="Pages">
            <ul>
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={current === item.id ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={REPO}>GitHub</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="content" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer">
        <div className={`${wrap} stack py-12`}>
          <p>
            Bleeps and Bloops is a harness-agnostic software factory framework:
            one orchestrator, fresh isolated phase workers, deterministic gates,
            and an independent read-only reviewer.
          </p>
          <p>
            <a href="/start">Set up</a>
            {" · "}
            <a href="/start/new">New project</a>
            {" · "}
            <a href="/start/existing">Existing project</a>
            {" · "}
            <a href="/using-bleeps">How it works</a>
          </p>
          <p>
            <a href={REPO}>github.com/eljamez/bleeps-and-bloops</a>
          </p>
        </div>
      </footer>
    </>
  );
}

export function Section({
  id,
  index,
  title,
  children,
  band = false,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
  band?: boolean;
}) {
  return (
    <section id={id} className={band ? "band" : undefined}>
      <div className={`${wrap} block py-16 md:py-24`}>
        <p className="index" aria-hidden="true">
          {index}
        </p>
        <h2>{title}</h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export function Step({
  planned,
  title,
  children,
}: {
  planned?: boolean;
  title: string;
  children: ReactNode;
}) {
  return (
    <li>
      <p className={planned ? "later" : "flag"}>
        {planned ? "Optional" : "Do this now"}
      </p>
      <h3>{title}</h3>
      {children}
    </li>
  );
}

export function ConfigKeys() {
  return (
    <>
      <p>
        Keys in <code>bleeps.yaml</code> (or <code>orca.project.yaml</code>)
        this framework uses:
      </p>
      <ul className="key-grid">
        {system.configKeys.map((key) => (
          <li key={key}>
            <code>{key}</code>
          </li>
        ))}
      </ul>
      <p>
        A key ending in <code>_env</code> is the name of an environment
        variable. The file never holds a secret.
      </p>
    </>
  );
}

export function AdaptersList() {
  return (
    <ul className="cards">
      {system.adapters.map((adapter) => (
        <li key={adapter.id}>
          <strong>
            <a href={blob(adapter.path)}>{adapter.label}</a>
          </strong>
          <span>{adapter.summary}</span>
        </li>
      ))}
    </ul>
  );
}

export function ExtensionsNote() {
  return (
    <div className="stack">
      <p>
        Every proactive or extra workflow is off by default so the core loop
        stays simple: <code>chore_lane</code> defaults to{" "}
        {system.defaults.chore_lane}, <code>proactive</code> defaults to{" "}
        {system.defaults.proactive}, <code>review_external</code> defaults to{" "}
        {system.defaults.review_external}, and <code>zap</code> defaults to{" "}
        {system.defaults.zap}.
      </p>
      <ul className="cards">
        {system.extensions.map((ext) => (
          <li key={ext.id}>
            <strong>
              <a href={blob(ext.path)}>{ext.label}</a>
            </strong>
            <span>{ext.summary}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
