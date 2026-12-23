import { createRoot } from "react-dom/client";

import { applyInitialTheme } from "@/providers/theme-provider.js";
import "@/showcase/showcase.css";
import "@/styles.css";
import { Showcase } from "@/showcase/showcase.js";

/**
 * Resolves the initial visual theme and mounts the component gallery.
 *
 * @throws {Error} When the gallery root element is absent.
 */
function bootstrapShowcase(): void {
  applyInitialTheme({ defaultMode: "light" });
  const rootElement = document.getElementById("root");

  if (rootElement === null) {
    throw new Error("The Nex UI showcase root element is missing.");
  }

  createRoot(rootElement).render(<Showcase />);
}

bootstrapShowcase();
