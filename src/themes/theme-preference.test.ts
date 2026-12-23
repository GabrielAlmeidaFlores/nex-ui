import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  createLocalStorageThemePreferenceStorage,
  isThemePreference,
} from "@/themes/theme-preference.js";

describe("theme preference storage", () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
  });

  it("recognizes only supported preferences", () => {
    expect(isThemePreference("light")).toBe(true);
    expect(isThemePreference("dark")).toBe(true);
    expect(isThemePreference("system")).toBe(true);
    expect(isThemePreference("automatic")).toBe(false);
    expect(isThemePreference(null)).toBe(false);
  });

  it("reads and writes preferences through its namespaced storage key", () => {
    const storage = createLocalStorageThemePreferenceStorage(
      "test:theme-preference",
    );

    expect(storage.get()).toBeNull();
    storage.set("dark");
    expect(storage.get()).toBe("dark");

    localStorage.setItem("test:theme-preference", "invalid");
    expect(storage.get()).toBeNull();
  });

  it("propagates browser storage errors to the provider boundary", () => {
    const storage = createLocalStorageThemePreferenceStorage(
      "test:blocked-storage",
    );
    const getItem = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new DOMException("Storage denied.");
      });

    expect(() => storage.get()).toThrow("Storage denied.");

    getItem.mockRestore();
  });

  it("uses a safe no-window adapter during server-side execution", () => {
    vi.stubGlobal("window", undefined);

    try {
      const storage = createLocalStorageThemePreferenceStorage(
        "test:ssr-preference",
      );

      expect(storage.get()).toBeNull();
      expect(() => storage.set("dark")).not.toThrow();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
