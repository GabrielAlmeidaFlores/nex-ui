import { describe, expect, it } from "vitest";

import { inspectThemeTokens } from "@scripts/check-theme-tokens.mjs";

const completeTheme = `
:root, [data-nex-theme="light"] {
  --nex-color-background: #fff;
  --nex-color-foreground: #111;
}
[data-nex-theme="dark"] {
  --nex-color-background: #000;
  --nex-color-foreground: #fff;
}
`;
const primitives = `
:root { --nex-space-1: 0.25rem; }
`;

describe("theme token validation", () => {
  it("reports missing light and dark semantic tokens", () => {
    const findings = inspectThemeTokens(completeTheme, primitives);

    expect(findings).toContain(
      "The light theme is missing --nex-color-surface.",
    );
    expect(findings).toContain(
      "The dark theme is missing --nex-color-surface.",
    );
  });

  it("rejects hardcoded component colors and unresolved token references", () => {
    const componentStyle = {
      fileName: "button.module.css",
      source: ".button { color: #222; background: var(--nex-color-missing); }",
    };

    expect(
      inspectThemeTokens(completeTheme, primitives, [componentStyle]),
    ).toContain("button.module.css:1 uses a hardcoded color.");
    expect(
      inspectThemeTokens(completeTheme, primitives, [componentStyle]),
    ).toContain(
      "button.module.css:1 references undefined --nex-color-missing.",
    );
  });

  it("detects circular primitive and semantic token references", () => {
    const circularPrimitives = `
:root {
  --nex-space-1: var(--nex-space-2);
  --nex-space-2: var(--nex-space-1);
}
`;

    expect(inspectThemeTokens(completeTheme, circularPrimitives)).toContain(
      "Theme tokens contain a circular reference through --nex-space-1.",
    );
  });
});
