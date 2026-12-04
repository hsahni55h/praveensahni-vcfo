import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactOptions } from "@/components/sections/ContactOptions";

describe("ContactOptions", () => {
  it("says booking is coming soon when nothing is configured", () => {
    render(<ContactOptions />);
    expect(screen.getByText(/booking opens soon/i)).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("shows only the routes that are configured", () => {
    render(<ContactOptions email="hello@example.com" whatsapp="919800000000" />);
    expect(screen.getByRole("link", { name: /hello@example.com/ })).toHaveAttribute(
      "href",
      "mailto:hello@example.com",
    );
    expect(screen.getByRole("link", { name: /whatsapp/i })).toHaveAttribute(
      "href",
      "https://wa.me/919800000000",
    );
    expect(screen.queryByRole("link", { name: /book an intro call/i })).not.toBeInTheDocument();
  });
});
