/** Escapes a string so it matches itself inside a RegExp. */
export const escapeRegExp = (value: string) =>
   value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
