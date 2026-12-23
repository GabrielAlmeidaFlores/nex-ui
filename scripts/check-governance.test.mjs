import { dirname, join } from "node:path";

import { beforeEach, describe, expect, it, vi } from "vitest";

const filesystem = vi.hoisted(() => ({
  files: new Map(),
  directories: new Set(),
}));

vi.mock("node:fs/promises", () => ({
  readFile: async (path) => {
    if (filesystem.files.has(path)) return filesystem.files.get(path);
    throw Object.assign(new Error(`Missing ${path}`), { code: "ENOENT" });
  },
  readdir: async (path, options) => {
    if (!filesystem.directories.has(path)) {
      throw Object.assign(new Error(`Missing ${path}`), { code: "ENOENT" });
    }
    const children = new Map();
    for (const directory of filesystem.directories) {
      if (directory !== path && dirname(directory) === path)
        children.set(directory, true);
    }
    for (const file of filesystem.files.keys()) {
      if (dirname(file) === path) children.set(file, false);
    }
    return [...children].map(([child, directory]) => {
      const name = child.slice(path.length + 1);
      return options?.withFileTypes
        ? { name, isDirectory: () => directory, isFile: () => !directory }
        : name;
    });
  },
}));

import { inspectGovernance } from "./check-governance.mjs";

const root = "/governance";
const docs = [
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
];
const config = () => ({
  maxLines: 200,
  specialized: {
    src: "Package source has distinct dependency and API responsibilities.",
  },
  moduleRoots: [],
});

function directory(path) {
  const absolute = join(root, path);
  let current = absolute;
  while (current.startsWith(root)) {
    filesystem.directories.add(current);
    if (current === root) break;
    current = dirname(current);
  }
}

function write(path, content) {
  directory(dirname(path));
  filesystem.files.set(join(root, path), content);
}

function configure(value) {
  write("agents.config.json", JSON.stringify(value));
}

async function expectFinding(text) {
  const findings = await inspectGovernance(root);
  expect(findings.join("\n")).toContain(text);
}

beforeEach(() => {
  filesystem.files.clear();
  filesystem.directories.clear();
  directory(".");
  for (const doc of docs) write(doc, "Documentation.\n");
  write("AGENTS.md", "Retain noInlineConfig and zero tolerated warnings.\n");
  write("src/AGENTS.md", "Source instructions.\n");
  write("src/components/actions/Button.tsx", "export {};\n");
  write(
    "skills/sample/SKILL.md",
    "---\nname: sample\ndescription: Sample skill.\n---\n## Activation\n## Implementation\n## Validation\n## Remediation\n## Definition of done\n",
  );
  write("skills/README.md", "./sample/SKILL.md");
  write("skills/SKILL_ACTIVATION.md", "./sample/SKILL.md");
  write(
    "package.json",
    JSON.stringify({
      name: "@gabrielalmeidaflores/nex-ui",
      repository: {
        type: "git",
        url: "https://github.com/GabrielAlmeidaFlores/nex-ui.git",
      },
      publishConfig: {
        registry: "https://npm.pkg.github.com",
      },
      scripts: {
        quality:
          "check:source-comments lint typecheck lint:styles check:theme lint:architecture test test:e2e docs:check format:check build package:verify verify:consumer",
      },
    }),
  );
  configure(config());
});

describe("instruction governance", () => {
  it("accepts inherited instructions and a justified boundary", async () => {
    expect(await inspectGovernance(root)).toEqual([]);
  });

  it("requires the verified package identity and registry", async () => {
    const packagePath = join(root, "package.json");
    const packageJson = JSON.parse(filesystem.files.get(packagePath));
    packageJson.name = "@unverified/nex-ui";
    packageJson.private = true;
    packageJson.repository.url = "https://github.com/unverified/nex-ui.git";
    packageJson.publishConfig.registry = "https://registry.npmjs.org";
    write("package.json", JSON.stringify(packageJson));
    const findings = (await inspectGovernance(root)).join("\n");
    expect(findings).toContain(
      "Package name must use the verified GitHub owner scope.",
    );
    expect(findings).toContain(
      "The package must be publishable from the verified GitHub repository.",
    );
    expect(findings).toContain(
      "Package repository must link to the verified Nex UI repository.",
    );
    expect(findings).toContain("Package registry must be GitHub Packages.");
  });

  it("requires the root and newly discovered package or application boundaries", async () => {
    filesystem.files.delete(join(root, "AGENTS.md"));
    write("packages/new/package.json", "{}");
    write("apps/demo/package.json", "{}");
    await expectFinding("Missing required instruction boundary AGENTS.md");
    await expectFinding("packages/new/AGENTS.md");
    await expectFinding("apps/demo/AGENTS.md");
    write("packages/new/AGENTS.md", "Package contract.\n");
    write("apps/demo/AGENTS.md", "Application contract.\n");
    expect((await inspectGovernance(root)).join("\n")).not.toContain(
      "packages/new/AGENTS.md",
    );
  });

  it("discovers new registered modules and detects removed or renamed roots", async () => {
    directory("src/modules/envelopes");
    await expectFinding("src/modules/envelopes/AGENTS.md");
    write("src/modules/envelopes/AGENTS.md", "Module contract.\n");
    expect(await inspectGovernance(root)).toEqual([]);
    filesystem.files.delete(join(root, "src/modules/envelopes/AGENTS.md"));
    filesystem.directories.delete(join(root, "src/modules/envelopes"));
    filesystem.directories.delete(join(root, "src/modules"));
    configure({ ...config(), moduleRoots: ["src/renamed"] });
    await expectFinding("Stale or invalid module root src/renamed");
  });

  it("rejects redundant instructions and stale or unjustified registry entries", async () => {
    write("src/components/AGENTS.md", "Redundant.\n");
    await expectFinding("src/components/AGENTS.md: not a registered");
    configure({
      ...config(),
      specialized: {
        src: "",
        missing: "This boundary no longer exists in the project.",
      },
    });
    await expectFinding("Invalid specialized boundary src");
    await expectFinding("Stale specialized boundary missing");
  });

  it("checks capitalization, empty files and physical line limits", async () => {
    write("src/AGENTS.md", " \n");
    write("src/components/agents.md", "Misnamed.\n");
    await expectFinding("src/AGENTS.md is empty");
    await expectFinding("use the exact capitalization AGENTS.md");
    write("src/AGENTS.md", "line\n".repeat(200));
    expect((await inspectGovernance(root)).join("\n")).not.toContain(
      "physical lines",
    );
    write("src/AGENTS.md", "line\n".repeat(201));
    await expectFinding("201 physical lines");
    write("skills/sample/SKILL.md", "line\n".repeat(201));
    await expectFinding("skills/sample/SKILL.md has 201 physical lines");
  });

  it("checks documentation and skill references", async () => {
    write(
      "src/AGENTS.md",
      "[Missing](../docs/missing.md) and `skills/missing/SKILL.md`.\n",
    );
    await expectFinding(
      "broken documentation or skill reference ../docs/missing.md",
    );
    await expectFinding(
      "broken documentation or skill reference skills/missing/SKILL.md",
    );
    write(
      "src/AGENTS.md",
      "[Valid](../README.md) and `skills/sample/SKILL.md`.\n",
    );
    expect(await inspectGovernance(root)).toEqual([]);
  });

  it("reports generated instructions but leaves external dependencies alone", async () => {
    write("dist/generated/AGENTS.md", "Generated.\n");
    write("graphify-out/cache/agents.md", "Generated.\n");
    write("node_modules/example/AGENTS.md", "Third party.\n");
    write("vendor/example/AGENTS.md", "Third party.\n");
    const findings = (await inspectGovernance(root)).join("\n");
    expect(findings).toContain(
      "dist/generated/AGENTS.md: project instructions are prohibited",
    );
    expect(findings).toContain("graphify-out/cache/agents.md");
    expect(findings).not.toContain("node_modules");
    expect(findings).not.toContain("vendor");
  });
});
