import { render, screen } from "@testing-library/react";
import { siteConfig } from "@content/site";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/(marketing)/page";

describe("Home page", () => {
  it("has one main heading and a link to book a consultation", () => {
    render(<HomePage />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const links = screen.getAllByRole("link", { name: siteConfig.cta.label });
    expect(links.length).toBeGreaterThan(0);
    expect(links[0]).toHaveAttribute("href", siteConfig.cta.href);
  });

  it("presents both service tracks with links to their sections", () => {
    render(<HomePage />);
    expect(
      screen.getByRole("heading", { level: 3, name: "Virtual CFO & Advisory" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "CA & Compliance Services" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /explore virtual cfo/i })).toHaveAttribute(
      "href",
      "/services#virtual-cfo",
    );
    expect(screen.getByRole("link", { name: /explore ca & compliance/i })).toHaveAttribute(
      "href",
      "/services#ca-services",
    );
  });

  it("does not link WhatsApp to an invented number", () => {
    render(<HomePage />);
    const whatsapp = screen.getByRole("link", { name: /whatsapp/i });
    expect(whatsapp.getAttribute("href")).not.toMatch(/wa\.me/);
  });
});
