import "@testing-library/jest-dom/vitest";

import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-nex-theme");
  document.documentElement.removeAttribute("data-nex-density");
  document.documentElement.removeAttribute("style");
});
