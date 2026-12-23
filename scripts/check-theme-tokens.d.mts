/**
 * Validates theme tokens, component colors, and token references.
 *
 * @param semanticCss - Light/dark semantic token source.
 * @param primitiveCss - Shared primitive token source.
 * @param componentStyles - Component CSS file names and source text.
 * @returns Theme configuration findings.
 */
export function inspectThemeTokens(
  semanticCss: string,
  primitiveCss: string,
  componentStyles?: readonly {
    readonly fileName: string;
    readonly source: string;
  }[],
): string[];
