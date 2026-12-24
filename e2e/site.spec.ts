import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: /a seasoned cfo for your business/i },
  { path: "/services", heading: /^services$/i },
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

    test("has no automatically detectable accessibility violations", async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  });
}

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

test("Services dropdown leads to the CA services section", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "CA services" })
      .click();
  } else {
    await page.getByRole("button", { name: "Services menu" }).click();
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: /^CA services/ })
      .click();
  }
  await expect(page).toHaveURL(/\/services#ca-services$/);
  await expect(page.getByRole("heading", { level: 2, name: "CA services" })).toBeInViewport();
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
