import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ThemeSwitcher } from "@/components/theme/theme-switcher.component.js";
import { ThemeProvider, useTheme } from "@/providers/theme-provider.js";

const labels = {
  dark: "Escuro",
  light: "Claro",
  system: "Sistema",
};

function ThemeSummary() {
  const { mode, resolvedTheme } = useTheme();

  return <output>{`${mode}:${resolvedTheme}`}</output>;
}

describe("ThemeSwitcher", () => {
  it("updates the provider preference with localized labels", () => {
    render(
      <ThemeProvider defaultMode="light" storage={null}>
        <ThemeSwitcher label="Tema" labels={labels} />
        <ThemeSummary />
      </ThemeProvider>,
    );

    fireEvent.change(screen.getByRole("combobox", { name: "Tema" }), {
      target: { value: "dark" },
    });

    expect(screen.getByText("dark:dark")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Sistema" })).toBeInTheDocument();
  });
});
