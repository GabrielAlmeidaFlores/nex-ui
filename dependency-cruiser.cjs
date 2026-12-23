/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "no-circular-dependencies",
      severity: "error",
      from: {},
      to: {
        circular: true,
      },
    },
    {
      name: "no-unresolved-dependencies",
      severity: "error",
      from: {},
      to: {
        couldNotResolve: true,
      },
    },
    {
      name: "no-nexsignvault-dependencies",
      severity: "error",
      from: {
        path: "^src/",
      },
      to: {
        path: "(?:@nexsignvault/|NexSignVault)",
      },
    },
    {
      name: "lucide-only-in-icon-adapter",
      severity: "error",
      from: {
        pathNot: "^src/adapters/icon-adapter[.]tsx$",
      },
      to: {
        path: "node_modules/lucide-react/",
      },
    },
  ],
  options: {
    doNotFollow: {
      path: "node_modules",
    },
    exclude: {
      path: "(^|/)(?:dist|coverage)/",
    },
    tsConfig: {
      fileName: "tsconfig.json",
    },
    enhancedResolveOptions: {
      conditionNames: ["import", "require", "node", "default", "types"],
      extensions: [".ts", ".tsx", ".mjs", ".js", ".d.ts", ".json", ".css"],
      exportsFields: ["exports"],
    },
  },
};
