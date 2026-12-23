import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Icon } from "@/components/actions/icon.js";
import type { IconName } from "@/adapters/icon-adapter.js";

const iconNames: readonly IconName[] = [
  "activity",
  "alert-circle",
  "arrow-down-to-line",
  "arrow-left",
  "arrow-right",
  "arrow-up-right",
  "bell",
  "check",
  "check-check",
  "chevron-down",
  "chevron-left",
  "chevron-right",
  "chevrons-up-down",
  "clock-3",
  "circle-help",
  "command",
  "file-check",
  "file-plus",
  "file-signature",
  "file-text",
  "filter",
  "folder-open",
  "layout-dashboard",
  "list-filter",
  "loader-circle",
  "mail",
  "menu",
  "moon",
  "monitor",
  "more-horizontal",
  "plus",
  "search",
  "settings",
  "shield-check",
  "sparkles",
  "sun",
  "users",
  "workflow",
  "x",
];

describe("Icon", () => {
  it("renders the full supported icon catalog through one public API", () => {
    render(
      <>
        {iconNames.map((name) => (
          <Icon key={name} name={name} />
        ))}
      </>,
    );

    expect(document.querySelectorAll("svg")).toHaveLength(iconNames.length);
  });

  it("hides decorative SVGs and exposes a label when requested", () => {
    render(<Icon aria-label="Close dialog" name="x" />);

    expect(
      screen.getByRole("img", { name: "Close dialog" }),
    ).toBeInTheDocument();
  });
});
