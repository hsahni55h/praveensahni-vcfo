import { dashboardLabel, dashboardTiles } from "@content/dashboard";
import { faqs } from "@content/faq";
import { legalPages } from "@content/legal";
import { pageSeo } from "@content/seo";
import { credentials, industries } from "@content/profile";
import { findServiceArea, nextServiceArea, serviceAreaHref, serviceAreas } from "@content/services";
import { siteConfig } from "@content/site";
import { describe, expect, it } from "vitest";

describe("content", () => {
  it("has six service areas with unique slugs and complete copy", () => {
    expect(serviceAreas).toHaveLength(6);
    const slugs = serviceAreas.map((area) => area.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const area of serviceAreas) {
      expect(area.slug).toMatch(/^[a-z0-9-]+$/);
      expect(area.keyPoints.length).toBeGreaterThanOrEqual(3);
      expect(area.keyPoints.length).toBeLessThanOrEqual(4);
      expect(area.groups.length).toBeGreaterThan(0);
      expect(area.clientBenefit.length).toBeGreaterThan(10);
    }
    const groupIds = serviceAreas.flatMap((area) => area.groups.map((group) => group.id));
    expect(new Set(groupIds).size).toBe(groupIds.length);
  });

  it("puts every service area in the sitemap, the Services menu and the footer", () => {
    const hrefs = serviceAreas.map(serviceAreaHref);
    expect(hrefs.every((href) => siteConfig.routes.includes(href))).toBe(true);
    const menu = siteConfig.nav.find((item) => item.href === "/services")?.children ?? [];
    expect(menu.map((entry) => entry.href)).toEqual(hrefs);
    expect(siteConfig.footer.services.map((link) => link.href)).toEqual(hrefs);
  });

  it("links each service area to the next one, wrapping round", () => {
    expect(nextServiceArea(serviceAreas[0])).toBe(serviceAreas[1]);
    expect(nextServiceArea(serviceAreas[serviceAreas.length - 1])).toBe(serviceAreas[0]);
    expect(findServiceArea("nope")).toBeUndefined();
  });

  it("keeps sample dashboard figures labelled as illustrative", () => {
    expect(dashboardTiles).toHaveLength(8);
    expect(dashboardLabel).toMatch(/not real client data/i);
  });

  it("uses internal absolute paths for navigation and routes", () => {
    for (const item of siteConfig.nav) {
      expect(item.href.startsWith("/")).toBe(true);
    }
    for (const route of siteConfig.routes) {
      expect(route.startsWith("/")).toBe(true);
    }
  });

  it("has a search description for every page in the sitemap", () => {
    const legalRoutes = Object.keys(legalPages).map((slug) => `/${slug}`);
    for (const route of siteConfig.routes) {
      const seo = (pageSeo as Record<string, { description: string }>)[route];
      expect(seo !== undefined || legalRoutes.includes(route), route).toBe(true);
      if (seo) expect(seo.description.length).toBeLessThanOrEqual(170);
    }
  });

  it("does not ship invented contact details", () => {
    for (const value of Object.values(siteConfig.contact)) {
      expect(value).toBeUndefined();
    }
  });

  it("has profile facts and FAQs filled in", () => {
    expect(credentials.length).toBe(4);
    expect(industries.length).toBe(5);
    expect(faqs.length).toBeGreaterThanOrEqual(8);
  });
});
