import { describe, expect, it, vi } from "vitest";

import {
  applyThemeToElement,
  parseThemeConfiguration,
  readInitialPreference,
  resolveTheme,
  themeConfigurationStyle,
  themeConfigurationToVariables,
} from "@/themes/theme-config.js";

describe("theme configuration", () => {
  it("maps every approved customization to namespaced variables", () => {
    expect(
      themeConfigurationToVariables({
        colors: {
          primary: "#222222",
          "primary-hover": "#333333",
          "primary-active": "#444444",
        },
        typography: { sans: "Inter, sans-serif", mono: "monospace" },
        radii: { sm: "2px", md: "4px", lg: "8px", xl: "12px" },
        spacing: { compact: "4px", comfortable: "8px" },
        focus: { color: "#333333", width: "3px" },
        density: "compact",
        elevation: { sm: "subtle", md: "raised" },
      }),
    ).toEqual({
      "--nex-color-primary": "#222222",
      "--nex-color-primary-hover": "#333333",
      "--nex-color-primary-active": "#444444",
      "--nex-font-family-sans": "Inter, sans-serif",
      "--nex-font-family-mono": "monospace",
      "--nex-radius-sm": "2px",
      "--nex-radius-md": "4px",
      "--nex-radius-lg": "8px",
      "--nex-radius-xl": "12px",
      "--nex-spacing-compact": "4px",
      "--nex-spacing-comfortable": "8px",
      "--nex-color-focus-ring": "#333333",
      "--nex-focus-width": "3px",
      "--nex-shadow-sm": "0 1px 2px var(--nex-color-shadow)",
      "--nex-shadow-md": "0 8px 24px var(--nex-color-shadow)",
      "--nex-density-scale": "0.875",
    });
  });

  it("applies theme mode, custom properties, and density scope", () => {
    const target = document.createElement("section");
    target.setAttribute("data-nex-density", "compact");
    applyThemeToElement(target, "dark", {
      colors: { primary: "#222222" },
      density: "comfortable",
    });

    expect(target).toHaveAttribute("data-nex-theme", "dark");
    expect(target).toHaveAttribute("data-nex-density", "comfortable");
    expect(target.style.getPropertyValue("--nex-color-primary")).toBe(
      "#222222",
    );

    applyThemeToElement(target, "light");

    expect(target).toHaveAttribute("data-nex-theme", "light");
    expect(target).not.toHaveAttribute("data-nex-density");
  });

  it("returns a React style object with the validated variable names", () => {
    expect(
      themeConfigurationStyle({
        focus: { width: "2px" },
        elevation: { md: "none" },
      }),
    ).toEqual({
      "--nex-focus-width": "2px",
      "--nex-shadow-md": "none",
    });
  });

  it("rejects unsupported shapes, properties, and unsafe values", () => {
    const invalidConfigurations: unknown[] = [
      null,
      [],
      "theme",
      { arbitrary: "value" },
      { colors: null },
      { colors: { unsupported: "#fff" } },
      { colors: { primary: "url(javascript:alert(1))" } },
      { colors: { primary: 4 } },
      { typography: null },
      { typography: { serif: "Georgia" } },
      { typography: { sans: "url(example)" } },
      { typography: { mono: 4 } },
      { radii: null },
      { radii: { unsupported: "4px" } },
      { radii: { sm: "calc(1px + 2px)" } },
      { spacing: null },
      { spacing: { unsupported: "4px" } },
      { spacing: { compact: "4vh" } },
      { focus: null },
      { focus: { color: "var(--unsafe)" } },
      { focus: { width: "auto" } },
      { focus: { outline: "2px" } },
      { elevation: null },
      { elevation: { sm: "custom" } },
      { elevation: { md: "subtle" } },
      { elevation: { large: "raised" } },
      { density: "spacious" },
    ];

    for (const configuration of invalidConfigurations) {
      expect(() => parseThemeConfiguration(configuration)).toThrow(TypeError);
    }
  });

  it("accepts valid partial overrides for every supported theme property", () => {
    expect(
      parseThemeConfiguration({
        colors: {
          background: "white",
          "primary-hover": "#333333",
          "primary-active": "#444444",
        },
        typography: { sans: "Inter", mono: "monospace" },
        radii: { sm: "0", xl: "1.5rem" },
        spacing: { comfortable: "0.5em" },
        focus: { color: "rgb(0 0 0)", width: "2px" },
        elevation: { sm: "none", md: "raised" },
        density: "comfortable",
      }),
    ).toEqual({
      colors: {
        background: "white",
        "primary-hover": "#333333",
        "primary-active": "#444444",
      },
      typography: { sans: "Inter", mono: "monospace" },
      radii: { sm: "0", xl: "1.5rem" },
      spacing: { comfortable: "0.5em" },
      focus: { color: "rgb(0 0 0)", width: "2px" },
      elevation: { sm: "none", md: "raised" },
      density: "comfortable",
    });
  });

  it("resolves explicit preferences and system fallbacks", () => {
    expect(resolveTheme("light", "dark", "dark")).toBe("light");
    expect(resolveTheme("dark", "light", "light")).toBe("dark");
    expect(resolveTheme("system", "light", "dark")).toBe("dark");
    expect(resolveTheme("unknown", "system", "dark")).toBe("dark");
    expect(resolveTheme(null, "light", "dark")).toBe("light");
  });

  it("resolves saved preferences and reports storage failures", () => {
    const reportError = vi.fn();

    expect(readInitialPreference(null, "dark", reportError)).toBe("dark");
    expect(
      readInitialPreference(
        { get: () => "system", set: () => undefined },
        "light",
        reportError,
      ),
    ).toBe("system");
    expect(
      readInitialPreference(
        { get: () => null, set: () => undefined },
        "dark",
        reportError,
      ),
    ).toBe("dark");

    const storageError = new DOMException("Storage denied.");
    expect(
      readInitialPreference(
        {
          get() {
            throw storageError;
          },
          set: () => undefined,
        },
        "light",
        reportError,
      ),
    ).toBe("light");
    expect(reportError).toHaveBeenCalledWith(storageError);
  });
});
