import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { describe, expect, it } from "vitest";

import { inspectSourceComments } from "@scripts/check-source-comments.mjs";

describe("independent source comment scanner", () => {
  it("distinguishes actual comments from strings and JSDoc", async () => {
    const temporaryDirectory = await mkdtemp(
      join(tmpdir(), "nex-ui-comments-"),
    );

    try {
      await writeFile(
        join(temporaryDirectory, "clean.mjs"),
        `const example = "// not a source comment";\n/** Documented API. */\nexport function run() { return example; }\n`,
      );
      await writeFile(
        join(temporaryDirectory, "style.css"),
        `.example::before { content: "/* literal text */"; }\n`,
      );

      await expect(inspectSourceComments(temporaryDirectory)).resolves.toEqual(
        [],
      );
    } finally {
      await rm(temporaryDirectory, { force: true, recursive: true });
    }
  });

  it("detects source, CSS, HTML, and TypeScript suppression comments", async () => {
    const temporaryDirectory = await mkdtemp(
      join(tmpdir(), "nex-ui-comments-"),
    );

    try {
      await writeFile(join(temporaryDirectory, "source.ts"), "// standalone\n");
      await writeFile(
        join(temporaryDirectory, "style.css"),
        "/* style note */",
      );
      await writeFile(join(temporaryDirectory, "page.html"), "<!-- note -->");
      await writeFile(
        join(temporaryDirectory, "suppression.ts"),
        "/** @ts-ignore */\nexport const value = 1;\n",
      );

      const findings = await inspectSourceComments(temporaryDirectory);

      expect(findings).toHaveLength(4);
      expect(
        findings.some((finding) => finding.includes("suppression.ts:1")),
      ).toBe(true);
      expect(findings.some((finding) => finding.includes("page.html:1"))).toBe(
        true,
      );
    } finally {
      await rm(temporaryDirectory, { force: true, recursive: true });
    }
  });

  it("distinguishes shell comments from multiline quoted text", async () => {
    const temporaryDirectory = await mkdtemp(
      join(tmpdir(), "nex-ui-comments-"),
    );

    try {
      await writeFile(
        join(temporaryDirectory, "script.sh"),
        `#!/usr/bin/env sh\necho "quoted text\n# this is string content\n"\n# actual source comment\n`,
      );

      await expect(inspectSourceComments(temporaryDirectory)).resolves.toEqual([
        "script.sh:5 contains a prohibited source comment or suppression directive.",
      ]);
    } finally {
      await rm(temporaryDirectory, { force: true, recursive: true });
    }
  });
});
