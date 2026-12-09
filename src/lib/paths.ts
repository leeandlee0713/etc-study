/** Resolve bundled public files on both a domain root and a GitHub Pages subpath. */
export function publicAsset(path: string): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path;
  return `${import.meta.env?.BASE_URL ?? './'}${path.replace(/^\//, '')}`;
}
