import { readdir, readFile } from "node:fs/promises";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

const externalDirectories = new Set([
  ".git",
  "node_modules",
  "vendor",
  "vendored",
]);
const generatedDirectories = new Set([
  ".cache",
  ".husky/_",
  ".next",
  ".turbo",
  ".vite",
  "__generated__",
  "build",
  "coverage",
  "dist",
  "generated",
  "graphify-out",
  "playwright-report",
  "storybook-static",
  "test-results",
]);
const requiredDocumentation = [
  "README.md",
  "docs/architecture/PACKAGE_ARCHITECTURE.md",
  "docs/architecture/COMPONENT_ARCHITECTURE.md",
  "docs/architecture/DEPENDENCY_RULES.md",
  "docs/architecture/PUBLIC_API.md",
  "docs/design/COMPONENT_INVENTORY.md",
  "docs/design/DESIGN_TOKENS.md",
  "docs/design/THEME_ARCHITECTURE.md",
  "docs/design/THEME_CUSTOMIZATION.md",
  "docs/engineering/CODE_QUALITY_POLICY.md",
  "docs/engineering/AGENT_INSTRUCTION_GOVERNANCE.md",
  "docs/engineering/DEPENDENCY_REGISTRY.md",
  "docs/engineering/QUALITY_GATES.md",
  "docs/engineering/SOURCE_CODE_DOCUMENTATION.md",
  "docs/distribution/PACKAGE_BUILD.md",
  "docs/distribution/LOCAL_DEVELOPMENT.md",
  "docs/distribution/RELEASE_PROCESS.md",
  "skills/README.md",
  "skills/SKILL_ACTIVATION.md",
];
const requiredSkillSections = [
  "## Activation",
  "## Implementation",
  "## Validation",
  "## Remediation",
  "## Definition of done",
];
const packageName = "@gabrielalmeidaflores/nex-ui";
const packageRepository = "https://github.com/GabrielAlmeidaFlores/nex-ui.git";
const packageRegistry = "https://npm.pkg.github.com";
const skillMetadataPattern = /^---\s*\n([\s\S]*?)\n---/;

/**
 * Validates mandatory Nex UI governance docs, agent instructions, and skills.
 *
 * @param rootDirectory - Package root inspected for governance violations.
 * @returns Human-readable findings; an empty list means governance is complete.
 */
export async function inspectGovernance(rootDirectory) {
  const findings = [];
  const entries = await findGovernanceFiles(rootDirectory, rootDirectory);
  const agentEntries = entries.filter(({ path }) =>
    /(^|[/\\])agents\.md$/i.test(path),
  );
  const skillFiles = entries
    .filter(({ path, generated }) => !generated && path.endsWith("SKILL.md"))
    .map(({ path }) => path);
  let config;
  try {
    config = JSON.parse(
      await readFile(join(rootDirectory, "agents.config.json"), "utf8"),
    );
  } catch {
    findings.push(
      "agents.config.json is missing or invalid; restore the boundary registry.",
    );
    config = {};
  }
  if (!config || typeof config !== "object" || Array.isArray(config)) {
    findings.push(
      "agents.config.json must contain a boundary registry object.",
    );
    config = {};
  }
  if (
    config.maxLines !== 200 ||
    !config.specialized ||
    typeof config.specialized !== "object" ||
    Array.isArray(config.specialized) ||
    !Array.isArray(config.moduleRoots)
  ) {
    findings.push(
      "agents.config.json must define maxLines: 200, specialized boundaries and moduleRoots.",
    );
  }
  const specialized =
    config.specialized &&
    typeof config.specialized === "object" &&
    !Array.isArray(config.specialized)
      ? config.specialized
      : {};
  const requiredBoundaries = new Set(["."]);
  const isValidBoundary = (path) =>
    typeof path === "string" &&
    path !== "." &&
    !isAbsolute(path) &&
    path
      .split("/")
      .every((part) => part !== "" && part !== "." && part !== "..");
  for (const [path, reason] of Object.entries(specialized)) {
    if (
      !isValidBoundary(path) ||
      typeof reason !== "string" ||
      reason.trim().length < 20
    ) {
      findings.push(
        `Invalid specialized boundary ${path}: provide a valid directory and meaningful justification.`,
      );
      continue;
    }
    if (!(await directoryExists(join(rootDirectory, path)))) {
      findings.push(
        `Stale specialized boundary ${path}: restore or remove its registry entry.`,
      );
    }
    requiredBoundaries.add(path);
  }
  for (const { path, generated } of entries) {
    if (!generated && path.endsWith(`${sep}package.json`)) {
      requiredBoundaries.add(relative(rootDirectory, dirname(path)) || ".");
    }
  }
  const moduleRoots = new Set(
    Array.isArray(config.moduleRoots) ? config.moduleRoots : [],
  );
  if (await directoryExists(join(rootDirectory, "src/modules"))) {
    moduleRoots.add("src/modules");
  }
  for (const moduleRoot of moduleRoots) {
    if (
      !isValidBoundary(moduleRoot) ||
      !(await directoryExists(join(rootDirectory, moduleRoot)))
    ) {
      findings.push(
        `Stale or invalid module root ${moduleRoot}: update the boundary registry.`,
      );
      continue;
    }
    for (const entry of await readdir(join(rootDirectory, moduleRoot), {
      withFileTypes: true,
    })) {
      if (
        entry.isDirectory() &&
        !externalDirectories.has(entry.name) &&
        !generatedDirectories.has(entry.name)
      ) {
        requiredBoundaries.add(join(moduleRoot, entry.name));
      }
    }
  }

  for (const requiredFile of requiredDocumentation) {
    if (!(await fileExists(join(rootDirectory, requiredFile)))) {
      findings.push(`Missing required documentation: ${requiredFile}.`);
    }
  }

  for (const boundary of requiredBoundaries) {
    const requiredFile = join(boundary, "AGENTS.md");
    if (!(await fileExists(join(rootDirectory, requiredFile)))) {
      findings.push(
        `Missing required instruction boundary ${requiredFile}: add its AGENTS.md or correct the ownership registry.`,
      );
    }
  }

  for (const { path, generated } of agentEntries) {
    const fileName = relative(rootDirectory, path);
    const boundary = relative(rootDirectory, dirname(path)) || ".";
    if (path.split(sep).at(-1) !== "AGENTS.md") {
      findings.push(`${fileName}: use the exact capitalization AGENTS.md.`);
    }
    if (generated) {
      findings.push(
        `${fileName}: project instructions are prohibited in generated output; move guidance to its source owner.`,
      );
    } else if (!requiredBoundaries.has(boundary)) {
      findings.push(
        `${fileName}: not a registered instruction boundary; consolidate into an ancestor or register a justified specialized boundary.`,
      );
    }
  }
  for (const fileName of [
    ...agentEntries
      .filter((entry) => !entry.generated)
      .map((entry) => entry.path),
    ...skillFiles,
  ]) {
    const source = await readFile(fileName, "utf8");
    const lineCount =
      source === ""
        ? 0
        : source.split(/\r\n|\n|\r/).length -
          (/\r\n$|[\r\n]$/.test(source) ? 1 : 0);
    const relativeFileName = relative(rootDirectory, fileName);

    if (source.trim().length === 0) {
      findings.push(
        `${relativeFileName} is empty; provide actionable instructions.`,
      );
    }
    if (lineCount > 200) {
      findings.push(
        `${relativeFileName} has ${lineCount} physical lines; the maximum is 200.`,
      );
    }
    for (const target of instructionReferences(source)) {
      let cleanTarget;
      try {
        cleanTarget = decodeURI(target.split("#")[0]);
      } catch {
        findings.push(
          `${relativeFileName}: invalid documentation reference ${target}.`,
        );
        continue;
      }
      if (!cleanTarget) continue;
      const candidates = cleanTarget.startsWith(".")
        ? [resolve(dirname(fileName), cleanTarget)]
        : [
            resolve(rootDirectory, cleanTarget),
            resolve(dirname(fileName), cleanTarget),
          ];
      const valid = await Promise.all(candidates.map(fileExists));
      if (!valid.some(Boolean)) {
        findings.push(
          `${relativeFileName}: broken documentation or skill reference ${target}; correct the path.`,
        );
      }
    }
  }

  const skillNames = new Set();

  for (const fileName of skillFiles) {
    const source = await readFile(fileName, "utf8");
    const relativeFileName = relative(rootDirectory, fileName);
    const metadata = source.match(skillMetadataPattern)?.[1];
    const name = metadata?.match(/^name:\s*([^\r\n]+)$/m)?.[1]?.trim();
    const description = metadata
      ?.match(/^description:\s*([^\r\n]+)$/m)?.[1]
      ?.trim();

    if (name === undefined || description === undefined) {
      findings.push(
        `${relativeFileName} must declare a skill name and description in frontmatter.`,
      );
      continue;
    }

    if (name !== relativeFileName.split("/").at(-2)) {
      findings.push(`${relativeFileName} name must match its directory.`);
    }

    skillNames.add(name);

    for (const section of requiredSkillSections) {
      if (!source.includes(section)) {
        findings.push(`${relativeFileName} is missing ${section}.`);
      }
    }

    const catalogEntry = `./${name}/SKILL.md`;

    for (const catalogPath of [
      "skills/README.md",
      "skills/SKILL_ACTIVATION.md",
    ]) {
      const catalog = await readFile(
        join(rootDirectory, catalogPath),
        "utf8",
      ).catch(() => "");

      if (!catalog.includes(catalogEntry)) {
        findings.push(`${catalogPath} does not activate ${name}.`);
      }
    }
  }

  if (skillNames.size === 0) {
    findings.push("At least one operational skill is required.");
  }

  const rootAgentPath = join(rootDirectory, "AGENTS.md");
  const rootAgent = await readFile(rootAgentPath, "utf8").catch(() => "");

  if (
    !rootAgent.includes("noInlineConfig") ||
    !rootAgent.includes("zero tolerated")
  ) {
    findings.push(
      "Root AGENTS.md must preserve the no-inline-config and zero-warning policy.",
    );
  }

  const packageJsonPath = join(rootDirectory, "package.json");
  const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8"));

  if (packageJson.name !== packageName) {
    findings.push("Package name must use the verified GitHub owner scope.");
  }
  if (packageJson.private === true) {
    findings.push(
      "The package must be publishable from the verified GitHub repository.",
    );
  }
  if (packageJson.repository?.url !== packageRepository) {
    findings.push(
      "Package repository must link to the verified Nex UI repository.",
    );
  }
  if (packageJson.publishConfig?.registry !== packageRegistry) {
    findings.push("Package registry must be GitHub Packages.");
  }

  if (Object.hasOwn(packageJson.scripts ?? {}, "publish")) {
    findings.push("Automatic package publication is not authorized.");
  }

  const qualityCommand = packageJson.scripts?.quality ?? "";

  for (const mandatoryCheck of [
    "check:source-comments",
    "lint",
    "typecheck",
    "lint:styles",
    "check:theme",
    "lint:architecture",
    "test",
    "test:e2e",
    "docs:check",
    "format:check",
    "build",
    "package:verify",
    "verify:consumer",
  ]) {
    if (!qualityCommand.includes(mandatoryCheck)) {
      findings.push(`Canonical quality command omits ${mandatoryCheck}.`);
    }
  }

  return findings;
}

function instructionReferences(source) {
  const references = [];
  for (const match of source.matchAll(
    /\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)|`([^`\n]+\.md(?:#[^`\n]+)?)`/g,
  )) {
    const target = match[1] ?? match[2];
    if (/^(?:https?:|mailto:|#)/i.test(target) || !/\.md(?:#|$)/i.test(target))
      continue;
    if (match[2] && !target.includes("/")) continue;
    references.push(target);
  }
  return references;
}

async function findGovernanceFiles(
  directory,
  rootDirectory,
  generated = false,
) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries
      .filter(
        (entry) => entry.isDirectory() && !externalDirectories.has(entry.name),
      )
      .map((entry) => {
        const path = join(directory, entry.name);
        const isGenerated =
          generated ||
          generatedDirectories.has(entry.name) ||
          generatedDirectories.has(relative(rootDirectory, path));
        return findGovernanceFiles(path, rootDirectory, isGenerated);
      }),
  );
  const localFiles = entries
    .filter(
      (entry) =>
        entry.isFile() &&
        (/^agents\.md$/i.test(entry.name) ||
          entry.name === "SKILL.md" ||
          entry.name === "package.json"),
    )
    .map((entry) => ({ path: join(directory, entry.name), generated }));

  return [...localFiles, ...nestedFiles.flat()].sort((a, b) =>
    a.path.localeCompare(b.path),
  );
}

async function fileExists(fileName) {
  try {
    await readFile(fileName);
    return true;
  } catch (error) {
    if (
      error.code === "ENOENT" ||
      error.code === "EISDIR" ||
      error.code === "ENOTDIR"
    ) {
      return false;
    }

    throw error;
  }
}

async function directoryExists(path) {
  try {
    await readdir(path);
    return true;
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return false;
    throw error;
  }
}

async function runCheck() {
  const rootDirectory = process.cwd();
  const findings = await inspectGovernance(rootDirectory);

  if (findings.length > 0) {
    console.error("Nex UI governance violations were found:");

    for (const finding of findings) {
      console.error(finding);
    }

    return 1;
  }

  console.log("Nex UI governance documentation and skills are complete.");
  return 0;
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  process.exitCode = await runCheck();
}
