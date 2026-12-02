// Compresses the 2026 Facebook videos in ../raw/2026/videos for the web.
// Usage: node scripts/encode-videos.mjs
// Output per video id: public/media/video/<id>.mp4 (H.264 + AAC, faststart) and <id>.jpg poster.
// Hero loop: public/media/video/hero.mp4 (muted, short, small).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const RAW = path.resolve('../raw/2026/videos');
const OUT = path.resolve('public/media/video');
fs.mkdirSync(OUT, { recursive: true });

// Hero loop source and window (seconds). Some reels hold landscape footage rotated
// inside a vertical frame; `rotate` turns it upright (ffmpeg transpose: 1 = 90° cw, 2 = 90° ccw).
// `crop` removes the black letterbox bars baked into the source (applied before rotation,
// so in the raw portrait frame the bars sit left and right; found with ffmpeg cropdetect).
const HERO = { id: '1716178140011233', start: 20, length: 12, crop: 'crop=916:1920:82:0' };
const ROTATE = JSON.parse(fs.readFileSync(path.resolve('scripts/video-rotate.json'), 'utf8'));

const ff = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
const vf = (id, extra) => [ROTATE[id] ? `transpose=${ROTATE[id]}` : null, extra].filter(Boolean).join(',');

const files = fs.readdirSync(RAW).filter((f) => f.endsWith('.mp4'));
const out = {};
for (const f of files) {
  const id = f.replace(/^\d{8}-/, '').replace(/\.mp4$/, '');
  const src = path.join(RAW, f);
  const mp4 = path.join(OUT, `${id}.mp4`);
  const jpg = path.join(OUT, `${id}.jpg`);
  if (!fs.existsSync(mp4)) {
    ff(['-i', src, '-vf', vf(id, "scale='if(gt(iw,ih),1280,720)':-2"), '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', mp4]);
  }
  if (!fs.existsSync(jpg)) {
    // Poster from about 30% into the film (early frames are often black or titles).
    const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]).toString());
    ff(['-ss', String(Math.max(1.5, dur * 0.3).toFixed(1)), '-i', src, '-frames:v', '1', '-vf', vf(id, "scale='if(gt(iw,ih),1280,720)':-2"), '-q:v', '4', jpg]);
  }
  const probe = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', mp4]).toString();
  const p = JSON.parse(probe);
  out[id] = {
    src: `/media/video/${id}.mp4`,
    poster: `/media/video/${id}.jpg`,
    width: p.streams[0].width,
    height: p.streams[0].height,
    duration: Math.round(Number(p.format.duration)),
    date: f.slice(0, 8),
    facebook: `https://www.facebook.com/reel/${id}`,
  };
}

const heroSrc = files.find((f) => f.includes(HERO.id));
if (heroSrc) {
  ff(['-ss', String(HERO.start), '-t', String(HERO.length), '-i', path.join(RAW, heroSrc), '-an', '-vf', [HERO.crop, vf(HERO.id, "scale='if(gt(iw,ih),1280,720)':-2")].filter(Boolean).join(','), '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(OUT, 'hero.mp4')]);
}

// Short silent preview loops for homepage reel cards: 6 s from ~30% in, 360p, ~200 KB each.
const PREVIEW = path.join(OUT, 'preview');
fs.mkdirSync(PREVIEW, { recursive: true });
for (const f of files) {
  const id = f.replace(/^\d{8}-/, '').replace(/\.mp4$/, '');
  const dst = path.join(PREVIEW, `${id}.mp4`);
  if (fs.existsSync(dst)) continue;
  const src = path.join(RAW, f);
  const dur = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]).toString());
  ff(['-ss', (dur * 0.3).toFixed(1), '-t', '6', '-i', src, '-an', '-vf', vf(id, "scale='if(gt(iw,ih),640,360)':-2,fps=24"), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '30', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst]);
}

fs.writeFileSync(path.resolve('src/data/videos.json'), JSON.stringify(out, null, 2));
console.log(`encoded ${Object.keys(out).length} videos`);
