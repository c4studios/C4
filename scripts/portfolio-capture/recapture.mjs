#!/usr/bin/env node
/**
 * Robust route-based recapture.
 *
 * Unlike the older coordinate-crop scripts, this captures clean FULL-VIEWPORT
 * frames after navigating to a real route and (optionally) scrolling a named
 * section to the top via text anchor. Route-per-shot guarantees distinct pages;
 * full-viewport guarantees no empty/clamped crops.
 *
 * Usage: node recapture.mjs <slug>
 * Configs live in ./recapture.config.mjs
 *
 * Two optional settings per site (30 Oct 2026):
 *   channel: 'chrome'  shoots with installed Chrome instead of Playwright's
 *                      Chromium, for sites whose film or WebGL needs it.
 *   block: [RegExp]    requests to abort, such as the site's own analytics, so
 *                      a capture run isn't counted as visits to a client's site.
 *   session: { k: v }  sessionStorage to seed before the site's scripts run,
 *                      like `storage` (4 Dec 2026, for Neu's age gate).
 *
 * And one more (28 Nov 2026):
 *   cover: { file, width, height, route? }
 *                      also shoots that route's first screen (default '/') at
 *                      width x height into public/covers/<file>, by the same
 *                      rules as the desktop frames. The case study's cover is
 *                      its portfolio card, its hero and its share image.
 *
 * And (5 Dec 2026):
 *   reducedMotion: true
 *                      loads every page asking for reduced motion, so a site
 *                      whose loader, slideshow and scroll reveals all hold
 *                      still under it is shot at rest (Sharp Bricklaying).
 *                      Each fresh load asks again, so a target's action can
 *                      turn motion back on with page.emulateMedia and reload
 *                      to shoot the motion itself.
 *
 * And (7 Dec 2026):
 *   getOnly: true      refuses every request that isn't a GET or a HEAD, from
 *                      the page and from every frame in it, and blocks service
 *                      workers so none can go round the refusal. Since 9 Dec
 *                      2026 it also closes every WebSocket. For a live
 *                      form or price guide that emails its owner (Tidy
 *                      Gardens' Quotr guide, and quotr.us itself): a form
 *                      that posts can't be sent, whatever a target's action
 *                      presses. A GET still goes through with whatever is in
 *                      its address, so a form that submits by GET isn't
 *                      covered. The run ends by listing what it refused.
 *
 * And one flag (5 Dec 2026):
 *   --only id,id[,cover]
 *                      shoots only the frames with those ids (on whichever
 *                      device has them), and the cover only if 'cover' is in
 *                      the list. Every other frame and its manifest entry stay
 *                      as they were. For a change that touched a few screens,
 *                      such as Tidy Gardens' prices on 4 Dec 2026.
 *
 * And (9 Dec 2026):
 *   cover: { ..., action }
 *                      runs before the cover is shot, as a target's action does
 *                      before its frame. Evidence Advisory's 3D phone arrives
 *                      in pieces and goes back together as the page is
 *                      scrolled, so the run to the foot of the page leaves it
 *                      whole. Its cover reloads the page and waits instead.
 */
import path from 'node:path';
import fs from 'node:fs/promises';
import { chromium } from 'playwright';
import { CONFIGS } from './recapture.config.mjs';

const slug = process.argv[2];
if (!slug || !CONFIGS[slug]) {
  console.error(`Usage: node recapture.mjs <slug>\nKnown slugs: ${Object.keys(CONFIGS).join(', ')}`);
  process.exit(1);
}

const cfg = CONFIGS[slug];
const OUT_ROOT = path.resolve('public', 'captures', cfg.outSlug || slug);
const onlyAt = process.argv.indexOf('--only');
const ONLY = onlyAt > 0 && process.argv[onlyAt + 1] ? new Set(process.argv[onlyAt + 1].split(',')) : null;

async function ensureDir(dir) { await fs.mkdir(dir, { recursive: true }); }

async function validatePng(filePath) {
  const buf = await fs.readFile(filePath);
  if (buf.length < 24 || buf[0] !== 0x89 || buf[1] !== 0x50) throw new Error(`Invalid PNG: ${filePath}`);
  return { size: buf.length, width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function preConsent(context) {
  return context.addInitScript(() => {
    const keys = ['cookie-consent','cookieConsent','cookie_consent','cookies-accepted','ga-consent','analytics-consent','dsr-cookie-consent'];
    keys.forEach(k => { try { localStorage.setItem(k, 'accepted'); localStorage.setItem(k, 'true'); } catch (_) {} });
  });
}

async function dismissOverlays(page) {
  // Click common accept buttons so React updates its own state. A long button
  // is page content, not a consent bar: on 5 Dec 2026 a C4Site guide step that
  // reads "...then select Accept" was a button, and clicking it scrolled away.
  for (const label of ['ACCEPT', 'Accept', 'Accept all', 'Got it', 'I Agree', 'Agree']) {
    try {
      const btn = page.locator('button', { hasText: label }).first();
      if (await btn.isVisible({ timeout: 300 }).catch(() => false)) {
        const text = ((await btn.innerText().catch(() => '')) || '').trim();
        if (text.length > 40) continue;
        await btn.click({ timeout: 1000 }).catch(() => {});
        await page.waitForTimeout(400);
        break;
      }
    } catch (_) {}
  }
  // Force-hide any lingering fixed cookie/consent bars
  await page.evaluate(() => {
    document.querySelectorAll('*').forEach((el) => {
      try {
        const s = getComputedStyle(el);
        if (s.position === 'fixed' || s.position === 'sticky') {
          const t = (el.textContent || '').toLowerCase();
          if (t.includes('cookie') || t.includes('privacy policy') || t.includes('we use cookies')) {
            el.style.setProperty('display', 'none', 'important');
          }
        }
      } catch (_) {}
    });
  });
}

async function freezeMotion(page) {
  await page.addStyleTag({ content: `*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition-duration:0s!important;transition-delay:0s!important;scroll-behavior:auto!important}` }).catch(() => {});
}

async function preScroll(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  const vh = await page.evaluate(() => innerHeight);
  for (let y = 0; y <= h; y += Math.floor(vh * 0.7)) {
    await page.evaluate((sy) => scrollTo(0, sy), y);
    await page.waitForTimeout(180);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(400);
}

async function anchorScroll(page, text) {
  return page.evaluate((needle) => {
    const lc = needle.toLowerCase();
    const els = [...document.querySelectorAll('h1,h2,h3,h4,section,[class*="section"],p,span,div')];
    const hit = els.find((e) => (e.textContent || '').trim().toLowerCase().includes(lc) && e.getBoundingClientRect().height < 1200);
    if (hit) {
      const y = window.scrollY + hit.getBoundingClientRect().top - 80;
      window.scrollTo(0, Math.max(0, y));
      return true;
    }
    return false;
  }, text);
}

/**
 * Scroll a section into view by CSS selector.
 *
 * Preferred over `anchor` wherever a section has a real id. Text anchors take
 * the FIRST element containing the phrase, which on a long single-page site is
 * usually a nav link or a line in the hero, so the shot silently comes back as
 * the top of the page. That produced duplicate frames on the Aqua-Safe recapture.
 */
async function selectorScroll(page, selector) {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return false;
    const y = window.scrollY + el.getBoundingClientRect().top - 80;
    window.scrollTo(0, Math.max(0, y));
    return true;
  }, selector);
}

/* What cfg.getOnly refused, listed at the end of the run. */
const refused = [];

async function openContext(browser, kind, vp) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: kind === 'mobile' ? 2 : 1,
    isMobile: kind === 'mobile',
    hasTouch: kind === 'mobile',
    ...(cfg.getOnly ? { serviceWorkers: 'block' } : {}),
  });
  await preConsent(context);
  for (const pattern of cfg.block || []) await context.route(pattern, (route) => route.abort());
  /* Added after `block`, so Playwright asks it first about every request. A GET
     or a HEAD goes on to `block` and then the network. Anything else stops here. */
  if (cfg.getOnly) {
    await context.route('**/*', (route) => {
      const method = route.request().method();
      if (method === 'GET' || method === 'HEAD') return route.fallback();
      refused.push(`${method} ${route.request().url()}`);
      return route.abort();
    });
    /* A WebSocket doesn't pass through context.route, so it is closed before it reaches the server.
       This catches sockets a page opens. Playwright does it with an init script, which web workers
       don't run, so a socket a worker opens would get through (read in its source, untested). */
    await context.routeWebSocket(/.*/, (ws) => {
      refused.push(`WebSocket ${ws.url()}`);
      ws.close();
    });
  }
  /* cfg.storage seeds the site's own saved answers before its scripts run (e.g. an age
     gate). A target can opt out for one load by setting sessionStorage 'cm-no-seed'. */
  if (cfg.storage) await context.addInitScript((kv) => { try { if (sessionStorage.getItem('cm-no-seed')) return; for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); } catch (_) {} }, cfg.storage);
  /* cfg.session does the same in sessionStorage, for a gate that asks once a tab (Neu). */
  if (cfg.session) await context.addInitScript((kv) => { try { for (const [k, v] of Object.entries(kv)) sessionStorage.setItem(k, v); } catch (_) {} }, cfg.session);
  return context;
}

async function loadPage(page, url, settle) {
  if (cfg.reducedMotion) await page.emulateMedia({ reducedMotion: 'reduce' });
  try { await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); }
  catch { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 }); }
  await page.waitForTimeout(settle ?? 2500);
  await dismissOverlays(page);
  await freezeMotion(page);
  await preScroll(page);
  await dismissOverlays(page);
}

/** The first screen at the cover's own size, into public/covers/. */
async function runCover(browser) {
  const { file, width, height, route = '/', settle, action } = cfg.cover;
  console.log(`\n=== COVER (${width}x${height}) ===`);
  const context = await openContext(browser, 'desktop', { width, height });
  const page = await context.newPage();
  const filePath = path.resolve('public', 'covers', file);
  try {
    await loadPage(page, `${cfg.site}${route}`, settle);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(900);
    /* An action that throws with discardFrame set (eaCheck) fails the cover, so the last good one stays on disk. */
    if (action) await action(page).catch((e) => { if (e.discardFrame) throw e; console.warn(`    cover action: ${e.message}`); });
    await dismissOverlays(page);
    await page.screenshot({ path: filePath, type: 'png' });
    const v = await validatePng(filePath);
    console.log(`     ok cover ${file} ${v.width}x${v.height} ${Math.round(v.size / 1024)}KB`);
  } catch (err) {
    console.error(`     FAIL cover: ${err.message}`);
  }
  await context.close();
}

async function runDevice(browser, kind, vp) {
  console.log(`\n=== ${kind.toUpperCase()} (${vp.width}x${vp.height}) ===`);
  const context = await openContext(browser, kind, vp);
  const page = await context.newPage();
  const deviceDir = path.join(OUT_ROOT, kind);
  await ensureDir(deviceDir);

  const captures = [];
  let lastUrl = null;
  const targets = cfg.targets.filter((t) => !(kind === 'mobile' ? t.desktopOnly : t.mobileOnly) && (!ONLY || ONLY.has(t.id)));

  for (const t of targets) {
    const url = `${cfg.site}${t.route}`;
    try {
      if (url !== lastUrl) {
        console.log(`  -> ${t.route}`);
        await loadPage(page, url, t.settle);
        lastUrl = url;
      }

      // Position
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(300);
      if (t.selector) {
        const ok = await selectorScroll(page, t.selector);
        if (!ok) throw new Error(`selector not found: ${t.selector}`);
      } else if (t.anchor) {
        const ok = await anchorScroll(page, t.anchor);
        if (!ok && t.scrollTo != null) await page.evaluate((y) => scrollTo(0, y), t.scrollTo);
      } else if (t.scrollTo != null) {
        await page.evaluate((y) => scrollTo(0, y), t.scrollTo);
      }
      await page.waitForTimeout(900);

      /* An action that throws with discardFrame set (eaCheck) fails the frame: no picture is written, so the last good one stays. */
      if (t.action) await t.action(page).catch((e) => { if (e.discardFrame) throw e; console.warn(`    action: ${e.message}`); });
      await dismissOverlays(page);

      const filePath = path.join(deviceDir, `${t.id}.png`);
      await page.screenshot({ path: filePath, type: 'png' });
      const v = await validatePng(filePath);
      captures.push({ id: t.id, caption: t.caption, route: t.route, bytes: v.size, dimensions: { width: v.width, height: v.height }, filePath: `${kind}/${t.id}.png` });
      console.log(`     ok ${t.id} ${v.width}x${v.height} ${Math.round(v.size / 1024)}KB`);
    } catch (err) {
      console.error(`     FAIL ${t.id}: ${err.message}`);
      /* A failed frame may have left the page broken or changed, so the next frame loads it again. */
      lastUrl = null;
    }
  }

  await context.close();
  return { viewport: vp, captureCount: captures.length, captures };
}

async function main() {
  console.log(`Recapture: ${slug} (${cfg.site})`);
  const browser = await chromium.launch({
    headless: true,
    ...(cfg.channel ? { channel: cfg.channel } : {}),
    /* cfg.args adds browser flags, e.g. the GPU ones a WebGL scene needs (DS Racing's game). */
    args: ['--autoplay-policy=no-user-gesture-required', ...(cfg.args || [])],
  });
  const manifest = { version: 3, sourceUrl: cfg.site, slug: cfg.outSlug || slug, curated: true, devices: {} };

  manifest.devices.desktop = await runDevice(browser, 'desktop', { width: 1440, height: 900 });
  manifest.devices.mobile = await runDevice(browser, 'mobile', { width: 430, height: 932 });
  /* Keep the earlier entry for every frame this run didn't shoot (--only) or that failed, since
     its picture is still on disk, in the order the config lists them. Until 9 Dec 2026 a full run
     dropped a failed frame's entry, and eaCheck now fails frames on purpose. */
  const prev = await fs.readFile(path.join(OUT_ROOT, 'manifest.json'), 'utf8').then(JSON.parse).catch(() => null);
  if (prev) {
    for (const kind of ['desktop', 'mobile']) {
      const byId = new Map((prev.devices?.[kind]?.captures || []).map((c) => [c.id, c]));
      for (const c of manifest.devices[kind].captures) byId.set(c.id, c);
      const order = cfg.targets.filter((t) => !(kind === 'mobile' ? t.desktopOnly : t.mobileOnly)).map((t) => t.id);
      const captures = order.filter((id) => byId.has(id)).map((id) => byId.get(id));
      manifest.devices[kind] = { ...manifest.devices[kind], captureCount: captures.length, captures };
    }
  }
  if (cfg.cover && (!ONLY || ONLY.has('cover'))) {
    await ensureDir(path.resolve('public', 'covers'));
    await runCover(browser);
  }

  await fs.writeFile(path.join(OUT_ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2));
  await browser.close();
  console.log(`\nDone. Desktop ${manifest.devices.desktop.captureCount}, Mobile ${manifest.devices.mobile.captureCount}`);
  if (cfg.getOnly) {
    console.log(`Refused ${refused.length} request(s) that weren't GET or HEAD.`);
    for (const r of refused) console.log(`  ${r}`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
