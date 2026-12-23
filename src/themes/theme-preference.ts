/**
 * Persistable user theme choices, separate from the resolved visual theme.
 */
export type ThemePreference = "light" | "dark" | "system";

/**
 * Visual theme selected after resolving preference and system settings.
 */
export type ResolvedTheme = "light" | "dark";

/**
 * Storage boundary used by theme providers without exposing browser storage.
 */
export interface ThemePreferenceStorage {
  /** Reads a previously saved preference, or returns `null` when absent. */
  get(): ThemePreference | null;
  /** Persists a user-selected preference. */
  set(preference: ThemePreference): void;
}

/**
 * Returns whether a runtime value is a supported preference.
 *
 * @param value - Untrusted value read from storage or a DOM control.
 * @returns `true` when the value is light, dark, or system.
 */
export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

/**
 * Creates a localStorage adapter that performs browser access only on demand.
 *
 * @param key - Namespaced storage key used for the preference.
 * @returns A storage adapter that validates values when reading.
 */
export function createLocalStorageThemePreferenceStorage(
  key = "nex-ui:theme-preference",
): ThemePreferenceStorage {
  return {
    get() {
      const browserWindow = globalThis.window;
      const storedValue =
        browserWindow === undefined
          ? null
          : browserWindow.localStorage.getItem(key);

      return isThemePreference(storedValue) ? storedValue : null;
    },
    set(preference) {
      const browserWindow = globalThis.window;

      if (browserWindow !== undefined) {
        browserWindow.localStorage.setItem(key, preference);
      }
    },
  };
}

/**
 * Default browser preference adapter with no module-initialization side effect.
 */
export const localStorageThemePreferenceStorage =
  createLocalStorageThemePreferenceStorage();
