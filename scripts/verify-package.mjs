import { mkdtemp, readdir, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import process from "node:process";
import { fileURLToPath } from "node:url";

const packageRoot = fileURLToPath(new URL("../", import.meta.url));
const requiredFiles = [
  "dist/index.js",
  "dist/styles.css",
  "dist/types/index.d.ts",
];
const allowedPackedFiles = new Set([
  "package/CHANGELOG.md",
  "package/README.md",
  "package/package.json",
]);

/**
 * Verifies public build outputs and the exact allowlisted package tarball.
 *
 * @returns Nonzero when an expected artifact is missing or an unintended file
 * is present in the packed package.
 */
async function verifyPackage() {
  const packageJson = JSON.parse(
    await readFile(join(packageRoot, "package.json"), "utf8"),
  );
  const temporaryDirectory = await mkdtemp(join(tmpdir(), "nex-ui-package-"));

  try {
    for (const requiredFile of requiredFiles) {
      const filePath = join(packageRoot, requiredFile);
      const fileInfo = await stat(filePath).catch(() => undefined);

      if (fileInfo === undefined || !fileInfo.isFile() || fileInfo.size === 0) {
        throw new Error(`Missing or empty package artifact: ${requiredFile}.`);
      }
    }

    validateExportMap(packageJson);

    const packResult = spawnSync(
      "pnpm",
      ["pack", "--pack-destination", temporaryDirectory],
      {
        cwd: packageRoot,
        encoding: "utf8",
      },
    );

    if (packResult.status !== 0) {
      throw new Error(
        `pnpm pack failed:\n${packResult.stdout}\n${packResult.stderr}`,
      );
    }

    const packageFiles = await readdir(temporaryDirectory);
    const archiveName = packageFiles.find((fileName) =>
      fileName.endsWith(".tgz"),
    );

    if (archiveName === undefined) {
      throw new Error("pnpm pack did not produce a package tarball.");
    }

    const archivePath = join(temporaryDirectory, archiveName);
    const archiveListing = spawnSync("tar", ["-tzf", archivePath], {
      encoding: "utf8",
    });

    if (archiveListing.status !== 0) {
      throw new Error(
        `Could not inspect package tarball:\n${archiveListing.stderr}`,
      );
    }

    const packedFiles = archiveListing.stdout
      .split(/\r?\n/)
      .filter(Boolean)
      .filter((fileName) => !fileName.endsWith("/"));
    const unexpectedFiles = packedFiles.filter(
      (fileName) =>
        !fileName.startsWith("package/dist/") &&
        !allowedPackedFiles.has(fileName),
    );

    if (unexpectedFiles.length > 0) {
      throw new Error(
        `Unexpected files in package tarball: ${unexpectedFiles.join(", ")}.`,
      );
    }

    for (const requiredFile of [
      "package/package.json",
      ...requiredFiles.map((fileName) => `package/${fileName}`),
    ]) {
      if (!packedFiles.includes(requiredFile)) {
        throw new Error(`Package tarball is missing ${requiredFile}.`);
      }
    }

    const { size } = await stat(archivePath);

    console.log(
      `Verified ${packageJson.name}@${packageJson.version}: ${packedFiles.length} files, ${size} compressed bytes.`,
    );

    return 0;
  } finally {
    await rm(temporaryDirectory, { force: true, recursive: true });
  }
}

function validateExportMap(packageJson) {
  const rootExport = packageJson.exports?.["."];
  const stylesheetExport = packageJson.exports?.["./styles.css"];
  const hasRequiredPeers =
    packageJson.peerDependencies?.react !== undefined &&
    packageJson.peerDependencies?.["react-dom"] !== undefined;

  if (
    rootExport?.import !== "./dist/index.js" ||
    rootExport?.types !== "./dist/types/index.d.ts" ||
    stylesheetExport !== "./dist/styles.css" ||
    !hasRequiredPeers
  ) {
    throw new Error(
      "Package exports must expose ESM, declarations, CSS, and React peers.",
    );
  }
}

try {
  process.exitCode = await verifyPackage();
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
