import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TextInput } from "@/components/inputs/text-input.component.js";

describe("TextInput", () => {
  it("preserves native form behavior and labels invalid state", () => {
    render(
      <label>
        Email
        <TextInput invalid name="email" type="email" />
      </label>,
    );

    const input = screen.getByRole("textbox", { name: "Email" });
    expect(input).toHaveAttribute("name", "email");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("supports compact and large controls", () => {
    const { rerender } = render(<TextInput aria-label="Search" scale="sm" />);
    expect(screen.getByRole("textbox", { name: "Search" }).className).toContain(
      "_sm_",
    );

    rerender(<TextInput aria-label="Search" scale="lg" />);
    expect(screen.getByRole("textbox", { name: "Search" }).className).toContain(
      "_lg_",
    );
  });

  it("forwards the native input ref", () => {
    const inputRef = createRef<HTMLInputElement>();

    render(<TextInput aria-label="Search" ref={inputRef} />);

    expect(inputRef.current).toBe(
      screen.getByRole("textbox", { name: "Search" }),
    );
  });
});
