import { Icon } from "@/components/actions/icon.js";
import styles from "@/components/theme/theme-switcher.module.css";
import { useTheme } from "@/providers/theme-provider.js";
import type { ThemePreference } from "@/themes/theme-preference.js";

const themeIcons = {
  dark: "moon",
  light: "sun",
  system: "monitor",
} as const;

/**
 * Localized accessible labels for each available theme preference.
 */
export type ThemeSwitcherLabels = Readonly<Record<ThemePreference, string>>;

/**
 * Required localized text and styling for the generic theme preference select.
 */
export interface ThemeSwitcherProps {
  /** Accessible name for the mode selection control. */
  readonly label: string;
  /** Localized visible option labels supplied by the consuming application. */
  readonly labels: ThemeSwitcherLabels;
  /** Optional caller-owned class for layout composition. */
  readonly className?: string;
}

/**
 * Lets users choose light, dark, or system preference with keyboard support.
 *
 * @remarks
 * Labels are supplied by the consumer; the component owns no application
 * translation keys and applies changes through the nearest ThemeProvider.
 *
 * @param props - Accessible label, localized option labels, and class.
 * @returns A theme icon and native select with visible focus.
 */
export function ThemeSwitcher({
  className = "",
  label,
  labels,
}: ThemeSwitcherProps) {
  const { mode, setMode } = useTheme();
  const iconName = themeIcons[mode];
  const switcherClassName = [styles.switcher, className]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={switcherClassName}>
      <Icon aria-hidden="true" name={iconName} size={16} />
      <span className={styles.srOnly}>{label}</span>
      <select
        aria-label={label}
        className={styles.select}
        onChange={(event) => {
          const nextMode = event.currentTarget.value;
          const isThemeMode =
            nextMode === "light" ||
            nextMode === "dark" ||
            nextMode === "system";

          if (isThemeMode) {
            setMode(nextMode);
          }
        }}
        value={mode}
      >
        <option value="light">{labels.light}</option>
        <option value="dark">{labels.dark}</option>
        <option value="system">{labels.system}</option>
      </select>
    </label>
  );
}
