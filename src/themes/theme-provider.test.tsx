import { Component, type PropsWithChildren } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  ThemeProvider,
  ThemeScope,
  applyInitialTheme,
  getSystemTheme,
  useTheme,
} from "@/providers/theme-provider.js";
import type { ThemePreferenceStorage } from "@/themes/theme-preference.js";

function ThemeValue() {
  const { mode, resolvedTheme, setMode } = useTheme();

  return (
    <div>
      <output>{`${mode}:${resolvedTheme}`}</output>
      <button onClick={() => setMode("dark")} type="button">
        Set dark
      </button>
    </div>
  );
}

interface ThemeErrorBoundaryState {
  readonly error: Error | undefined;
}

class ThemeErrorBoundary extends Component<
  PropsWithChildren,
  ThemeErrorBoundaryState
> {
  public override state: ThemeErrorBoundaryState = { error: undefined };

  public static getDerivedStateFromError(
    error: Error,
  ): ThemeErrorBoundaryState {
    return { error };
  }

  public override render() {
    return this.state.error === undefined ? (
      this.props.children
    ) : (
      <output>{this.state.error.message}</output>
    );
  }
}

function createMemoryStorage(initialValue: "light" | "dark" | "system" | null) {
  let savedPreference = initialValue;
  const storage: ThemePreferenceStorage = {
    get: () => savedPreference,
    set: (preference) => {
      savedPreference = preference;
    },
  };

  return { storage, read: () => savedPreference };
}

describe("ThemeProvider", () => {
  it("restores a saved preference and persists runtime updates", () => {
    const memoryStorage = createMemoryStorage("light");
    render(
      <ThemeProvider defaultMode="system" storage={memoryStorage.storage}>
        <ThemeValue />
      </ThemeProvider>,
    );

    expect(screen.getByText("light:light")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Set dark" }));
    expect(screen.getByText("dark:dark")).toBeInTheDocument();
    expect(memoryStorage.read()).toBe("dark");
  });

  it("uses the system preference when requested and follows changes", () => {
    let systemThemeListener: ((event: MediaQueryListEvent) => void) | undefined;
    const addEventListener = vi.fn(
      (_eventType: string, listener: EventListenerOrEventListenerObject) => {
        if (typeof listener === "function") {
          systemThemeListener = listener as (
            event: MediaQueryListEvent,
          ) => void;
        }
      },
    );
    const removeEventListener = vi.fn();
    const mediaQuery = new EventTarget();
    Object.defineProperty(mediaQuery, "matches", { value: false });
    Object.defineProperty(mediaQuery, "media", {
      value: "(prefers-color-scheme: dark)",
    });
    Object.defineProperty(mediaQuery, "onchange", { value: null });
    Object.defineProperty(mediaQuery, "addEventListener", {
      value: addEventListener,
    });
    Object.defineProperty(mediaQuery, "removeEventListener", {
      value: removeEventListener,
    });
    const previousMatchMedia = Object.getOwnPropertyDescriptor(
      window,
      "matchMedia",
    );
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: () => mediaQuery,
    });

    const { unmount } = render(
      <ThemeProvider defaultMode="system" storage={null}>
        <ThemeValue />
      </ThemeProvider>,
    );

    expect(screen.getByText("system:light")).toBeInTheDocument();
    expect(systemThemeListener).toBeTypeOf("function");
    act(() => {
      const event = new Event("change") as MediaQueryListEvent;
      Object.defineProperty(event, "matches", { value: true });
      systemThemeListener?.(event);
    });
    expect(screen.getByText("system:dark")).toBeInTheDocument();

    unmount();
    expect(removeEventListener).toHaveBeenCalledOnce();

    if (previousMatchMedia === undefined) {
      Reflect.deleteProperty(window, "matchMedia");
    } else {
      Object.defineProperty(window, "matchMedia", previousMatchMedia);
    }
  });

  it("reports storage failure and falls back to the configured mode", () => {
    const storage: ThemePreferenceStorage = {
      get() {
        throw new DOMException("Storage denied.");
      },
      set() {
        throw new DOMException("Storage denied.");
      },
    };
    const onStorageError = vi.fn();
    render(
      <ThemeProvider
        defaultMode="dark"
        onStorageError={onStorageError}
        storage={storage}
      >
        <ThemeValue />
      </ThemeProvider>,
    );

    expect(screen.getByText("dark:dark")).toBeInTheDocument();
    expect(onStorageError).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole("button", { name: "Set dark" }));
    expect(onStorageError).toHaveBeenCalledTimes(2);
  });

  it("prefers controlled and initial preferences over saved values", () => {
    const savedPreference = createMemoryStorage("dark");
    const onModeChange = vi.fn();
    const { rerender } = render(
      <ThemeProvider
        initialMode="light"
        onModeChange={onModeChange}
        storage={savedPreference.storage}
      >
        <ThemeValue />
      </ThemeProvider>,
    );

    expect(screen.getByText("light:light")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Set dark" }));
    expect(screen.getByText("dark:dark")).toBeInTheDocument();
    expect(onModeChange).toHaveBeenCalledWith("dark");

    rerender(
      <ThemeProvider
        mode="light"
        onModeChange={onModeChange}
        storage={savedPreference.storage}
      >
        <ThemeValue />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Set dark" }));
    expect(screen.getByText("light:light")).toBeInTheDocument();
    expect(onModeChange).toHaveBeenLastCalledWith("dark");
  });

  it("restores the previous attributes and custom values on its scope", () => {
    const scope = document.createElement("section");
    scope.setAttribute("data-nex-theme", "dark");
    scope.setAttribute("data-nex-density", "compact");
    scope.style.setProperty("--nex-color-primary", "rebeccapurple");
    const { unmount } = render(
      <ThemeProvider
        scope={scope}
        storage={null}
        theme={{ colors: { primary: "#222222" }, density: "comfortable" }}
      >
        <ThemeValue />
      </ThemeProvider>,
    );

    expect(scope).toHaveAttribute("data-nex-theme", "light");
    expect(scope).toHaveAttribute("data-nex-density", "comfortable");
    expect(scope.style.getPropertyValue("--nex-color-primary")).toBe("#222222");

    unmount();

    expect(scope).toHaveAttribute("data-nex-theme", "dark");
    expect(scope).toHaveAttribute("data-nex-density", "compact");
    expect(scope.style.getPropertyValue("--nex-color-primary")).toBe(
      "rebeccapurple",
    );
  });

  it("applies pre-render and nested theme scopes without changing the preference", () => {
    const target = document.createElement("div");
    const appliedTheme = applyInitialTheme({
      preference: "dark",
      scope: target,
      storage: null,
    });

    expect(appliedTheme).toBe("dark");
    expect(target).toHaveAttribute("data-nex-theme", "dark");
    expect(getSystemTheme()).toBe("light");

    render(
      <ThemeProvider defaultMode="light" storage={null}>
        <ThemeScope theme={{ colors: { primary: "#222222" } }}>
          <ThemeValue />
        </ThemeScope>
      </ThemeProvider>,
    );

    expect(screen.getByText("light:light")).toBeInTheDocument();
    expect(
      screen.getByText("light:light").parentElement?.parentElement,
    ).toHaveAttribute("data-nex-theme", "light");
  });

  it("rejects use outside the provider", () => {
    const expectedErrorMessage =
      "useTheme must be used within a ThemeProvider.";
    const preventExpectedGlobalError = (event: ErrorEvent) => {
      if (event.message === expectedErrorMessage) {
        event.preventDefault();
      }
    };
    const reportExpectedError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    window.addEventListener("error", preventExpectedGlobalError);

    try {
      render(
        <ThemeErrorBoundary>
          <ThemeValue />
        </ThemeErrorBoundary>,
      );

      expect(screen.getByText(expectedErrorMessage)).toBeInTheDocument();
    } finally {
      window.removeEventListener("error", preventExpectedGlobalError);
      reportExpectedError.mockRestore();
    }
  });
});
