import { RuleTester } from "eslint";
import tsParser from "@typescript-eslint/parser";
import { describe, it } from "vitest";

import nexUiPlugin from "./eslint-plugin-nex-ui.js";

describe("Nex UI public documentation rule", () => {
  it("accepts documented public declarations and interface properties", () => {
    const tester = new RuleTester({
      languageOptions: {
        parser: tsParser,
      },
    });

    tester.run(
      "require-export-documentation",
      nexUiPlugin.rules["require-export-documentation"],
      {
        valid: [
          {
            code: `
              /** Public action. */
              export function run(): void {}
              /** Public contract. */
              export interface Props {
                /** Accessible name. */
                label: string;
              }
            `,
          },
        ],
        invalid: [],
      },
    );
  });

  it("rejects undocumented public declarations and properties", () => {
    const tester = new RuleTester({
      languageOptions: {
        parser: tsParser,
      },
    });

    tester.run(
      "require-export-documentation",
      nexUiPlugin.rules["require-export-documentation"],
      {
        valid: [],
        invalid: [
          {
            code: "export function run(): void {}",
            errors: [{ messageId: "declaration" }],
          },
          {
            code: `
              /** Public contract. */
              export interface Props {
                label: string;
              }
            `,
            errors: [{ messageId: "property" }],
          },
        ],
      },
    );
  });
});
