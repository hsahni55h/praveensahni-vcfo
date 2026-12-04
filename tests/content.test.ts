import { industries, credentials } from "@content/profile";
import { services } from "@content/services";
import { siteConfig } from "@content/site";
import { describe, expect, it } from "vitest";

describe("content", () => {
  it("gives every service a unique slug, a summary and at least three points", () => {
    const slugs = services.map((service) => service.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const service of services) {
      expect(service.summary.length).toBeGreaterThan(10);
      expect(service.points.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("uses internal absolute paths for navigation", () => {
    for (const item of siteConfig.nav) {
      expect(item.href.startsWith("/")).toBe(true);
    }
  });

  it("has profile facts filled in", () => {
    expect(credentials.length).toBe(3);
    expect(industries.length).toBeGreaterThan(0);
  });
});
