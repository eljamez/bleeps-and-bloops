import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

const facts = JSON.parse(
  readFileSync(join(process.cwd(), "system-facts.json"), "utf8"),
);

const routes = [
  "/",
  "/start",
  "/start/new",
  "/start/existing",
  "/start/bots",
  "/using-bleeps",
];

test("every route renders without errors and includes a GitHub link", async ({ page }) => {
  for (const path of routes) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("link", { name: "GitHub" }).first()).toBeVisible();
  }
});

test("home page shows the five-station pipeline and harness adapters", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /One orchestrator/i })).toBeVisible();
  for (const station of facts.pipeline) {
    await expect(page.getByRole("heading", { name: station.title })).toBeVisible();
  }
  for (const adapter of facts.adapters) {
    await expect(page.getByRole("link", { name: adapter.label }).first()).toBeVisible();
  }
});

test("setup page renders docs/setup.md and copies the harness-agnostic bootstrap prompt", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/start");
  await expect(
    page.getByRole("heading", { name: "Set it up on your project" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pick your harness adapter" })).toBeVisible();
  await expect(
    page.getByText(/You are setting up the Bleeps and Bloops software factory framework/),
  ).toBeVisible();
  await page.getByRole("button", { name: "Copy prompt" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("bleeps.yaml");
  expect(copied).toContain("start this work");
  expect(copied).not.toContain("James");
});

test("how it works page lists orchestrator, reviewer, phases, scripts, and extensions", async ({
  page,
}) => {
  await page.goto("/using-bleeps");
  await expect(
    page.getByRole("heading", { name: "One orchestrator, one independent reviewer" }),
  ).toBeVisible();
  await expect(page.getByText(/scripts\/run-state/).first()).toBeVisible();
  await expect(page.getByText(/scripts\/fix-loop/).first()).toBeVisible();
  for (const ext of facts.extensions) {
    await expect(page.getByRole("link", { name: ext.label }).first()).toBeVisible();
  }
});
