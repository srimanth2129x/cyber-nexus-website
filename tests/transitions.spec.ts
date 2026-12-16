import { test, expect } from "@playwright/test";

const approvedRoutes = [
  { route: "/", kind: "home", screenshot: "home-orbital.png" },
  { route: "/team", kind: "team", screenshot: "team-panels.png" },
  { route: "/domains", kind: "domains", screenshot: "domains-grid.png" },
  { route: "/events", kind: "events", screenshot: "events-depth.png" },
  {
    route: "/achievements",
    kind: "achievements",
    screenshot: "achievements-timeline.png",
  },
];

const unapprovedRoutes = ["/about", "/projects", "/join", "/contact"];

test.describe("Cyber Nexus — Signature Page Transitions", () => {
  test("all five approved transitions trigger, settle, and capture screenshots", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    for (const item of approvedRoutes) {
      await page.goto(item.route, { waitUntil: "domcontentloaded" });
      const overlay = page.getByTestId("page-transition-overlay");
      await expect(overlay).toHaveAttribute("data-transition-kind", item.kind);
      await page.waitForTimeout(160);
      await page.screenshot({
        path: `test-results/transitions/${item.screenshot}`,
      });
      await expect(overlay).toHaveCount(0, { timeout: 2000 });
      await expect(
        page.getByTestId("page-transition-manager")
      ).toHaveAttribute("data-active-transition", "none");
      await expect(page.locator("h1")).toBeVisible();
    }
  });

  test("unapproved routes do not trigger custom transitions", async ({
    page,
  }) => {
    await page.goto("/team");
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2000,
    });

    for (const route of unapprovedRoutes) {
      await page.goto(route);
      await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0);
      await expect(
        page.getByTestId("page-transition-manager")
      ).toHaveAttribute("data-active-transition", "none");
      await expect(page.locator("h1")).toBeVisible();
    }
  });

  test("browser back and forward navigation works across approved and unapproved routes", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2000,
    });

    await page.getByRole("link", { name: "Domains" }).first().click();
    await expect(page).toHaveURL(/\/domains$/);
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2000,
    });

    await page.getByRole("link", { name: "About" }).first().click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0);

    await page.goBack();
    await expect(page).toHaveURL(/\/domains$/);
    await expect(page.locator("h1")).toBeVisible();

    await page.goForward();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator("h1")).toBeVisible();

    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
  });

  test("works cleanly on mobile (375px) and in light theme", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/");
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2000,
    });

    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    await page.goto("/achievements");
    await expect(page.getByTestId("page-transition-overlay")).toHaveAttribute(
      "data-transition-kind",
      "achievements"
    );
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2000,
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
  });

  test("respects prefers-reduced-motion by skipping transition overlays", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const item of approvedRoutes) {
      await page.goto(item.route);
      await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0);
      await expect(
        page.getByTestId("page-transition-manager")
      ).toHaveAttribute("data-active-transition", "none");
      await expect(page.locator("h1")).toBeVisible();
    }
  });
});
