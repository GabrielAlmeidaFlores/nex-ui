/**
 * Returns source-comment and import rules for the independent Nex UI package.
 *
 * @remarks
 * Rules inspect parsed comment and import nodes rather than source substrings.
 *
 */
const nexUiRules = {
  "no-non-documentation-comments": {
    meta: {
      type: "problem",
      docs: {
        description:
          "Rejects source comments that are not JSDoc or TSDoc documentation.",
      },
      schema: [],
      messages: {
        comment:
          "Use a meaningful JSDoc/TSDoc documentation comment or remove this comment.",
      },
    },
    create(context) {
      return {
        Program() {
          const sourceCode = context.sourceCode;

          for (const comment of sourceCode.getAllComments()) {
            const isDocumentationComment =
              comment.type === "Block" && comment.value.startsWith("*");

            if (!isDocumentationComment) {
              context.report({
                loc: comment.loc,
                messageId: "comment",
              });
            }
          }
        },
      };
    },
  },
  "no-relative-imports": {
    meta: {
      type: "problem",
      docs: {
        description:
          "Requires package-local absolute aliases instead of relative imports.",
      },
      schema: [],
      messages: {
        import:
          "Use a package-local @/ alias instead of a relative source import.",
      },
    },
    create(context) {
      function reportRelativeSource(node) {
        const source = node.source;
        const isRelativeSource =
          source !== null &&
          source !== undefined &&
          typeof source.value === "string" &&
          source.value.startsWith(".");

        if (isRelativeSource) {
          context.report({
            node: source,
            messageId: "import",
          });
        }
      }

      return {
        ImportDeclaration: reportRelativeSource,
        ExportAllDeclaration: reportRelativeSource,
        ExportNamedDeclaration: reportRelativeSource,
      };
    },
  },
  "require-export-documentation": {
    meta: {
      type: "problem",
      docs: {
        description:
          "Requires documentation for public declarations and interface properties.",
      },
      schema: [],
      messages: {
        declaration:
          "Add meaningful English JSDoc/TSDoc documentation to this public declaration.",
        property: "Document every public interface property with JSDoc/TSDoc.",
      },
    },
    create(context) {
      const sourceCode = context.sourceCode;

      function hasDocumentation(node) {
        const precedingComments = sourceCode.getCommentsBefore(node);
        const nearestComment = precedingComments.at(-1);
        const isDocumentation =
          nearestComment?.type === "Block" &&
          nearestComment.value.startsWith("*");

        return isDocumentation;
      }

      function checkInterfaceProperties(declaration) {
        if (declaration.type !== "TSInterfaceDeclaration") {
          return;
        }

        for (const member of declaration.body.body) {
          const isProperty = member.type === "TSPropertySignature";
          const hasDocumentationForProperty =
            !isProperty || hasDocumentation(member);

          if (!hasDocumentationForProperty) {
            context.report({
              node: member,
              messageId: "property",
            });
          }
        }
      }

      function checkExportedDeclaration(exportNode, declaration) {
        if (declaration === null) {
          return;
        }

        if (!hasDocumentation(exportNode)) {
          context.report({
            node: exportNode,
            messageId: "declaration",
          });
        }

        checkInterfaceProperties(declaration);
      }

      return {
        ExportNamedDeclaration(node) {
          checkExportedDeclaration(node, node.declaration);
        },
        ExportDefaultDeclaration(node) {
          checkExportedDeclaration(node, node.declaration);
        },
      };
    },
  },
};

/**
 * ESLint plugin entry point for Nex UI's repository-specific rules.
 *
 * @remarks
 * Rules remain local to the package so it can be linted without NexSignVault.
 *
 */
const nexUiPlugin = {
  meta: {
    name: "@nex-ui/eslint-plugin",
    version: "0.1.0",
  },
  rules: nexUiRules,
};

export default nexUiPlugin;
