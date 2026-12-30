import type { Metadata } from "next";
import { SetupGuide } from "../../setup-guide";

export const metadata: Metadata = {
  title: "Set up Bleeps and Bloops",
  description:
    "Set up the Bleeps and Bloops harness-agnostic software factory on any repository.",
};

export default function StartBotsPage() {
  return <SetupGuide />;
}
