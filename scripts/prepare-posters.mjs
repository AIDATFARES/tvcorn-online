/** Posters for the marquee strip (run: node scripts/prepare-posters.mjs). Sources: D:/iptv img/filem, 300x450 WebP q90 (2x of the 150x225 display size). */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = 'D:/iptv img/filem';
const files = fs.readdirSync(dir).filter((f) => !/[^\x00-\x7f]/.test(f));
const pick = [...Array(23).keys(), 24];
fs.mkdirSync(path.join(root, 'public/images/posters'), { recursive: true });
let n = 1;
for (const i of pick) {
  await sharp(path.join(dir, files[i])).resize(300, 450, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 90 })
    .toFile(path.join(root, 'public/images/posters', `tc-poster-${String(n++).padStart(2, '0')}.webp`));
}
console.log('posters', n - 1);
