import { render, screen } from "@testing-library/react";
import { dashboardLabel } from "@content/dashboard";
import { serviceAreaHref, serviceAreas } from "@content/services";
import { siteConfig } from "@content/site";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/(marketing)/page";

describe("Home page", () => {
  it("has one main heading and a Get in touch link", () => {
    render(<HomePage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(siteConfig.cta.label).toBe("Get in touch");
    const links = screen.getAllByRole("link", { name: siteConfig.cta.label });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute("href", siteConfig.cta.href);
  });

  it("shows a card for each of the six service areas, linking to its page", () => {
    render(<HomePage />);
    for (const area of serviceAreas) {
      expect(screen.getByRole("link", { name: area.title })).toHaveAttribute(
        "href",
        serviceAreaHref(area),
      );
    }
  });

  it("labels the sample dashboard as illustrative", () => {
    render(<HomePage />);
    expect(screen.getByText(dashboardLabel)).toBeInTheDocument();
  });

  it("does not link WhatsApp to an invented number", () => {
    const { container } = render(<HomePage />);
    expect(container.querySelector('a[href*="wa.me"]')).toBeNull();
  });
});
