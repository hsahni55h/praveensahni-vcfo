import { faqs, featuredFaqs } from "@content/faq";
import { legalPages } from "@content/legal";
import { pageSeo } from "@content/seo";
import { credentials, industries } from "@content/profile";
import { serviceTracks, services } from "@content/services";
import { siteConfig } from "@content/site";
import { describe, expect, it } from "vitest";

describe("content", () => {
  it("gives every service a unique slug, a summary and two or three points", () => {
    const slugs = services.map((service) => service.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const service of services) {
      expect(service.summary.length).toBeGreaterThan(10);
      expect(service.points.length).toBeGreaterThanOrEqual(2);
      expect(service.points.length).toBeLessThanOrEqual(3);
    }
  });

  it("has two service tracks, Virtual CFO first, each grouped into categories", () => {
    expect(serviceTracks.map((track) => track.id)).toEqual(["virtual-cfo", "ca-services"]);
    for (const track of serviceTracks) {
      expect(track.categories.length).toBeGreaterThanOrEqual(3);
      for (const category of track.categories) {
        expect(category.services.length).toBeGreaterThanOrEqual(2);
      }
    }
    const caCategories = serviceTracks[1].categories.map((category) => category.id);
    expect(caCategories).toContain("subsidies");
  });

  it("links the Services menu to both tracks, every category and every service", () => {
    const servicesItem = siteConfig.nav.find((item) => item.href === "/services");
    const columns = servicesItem?.children ?? [];
    expect(columns.map((column) => column.href)).toEqual(
      serviceTracks.map((track) => `/services#${track.id}`),
    );
    const groupHrefs = columns.flatMap((column) => column.groups.map((group) => group.href));
    const serviceHrefs = columns.flatMap((column) =>
      column.groups.flatMap((group) => group.links.map((link) => link.href)),
    );
    expect(groupHrefs).toEqual(
      serviceTracks.flatMap((track) => track.categories.map((c) => `/services#${c.id}`)),
    );
    expect(serviceHrefs).toEqual(services.map((service) => `/services#${service.slug}`));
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
    expect(featuredFaqs.length).toBe(4);
    expect(faqs.length).toBeGreaterThan(featuredFaqs.length);
  });
});
