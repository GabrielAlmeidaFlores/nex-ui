import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

import {
  applyThemeToElement,
  parseThemeConfiguration,
  readInitialPreference,
  themeConfigurationStyle,
  type ThemeConfiguration,
} from "@/themes/theme-config.js";
import {
  localStorageThemePreferenceStorage,
  type ResolvedTheme,
  type ThemePreference,
  type ThemePreferenceStorage,
} from "@/themes/theme-preference.js";

/**
 * Public theme context separating persisted preference from resolved colors.
 */
export interface ThemeContextValue {
  /** Selected user or application preference. */
  readonly mode: ThemePreference;
  /** Resolved light or dark mode applied to semantic CSS variables. */
  readonly resolvedTheme: ResolvedTheme;
  /** Updates preference, calls the change callback, and persists when enabled. */
  readonly setMode: (mode: ThemePreference) => void;
}

/**
 * Provider configuration for controlled and uncontrolled theme preferences.
 */
export interface ThemeProviderProps extends PropsWithChildren {
  /** Controlled preference; provide `onModeChange` to observe user changes. */
  readonly mode?: ThemePreference;
  /** Initial uncontrolled preference, taking precedence over stored settings. */
  readonly initialMode?: ThemePreference;
  /** Application fallback used when storage has no preference. */
  readonly defaultMode?: ThemePreference;
  /** Called after a preference changes. */
  readonly onModeChange?: (mode: ThemePreference) => void;
  /** Optional preference adapter; `null` disables persistence. */
  readonly storage?: ThemePreferenceStorage | null;
  /** Receives browser storage failures; failures fall back to the default mode. */
  readonly onStorageError?: (error: unknown) => void;
  /** Validated application branding overrides applied to the root scope. */
  readonly theme?: ThemeConfiguration;
  /** Optional theme root; defaults to `document.documentElement`. */
  readonly scope?: HTMLElement;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Reads the current system color preference without browser module side effects.
 *
 * @returns The system's dark preference or light when unavailable.
 */
export function getSystemTheme(): ResolvedTheme {
  const browserWindow = globalThis.window;
  const hasMediaQuery = browserWindow?.matchMedia !== undefined;

  if (!hasMediaQuery) {
    return "light";
  }

  return browserWindow.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Applies a stored or configured preference before React's first visible render.
 *
 * @remarks
 * Call this explicitly from a browser entry point; it does not touch browser
 * APIs during module initialization. The function is safe during SSR.
 *
 * @param options - Preference, storage, scope, and custom theme options.
 * @returns The resolved visual theme applied to the selected scope.
 */
export function applyInitialTheme(
  options: {
    readonly preference?: ThemePreference;
    readonly defaultMode?: ThemePreference;
    readonly storage?: ThemePreferenceStorage | null;
    readonly theme?: ThemeConfiguration;
    readonly scope?: HTMLElement;
    readonly onStorageError?: (error: unknown) => void;
  } = {},
): ResolvedTheme {
  const {
    defaultMode = "system",
    onStorageError = reportStorageError,
    preference,
    scope,
    storage = localStorageThemePreferenceStorage,
    theme = {},
  } = options;
  const selectedPreference =
    preference ?? readInitialPreference(storage, defaultMode, onStorageError);
  const systemTheme = getSystemTheme();
  const resolvedTheme =
    selectedPreference === "system" ? systemTheme : selectedPreference;
  const targetScope =
    scope ??
    (typeof document === "undefined" ? undefined : document.documentElement);
  const validatedTheme = parseThemeConfiguration(theme);

  if (targetScope !== undefined) {
    applyThemeToElement(targetScope, resolvedTheme, validatedTheme);
  }

  return resolvedTheme;
}

/**
 * Provides light, dark, and system preference management to a React tree.
 *
 * @remarks
 * Visual propagation uses CSS variables; components do not subscribe unless
 * they need the preference itself. Storage is isolated behind an adapter.
 *
 * @param props - Controlled or initial preference, storage, and theme options.
 * @returns The provider context around its children.
 */
export function ThemeProvider({
  children,
  defaultMode = "system",
  initialMode,
  mode,
  onModeChange,
  onStorageError = reportStorageError,
  scope,
  storage = localStorageThemePreferenceStorage,
  theme = {},
}: ThemeProviderProps) {
  const [uncontrolledMode, setUncontrolledMode] = useState<ThemePreference>(
    () =>
      mode ??
      initialMode ??
      readInitialPreference(storage, defaultMode, onStorageError),
  );
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const selectedMode = mode ?? uncontrolledMode;
  const validatedTheme = parseThemeConfiguration(theme);
  const resolvedTheme = selectedMode === "system" ? systemTheme : selectedMode;

  const setMode = useCallback(
    (nextMode: ThemePreference) => {
      const isUncontrolled = mode === undefined;

      if (isUncontrolled) {
        setUncontrolledMode(nextMode);
      }

      onModeChange?.(nextMode);

      if (storage !== null) {
        try {
          storage.set(nextMode);
        } catch (error) {
          onStorageError(error);
        }
      }
    },
    [mode, onModeChange, onStorageError, storage],
  );

  useEffect(() => {
    const browserWindow = globalThis.window;
    const supportsMediaQuery = browserWindow?.matchMedia !== undefined;

    if (!supportsMediaQuery) {
      return;
    }

    const mediaQuery = browserWindow.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? "dark" : "light");
    };

    setSystemTheme(mediaQuery.matches ? "dark" : "light");
    mediaQuery.addEventListener("change", handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, []);

  useEffect(() => {
    const targetScope =
      scope ??
      (typeof document === "undefined" ? undefined : document.documentElement);

    if (targetScope === undefined) {
      return;
    }

    const previousTheme = targetScope.getAttribute("data-nex-theme");
    const previousDensity = targetScope.getAttribute("data-nex-density");
    const customProperties = themeConfigurationStyle(validatedTheme);
    const previousProperties = new Map<string, string>();

    for (const [propertyName] of Object.entries(customProperties)) {
      const previousValue = targetScope.style.getPropertyValue(propertyName);
      previousProperties.set(propertyName, previousValue);
    }

    applyThemeToElement(targetScope, resolvedTheme, validatedTheme);

    return () => {
      restoreAttribute(targetScope, "data-nex-theme", previousTheme);
      restoreAttribute(targetScope, "data-nex-density", previousDensity);

      for (const [propertyName, previousValue] of previousProperties) {
        if (previousValue === "") {
          targetScope.style.removeProperty(propertyName);
        } else {
          targetScope.style.setProperty(propertyName, previousValue);
        }
      }
    };
  }, [resolvedTheme, scope, validatedTheme]);

  const contextValue = useMemo<ThemeContextValue>(
    () => ({
      mode: selectedMode,
      resolvedTheme,
      setMode,
    }),
    [resolvedTheme, selectedMode, setMode],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Reads the nearest Nex UI theme preference and update function.
 *
 * @returns Current preference, resolved theme, and setter.
 * @throws {Error} When used outside a ThemeProvider.
 */
export function useTheme(): ThemeContextValue {
  const theme = useContext(ThemeContext);

  if (theme === null) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }

  return theme;
}

/**
 * Properties for a nested themed subtree that inherits preference behavior.
 */
export interface ThemeScopeProps extends PropsWithChildren {
  /** Optional local resolved color mode; otherwise inherits the provider. */
  readonly resolvedTheme?: ResolvedTheme;
  /** Optional scoped branding validated with the provider's allowlist. */
  readonly theme?: ThemeConfiguration;
  /** Optional caller-owned class for layout composition. */
  readonly className?: string;
}

/**
 * Applies a nested theme scope without changing the enclosing preference.
 *
 * @remarks
 * Portalled content must target an element inside this scope to inherit it.
 *
 * @param props - Nested theme, optional resolved mode, and children.
 * @returns A scoped DOM element and matching nested context.
 */
export function ThemeScope({
  children,
  className,
  resolvedTheme: requestedTheme,
  theme = {},
}: ThemeScopeProps) {
  const parentTheme = useTheme();
  const resolvedTheme = requestedTheme ?? parentTheme.resolvedTheme;
  const validatedTheme = parseThemeConfiguration(theme);
  const variables = themeConfigurationStyle(validatedTheme);
  const density = validatedTheme.density;
  const scopedContext = useMemo(
    () => ({
      ...parentTheme,
      resolvedTheme,
    }),
    [parentTheme, resolvedTheme],
  );

  return (
    <ThemeContext.Provider value={scopedContext}>
      <div
        className={className}
        data-nex-density={density}
        data-nex-theme={resolvedTheme}
        style={variables}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

function restoreAttribute(
  element: HTMLElement,
  name: string,
  value: string | null,
): void {
  if (value === null) {
    element.removeAttribute(name);
  } else {
    element.setAttribute(name, value);
  }
}

function reportStorageError(error: unknown): void {
  console.error("Nex UI could not access theme preference storage.", error);
}
