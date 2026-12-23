/**
 * Inspects actual source comments in supported project files.
 *
 * @param rootDirectory - Directory scanned recursively.
 * @returns Relative paths and line numbers for prohibited comments.
 */
export function inspectSourceComments(rootDirectory: string): Promise<string[]>;
