import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { IconButton } from "@/components/actions/icon-button.component.js";

describe("IconButton", () => {
  it("exposes the caller label and keeps the icon decorative", () => {
    render(<IconButton icon="search" label="Search" />);

    const button = screen.getByRole("button", { name: "Search" });

    expect(button.className).toContain("_ghost_");
    expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("preserves disabled and loading button behavior", () => {
    const { rerender } = render(<IconButton disabled icon="x" label="Close" />);

    expect(screen.getByRole("button", { name: "Close" })).toBeDisabled();

    rerender(<IconButton icon="x" label="Close" loading />);

    expect(screen.getByRole("button", { name: "Close" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Close" })).toHaveAttribute(
      "aria-busy",
      "true",
    );
    expect(
      screen.getByRole("button", { name: "Close" }).querySelector("svg"),
    ).toBeInTheDocument();
  });
});
