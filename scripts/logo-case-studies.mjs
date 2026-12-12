#!/usr/bin/env node
/**
 * logo-case-studies.mjs: the pictures on the logo case studies added on
 * 10 Dec 2026 (Caleb: "Need the logo designs I've been apart of to show in
 * the portfolio logo section"):
 *   /CaseStudy/next-gen-water-systems-logo
 *   /CaseStudy/refine-auto
 *   /CaseStudy/tdazzzle-collective
 *   /CaseStudy/black-market-games
 *
 * Every picture is rendered here from the SVG files in each job's final
 * pack, the files the client was handed. Nothing is redrawn or retouched,
 * and no image model is involved anywhere.
 *
 *   node scripts/logo-case-studies.mjs --clients "<path>/Projects/Clients"
 *   node scripts/make-webp.mjs     (WebP copies and manifest entries for the PNGs)
 *
 * The client folders are never committed. On Caleb's PC they're under
 * Projects/Clients, and this reads the final packs there (PACK below).
 *
 * It writes, for each study:
 *   public/covers/<slug>.png
 *     the cover: the logo on transparent, for the brand-colour backdrop the
 *     case study gives it (coverGround, or the brand's dark colour)
 *   public/covers/<slug>-share.jpg
 *     the 1200 x 630 share card: the same logo on the same colour
 *   public/captures/<slug>/versions/NN-<layout>-<colourway>.png
 *     one plate for every version in the pack, each on white, or on the
 *     brand's own dark colour for the versions made for dark backgrounds
 *
 * Every file carries its origin in its EXIF ImageDescription.
 */
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const opt = (name) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : null; };
const CLIENTS = opt('--clients');
if (!CLIENTS) {
  console.error('Usage: node scripts/logo-case-studies.mjs --clients "<path to Projects/Clients>"');
  process.exit(1);
}

const TODAY = '10 December 2026';
const exif = (about) => ({ IFD0: { ImageDescription: about } });
const WHITE = '#FFFFFF';

/* Each job's final pack, and the colour its dark versions sit on. Every
   colour is one of the pack read-me's own codes. */
const PACK = {
  'next-gen-water-systems-logo': {
    name: 'Next Gen Water Systems',
    dir: 'NextGenWaterSystems-logo-pack/svg',
    dark: '#17191C', // charcoal (README.txt)
    cover: 'next-gen-full-white.svg',
    coverAbout: 'the full logo in white',
    versions: [
      ['full', 'charcoal', 'next-gen-full-charcoal.svg', WHITE],
      ['full', 'black', 'next-gen-full-black.svg', WHITE],
      ['full', 'white', 'next-gen-full-white.svg', 'dark'],
      ['compact', 'charcoal', 'next-gen-compact-charcoal.svg', WHITE],
      ['compact', 'black', 'next-gen-compact-black.svg', WHITE],
      ['compact', 'white', 'next-gen-compact-white.svg', 'dark'],
      ['embroidery', 'charcoal', 'next-gen-embroidery-charcoal.svg', WHITE],
      ['embroidery', 'black', 'next-gen-embroidery-black.svg', WHITE],
      ['embroidery', 'white', 'next-gen-embroidery-white.svg', 'dark'],
    ],
  },
  'refine-auto': {
    name: 'Refine Auto',
    dir: 'Refine Auto/finals/Refine Auto logo files',
    dark: '#323637', // charcoal (Read me - which file to use.txt)
    /* The cover sits on the brand's blue, so it carries the white version. */
    coverGround: '#00469D', // blue (Read me - which file to use.txt)
    cover: 'Full logo/White/refine-auto-full-white.svg',
    coverAbout: 'the full logo in white',
    versions: [
      ['full', 'metallic', 'Full logo/Metallic/refine-auto-full-metallic.svg', WHITE],
      ['full', 'flat-colour', 'Full logo/Flat colour/refine-auto-full-flat-colour.svg', WHITE],
      ['full', 'flat-colour-for-dark', 'Full logo/Flat colour for dark backgrounds/refine-auto-full-flat-colour-for-dark.svg', 'dark'],
      ['full', 'blue', 'Full logo/One colour blue/refine-auto-full-blue.svg', WHITE],
      ['full', 'charcoal', 'Full logo/One colour charcoal/refine-auto-full-charcoal.svg', WHITE],
      ['full', 'black', 'Full logo/One colour black/refine-auto-full-black.svg', WHITE],
      ['full', 'white', 'Full logo/White/refine-auto-full-white.svg', 'dark'],
      ['icon', 'metallic', 'Icon/Metallic/refine-auto-icon-metallic.svg', WHITE],
      ['icon', 'flat-colour', 'Icon/Flat colour/refine-auto-icon-flat-colour.svg', WHITE],
      ['icon', 'flat-colour-for-dark', 'Icon/Flat colour for dark backgrounds/refine-auto-icon-flat-colour-for-dark.svg', 'dark'],
      ['icon', 'blue', 'Icon/One colour blue/refine-auto-icon-blue.svg', WHITE],
      ['icon', 'charcoal', 'Icon/One colour charcoal/refine-auto-icon-charcoal.svg', WHITE],
      ['icon', 'black', 'Icon/One colour black/refine-auto-icon-black.svg', WHITE],
      ['icon', 'white', 'Icon/White/refine-auto-icon-white.svg', 'dark'],
      ['simplified', 'flat-colour', 'Simplified logo/Flat colour/refine-auto-simplified-flat-colour.svg', WHITE],
      ['simplified', 'flat-colour-for-dark', 'Simplified logo/Flat colour for dark backgrounds/refine-auto-simplified-flat-colour-for-dark.svg', 'dark'],
      ['simplified', 'blue', 'Simplified logo/One colour blue/refine-auto-simplified-blue.svg', WHITE],
      ['simplified', 'charcoal', 'Simplified logo/One colour charcoal/refine-auto-simplified-charcoal.svg', WHITE],
      ['simplified', 'black', 'Simplified logo/One colour black/refine-auto-simplified-black.svg', WHITE],
      ['simplified', 'white', 'Simplified logo/White/refine-auto-simplified-white.svg', 'dark'],
    ],
  },
  'tdazzzle-collective': {
    name: 'TDazzzle Collective',
    dir: 'TDazzzle Collective/finals/TDazzzle Collective logo files',
    dark: '#1B1918', // black (Read me - which file to use.txt)
    cover: 'logo/rgb/TDazzzle-Collective_logo_rose-gold_RGB.svg',
    coverAbout: 'the logo in rose gold',
    /* Blush is the palest colour in the pack, so its plates sit on the
       brand's black, as the black 45 mm label does. */
    versions: [
      ['logo', 'rose-gold', 'logo/rgb/TDazzzle-Collective_logo_rose-gold_RGB.svg', WHITE],
      ['logo', 'blush', 'logo/rgb/TDazzzle-Collective_logo_blush_RGB.svg', 'dark'],
      ['logo', 'nude', 'logo/rgb/TDazzzle-Collective_logo_nude_RGB.svg', WHITE],
      ['logo', 'black', 'logo/rgb/TDazzzle-Collective_logo_black_RGB.svg', WHITE],
      ['logo', 'white', 'logo/rgb/TDazzzle-Collective_logo_white_RGB.svg', 'dark'],
      ['logo', 'one-colour', 'logo/one-colour/TDazzzle-Collective_logo_one-colour_preview.svg', WHITE],
      ['monogram', 'rose-gold', 'monogram/rgb/TDazzzle-Collective_monogram_rose-gold_RGB.svg', WHITE],
      ['monogram', 'blush', 'monogram/rgb/TDazzzle-Collective_monogram_blush_RGB.svg', 'dark'],
      ['monogram', 'nude', 'monogram/rgb/TDazzzle-Collective_monogram_nude_RGB.svg', WHITE],
      ['monogram', 'black', 'monogram/rgb/TDazzzle-Collective_monogram_black_RGB.svg', WHITE],
      ['monogram', 'white', 'monogram/rgb/TDazzzle-Collective_monogram_white_RGB.svg', 'dark'],
      ['monogram', 'one-colour', 'monogram/one-colour/TDazzzle-Collective_monogram_one-colour_preview.svg', WHITE],
    ],
  },
  'black-market-games': {
    name: 'Black Market Games',
    dir: 'Black Market/finals/Black Market Games logo files (updated 4 Dec 2026)',
    dark: '#000000', // black (Read me - which file to use.txt); the colour files carry their own black
    cover: '1 SVG - website and editing in Affinity/black-market-games-full-logo-screen.svg',
    coverAbout: 'the full logo, screen finish',
    versions: [
      ['full', 'screen', '1 SVG - website and editing in Affinity/black-market-games-full-logo-screen.svg', 'dark'],
      ['full', 'print', '1 SVG - website and editing in Affinity/black-market-games-full-logo-print.svg', 'dark'],
      ['full', 'black', '5 Monochrome - one colour/Full logo/black-market-games-full-logo-one-colour-black.svg', WHITE],
      ['full', 'white', '5 Monochrome - one colour/Full logo/black-market-games-full-logo-one-colour-white.svg', 'dark'],
      ['mid-size', 'screen', '1 SVG - website and editing in Affinity/black-market-games-mid-size-logo-screen.svg', 'dark'],
      ['mid-size', 'print', '1 SVG - website and editing in Affinity/black-market-games-mid-size-logo-print.svg', 'dark'],
      ['mid-size', 'black', '5 Monochrome - one colour/Mid-size logo/black-market-games-mid-size-logo-one-colour-black.svg', WHITE],
      ['mid-size', 'white', '5 Monochrome - one colour/Mid-size logo/black-market-games-mid-size-logo-one-colour-white.svg', 'dark'],
      ['favicon', 'screen', '1 SVG - website and editing in Affinity/black-market-games-favicon-screen.svg', 'dark'],
      ['favicon', 'print', '1 SVG - website and editing in Affinity/black-market-games-favicon-print.svg', 'dark'],
      ['favicon', 'black', '5 Monochrome - one colour/Favicon/black-market-games-favicon-one-colour-black.svg', WHITE],
      ['favicon', 'white', '5 Monochrome - one colour/Favicon/black-market-games-favicon-one-colour-white.svg', 'dark'],
      ['simple-mark', 'black', '5 Monochrome - one colour/Simple mark/black-market-games-simple-mark-one-colour-black.svg', WHITE],
      ['simple-mark', 'white', '5 Monochrome - one colour/Simple mark/black-market-games-simple-mark-one-colour-white.svg', 'dark'],
    ],
  },
};

/* The root <svg> with its width and height set to `width` px and the height
   the viewBox gives, so librsvg draws the file at that size exactly. */
function sized(svg, width) {
  const tag = svg.match(/<svg\b[^>]*>/)[0];
  const vb = tag.match(/viewBox="([^"]+)"/)[1].trim().split(/[\s,]+/).map(Number);
  const height = (width * vb[3]) / vb[2];
  const next = tag
    .replace(/\swidth="[^"]*"/, '')
    .replace(/\sheight="[^"]*"/, '')
    .replace(/^<svg\b/, `<svg width="${width}" height="${height.toFixed(3)}"`);
  return { svg: svg.replace(tag, next), ratio: vb[2] / vb[3] };
}

async function ratioOf(file) {
  const tag = (await readFile(file, 'utf8')).match(/<svg\b[^>]*>/)[0];
  const vb = tag.match(/viewBox="([^"]+)"/)[1].trim().split(/[\s,]+/).map(Number);
  return vb[2] / vb[3];
}

/* The file, on transparent, `width` px wide. */
async function render(file, width) {
  const { svg } = sized(await readFile(file, 'utf8'), width);
  return sharp(Buffer.from(svg)).png().toBuffer({ resolveWithObject: true });
}

/* The widest the logo can be inside a w x h box. */
async function fitWidth(file, w, h) {
  const r = await ratioOf(file);
  return Math.round(Math.min(w, h * r));
}

const out = (...p) => path.join(PUBLIC, ...p);
const PLATE = { w: 1600, h: 1000 };
const SHARE = { w: 1200, h: 630 };

for (const [slug, job] of Object.entries(PACK)) {
  const dir = path.join(CLIENTS, job.dir);
  const from = (rel) => `Rendered by C4 Studios on ${TODAY} from ${job.name}'s final file ${path.basename(rel)}, with scripts/logo-case-studies.mjs. No image model involved.`;
  await mkdir(out('covers'), { recursive: true });
  await mkdir(out('captures', slug, 'versions'), { recursive: true });

  /* The cover: 1120 px on its longer side, with 40 px of clear space. */
  {
    const file = path.join(dir, job.cover);
    const r = await ratioOf(file);
    const { data, info } = await render(file, Math.round(r >= 1 ? 1120 : 1120 * r));
    await sharp(data)
      .extend({ top: 40, bottom: 40, left: 40, right: 40, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .withExif(exif(`${job.name}, ${job.coverAbout}, on transparent. ${from(job.cover)}`))
      .png({ compressionLevel: 9 })
      .toFile(out('covers', `${slug}.png`));
    console.log(slug, 'cover', `${info.width + 80}x${info.height + 80}`);
  }

  /* The share card: the cover logo inside 760 x 400 on the brand colour. */
  {
    const file = path.join(dir, job.cover);
    const { data, info } = await render(file, await fitWidth(file, 760, 400));
    const ground = job.coverGround || job.dark;
    await sharp({ create: { width: SHARE.w, height: SHARE.h, channels: 3, background: ground } })
      .composite([{ input: data, left: Math.round((SHARE.w - info.width) / 2), top: Math.round((SHARE.h - info.height) / 2) }])
      .withExif(exif(`Share card: ${job.name}, ${job.coverAbout}, on ${ground}. ${from(job.cover)}`))
      .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toFile(out('covers', `${slug}-share.jpg`));
    console.log(slug, 'share', `${SHARE.w}x${SHARE.h}`);
  }

  /* The plates: each version inside 65% of the plate's width and 56% of its
     height, the same box the Genesis plates use. */
  let n = 0;
  for (const [layout, colourway, rel, groundKey] of job.versions) {
    n += 1;
    const ground = groundKey === 'dark' ? job.dark : groundKey;
    const file = path.join(dir, rel);
    const { data, info } = await render(file, await fitWidth(file, PLATE.w * 0.65, PLATE.h * 0.56));
    const name = `${String(n).padStart(2, '0')}-${layout}-${colourway}.png`;
    await sharp({ create: { width: PLATE.w, height: PLATE.h, channels: 3, background: ground } })
      .composite([{ input: data, left: Math.round((PLATE.w - info.width) / 2), top: Math.round((PLATE.h - info.height) / 2) }])
      .withExif(exif(`${job.name}, ${layout}, ${colourway}, on ${ground}. ${from(rel)}`))
      .png({ compressionLevel: 9 })
      .toFile(out('captures', slug, 'versions', name));
    console.log(slug, name, `${info.width}x${info.height} on ${ground}`);
  }
}
