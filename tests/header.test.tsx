import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { services } from "@content/services";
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
    expect(screen.getByRole("link", { name: "Virtual CFO & Advisory" })).toHaveAttribute(
      "href",
      "/services#virtual-cfo",
    );
    expect(screen.getByRole("link", { name: "CA & Compliance Services" })).toHaveAttribute(
      "href",
      "/services#ca-services",
    );
    expect(screen.getByRole("link", { name: "Government subsidies & incentives" })).toHaveAttribute(
      "href",
      "/services#subsidies",
    );
    for (const service of services) {
      expect(screen.getByRole("link", { name: service.title })).toHaveAttribute(
        "href",
        `/services#${service.slug}`,
      );
    }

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

  it("opens the mobile menu with a Services accordion of both tracks", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");
    const mobile = within(screen.getByRole("navigation", { name: "Mobile" }));

    await user.click(mobile.getByRole("button", { name: "Show services" }));
    expect(mobile.getByRole("link", { name: "Virtual CFO & Advisory" })).toBeInTheDocument();
    const caToggle = mobile.getByRole("button", { name: "Show CA & Compliance Services services" });
    expect(caToggle).toHaveAttribute("aria-expanded", "false");
    await user.click(caToggle);
    expect(caToggle).toHaveAttribute("aria-expanded", "true");
    expect(mobile.getByRole("link", { name: "EPCG licence compliance" })).toHaveAttribute(
      "href",
      "/services#epcg",
    );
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
