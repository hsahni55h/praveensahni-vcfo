import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { serviceAreaHref, serviceAreas } from "@content/services";
import { siteConfig } from "@content/site";
import { describe, expect, it, vi } from "vitest";
import { Header } from "@/components/layout/Header";

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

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
    const panel = within(document.getElementById("services-menu")!);
    for (const area of serviceAreas) {
      expect(
        panel.getByRole("link", { name: new RegExp(`^${escape(area.title)}`) }),
      ).toHaveAttribute("href", serviceAreaHref(area));
    }
    expect(panel.getByRole("link", { name: "All services" })).toHaveAttribute("href", "/services");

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

  it("opens the mobile menu with a Services accordion of all six areas", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");
    const mobile = within(screen.getByRole("navigation", { name: "Mobile" }));

    await user.click(mobile.getByRole("button", { name: "Show services" }));
    const list = within(document.getElementById("mobile-services")!);
    expect(list.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(
      serviceAreas.map(serviceAreaHref),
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
