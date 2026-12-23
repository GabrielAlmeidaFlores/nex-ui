import { ThemeProvider, ThemeSwitcher, useTheme } from "@/index.js";
import { componentStories } from "@/showcase/stories.js";

const themeLabels = {
  dark: "Dark",
  light: "Light",
  system: "System",
};

/**
 * Renders independently runnable component examples and theme controls.
 *
 * @returns The Nex UI documentation gallery.
 */
export function Showcase() {
  return (
    <ThemeProvider defaultMode="light">
      <ShowcaseContents />
    </ThemeProvider>
  );
}

/**
 * Renders the gallery using the logo variant matching its resolved theme.
 *
 * @returns The Nex UI documentation gallery contents.
 */
function ShowcaseContents() {
  const { resolvedTheme } = useTheme();

  return (
    <main className="showcase">
      <header className="showcaseHeader">
        <div>
          <img
            alt="Nex UI"
            className="showcaseBrand"
            height={32}
            src={`/branding/nex-ui-logo-horizontal-${resolvedTheme}.svg`}
            width={106}
          />
          <h1>Component system</h1>
          <p className="showcaseDescription">
            Accessible, themeable primitives with explicit public contracts.
          </p>
        </div>
        <ThemeSwitcher
          className="showcaseThemeSwitcher"
          label="Theme mode"
          labels={themeLabels}
        />
      </header>
      <div className="showcaseGrid">
        {componentStories.map((story) => (
          <section className="showcaseCard" key={story.title}>
            <h2>{story.title}</h2>
            <div className="showcaseExample">{story.render()}</div>
          </section>
        ))}
      </div>
    </main>
  );
}
