import { faqs, featuredFaqs } from "@content/faq";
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

  it("has the three service groups, Virtual CFO first, each with services", () => {
    expect(serviceTracks.map((track) => track.id)).toEqual([
      "virtual-cfo",
      "ca-services",
      "subsidies",
    ]);
    for (const track of serviceTracks) {
      expect(track.services.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("links the Services dropdown to the track anchors", () => {
    const servicesItem = siteConfig.nav.find((item) => item.href === "/services");
    const anchors =
      (servicesItem && "children" in servicesItem ? servicesItem.children : undefined) ?? [];
    expect(anchors.map((child) => child.href)).toEqual(
      serviceTracks.map((track) => `/services#${track.id}`),
    );
  });

  it("uses internal absolute paths for navigation and routes", () => {
    for (const item of siteConfig.nav) {
      expect(item.href.startsWith("/")).toBe(true);
    }
    for (const route of siteConfig.routes) {
      expect(route.startsWith("/")).toBe(true);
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
