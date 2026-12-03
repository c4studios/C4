#!/usr/bin/env node
/**
 * Draw the two icons that sit beside public/favicon.png:
 *
 *   public/apple-touch-icon.png  180 x 180, the 4 on the light page ground
 *     (#F7F5F2). iOS fills a transparent icon with black and rounds the
 *     corners, so this one is opaque and the 4 keeps 16% clear on each side.
 *   public/favicon.ico           16, 32 and 48 px PNGs in one .ico, for
 *     browsers and crawlers that ask for /favicon.ico without reading the
 *     page's <link rel="icon">. Transparent, edge to edge, like favicon.png.
 *
 * Same shapes and colours as scripts/draw-favicon.mjs (geometry.js,
 * red #A30000, green #22632F), so neither icon can drift from the logo.
 *
 * usage: node scripts/draw-touch-icons.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const RED = '#A30000';
const GREEN = '#22632F';
const GROUND = '#F7F5F2';

const geo = fs.readFileSync(path.resolve('src/components/logo-design/geometry.js'), 'utf8');
const grab = (key) => {
  const m = geo.match(new RegExp(`${key}: '([^']+)'`));
  if (!m) throw new Error(`${key} not found in geometry.js`);
  return m[1].trim().split(/\s+/).map(Number);
};
const body = grab('fourBody');
const arm = grab('fourArm');
const all = [...body, ...arm];
const xs = all.filter((_, i) => i % 2 === 0);
const ys = all.filter((_, i) => i % 2 === 1);
const box = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };

function svg(size, margin, ground) {
  const s = (size * (1 - 2 * margin)) / Math.max(box.w, box.h);
  const ox = (size - box.w * s) / 2 - box.x * s;
  const oy = (size - box.h * s) / 2 - box.y * s;
  const pts = (n) => {
    const out = [];
    for (let i = 0; i < n.length; i += 2) out.push(`${(n[i] * s + ox).toFixed(3)},${(n[i + 1] * s + oy).toFixed(3)}`);
    return out.join(' ');
  };
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
${ground ? `<rect width="${size}" height="${size}" fill="${ground}"/>` : ''}
<polygon fill="${RED}" points="${pts(body)}"/>
<polygon fill="${GREEN}" points="${pts(arm)}"/>
</svg>`);
}

const touch = path.resolve('public/apple-touch-icon.png');
await sharp(svg(180, 0.16, GROUND)).flatten({ background: GROUND }).png({ compressionLevel: 9 }).toFile(touch);

// An .ico is a 6-byte header, a 16-byte entry per image, then the images.
// Each image here is a whole PNG file, which every current browser reads.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((n) => sharp(svg(n * 8, 0.015)).resize(n, n).png({ compressionLevel: 9 }).toBuffer()));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = sizes.map((n, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(n, 0);
  e.writeUInt8(n, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  return e;
});
const ico = path.resolve('public/favicon.ico');
fs.writeFileSync(ico, Buffer.concat([header, ...entries, ...pngs]));
console.log(`apple-touch-icon.png 180x180, favicon.ico ${sizes.join('/')} (${fs.statSync(ico).size} bytes)`);
