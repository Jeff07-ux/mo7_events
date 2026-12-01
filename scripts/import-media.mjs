// Converts the Instagram 2026 covers in ../raw/2026 into web-ready WebP files.
// Usage: node scripts/import-media.mjs
// Output: public/media/2026/NN.webp (full) and NN-sm.webp (cards), plus src/data/media.json.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const RAW = path.resolve('../raw/2026');
const OUT = path.resolve('public/media/2026');
// Some reel covers are stored sideways; degrees to rotate them upright.
const ROTATE = { '01': -90, '02': -90, '04': 90, '09': -90, '12': 90, '20': 90 };

fs.mkdirSync(OUT, { recursive: true });
const manifest = JSON.parse(fs.readFileSync(path.join(RAW, 'mo7-2026-manifest.json'), 'utf8'));
const media = {};

for (const item of manifest) {
  const id = item.file.slice(9, 11);
  const src = path.join(RAW, item.file);
  const base = sharp(src).rotate(ROTATE[id] ?? 0);
  const full = path.join(OUT, `${id}.webp`);
  const sm = path.join(OUT, `${id}-sm.webp`);
  const info = await base.clone().webp({ quality: 80 }).toFile(full);
  await base.clone().resize({ width: 480, withoutEnlargement: true }).webp({ quality: 74 }).toFile(sm);
  media[id] = {
    src: `/media/2026/${id}.webp`,
    sm: `/media/2026/${id}-sm.webp`,
    width: info.width,
    height: info.height,
    type: item.type,
    instagram: `https://www.instagram.com${item.href.replace(/^\/mo7events/, '')}`,
    caption: item.caption.replace(/\s+/g, ' ').trim(),
  };
}

fs.writeFileSync(path.resolve('src/data/media.json'), JSON.stringify(media, null, 2));
console.log(`imported ${Object.keys(media).length} images`);
