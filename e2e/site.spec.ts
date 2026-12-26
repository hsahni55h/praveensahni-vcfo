import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { serviceAreas } from "../content/services";

const pages = [
  { path: "/", heading: /beyond accounting/i },
  { path: "/services", heading: /^services$/i },
  ...serviceAreas.map((area) => ({
    path: `/services/${area.slug}`,
    heading: new RegExp(`^${area.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i"),
  })),
  { path: "/about", heading: /about praveen/i },
  { path: "/how-we-work", heading: /^how we work$/i },
  { path: "/contact", heading: /^contact$/i },
  { path: "/privacy", heading: /privacy policy/i },
  { path: "/terms", heading: /terms of use/i },
  { path: "/disclaimer", heading: /disclaimer/i },
];

for (const { path, heading } of pages) {
  test.describe(path, () => {
    test("renders its main heading", async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    });

    test("loads without console errors or hydration warnings", async ({ page }) => {
      const problems: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error" || /hydrat/i.test(message.text())) {
          problems.push(message.text());
        }
      });
      page.on("pageerror", (error) => problems.push(error.message));
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      // Scroll through so every reveal and count-up runs.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(300);
      expect(problems).toEqual([]);
    });

    test("has no automatically detectable accessibility violations", async ({ page }) => {
      // Reduced motion keeps every section visible, so axe checks the whole page.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  });
}

const widths = [
  { name: "phone", width: 320, height: 640 },
  { name: "large phone", width: 414, height: 896 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

test.describe("layout fits every screen", () => {
  // Viewport sizes are set explicitly, so one browser project is enough.
  test.skip(({ isMobile }) => isMobile, "covered by the explicit widths below");

  for (const { name, width, height } of widths) {
    test(`no horizontal scrolling on a ${name} (${width}px)`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      for (const { path } of pages) {
        await page.goto(path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${path} overflows by ${overflow}px`).toBeLessThanOrEqual(0);
      }
    });
  }
});

test("phones get a quick-actions bar instead of the floating WhatsApp button", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const bar = page.getByRole("navigation", { name: "Quick actions" });
  const floating = page.getByRole("complementary", { name: "WhatsApp" }).getByRole("link");
  if (isMobile) {
    await expect(bar).toBeVisible();
    await expect(floating).toBeHidden();
    await expect(bar.getByRole("link", { name: "Call" })).toHaveAttribute(
      "href",
      "/contact#channels",
    );
  } else {
    await expect(bar).toBeHidden();
    await expect(floating).toBeVisible();
  }
});

test("visitor can navigate from home to services via the header", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "Services", exact: true })
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "Services", exact: true })
      .click();
  }
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { level: 1, name: /^services$/i })).toBeVisible();
});

test("Services menu lists all six areas and opens a service page", async ({ page, isMobile }) => {
  const target = serviceAreas[4];
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    const mobile = page.getByRole("navigation", { name: "Mobile" });
    await mobile.getByRole("button", { name: "Show services" }).click();
    await expect(mobile.locator("#mobile-services").getByRole("link")).toHaveCount(6);
    await mobile.getByRole("link", { name: target.title }).click();
  } else {
    const main = page.getByRole("navigation", { name: "Main" });
    await main.getByRole("link", { name: "Services", exact: true }).hover();
    const panel = page.locator("#services-menu");
    // Six areas plus "All services".
    await expect(panel.getByRole("link")).toHaveCount(7);
    // Moving from the trigger into the panel keeps it open.
    const link = panel.getByRole("link", { name: new RegExp(`^${target.title}`) });
    await link.hover();
    await link.click();
  }
  await expect(page).toHaveURL(new RegExp(`/services/${target.slug}$`));
  await expect(page.getByRole("heading", { level: 1, name: target.title })).toBeVisible();
});

test("home page shows the sample dashboard with its illustrative label", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("dashboard-label")).toHaveText(/not real client data/i);
  await page.getByTestId("dashboard-label").scrollIntoViewIfNeeded();
  await expect(page.getByTestId("dashboard-label")).toBeVisible();
});

test("unknown service areas return 404", async ({ page }) => {
  const response = await page.goto("/services/nope");
  expect(response?.status()).toBe(404);
});

test("unknown pages show the not-found page", async ({ page }) => {
  const response = await page.goto("/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /page not found/i })).toBeVisible();
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
});

test("search engines are kept out until launch", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
});
