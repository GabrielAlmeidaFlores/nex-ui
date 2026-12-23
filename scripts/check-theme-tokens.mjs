import { readFile, readdir } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

import postcss from "postcss";

const requiredSemanticColors = [
  "background",
  "foreground",
  "surface",
  "surface-raised",
  "surface-overlay",
  "surface-muted",
  "border",
  "border-subtle",
  "border-strong",
  "text-primary",
  "text-secondary",
  "text-muted",
  "text-disabled",
  "primary",
  "primary-foreground",
  "primary-hover",
  "primary-active",
  "secondary",
  "secondary-foreground",
  "accent",
  "accent-foreground",
  "input-background",
  "input-border",
  "input-placeholder",
  "focus-ring",
  "selection",
  "overlay",
  "success",
  "success-background",
  "success-border",
  "warning",
  "warning-background",
  "warning-border",
  "danger",
  "danger-background",
  "danger-border",
  "info",
  "info-background",
  "info-border",
  "shadow",
];
const hardcodedColorPattern = /#[\da-f]{3,8}\b|\b(?:rgb|hsl)a?\s*\(/i;
const variableReferencePattern = /var\(\s*(--[\w-]+)/g;

/**
 * Validates theme token completeness, references, cycles, and component colors.
 *
 * @param semanticCss - CSS defining light and dark semantic color contracts.
 * @param primitiveCss - CSS defining non-color primitive tokens.
 * @param componentStyles - CSS sources that may only consume semantic tokens.
 * @returns Human-readable theme validation findings.
 */
export function inspectThemeTokens(
  semanticCss,
  primitiveCss,
  componentStyles = [],
) {
  const findings = [];
  const semanticRoot = postcss.parse(semanticCss);
  const primitiveRoot = postcss.parse(primitiveCss);
  const lightRule = semanticRoot.nodes.find(
    (node) =>
      node.type === "rule" &&
      node.selector.includes('[data-nex-theme="light"]'),
  );
  const darkRule = semanticRoot.nodes.find(
    (node) =>
      node.type === "rule" && node.selector.includes('[data-nex-theme="dark"]'),
  );

  if (lightRule === undefined || darkRule === undefined) {
    return ["Both light and dark semantic theme selectors are required."];
  }

  const lightTokens = getColorTokens(lightRule);
  const darkTokens = getColorTokens(darkRule);
  const expectedTokens = new Set(
    requiredSemanticColors.map((name) => `--nex-color-${name}`),
  );
  const declaredTokens = new Set([...lightTokens.keys(), ...darkTokens.keys()]);

  for (const token of expectedTokens) {
    if (!lightTokens.has(token)) {
      findings.push(`The light theme is missing ${token}.`);
    }

    if (!darkTokens.has(token)) {
      findings.push(`The dark theme is missing ${token}.`);
    }
  }

  for (const token of declaredTokens) {
    if (lightTokens.has(token) !== darkTokens.has(token)) {
      findings.push(`${token} must be defined in both themes.`);
    }
  }

  const tokenDefinitions = new Map([
    ...getCustomProperties(primitiveRoot),
    ...getCustomProperties(semanticRoot),
  ]);
  const allCss = [
    { fileName: "semantic.css", root: semanticRoot },
    { fileName: "primitives.css", root: primitiveRoot },
  ];

  for (const componentStyle of componentStyles) {
    const root = postcss.parse(componentStyle.source, {
      from: componentStyle.fileName,
    });

    allCss.push({ fileName: componentStyle.fileName, root });
    root.walkDecls((declaration) => {
      const isTokenDefinition = declaration.prop.startsWith("--nex-");
      const isHardcodedColor =
        !isTokenDefinition && hardcodedColorPattern.test(declaration.value);

      if (isHardcodedColor) {
        findings.push(
          `${componentStyle.fileName}:${declaration.source?.start?.line ?? 1} uses a hardcoded color.`,
        );
      }
    });
  }

  for (const { fileName, root } of allCss) {
    root.walkDecls((declaration) => {
      for (const match of declaration.value.matchAll(
        variableReferencePattern,
      )) {
        const variableName = match[1];

        if (variableName !== undefined && !tokenDefinitions.has(variableName)) {
          findings.push(
            `${fileName}:${declaration.source?.start?.line ?? 1} references undefined ${variableName}.`,
          );
        }
      }
    });
  }

  findings.push(...findTokenCycles(tokenDefinitions));

  return findings;
}

function getColorTokens(rule) {
  const tokens = new Map();

  rule.walkDecls(/^--nex-color-/, (declaration) => {
    tokens.set(declaration.prop, declaration.value);
  });

  return tokens;
}

function getCustomProperties(root) {
  const properties = new Map();

  root.walkDecls(/^--nex-/, (declaration) => {
    properties.set(declaration.prop, declaration.value);
  });

  return properties;
}

function findTokenCycles(tokenDefinitions) {
  const findings = [];
  const activeTokens = new Set();
  const visitedTokens = new Set();

  function visit(token) {
    if (activeTokens.has(token)) {
      findings.push(
        `Theme tokens contain a circular reference through ${token}.`,
      );
      return;
    }

    if (visitedTokens.has(token)) {
      return;
    }

    activeTokens.add(token);
    const tokenValue = tokenDefinitions.get(token) ?? "";

    for (const match of tokenValue.matchAll(variableReferencePattern)) {
      const referencedToken = match[1];

      if (
        referencedToken !== undefined &&
        tokenDefinitions.has(referencedToken)
      ) {
        visit(referencedToken);
      }
    }

    activeTokens.delete(token);
    visitedTokens.add(token);
  }

  for (const token of tokenDefinitions.keys()) {
    visit(token);
  }

  return [...new Set(findings)];
}

async function findCssFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => findCssFiles(join(directory, entry.name))),
  );
  const current = entries
    .filter((entry) => entry.isFile() && extname(entry.name) === ".css")
    .map((entry) => join(directory, entry.name));

  return [...current, ...nested.flat()].sort();
}

async function runCheck() {
  const tokenDirectory = join(process.cwd(), "src", "tokens");
  const semanticCss = await readFile(
    join(tokenDirectory, "semantic.css"),
    "utf8",
  );
  const primitiveCss = await readFile(
    join(tokenDirectory, "primitives.css"),
    "utf8",
  );
  const styleFiles = await findCssFiles(join(process.cwd(), "src"));
  const componentStyles = await Promise.all(
    styleFiles
      .filter(
        (fileName) =>
          !fileName.startsWith(`${tokenDirectory}/`) &&
          fileName !== join(process.cwd(), "src", "styles.css"),
      )
      .map(async (fileName) => ({
        fileName,
        source: await readFile(fileName, "utf8"),
      })),
  );
  const findings = inspectThemeTokens(
    semanticCss,
    primitiveCss,
    componentStyles,
  );

  if (findings.length > 0) {
    console.error("Nex UI theme token violations were found:");

    for (const finding of findings) {
      console.error(finding);
    }

    return 1;
  }

  console.log(
    "Nex UI theme tokens are complete and component colors are semantic.",
  );
  return 0;
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  process.exitCode = await runCheck();
}
