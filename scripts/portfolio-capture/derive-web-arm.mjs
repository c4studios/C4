/**
 * derive-web-arm.mjs — capture PNG  ->  plx-<key>.webp for the HeroFusion
 * parallax rows on /ServiceWeb.
 *
 * HeroFusion.jsx's header has always told you to "add one derive line in
 * scripts/portfolio-capture/derive-web-arm.mjs and run it" — but the script
 * did not exist, so the eighteen existing tiles were derived by hand and the
 * recipe lived nowhere. This is that script.
 *
 * House spec, matched to the tiles already shipping: 1200x750, top-anchored
 * crop (the hero is the point of the tile), WebP under ~72KB. Quality steps
 * down until it fits so a heavy photographic hero cannot bloat the page.
 *
 * Run:  node scripts/portfolio-capture/derive-web-arm.mjs
 *       node scripts/portfolio-capture/derive-web-arm.mjs aqua-safe-plumbing
 *       node scripts/portfolio-capture/derive-web-arm.mjs --from <dir> hvn-gym ds-racing-karts
 *
 * --from reads the sources from another folder laid out like public/captures
 * (<dir>/<site>/desktop/01-hero.png). Use it to refresh a tile from a fresh
 * capture of the live site without overwriting the case study's own
 * screenshot, whose caption describes the page as it was shot. On 15 Oct 2026
 * the HVN, DS Racing, Sharp, Aqua-Safe, Evidence Advisory and Groverz tiles
 * were refreshed this way from 1440x900 captures taken with installed Chrome,
 * cookie banners declined and floating widgets hidden. On 10 Dec 2026 the
 * Brady Electrical, Transform Fremantle, GoCC and People Power tiles were
 * refreshed the same way. Brady's and Fremantle's sites had changed since
 * their tiles were made. People Power's intro now shows its new logo. GoCC's
 * tile had been cut 1200x467 from a frame without the header, so the 5:4 card
 * blew up its middle.
 * The captures are kept in C4-Internal/ops/design-proof/2026-12-10/serviceweb-tiles/captures.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';

/** slug -> source capture. One line per portfolio entry that appears in the hero. */
export const DERIVE = {
  'ds-racing-karts': 'dsracingkarts-com-au/desktop/01-hero.png',
  'evidence-advisory': 'evidenceadvisory-com-au/desktop/01-hero.png',
  // Not 01-hero since the refurbish (28 Nov 2026): that first screen is two
  // yard photos of soil and grass and lands at 132KB at the q=60 floor. The
  // Why us frame fits at q=70 and shows Mark's trailer, the sign the site's
  // whole look is taken from.
  'tidy-gardens-australia': 'tidygardens-com-au/desktop/09-why-choose-us.png',
  'hvn-gym': 'thehvncrossfit-com/desktop/01-hero.png',
  'sharp-bricklaying': 'sharpbricklaying-com-au/desktop/01-hero.png',
  'groverz-tax': 'groverztax-com-au/desktop/01-hero.png',
  rocksstream: 'rocksstream/desktop/01-login.png',
  'jurassic-pt': 'jurassic-pt-vercel-app/desktop/01-hero.png',
  gocc: 'gocc-com-au/desktop/01-hero.png',
  'transform-fremantle': 'transformfreo-com/desktop/01-hero.png',
  'transform-hakea': 'transformhakea-com/desktop/01-hero.png',
  'people-power': 'peoplepower-app/desktop/01-intro.png',
  quotr: 'quotr-us/desktop/01-first-screen.png',
  returndesk: 'c4-saas-suite-vercel-app/desktop/01.png',
  'barrys-drink': 'barrys-drink-concept-vercel-app/desktop/01-hero.png',
  'wooster-core': 'wooster-core-vercel-app/desktop/01-lid.png',
  'jk-plumbing-solutions': 'jk-plumbing-tau-vercel-app/desktop/01-hero.png',
  iopa: 'iopa-apparel-vercel-app/desktop/01-hero.png',
  'aqua-safe-plumbing': 'aquasafeplumbing-com-au/desktop/01-hero.png',
  'brady-electrical': 'bradyelectrical-com-au/desktop/01-hero.png',
  'cia-solutions': 'ciasolutions-com-au/desktop/01-hero.png',
  c4site: 'c4site-com-au/desktop/01-home.png',
  'zaza-silks': 'zazasilks-site/desktop/01-hero.png',
  // concepts
  'sgr-prestige': 'sgr-prestige-concept-vercel-app/desktop/01-hero.png',
  eurochem: 'eurochem-concept-vercel-app/desktop/01-hero.png',
  // Not 01-hero: that frame is a full-bleed lawn photo, and grass is
  // high-frequency noise that WebP cannot compress. It lands at 142KB even
  // at the q=60 floor, against a 72KB budget every other tile meets. The
  // before/after frame is more representative anyway and fits at q=82.
  'cmc-lawns': 'cmc-lawns-concept-vercel-app/desktop/04-work.png',
  s1xteen: 's1xteen-concept-vercel-app/desktop/01-hero.png',
};

/** slug -> the import name used in HeroFusion.jsx (file is plx-<key>.webp). */
export const KEY = {
  'ds-racing-karts': 'dsr',
  'evidence-advisory': 'evidence',
  'tidy-gardens-australia': 'tidy',
  'hvn-gym': 'hvn',
  'sharp-bricklaying': 'sharp',
  'groverz-tax': 'groverz',
  rocksstream: 'rocks',
  'jurassic-pt': 'jurassic',
  gocc: 'gocc',
  'transform-fremantle': 'freo',
  'transform-hakea': 'hakea',
  'people-power': 'people',
  quotr: 'quotr',
  returndesk: 'returndesk',
  'barrys-drink': 'barrys',
  'wooster-core': 'wooster',
  'jk-plumbing-solutions': 'jk',
  iopa: 'iopa',
  'aqua-safe-plumbing': 'aquasafe',
  'brady-electrical': 'brady',
  'cia-solutions': 'cia',
  c4site: 'c4site',
  'zaza-silks': 'zaza',
  'sgr-prestige': 'sgr',
  eurochem: 'eurochem',
  'cmc-lawns': 'cmc',
  s1xteen: 's1xteen',
};

const args = process.argv.slice(2);
const fromAt = args.indexOf('--from');
const FROM = fromAt >= 0 ? args.splice(fromAt, 2)[1] : null;
const CAPTURES = path.resolve(FROM || 'public/captures');
const OUT = path.resolve('src/components/web-arm/assets');
const W = 1200;
const H = 750;
const MAX_KB = 72;

const PY = `
import sys, os
from PIL import Image
src, out, W, H, MAX_KB = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
im = Image.open(src).convert('RGB')
scale = W / im.width
im = im.resize((W, max(H, round(im.height * scale))), Image.LANCZOS).crop((0, 0, W, H))
q = 82
while q >= 60:
    im.save(out, 'WEBP', quality=q, method=6)
    if os.path.getsize(out) / 1024 <= MAX_KB: break
    q -= 6
print(round(os.path.getsize(out) / 1024), q)
`;

const only = args.length ? new Set(args) : null;
mkdirSync(OUT, { recursive: true });

let made = 0;
let skipped = 0;
for (const [slug, rel] of Object.entries(DERIVE)) {
  if (only && !only.has(slug)) continue;
  const src = path.join(CAPTURES, rel);
  const out = path.join(OUT, `plx-${KEY[slug]}.webp`);
  if (!existsSync(src)) {
    console.warn(`  !! ${slug}: source missing -> ${rel}`);
    skipped++;
    continue;
  }
  // Skip anything already current, so a full run is cheap and idempotent.
  if (!only && existsSync(out) && statSync(out).mtimeMs > statSync(src).mtimeMs) {
    skipped++;
    continue;
  }
  const res = execFileSync('python', ['-c', PY, src, out, String(W), String(H), String(MAX_KB)], {
    encoding: 'utf8',
  }).trim().split(/\s+/);
  console.log(`  ok plx-${KEY[slug]}.webp  ${res[0]}KB  q=${res[1]}  <- ${rel}`);
  made++;
}
console.log(`\nDerived ${made}, up to date ${skipped}.`);
