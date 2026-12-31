import facts from "../system-facts.json";

type Station = {
  kind: "step" | "gate";
  title: string;
  body: string;
  hold?: string;
};

type SystemFacts = {
  orchestrator: { name: string; trigger: string; job: string };
  reviewer: { name: string; job: string };
  adapters: { id: string; label: string; path: string; summary: string }[];
  phases: { path: string; title: string }[];
  extensions: {
    id: string;
    label: string;
    key: string;
    default: string;
    path: string;
    summary: string;
  }[];
  ticketSources: { id: string; label: string }[];
  githubRequired: boolean;
  fixRounds: number;
  reviewRounds: number;
  fastTrackMaxFiles: number;
  scripts: { path: string; who: string }[];
  defaults: {
    target_branch: string;
    harness: string;
    fast_track_max_files: string;
    fix_rounds: string;
    review_rounds: string;
    review_external: string;
    chore_lane: string;
    chore_lane_classes: string;
    proactive: string;
    zap: string;
    host: string;
    runtime: string;
  };
  configKeys: string[];
  pipeline: Station[];
};

const system = facts as SystemFacts;

export function joinLabels(labels: string[]): string {
  if (labels.length <= 1) return labels.join("");
  if (labels.length === 2) return `${labels[0]} or ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")}, or ${labels[labels.length - 1]}`;
}

export function sourceList(): string {
  return joinLabels(system.ticketSources.map((source) => source.label));
}

export function fill(text: string): string {
  return text
    .split("{{fixRounds}}")
    .join(String(system.fixRounds))
    .split("{{reviewRounds}}")
    .join(String(system.reviewRounds))
    .split("{{fastTrackMaxFiles}}")
    .join(String(system.fastTrackMaxFiles))
    .split("{{sources}}")
    .join(sourceList());
}

export default system;
