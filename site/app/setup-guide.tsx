import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { CopyPrompt } from "./copy-prompt";
import { SiteShell, wrap } from "./shell";

const setupPath = join(process.cwd(), "..", "docs/setup.md");
const promptPath = join(process.cwd(), "..", "framework/bootstrap-prompt.md");

function inline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let key = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));
    const token = match[0];
    if (token.startsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (link) {
        nodes.push(
          <a key={key} href={link[2]}>
            {link[1]}
          </a>,
        );
      }
    }
    key += 1;
    last = index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function blocks(markdown: string, prompt: string): ReactNode[] {
  const lines = markdown.split("\n");
  const out: ReactNode[] = [];
  let key = 0;
  let i = 0;

  const push = (node: ReactNode) => {
    out.push(<div key={key}>{node}</div>);
    key += 1;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "<!-- site-prompt -->") {
      push(
        <div className="stack">
          <CopyPrompt text={prompt} />
          <pre>
            <code className="whitespace-pre-wrap">{prompt}</code>
          </pre>
        </div>,
      );
      i += 1;
      continue;
    }
    if (line.startsWith("<!--") && line.endsWith("-->")) {
      i += 1;
      continue;
    }
    if (line.startsWith("```")) {
      const body: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) {
        body.push(lines[i]);
        i += 1;
      }
      i += 1;
      push(
        <pre>
          <code>{body.join("\n")}</code>
        </pre>,
      );
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        const cells = lines[i]
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim());
        if (!cells.every((cell) => /^:?-+:?$/.test(cell))) rows.push(cells);
        i += 1;
      }
      const [head, ...body] = rows;
      push(
        <div className="overflow-x-auto">
          <table className="setup-table">
            {head ? (
              <thead>
                <tr>
                  {head.map((cell) => (
                    <th key={cell} scope="col">
                      {inline(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
            ) : null}
            <tbody>
              {body.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, index) => (
                    <td key={index} data-label={head?.[index]}>
                      {inline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (/^[-*] /.test(line) || /^\d+\. /.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : /^[-*] /.test(lines[i]))) {
        items.push(lines[i].replace(ordered ? /^\d+\. / : /^[-*] /, ""));
        i += 1;
      }
      const List = ordered ? "ol" : "ul";
      push(
        <List className="tasks">
          {items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </List>,
      );
      continue;
    }
    if (line.startsWith("### ")) {
      const text = line.slice(4);
      push(<h3 id={slug(text)}>{inline(text)}</h3>);
      i += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      const text = line.slice(3);
      push(<h2 id={slug(text)}>{inline(text)}</h2>);
      i += 1;
      continue;
    }
    if (line.trim() === "") {
      i += 1;
      continue;
    }
    const paragraph: string[] = [line];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith("```") &&
      !lines[i].startsWith("|") &&
      !lines[i].startsWith("- ") &&
      !/^\d+\. /.test(lines[i]) &&
      !lines[i].startsWith("<!--")
    ) {
      paragraph.push(lines[i]);
      i += 1;
    }
    push(<p>{inline(paragraph.join(" "))}</p>);
  }
  return out;
}

export function SetupGuide() {
  const markdown = readFileSync(setupPath, "utf8");
  const prompt = readFileSync(promptPath, "utf8");
  return (
    <SiteShell current="setup">
      <header className={`${wrap} hero page pt-10 pb-4 md:pt-16`}>
        <h1>Set it up on your project</h1>
        <p className="lede">
          The same steps are in the repository README. This page renders{" "}
          <code>docs/setup.md</code> and{" "}
          <code>framework/bootstrap-prompt.md</code>.
        </p>
      </header>
      <div className={`${wrap} guide py-8 md:py-10`}>{blocks(markdown, prompt)}</div>
    </SiteShell>
  );
}
