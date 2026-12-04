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

  it("opens and closes the mobile menu", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(screen.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeInTheDocument();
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
    const cta = screen.getByRole("link", { name: "Book a call" });
    expect(cta).toHaveClass("px-5", "py-2");
    expect(cta).not.toHaveClass("px-6");
  });
});
