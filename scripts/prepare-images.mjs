/**
 * Prepares every photo for TVCorn (run: node scripts/prepare-images.mjs).
 * Player captures (D:/iptv img/tv): top 58px (app title bar) cropped, upscaled to 1920px wide (lanczos3 + light sharpen), WebP q92.
 * Pixel sizes of the player images go to src/data/screen-sizes.json for next/image.
 * Hero = public/images/sections/tc-hero-friends.webp: Pexels photo 33962552 (free licence), mirrored,
 * https://www.pexels.com/photo/group-of-friends-watching-sports-enthusiastically-33962552/ ; resize 2560 wide, lanczos3, sharpen 0.6, WebP q90.
 */
import sharp from 'sharp';
import fs from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, 'public', 'images', ...p);
const DIR = 'D:/iptv img/tv';
const list = fs.readdirSync(DIR);
for (const d of ['player', 'sections', 'blog']) await mkdir(out(d), { recursive: true });

const screens = {
  'tc-series-wall': 0, 'tc-anime-shelf': 1, 'tc-disney-shelf': 2, 'tc-college-football': 3, 'tc-nba-package': 4,
  'tc-mlb-package': 5, 'tc-news-aerial': 7, 'tc-sports-vip': 8, 'tc-f1-interview': 9, 'tc-uefa-replay': 10,
  'tc-champions-replay': 11, 'tc-hbo-originals': 12, 'tc-nhl-night': 15,
};
const sizes = {};
for (const [name, idx] of Object.entries(screens)) {
  const src = `${DIR}/${list[idx]}`;
  const meta = await sharp(src).metadata();
  const cropped = await sharp(src).extract({ left: 0, top: 58, width: meta.width, height: meta.height - 58 }).toBuffer();
  const info = await sharp(cropped).resize({ width: 1920, kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 92 }).toFile(out('player', `${name}.webp`));
  sizes[name] = [info.width, info.height];
}
await writeFile(path.join(root, 'src', 'data', 'screen-sizes.json'), `${JSON.stringify(sizes, null, 2)}\n`);

await sharp('D:/iptv img/streaming-video-services-man-using-remote-control-change-channels-tv-closeup-2048x1392.jpg')
  .resize(1400, 952, { fit: 'cover', kernel: 'lanczos3' }).sharpen({ sigma: 0.5 }).webp({ quality: 92 }).toFile(out('sections', 'tc-remote-wall.webp'));
console.log('done');
