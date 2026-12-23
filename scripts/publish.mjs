// Copies the static export in out/ to the repository root, which GitHub Pages serves.
// First removes what the last publish put there, so deleted pages do not linger.
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const LIST = ".published.json";
const KEEP = new Set(["src", "public", "scripts", "docs", "node_modules", "package.json", "package-lock.json", "README.md", "out"]);
const old = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) : [];
for (const name of old) if (!KEEP.has(name) && !name.startsWith(".git")) rmSync(name, { recursive: true, force: true });
const names = readdirSync("out").filter((n) => n !== ".DS_Store");
for (const name of names) {
  if (KEEP.has(name)) throw new Error(`out/${name} would overwrite source files`);
  rmSync(name, { recursive: true, force: true });
  cpSync(`out/${name}`, name, { recursive: true });
}
writeFileSync(".nojekyll", "");
writeFileSync(LIST, JSON.stringify(names, null, 1) + "\n");
console.log(`Published ${names.length} entries to the repository root.`);
