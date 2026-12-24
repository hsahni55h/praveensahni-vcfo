import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { siteConfig } from "@content/site";
import { describe, expect, it, vi } from "vitest";
import { Header } from "@/components/layout/Header";

vi.mock("next/navigation", () => ({ usePathname: () => "/services" }));

describe("Header", () => {
  it("renders every navigation item and marks the current page", () => {
    render(<Header />);
    const main = screen.getByRole("navigation", { name: "Main" });
    for (const item of siteConfig.nav) {
      expect(main).toHaveTextContent(item.label);
    }
    expect(screen.getByRole("link", { name: "Services", current: "page" })).toBeInTheDocument();
  });

  it("opens the Services dropdown from the keyboard and closes it on Escape", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Services menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    toggle.focus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: /^virtual cfo/i })).toHaveAttribute(
      "href",
      "/services#virtual-cfo",
    );
    expect(screen.getByRole("link", { name: /^ca & compliance/i })).toHaveAttribute(
      "href",
      "/services#ca-services",
    );
    expect(screen.getByRole("link", { name: /^subsidies & incentives/i })).toHaveAttribute(
      "href",
      "/services#subsidies",
    );

    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("opens the Services dropdown on hover", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.hover(screen.getByRole("link", { name: "Services", current: "page" }));
    expect(screen.getByRole("button", { name: "Services menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });

  it("opens and closes the mobile menu, including the service anchors", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");
    const mobile = screen.getByRole("navigation", { name: "Mobile" });
    expect(mobile).toHaveTextContent("Virtual CFO");
    expect(mobile).toHaveTextContent("CA & compliance");
    expect(mobile).toHaveTextContent("Subsidies & incentives");
  });

  it("closes the mobile menu on Escape", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Menu" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("uses the small button size for the header call to action", () => {
    render(<Header />);
    const cta = screen.getByRole("link", { name: siteConfig.cta.label });
    expect(cta).toHaveClass("px-5", "py-2");
    expect(cta).not.toHaveClass("px-6");
  });
});
