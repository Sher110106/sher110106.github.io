/** Turn straight quotes into typographic ones, so site.json can stay plain text. */
export function curl(s: string): string {
  return s
    .replace(/(^|[\s(])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/(^|[\s(])'/g, "$1‘")
    .replace(/'/g, "’");
}
