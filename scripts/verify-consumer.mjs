import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn, spawnSync } from "node:child_process";
import process from "node:process";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

import { chromium } from "@playwright/test";

const packageRoot = fileURLToPath(new URL("../", import.meta.url));
const packageManager = "pnpm";

/**
 * Builds and renders the packed Nex UI artifact in an isolated Vite consumer.
 *
 * @returns Nonzero when installation, type checking, bundling, or browser
 * verification fails.
 */
async function verifyConsumer() {
  const temporaryDirectory = await mkdtemp(join(tmpdir(), "nex-ui-consumer-"));
  const consumerDirectory = join(temporaryDirectory, "consumer");
  let previewServer;
  let browser;

  try {
    const archivePath = await createPackageArchive(temporaryDirectory);

    await writeConsumerFiles(consumerDirectory, archivePath);
    runCommand(
      packageManager,
      [
        "install",
        "--prefer-offline",
        "--ignore-scripts",
        "--reporter=append-only",
      ],
      consumerDirectory,
    );
    runCommand(packageManager, ["exec", "tsc", "--noEmit"], consumerDirectory);
    runCommand(packageManager, ["exec", "vite", "build"], consumerDirectory);

    const port = await getAvailablePort();

    previewServer = spawn(
      process.execPath,
      [
        join(consumerDirectory, "node_modules/vite/bin/vite.js"),
        "preview",
        "--host",
        "127.0.0.1",
        "--port",
        String(port),
        "--strictPort",
      ],
      {
        cwd: consumerDirectory,
        stdio: ["ignore", "ignore", "pipe"],
      },
    );

    const previewErrors = [];
    previewServer.stderr.on("data", (chunk) => {
      previewErrors.push(chunk.toString());
    });

    await waitForServer(
      `http://127.0.0.1:${port}/`,
      previewServer,
      previewErrors,
    );
    browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto(`http://127.0.0.1:${port}/`);
    await page.getByRole("button", { name: "Packed component" }).waitFor();

    const lightTheme = await readThemeState(page);

    await page.getByRole("combobox", { name: "Theme" }).selectOption("dark");
    await page.waitForFunction(
      () => document.documentElement.dataset["nexTheme"] === "dark",
    );

    const darkTheme = await readThemeState(page);

    if (
      lightTheme.mode !== "light" ||
      darkTheme.mode !== "dark" ||
      lightTheme.background === "" ||
      darkTheme.background === "" ||
      lightTheme.background === darkTheme.background
    ) {
      throw new Error(
        `Packed consumer theme verification failed: ${JSON.stringify({
          darkTheme,
          lightTheme,
        })}`,
      );
    }

    const packageMetadata = JSON.parse(
      await readFile(join(packageRoot, "package.json"), "utf8"),
    );
    const archive = await readdir(temporaryDirectory).then((files) =>
      files.find((fileName) => fileName.endsWith(".tgz")),
    );

    console.log(
      `Verified ${packageMetadata.name}@${packageMetadata.version} from packed artifact in an isolated browser consumer (${archive}, ${lightTheme.background} -> ${darkTheme.background}).`,
    );

    return 0;
  } finally {
    await browser?.close();

    if (previewServer !== undefined && previewServer.exitCode === null) {
      previewServer.kill("SIGTERM");

      await new Promise((resolveExit) => {
        previewServer.once("exit", resolveExit);
      });
    }

    await rm(temporaryDirectory, { force: true, recursive: true });
  }
}

async function createPackageArchive(destinationDirectory) {
  runCommand(
    packageManager,
    ["pack", "--pack-destination", destinationDirectory],
    packageRoot,
  );

  const archive = (await readdir(destinationDirectory)).find((fileName) =>
    fileName.endsWith(".tgz"),
  );

  if (archive === undefined) {
    throw new Error("pnpm pack did not produce a consumer artifact.");
  }

  return join(destinationDirectory, archive);
}

async function writeConsumerFiles(consumerDirectory, archivePath) {
  await mkdir(join(consumerDirectory, "src"), { recursive: true });

  await writeFile(
    join(consumerDirectory, "package.json"),
    JSON.stringify(
      {
        name: "nex-ui-packed-consumer",
        private: true,
        type: "module",
        scripts: {
          build: "vite build",
          typecheck: "tsc --noEmit",
        },
        dependencies: {
          "@gabrielalmeidaflores/nex-ui": `file:${archivePath}`,
          react: "18.3.1",
          "react-dom": "18.3.1",
        },
        devDependencies: {
          "@types/react": "18.3.18",
          "@types/react-dom": "18.3.5",
          typescript: "5.9.3",
          vite: "6.4.6",
        },
      },
      null,
      2,
    ),
  );
  await writeFile(
    join(consumerDirectory, "index.html"),
    [
      "<!doctype html>",
      '<html lang="en">',
      '  <head><meta charset="UTF-8"><title>Nex UI consumer</title></head>',
      "  <body>",
      '    <div id="root"></div>',
      '    <script type="module" src="/src/main.ts"></script>',
      "  </body>",
      "</html>",
    ].join("\n"),
  );
  await writeFile(
    join(consumerDirectory, "src/main.ts"),
    [
      'import { createElement } from "react";',
      'import { createRoot } from "react-dom/client";',
      'import { Button, ThemeProvider, ThemeSwitcher } from "@gabrielalmeidaflores/nex-ui";',
      'import "@gabrielalmeidaflores/nex-ui/styles.css";',
      "",
      "const application = createElement(",
      "  ThemeProvider,",
      '  { initialMode: "light", storage: null },',
      "  createElement(",
      '    "main",',
      "    null,",
      "    createElement(ThemeSwitcher, {",
      '      label: "Theme",',
      '      labels: { light: "Light", dark: "Dark", system: "System" },',
      "    }),",
      '    createElement(Button, null, "Packed component"),',
      "  ),",
      ");",
      "",
      'createRoot(document.getElementById("root")!).render(application);',
      "",
    ].join("\n"),
  );
  await writeFile(
    join(consumerDirectory, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          strict: true,
          target: "ES2022",
          module: "ESNext",
          moduleResolution: "Bundler",
          noEmit: true,
          types: ["vite/client"],
        },
        include: ["src"],
      },
      null,
      2,
    ),
  );
  await writeFile(
    join(consumerDirectory, "vite.config.ts"),
    'import { defineConfig } from "vite";\n\nexport default defineConfig({});\n',
  );
}

function runCommand(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
  });

  if (result.status !== 0) {
    throw new Error(
      `${command} ${args.join(" ")} failed in ${cwd}:\n${result.stdout}\n${result.stderr}`,
    );
  }
}

async function getAvailablePort() {
  const server = createServer();

  await new Promise((resolveListen, rejectListen) => {
    server.once("error", rejectListen);
    server.listen(0, "127.0.0.1", resolveListen);
  });

  const port = server.address()?.port;

  await new Promise((resolveClose, rejectClose) => {
    server.close((error) => {
      if (error === undefined) {
        resolveClose();
      } else {
        rejectClose(error);
      }
    });
  });

  if (port === undefined) {
    throw new Error("Could not allocate a port for the isolated consumer.");
  }

  return port;
}

async function waitForServer(url, server, previewErrors) {
  let lastConnectionError;

  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(
        `Consumer preview server exited before becoming ready:\n${previewErrors.join("")}`,
      );
    }

    try {
      const response = await fetch(url);

      if (response.ok) {
        return;
      }
    } catch (error) {
      lastConnectionError = error;
    }

    await delay(250);
  }

  throw new Error(
    `Consumer preview server did not become ready. Last connection error: ${String(lastConnectionError)}\n${previewErrors.join("")}`,
  );
}

async function readThemeState(page) {
  return page.locator("html").evaluate((element) => ({
    background: getComputedStyle(element)
      .getPropertyValue("--nex-color-background")
      .trim(),
    mode: element.dataset["nexTheme"] ?? "",
  }));
}

try {
  process.exitCode = await verifyConsumer();
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
