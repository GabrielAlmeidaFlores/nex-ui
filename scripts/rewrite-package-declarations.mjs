import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import ts from "typescript";
import { fileURLToPath } from "node:url";

const packageRoot = fileURLToPath(new URL("../", import.meta.url));
const declarationsRoot = join(packageRoot, "dist", "types");

await rewriteDeclarations(declarationsRoot);

async function rewriteDeclarations(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fileName = join(directory, entry.name);

    if (entry.isDirectory()) {
      await rewriteDeclarations(fileName);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith(".d.ts")) {
      continue;
    }

    const source = await readFile(fileName, "utf8");
    const sourceFile = ts.createSourceFile(
      fileName,
      source,
      ts.ScriptTarget.Latest,
      true,
    );
    const transformed = ts.transform(sourceFile, [
      (context) => (node) =>
        transformDeclaration(context, node, fileName, declarationsRoot),
    ]);

    try {
      const output = ts
        .createPrinter({
          newLine: ts.NewLineKind.LineFeed,
        })
        .printFile(transformed.transformed[0]);

      await writeFile(fileName, output);
    } finally {
      transformed.dispose();
    }
  }
}

function transformDeclaration(context, sourceFile, fileName, typesRoot) {
  const typescriptFactory = context.factory;

  function visit(node) {
    if (
      ts.isImportDeclaration(node) &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const nextSpecifier = resolvePublicSpecifier(
        node.moduleSpecifier.text,
        fileName,
        typesRoot,
      );

      if (nextSpecifier === null && node.importClause === undefined) {
        return undefined;
      }

      if (nextSpecifier !== null) {
        return typescriptFactory.updateImportDeclaration(
          node,
          node.modifiers,
          node.importClause,
          typescriptFactory.createStringLiteral(nextSpecifier),
          node.attributes,
        );
      }
    }

    if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier !== undefined &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const nextSpecifier = resolvePublicSpecifier(
        node.moduleSpecifier.text,
        fileName,
        typesRoot,
      );

      if (nextSpecifier !== null) {
        return typescriptFactory.updateExportDeclaration(
          node,
          node.modifiers,
          node.isTypeOnly,
          node.exportClause,
          typescriptFactory.createStringLiteral(nextSpecifier),
          node.attributes,
        );
      }
    }

    return ts.visitEachChild(node, visit, context);
  }

  return ts.visitNode(sourceFile, visit);
}

function resolvePublicSpecifier(specifier, fileName, typesRoot) {
  if (!specifier.startsWith("@/")) {
    return specifier;
  }

  if (specifier === "@/styles.css") {
    return null;
  }

  const targetPath = resolve(
    typesRoot,
    specifier.slice(2).split("/").join(sep),
  );
  const relativeSpecifier = relative(dirname(fileName), targetPath).split(sep);
  const normalizedPath = relativeSpecifier.join("/");

  return normalizedPath.startsWith(".")
    ? normalizedPath
    : `./${normalizedPath}`;
}
