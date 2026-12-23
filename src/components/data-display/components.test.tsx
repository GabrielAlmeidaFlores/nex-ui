import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CircularProgress } from "@/components/feedback/circular-progress.component.js";
import { Badge } from "@/components/data-display/badge.component.js";
import { Card } from "@/components/data-display/card.component.js";
import { EmptyState } from "@/components/feedback/empty-state.component.js";
import { LoadingState } from "@/components/feedback/loading-state.component.js";
import { ProgressBar } from "@/components/feedback/progress-bar.component.js";
import { Skeleton } from "@/components/feedback/skeleton.component.js";
import { Spinner } from "@/components/feedback/spinner.component.js";

describe("generic data and feedback components", () => {
  it("renders semantic badge variants and caller-owned labels", () => {
    render(<Badge variant="success">Complete</Badge>);

    expect(screen.getByText("Complete").className).toContain("_success_");
  });

  it("composes a card with native section content", () => {
    render(<Card aria-label="Summary">Content</Card>);

    expect(screen.getByLabelText("Summary")).toHaveTextContent("Content");
  });

  it("renders empty-state copy without owning product translations", () => {
    render(
      <EmptyState
        action={<button type="button">Create</button>}
        detail="Try changing the filters."
        title="No results"
      />,
    );

    expect(
      screen.getByRole("heading", { name: "No results" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Create" })).toBeInTheDocument();
  });

  it("marks labelled progress as status and leaves decorative progress hidden", () => {
    const { rerender } = render(<Spinner label="Loading records" />);
    expect(
      screen.getByRole("status", { name: "Loading records" }),
    ).toBeInTheDocument();

    rerender(<Spinner />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("announces a loading state while keeping its indicator decorative", () => {
    render(<LoadingState detail="Please wait." label="Loading records" />);

    expect(
      screen.getByRole("status", { name: "Loading records" }),
    ).toHaveAttribute("aria-busy", "true");
  });

  it("renders a decorative skeleton with caller-owned dimensions", () => {
    render(<Skeleton height="2rem" width="12rem" />);

    const skeleton = document.querySelector("[aria-hidden='true']");
    expect(skeleton).toHaveAttribute("style", "height: 2rem; width: 12rem;");
  });

  it("exposes determinate and indeterminate progress semantics", () => {
    const { rerender } = render(
      <ProgressBar label="Uploading file" max={200} value={80} />,
    );

    expect(
      screen.getByRole("progressbar", { name: "Uploading file" }),
    ).toHaveAttribute("value", "80");

    rerender(<ProgressBar label="Preparing file" />);

    expect(
      screen.getByRole("progressbar", { name: "Preparing file" }),
    ).not.toHaveAttribute("value");
  });

  it("exposes circular progress as a labelled progressbar", () => {
    render(<CircularProgress label="Processing file" value={35} />);

    expect(
      screen.getByRole("progressbar", { name: "Processing file" }),
    ).toHaveAttribute("aria-valuenow", "35");
  });
});
