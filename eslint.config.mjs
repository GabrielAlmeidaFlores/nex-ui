import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

import nexUiPlugin from "./scripts/eslint-plugin-nex-ui.js";

/**
 * Enforces source comment, import-boundary, and TypeScript quality policies.
 *
 * @remarks
 * Flat configuration disables inline overrides and keeps warnings fatal.
 *
 * @returns The repository ESLint configuration.
 */
export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/coverage/**",
      "**/playwright-report/**",
      "**/test-results/**",
      "**/storybook-static/**",
    ],
  },
  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{cjs,js,mjs,ts,tsx}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "nex-ui": nexUiPlugin,
    },
    rules: {
      "nex-ui/no-non-documentation-comments": "error",
      "no-constant-binary-expression": "error",
      "no-nested-ternary": "error",
    },
  },
  {
    files: ["src/**/*.{ts,tsx}", "tests/**/*.{ts,tsx}"],
    rules: {
      "nex-ui/no-relative-imports": "error",
      "nex-ui/require-export-documentation": "error",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@nexsignvault/*"],
              message: "Nex UI must not depend on NexSignVault packages.",
            },
            {
              group: ["lucide-react"],
              message:
                "Use the Nex UI Icon interface; only the icon adapter imports Lucide.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/adapters/icon-adapter.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@nexsignvault/*"],
              message: "Nex UI must not depend on NexSignVault packages.",
            },
          ],
        },
      ],
    },
  },
);
