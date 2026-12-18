import fs from "node:fs";
import path from "node:path";

const assetsFile = fs.readFileSync(
  path.join(process.cwd(), "src/data/assets.ts"),
  "utf8"
);

const matches = [...assetsFile.matchAll(/["'](\/images\/[^"']+)["']/g)].map(
  (m) => m[1]
);

const unique = [...new Set(matches)];
let missing = 0;

for (const rel of unique) {
  const full = path.join(process.cwd(), "public", rel);
  if (!fs.existsSync(full)) {
    console.error("MISSING ASSET:", rel);
    missing++;
  }
}

console.log(`Validated ${unique.length} unique asset paths. Missing: ${missing}`);
if (missing > 0) process.exit(1);
