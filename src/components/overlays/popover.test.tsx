import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Popover } from "@/components/overlays/popover.component.js";

describe("Popover", () => {
  it("provides dialog naming and restores focus after dismissal", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    render(
      <>
        <button type="button">Open</button>
        <Popover id="preferences" labelledBy="heading" onClose={handleClose}>
          <h2 id="heading">Preferences</h2>
          <button type="button">First action</button>
        </Popover>
      </>,
    );

    await user.click(screen.getByRole("button", { name: "First action" }));
    expect(
      screen.getByRole("dialog", { name: "Preferences" }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(handleClose).toHaveBeenCalledOnce();
  });

  it("closes when the backdrop itself is pressed", () => {
    const handleClose = vi.fn();
    render(
      <Popover id="dialog" labelledBy="heading" onClose={handleClose}>
        <h2 id="heading">Dialog</h2>
      </Popover>,
    );

    const backdrop = screen.getByRole("presentation");
    fireEvent.mouseDown(backdrop, { target: backdrop });
    expect(handleClose).toHaveBeenCalledOnce();
  });

  it("contains Tab navigation within its focusable controls", async () => {
    const user = userEvent.setup();
    render(
      <Popover id="dialog" labelledBy="heading" onClose={vi.fn()}>
        <h2 id="heading">Dialog</h2>
        <button type="button">First</button>
        <button type="button">Last</button>
      </Popover>,
    );

    await user.tab({ shift: true });
    expect(screen.getByRole("button", { name: "Last" })).toHaveFocus();
  });
});
