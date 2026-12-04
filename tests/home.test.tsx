import { render, screen } from "@testing-library/react";
import { siteConfig } from "@content/site";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";

describe("Home page", () => {
  it("shows the site owner's name as the main heading", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1, name: siteConfig.name })).toBeInTheDocument();
  });
});
