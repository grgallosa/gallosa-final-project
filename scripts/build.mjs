import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "dist");

// Only the generated directory is cleared; source files are never touched.
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const name of [
  "index.html",
  "404.html",
  "styles.css",
  "js",
  "robots.txt",
  "sitemap.xml",
  "_headers",
  ".nojekyll",
  "assets",
]) {
  await cp(path.join(root, name), path.join(output, name), {
    recursive: true,
  });
}

console.log(
  `Built static site in dist/ (${(await readdir(output)).length} entries).`
);
