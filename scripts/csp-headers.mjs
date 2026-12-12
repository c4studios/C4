#!/usr/bin/env node
/**
 * csp-headers.mjs — writes the site's Content-Security-Policy into dist/_headers.
 *
 * Runs after prerender.mjs (the "build" npm script). index.html carries three
 * inline scripts that must run before first paint (the theme, the boot mode
 * and the header mark). Rather than allow every inline script, the policy
 * names each one by its SHA-256 hash. The hashes are taken here from the
 * built pages themselves, so an edit to one of those scripts can't leave the
 * live policy blocking it (site_issues 395).
 *
 * What the policy allows, and why:
 *   - the site's own files, fonts, images, media, API functions and pages
 *   - Cloudflare Web Analytics, which Cloudflare injects into every page
 *     (static.cloudflareinsights.com script, cloudflareinsights.com beacon)
 *   - Cloudflare Turnstile, the forms' bot check, once its site key is set
 *     (challenges.cloudflare.com script and frame)
 *   - the Lead Engine's unsubscribe function on /OptOut and /Unsubscribed
 *   - any https page in a frame: case studies show each client's live site
 *     in a phone frame (src/components/portfolio/DeviceScroll.jsx)
 *   - inline styles, which React and the prerendered markup use throughout
 * Nothing may frame this site, matching X-Frame-Options: DENY.
 *
 * Fails the build if the header grows past Cloudflare's 2,000-character limit
 * for one _headers value, or if _headers has no "/*" rule to add it to.
 *
 * Usage:  node scripts/csp-headers.mjs
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, '..', 'dist');
const HEADERS_FILE = path.join(DIST, '_headers');
const LIMIT = 2000; // Cloudflare Pages: one header in _headers, at most 2,000 characters.

// Script types a browser runs, and so the ones script-src governs. JSON-LD and
// the prerender record (application/json) are data and need no hash.
const RUNNABLE = /^(|text\/javascript|application\/javascript|module|importmap|speculationrules)$/i;

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function inlineScriptHashes(html) {
  const hashes = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[1];
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]*)/i) || [])[1] || '';
    if (!RUNNABLE.test(type.trim())) continue;
    // The browser hashes the script's text after the HTML parser has turned
    // CRLF and lone CR into LF, so do the same here (a Windows checkout may
    // build with CRLF line endings).
    const text = m[2].replace(/\r\n?/g, '\n');
    hashes.push(`'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`);
  }
  return hashes;
}

async function main() {
  const files = await htmlFiles(DIST);
  const hashes = new Set();
  for (const file of files) for (const h of inlineScriptHashes(await readFile(file, 'utf-8'))) hashes.add(h);

  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].sort().join(' ')} https://static.cloudflareinsights.com https://challenges.cloudflare.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "media-src 'self' blob:",
    "connect-src 'self' https://cloudflareinsights.com https://challenges.cloudflare.com https://hauwhplevypinplfbbgh.supabase.co",
    "frame-src 'self' https:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ');

  if (policy.length > LIMIT) {
    throw new Error(`Content-Security-Policy is ${policy.length} characters, over Cloudflare's ${LIMIT}. Inline scripts hashed: ${hashes.size}.`);
  }

  const headers = await readFile(HEADERS_FILE, 'utf-8');
  const lines = headers.split(/\r?\n/);
  const at = lines.findIndex((l) => l.trim() === '/*');
  if (at === -1) throw new Error('dist/_headers has no "/*" rule to add the Content-Security-Policy to.');
  if (lines.some((l) => /^\s+Content-Security-Policy:/i.test(l))) {
    throw new Error('dist/_headers already sets a Content-Security-Policy; remove it from public/_headers, this script writes it.');
  }
  lines.splice(at + 1, 0, `  Content-Security-Policy: ${policy}`);
  await writeFile(HEADERS_FILE, lines.join('\n'), 'utf-8');
  console.log(`🔒 Content-Security-Policy written to dist/_headers: ${hashes.size} inline script hash(es) from ${files.length} pages, ${policy.length} characters.`);
}

main().catch((e) => {
  console.error(`❌ csp-headers: ${e.message}`);
  process.exit(1);
});
