import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/**
 * Serves the independently runnable component showcase.
 *
 * @returns The Vite configuration rooted at the showcase directory.
 */
export default defineConfig({
  root: fileURLToPath(new URL("./storybook", import.meta.url)),
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
