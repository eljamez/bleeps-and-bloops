import type { Metadata } from "next";
import { SetupGuide } from "../../setup-guide";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Set it up on your project",
  description:
    "Exact steps to add Bleeps and Bloops to a repository: the project file, branches, the lead bot, the shared crew, and the checks.",
  alternates: { canonical: "/start" },
};

export default function StartBotsPage() {
  return <SetupGuide />;
}
