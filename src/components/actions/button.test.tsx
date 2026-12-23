import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Button } from "@/components/actions/button.component.js";

describe("Button", () => {
  it("defaults to a non-submitting button and invokes its action", () => {
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Save</Button>);

    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("type", "button");
    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("applies the selected visual variant and size", () => {
    render(
      <Button size="lg" variant="outline">
        Cancel
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Cancel" });
    expect(button.className).toContain("_outline_");
    expect(button.className).toContain("_lg_");
  });

  it("prevents activation and announces a pending operation while loading", () => {
    const handleClick = vi.fn();

    render(
      <Button loading onClick={handleClick}>
        Saving
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Saving" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("preserves the button name and caller description while announcing loading", () => {
    render(
      <>
        <p id="button-hint">Creates a draft.</p>
        <Button
          aria-describedby="button-hint"
          loading
          loadingLabel="Creating draft"
        >
          Create draft
        </Button>
      </>,
    );

    const button = screen.getByRole("button", { name: "Create draft" });
    const descriptionIds = button.getAttribute("aria-describedby");

    expect(descriptionIds).toContain("button-hint");
    expect(descriptionIds).not.toBeNull();
    expect(
      screen.getByRole("status", { name: "Creating draft" }),
    ).toBeInTheDocument();
    expect(button).toHaveAccessibleDescription(
      "Creates a draft. Creating draft",
    );
  });

  it("preserves explicit native disabled behavior", () => {
    render(<Button disabled>Unavailable</Button>);

    expect(screen.getByRole("button", { name: "Unavailable" })).toBeDisabled();
  });
});
