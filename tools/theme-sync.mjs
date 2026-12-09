// Copies the shared front-end into the WordPress theme: dist/ → theme/nobil-v2/assets/dist/,
// src/assets/{brand,email,icons,images,video} → theme/nobil-v2/assets/ (fonts are already bundled into dist/assets/).
// The copy is git-ignored; run `npm run theme` (build + this) after front-end changes and before a release.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'theme/nobil-v2/assets');
const copies = [['dist', 'dist'], ...['brand', 'email', 'icons', 'images', 'video'].map((dir) => [`src/assets/${dir}`, dir])];
const skip = (src) => !/(^|\/)(\.DS_Store|@eaDir)$/.test(src) && !src.endsWith('.map');

fs.rmSync(out, { recursive: true, force: true });
let files = 0;
let bytes = 0;
for (const [from, to] of copies) {
  fs.cpSync(path.join(root, from), path.join(out, to), { recursive: true, filter: skip });
}
for (const entry of fs.readdirSync(out, { recursive: true, withFileTypes: true })) {
  if (entry.isFile()) {
    files += 1;
    bytes += fs.statSync(path.join(entry.parentPath, entry.name)).size;
  }
}
console.log(`  theme/nobil-v2/assets: ${files} files, ${(bytes / 1048576).toFixed(1)} MB`);
