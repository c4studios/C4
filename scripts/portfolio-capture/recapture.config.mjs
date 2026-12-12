/**
 * Recapture configs — route-based, full-viewport targets.
 * Each target: { id, route, caption, anchor?, scrollTo?, settle?, action?, desktopOnly?, mobileOnly? }
 * `anchor` scrolls the first element containing that text to near the top.
 */

/* Puts an element `gap` px down from the top of the screen, for a heading that
   the selector scroll would leave tight under a fixed header (Tidy Gardens). */
const lift = (selector, gap) => async (page) => {
  await page.evaluate(([sel, g]) => {
    const el = document.querySelector(sel);
    if (el) scrollTo(0, el.getBoundingClientRect().top + scrollY - g);
  }, [selector, gap]);
  await page.waitForTimeout(900);
};

/* Puts the first <tag> whose text includes `text` (any case) `gap` px down from
   the top of the screen, for a heading with no id (Sharp Bricklaying). */
const liftText = (tag, text, gap) => async (page) => {
  await page.evaluate(([t, s, g]) => {
    const el = [...document.querySelectorAll(t)].find((e) => e.textContent.toLowerCase().includes(s.toLowerCase()) && e.getClientRects().length);
    if (el) scrollTo(0, el.getBoundingClientRect().top + scrollY - g);
  }, [tag, text, gap]);
  await page.waitForTimeout(900);
};

/* Sharp's back-to-top button floats over the text on a phone. Hidden in the
   phone frames where it would cover words; desktop keeps it, in the margin. */
const sharpPhoneButton = async (page) => {
  if ((page.viewportSize()?.width || 1440) >= 800) return;
  await page.addStyleTag({ content: '#back-to-top{visibility:hidden!important}' });
  await page.waitForTimeout(200);
};

/* Tidy Gardens' mower only ever cuts forward: once a stretch is mown it stays
   mown, so the capture's run to the foot of the page leaves the whole lawn cut
   and the mower gone. This reloads and scrolls down to the section in steps, the
   way a reader would, and stops there. */
const readTo = (selector, gap) => async (page) => {
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const target = await page.evaluate(([sel, g]) => {
    const el = document.querySelector(sel);
    return el ? Math.max(0, Math.round(el.getBoundingClientRect().top + scrollY - g)) : 0;
  }, [selector, gap]);
  for (let y = 0; y < target; y += 300) {
    await page.evaluate((yy) => scrollTo(0, yy), y);
    await page.waitForTimeout(150);
  }
  await page.evaluate((yy) => scrollTo(0, yy), target);
  await page.waitForTimeout(1500);
};

/* Neu's product film plays only while it's on screen. This waits for it to
   load, stops it and puts it on its first frame, where Lemon Crush faces the
   lens. */
const stillFilm = async (page) => {
  await page.evaluate(async () => {
    const v = document.querySelector('#the-can video');
    if (!v) return;
    for (let i = 0; i < 40 && v.readyState < 2; i += 1) await new Promise((r) => setTimeout(r, 250));
    v.pause();
    await new Promise((r) => { v.addEventListener('seeked', r, { once: true }); v.currentTime = 0.05; setTimeout(r, 3000); });
  });
  await page.waitForTimeout(800);
};

/* A postcode typed into Neu's finder, then the field and its results brought
   up the screen. */
const findNear = (postcode) => async (page) => {
  const field = page.locator('input[id^="pc-"]').first();
  await field.fill(postcode);
  await field.press('Enter');
  await page.waitForTimeout(2500);
  await lift('input[id^="pc-"]', 160)(page);
};

/* The WA Police station map with its time slider moved to 2 am, the hour its
   own concept page suggests trying, and the slider brought up the screen. */
const twoAm = async (page) => {
  const slider = page.locator('input[type="range"]').first();
  await slider.fill('120');
  await slider.blur();
  await page.waitForTimeout(600);
  await lift('input[type="range"]', 320)(page);
};

/* On a wide screen DS Racing's services and pre-loved chassis heads run a
   little past the first screen, cutting a button in half. Scrolling the
   announcement strip away (the header stays) brings the whole head into view. */
const dsrWideTop = async (page) => {
  if ((page.viewportSize()?.width || 1440) < 800) return;
  await page.evaluate(() => scrollTo(0, 44));
  await page.waitForTimeout(900);
};

/* Runs `wide` on a laptop screen and `narrow` (or nothing) on a phone, for a
   frame that needs a different scroll on each. */
const byWidth = (wide, narrow) => async (page) => {
  const fn = (page.viewportSize()?.width || 1440) >= 800 ? wide : narrow;
  if (fn) await fn(page);
};

/* Scrolls to a fixed y and lets the page settle. */
const scrollToY = (y) => async (page) => {
  await page.evaluate((yy) => scrollTo(0, yy), y);
  await page.waitForTimeout(900);
};

/* Puts the top of an element right under a fixed header, so no strip of the
   section before it shows (Brady Electrical). With `panel` set it climbs from
   the element to the first box with a background of its own and uses that,
   for a heading that sits in a coloured panel under tall photos. */
const atHeader = (selector, { panel = false } = {}) => async (page) => {
  await page.evaluate(([sel, pnl]) => {
    let el = document.querySelector(sel);
    if (!el) return;
    if (pnl) {
      while (el.parentElement && el !== document.body) {
        const bg = getComputedStyle(el).backgroundColor;
        if (bg && bg !== 'transparent' && !/^rgba\(.*,\s*0\)$/.test(bg)) break;
        el = el.parentElement;
      }
    }
    const head = document.querySelector('header')?.getBoundingClientRect().bottom || 0;
    scrollTo(0, Math.max(0, Math.round(el.getBoundingClientRect().top + scrollY - head)));
  }, [selector, panel]);
  await page.waitForTimeout(900);
};

/* Evidence Advisory's home page opens on a 3D phone in pieces, which go back
   together as the reader scrolls through the pinned first screen. If the 3D
   scene fails, the site shows "This page couldn't load" instead. eaCheck then
   fails the frame: the run logs FAIL and writes no picture, so the last good
   one stays (discardFrame in recapture.mjs). */
const eaCheck = async (page) => {
  const failed = await page.evaluate(() => /this page couldn.t load/i.test(document.body.innerText));
  if (failed) throw Object.assign(new Error('Evidence Advisory showed "This page couldn\'t load"'), { discardFrame: true });
};
/* The capture's run to the foot of the page leaves the phone whole, so the
   arrival frame reloads the page and waits, without scrolling, for the pieces
   to settle where they first hang. */
const eaArrival = async (page) => {
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(8000);
  await eaCheck(page);
};
/* The phone back together: a fresh load, scrolled down in steps the way a
   reader would to where the first screen stops being pinned, then a wait for
   the last pieces to land. */
const eaRebuilt = async (page) => {
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);
  const end = await page.evaluate(() => document.getElementById('hero-pin-space')?.offsetHeight || 0);
  for (let y = 0; y < end; y += 90) {
    await page.evaluate((yy) => scrollTo(0, yy), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate((yy) => scrollTo(0, yy), end);
  await page.waitForTimeout(5000);
  await eaCheck(page);
};
/* The services and casework frames are shot on the page the frame before them
   left, so they check it too (found by review, 9 Dec 2026). The error screen
   replaces the whole page, so lift would find nothing to scroll to. */
const eaLift = (selector) => async (page) => {
  await lift(selector, 0)(page);
  await eaCheck(page);
};

/* …as He leads…'s masthead sits in the page and shrinks to one row once you are
   past it (three rows down to one on a phone), which moves everything up after
   a scroll. Its sections also start lowered and rise in as they arrive. So this
   scrolls just past the masthead first, marks every section arrived (how each
   one rests once reached), then lifts the target. Every move is downward, so the
   masthead stays away as it does for a reader. `gap` is per screen width:
   [desktop, phone]. */
const ahlLift = (selector, gap) => async (page) => {
  const wide = (page.viewportSize()?.width || 1440) >= 800;
  await page.evaluate(() => {
    const m = document.querySelector('.masthead');
    scrollTo(0, (m ? m.offsetHeight : 0) + 60);
  });
  await page.waitForTimeout(700);
  await page.evaluate(() => document.querySelectorAll('.movement').forEach((e) => e.classList.add('is-in')));
  await page.waitForTimeout(1200);
  await lift(typeof selector === 'string' ? selector : selector[wide ? 0 : 1], gap[wide ? 0 : 1])(page);
  await page.waitForTimeout(1500);
};

/* C4Site's home film plays once, about half a minute while it's on screen, and
   ends on the logo with a dictionary entry for the name under it. This waits
   for that last frame, when the film's own button reads Play it again. Nothing
   is clicked. The site's security policy blocks waitForFunction, so this asks
   once a second instead. */
const c4siteFilmEnd = async (page) => {
  await page.evaluate(() => scrollTo(0, 0));
  for (let s = 0; s < 90; s++) {
    const done = await page.evaluate(() => (document.querySelector('[data-stage-control]')?.textContent || '').includes('Play it again'));
    if (done) { await page.waitForTimeout(800); return; }
    await page.waitForTimeout(1000);
  }
  throw new Error('the home film never reached its last frame');
};

const ring = async (page) => {
  for (const zone of ['Bonnet and front bar', 'Off-side front wheel', "Driver's door"]) {
    const btn = page.locator('#condition-report button', { hasText: zone }).first();
    if ((await btn.textContent()).includes('Not marked')) { await btn.click(); await page.waitForTimeout(250); }
  }
};

/* Puts the top of the <section> holding the heading that includes `text` `gap`
   px down from the top of the screen (quotr.us, whose sections have no ids). */
const liftSection = (text, gap) => async (page) => {
  await page.evaluate(([s, g]) => {
    const h = [...document.querySelectorAll('h1,h2')].find((e) => e.textContent.toLowerCase().includes(s.toLowerCase()) && e.getClientRects().length);
    const el = h?.closest('section');
    if (el) scrollTo(0, el.getBoundingClientRect().top + scrollY - g);
  }, [text, gap]);
  await page.waitForTimeout(900);
};

/* Taps through a Quotr guide that sits in a frame on the page. For each
   question it picks the answer named in `answers` (by the start of its words),
   then goes on, and it stops on the question `stopAt` names with that answer
   picked, or else on the price page. It never types, and it never opens the
   form behind the price page's send button. Both sites that use it are shot
   with getOnly, so nothing could be sent even if it did. A target that
   follows another on the same page picks up wherever the guide was left. */
const playGuide = (frame, answers, stopAt) => async (page) => {
  const guide = page.frameLocator(frame);
  for (let i = 0; i < 12; i++) {
    if (await guide.locator('.qs-price').count()) return;
    const next = guide.locator('.qs-next');
    const label = ((await next.textContent({ timeout: 20000 })) || '').trim();
    if (label.startsWith('Start')) { await next.click(); await page.waitForTimeout(1500); continue; }
    const asked = ((await guide.locator('#qs-h').textContent()) || '').replace(/^\s*Question \d+ of \d+\.\s*/, '').trim();
    const pick = Object.entries(answers).find(([q]) => asked.startsWith(q))?.[1];
    if (pick) {
      const pill = guide.locator('.qs-pill', { hasText: pick }).first();
      if ((await pill.getAttribute('aria-pressed')) !== 'true') { await pill.click(); await page.waitForTimeout(1800); }
    }
    if (stopAt && asked.startsWith(stopAt)) return;
    await next.click();
    await page.waitForTimeout(1800);
  }
  throw new Error(`the guide in ${frame} never reached its price page`);
};

/* Tidy Gardens' guide, live in a frame from quotr.us under the price board
   since 6 Dec 2026 (brain work_log 2470). Service my reticulation is picked,
   the suburb is left empty, and the frame is brought back up the screen after
   each tap. On a phone the frame sits just under the header, so its Powered by
   Quotr line clears the call bar along the foot of the screen. */
const TIDY_GUIDE = 'iframe[src*="quotr.us/q/"]';
const tidyGuide = (stopAt) => async (page) => {
  const place = byWidth(lift(TIDY_GUIDE, 104), lift(TIDY_GUIDE, 70));
  await place(page);
  await playGuide(TIDY_GUIDE, { 'What do you need done?': 'Service my reticulation' }, stopAt)(page);
  await place(page);
};

/* quotr.us's home page plays a made-up dog groomer's guide in a phone-sized
   frame, and the example enquiry under it fills in as the guide is played. */
const QUOTR_EXAMPLE = 'iframe[title^="Example price guide"]';
const GROOM = { 'How big is your dog?': 'Medium, like a border collie', 'What are we doing?': 'Full clip', 'Anything extra?': 'Nail clip' };

export const CONFIGS = {
  // ── Transform Fremantle ────────────────────────────────────────────
  'transformfreo-com': {
    site: 'https://transformfreo.com',
    targets: [
      { id: '01-hero', route: '/', caption: 'Hero — harbour backdrop with mission statement and navigation' },
      { id: '02-schedule', route: '/', anchor: 'Prayer Meeting', caption: 'Prayer Meetings — weekly schedule across Fremantle churches' },
      { id: '03-vision', route: '/VisionAndAim', anchor: 'Our Aims', caption: 'Vision & Aim — numbered pillars of the movement' },
      { id: '04-connect', route: '/Connect', anchor: 'Get In Touch', caption: 'Connect — contact form and ways to reach the movement' },
      { id: '05-resources', route: '/Resources', anchor: 'Resources', caption: 'Resources — downloadable PDF library with branded cards' },
      { id: '06-statement', route: '/StatementOfFaith', anchor: 'Statement of Faith', caption: 'Statement of Faith — formatted creed and shared beliefs' },
    ],
  },

  // ── People Power (public surface only — rich features are auth-gated) ─
  'peoplepower-app': {
    site: 'https://peoplepower.app',
    targets: [
      // 01-intro (cinematic overlay) is kept from the existing capture — not re-shot.
      { id: '02-feed', route: '/', caption: 'Movement feed — discovery surface with sort tabs and sign-in to participate' },
      { id: '03-feed-scroll', route: '/', anchor: 'START MOVEMENT', caption: 'Feed — momentum / newest / impact / local sort tabs with live movement cards' },
      { id: '04-login', route: '/login', caption: 'Secure sign-in — email + password auth gating creation, messaging and reporting' },
    ],
  },

  // ── DS Racing — retaken 5 Dec 2026 from the redesign that went live on
  //    4 Dec 2026 (dsracingkarts repo, master a5779d7 and e4b72d9). It is a
  //    live shop with a live database, so these are page views only: nothing
  //    is clicked, typed, added to the cart, checked out, signed into or
  //    submitted, and no API is called by hand. The old cart, checkout,
  //    confirmation, search and admin frames are retired for that reason.
  //    The cookie answer is seeded as "denied", so the banner never shows and
  //    analytics never load (and are blocked as well). reducedMotion shoots
  //    the pages at rest: the hero holds its first photo and every section is
  //    already in place. The Grand Prix frame turns motion back on so the
  //    game's 3D demo lap runs, which needs the GPU flags; it comes last on
  //    the home page so the frames before it stay at rest. The sponsors frame
  //    turns it on too, because at rest the banner rows stop and wrap.
  //    Captions match caseStudyData.jsx.
  'dsracingkarts-com-au': {
    site: 'https://www.dsracingkarts.com.au',
    reducedMotion: true,
    args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
    storage: { 'dsr-cookie-consent': 'denied' },
    block: [/googletagmanager\.com|google-analytics\.com|\/_vercel\/(insights|speed-insights)\//],
    targets: [
      { id: '01-hero', route: '/', settle: 3500, caption: 'The first screen opens on a photo of DSR kart 49 on the grid, under the line Go kart chassis, parts, service & racewear' },
      /* 5 Dec review: each laptop frame on the home page ends in the gap before
         the next section's heading, so no heading is cut by the bottom edge.
         02 starts at the foot of the first screen (headline and buttons) and
         ends in the dark band under the search, 03 ends in the band above the
         car racing heading, and 10 ends above Pushing to the redline. The
         phone 02 keeps its own scroll. */
      { id: '02-find-part', route: '/', action: byWidth(lift('section.hn-search', 575), lift('section.hn-search', 65)), caption: 'Find your part. The search takes a name or a part number, and the main categories sit under it as buttons' },
      { id: '03-solutions', route: '/', desktopOnly: true, action: lift('section.hn-sol', 117), caption: 'The home page asks Having problems in karting? and tells racers to direct their attention to DSR' },
      { id: '04-car-racing', route: '/', desktopOnly: true, action: lift('section.hn-gear', 65), caption: 'We stock gear for car racing too. Each line opens its part of the shop, beside a photo of car 169 at Mount Panorama' },
      { id: '05-in-stock', route: '/', desktopOnly: true, action: lift('section.hn-shelf', 65), caption: 'In stock now shows six parts that are on the shelf and have a photo of their own' },
      { id: '06-kart', route: '/', desktopOnly: true, action: lift('section.kp-section', 65), caption: 'Point at the part you need. Each numbered label on the photo of a DSR kart leads to its part of the shop' },
      { id: '08-categories', route: '/', desktopOnly: true, action: lift('#categories', 65), caption: 'Shop by category. Each tile carries a photo of a part, or an icon where the category has no photo' },
      { id: '09-history', route: '/', desktopOnly: true, action: lift('section.hy', 65), caption: 'History sets DSR’s old racing photos in pairs, with a short caption under each' },
      { id: '10-results', route: '/', desktopOnly: true, action: lift('section.rr', 125), caption: 'Endurance karting results since 2009, one row for each result with the team and the kart number' },
      { id: '11-redline', route: '/', caption: 'Pushing to the redline puts a tachometer beside the shop’s figures, starting with 8,000+ parts in the catalogue', action: async (page) => {
        // A phone's stack of figures runs past the screen. The section sits a little lower
        // there, so the frame ends cleanly after the third figure.
        await lift('section.sp', (page.viewportSize()?.width || 1440) < 800 ? 105 : 65)(page);
      } },
      { id: '12-reviews', route: '/', desktopOnly: true, action: lift('#reviews', 65), caption: 'What racers say. Reviews show three at a time, with links to leave one on Google or Facebook' },
      { id: '13-faq', route: '/', desktopOnly: true, action: lift('section.fq', 65), caption: 'Common questions. Each answer opens under its question' },
      { id: '14-email', route: '/', desktopOnly: true, action: lift('section.nl', 65), caption: 'Join the email list to hear about sales. The footer under it has the shop links and the workshop address' },
      { id: '07-grand-prix', route: '/', caption: 'The DSR Grand Prix runs a demo lap on the home page in the game’s own 3D engine, with the CPU driving the player’s kart', action: async (page) => {
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await page.reload({ waitUntil: 'load' });
        await page.waitForTimeout(1500);
        await lift('section.gp-teaser', 65)(page);
        await page.waitForTimeout(6000);
      } },
      { id: '15-shop', route: '/shop', settle: 3500, caption: 'The shop opens on every category as a plain list, under a search that takes a name or a part number' },
      { id: '16-category', route: '/shop/brakes-components', desktopOnly: true, settle: 3500, caption: 'Brakes & Components lists its parts in rows, with sorting and an in-stock filter down the side' },
      { id: '17-product', route: '/product/brake-caliper-for-18mm-disc-4-spot-2', settle: 3500, caption: 'A product page puts the part number and price above Add to cart, with the stock line under it' },
      { id: '18-services', route: '/services', caption: 'Our services. Each of the eight services opens in place to show what it covers', action: dsrWideTop },
      { id: '19-racewear', route: '/services', desktopOnly: true, action: lift('#custom-racewear', 65), caption: 'Custom racewear shows photos of the race suits and team gear DSR has produced' },
      { id: '20-chassis-repair', route: '/services', desktopOnly: true, action: lift('#chassis-repair', 65), caption: 'We straighten and repair bent chassis. Photos from the workshop show a frame on the jig and the laser check' },
      { id: '21-racewear-gallery', route: '/services/racewear-gallery', desktopOnly: true, caption: 'The racewear gallery opens on two drivers in DSR suits beside the suit’s design' },
      { id: '22-about', route: '/about', caption: 'About opens on a photo of Dion Scott with a Fastrack Experiences race car. DS Racing Karts has been racing since 1989' },
      { id: '23-founder', route: '/about', desktopOnly: true, action: lift('section.ab-founder', 65), caption: 'The founder. Dion Scott’s story starts in Clubman Twins in 1989' },
      { id: '24-teams', route: '/about', desktopOnly: true, action: lift('section:has(#teams-title)', 65), caption: 'Our racing teams. Each team has a card with its kart number, and the numbers along the top jump to a card' },
      { id: '25-cabinet', route: '/about', desktopOnly: true, action: lift('section.ab-cabinet', 65), caption: 'Decades of winning sits beside a photo of the trophy cabinet' },
      { id: '26-predator', route: '/predator-chassis', caption: 'The pre-loved chassis page opens on the DSR Predator and its logo film', action: dsrWideTop },
      { id: '27-contact', route: '/contact', caption: 'Contact puts the phone number first and says the workshop is by appointment only' },
      { id: '28-sponsors', route: '/sponsors', desktopOnly: true, caption: 'Sponsors and supporters. Two rows of sponsor banners run opposite ways, with a button to pause them', action: async (page) => {
        // At rest the two banner rows stop and wrap into a grid, so motion goes back on here.
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await page.reload({ waitUntil: 'load' });
        await page.waitForTimeout(4000);
      } },
      { id: '29-brands', route: '/brands', desktopOnly: true, caption: 'Brands we service. Each brand opens its own page of parts' },
      { id: '30-gift-card', route: '/gift-card', desktopOnly: true, caption: 'The e-gift card page offers four amounts, from $50 to $500' },
      { id: '31-404', route: '/this-page-is-not-here', desktopOnly: true, caption: 'An address that doesn’t exist gets a search and a way back to the shop' },
    ],
  },
  // ── Aqua-Safe Plumbing — re-shot 19 Aug 2026. The site grew three sections
  //    since the Aug 9 capture (hot water, why-us, FAQ), so the old six-shot
  //    gallery no longer represented it.
  'aquasafeplumbing-com-au': {
    site: 'https://aquasafeplumbing.com.au',
    targets: [
      { id: '01-hero', route: '/', caption: 'Hero — the company’s own fleet at a Perth beach, behind a rotating three-panel headline and a service ticker' },
      { id: '02-services', route: '/', selector: '#services', caption: 'Services — every trade covered, with a Residential / Commercial toggle and each card linking to its own booking page' },
      { id: '03-hot-water', route: '/', selector: '#hot-water', caption: 'Hot water — a chooser that walks a customer to the right replacement system instead of listing brands' },
      { id: '04-filtration', route: '/', selector: '#filtration', caption: 'Whole-home filtration — a click-through diagram stepping the visitor through all three filter stages' },
      { id: '05-why', route: '/', selector: '#why', caption: 'Why Aqua-Safe — the promises that matter to someone letting a tradesperson into the house' },
      { id: '06-reviews', route: '/', selector: '#reviews', caption: 'Reviews — the business’s real Google reviews, with a direct link to leave one' },
      { id: '07-areas', route: '/', selector: '#areas', caption: 'Service areas — five Perth regions expanding to the suburbs, feeding the individual area pages' },
      { id: '08-faq', route: '/', selector: '#faq', caption: 'FAQ — the questions people actually ring to ask, answered before they have to' },
      { id: '09-book', route: '/', selector: '#book', caption: 'Book — call, online booking and enquiry side by side, with the call-out fee stated plainly' },
    ],
  },

  // ── Concepts (self-initiated pitch builds, 24 Aug 2026) ─────────────
  //    Each carries a permanent "unaffiliated concept" strip by design; it
  //    stays in the captures on purpose so the portfolio never implies these
  //    businesses are clients.
  'cmc-lawns-concept-vercel-app': {
    site: 'https://cmc-lawns-concept.vercel.app',
    targets: [
      { id: '01-hero', route: '/', caption: 'Home — the concept strip sits above everything, then the offer and the one action that matters' },
      { id: '02-program', route: '/lawn-care', caption: 'The program — what a maintained lawn actually involves, month by month' },
      { id: '03-services', route: '/services', caption: 'What we do — every service written in the owner’s own words, nothing invented' },
      { id: '04-work', route: '/work', caption: 'Before and after — a draggable comparison slider over the owner’s own job photos' },
      { id: '05-about', route: '/about', caption: 'Chris — the operator, rather than a stock photo of a generic tradesperson' },
      { id: '06-contact', route: '/contact', caption: 'Get a quote — the form keeps every keystroke in localStorage, so a reload never costs the customer their typing' },
    ],
  },

  // Re-shot 4 Oct 2026 after the refinement shipped (c44a093): the condition
  // report became a carbon pad and the custody log one column. The pad shots
  // ring three zones with `ring` (only if unmarked: shots on one route share a
  // page); the sign-off shot rings them too, so stage 6 has marks to lay over.
  'sgr-prestige-concept-vercel-app': {
    site: 'https://sgr-prestige-concept.vercel.app',
    targets: [
      { id: '01-hero', route: '/', caption: 'Opening. A scroll-scrubbed night sequence: the trailer, the doors, the car coming down the ramp' },
      { id: '02-what-we-carry', route: '/', selector: '#what-we-carry', caption: 'What goes in the trailer, set out like a consignment docket: six kinds of car and the one thing to tell SGR about each' },
      { id: '03-condition', route: '/', selector: '#condition-report', action: ring, caption: 'The condition report. Ring damage on the car the way a driver does at pickup, or tick it off the list' },
      { id: '04-carbon-copy', route: '/', selector: '#condition-report', caption: 'Lift the top sheet and the customer copy underneath carries every mark in carbon', action: async (page) => {
        await ring(page);
        await page.locator('#condition-report button', { hasText: 'Lift the top sheet' }).first().click();
        await page.waitForTimeout(1600);
      } },
      { id: '05-insurance', route: '/', selector: '#insurance', caption: '“Fully insured” is not a number. Six transporters’ insurance claims quoted word for word, with the cover amount left blank where none is published' },
      { id: '06-custody-log', route: '/', selector: '#how-it-works', caption: 'The custody log. Six stages between the two doors, in order, and what you’re holding at the end of each' },
      { id: '07-sign-off', route: '/', selector: '#how-it-works', caption: 'Delivery and sign-off. The delivery sheet is laid over your pickup copy, carrying the marks you rang further up the page', action: async (page) => {
        await ring(page);
        const bottom = await page.evaluate(() => { const s = document.querySelector('#how-it-works').getBoundingClientRect(); return s.bottom + scrollY; });
        for (let y = bottom - 2400; y < bottom; y += 300) { await page.evaluate((yy) => scrollTo(0, yy), y); await page.waitForTimeout(120); }
        await page.evaluate((yy) => scrollTo(0, yy - innerHeight + 120), bottom);
        await page.waitForTimeout(1500);
      } },
      { id: '08-trailer', route: '/', selector: '#trailer', caption: 'The trailer. The same rig and the same driver from one driveway to the other' },
      { id: '09-who-we-are', route: '/', selector: '#who-we-are', caption: 'Who you’re dealing with. SGR’s own claims set large, each pointing to where the page backs it up' },
      { id: '10-gallery', route: '/', selector: '#gallery', caption: 'The work. Every photograph is SGR’s own, taken on the job' },
      { id: '11-quote', route: '/', selector: '#quote', caption: 'Quote, set as a consignment note: the two ends of the trip and the car. Everything else is a phone call' },
      { id: '12-transport', route: '/transport/enclosed-car-transport', caption: 'Enclosed car transport, one of six service pages, each written rather than templated' },
    ],
  },

  // JK Plumbing concept, re-shot 4 Oct 2026 after the letterpress redesign
  // shipped (50749bd). The second board shot opens another tab of its own.
  'jk-plumbing-tau-vercel-app': {
    site: 'https://jk-plumbing-tau.vercel.app',
    targets: [
      { id: '01-hero', route: '/', caption: 'The problems a customer arrives with, set in wood type to fill the page, and the phone number on a full-width red band' },
      { id: '02-problems', route: '/', selector: '#problems', caption: 'What’s playing up? Pick the problem and the board says what to do right now and what the plumber will do, citing Sydney Water where the fault is theirs' },
      { id: '03-problems-tab', route: '/', selector: '#problems', caption: 'Another tab, another problem: hot water gone cold, what to check first and what happens next', action: async (page) => {
        const tabs = page.locator('#problems [role="tab"]');
        if (await tabs.count() > 2) { await tabs.nth(2).click(); await page.waitForTimeout(500); }
      } },
      { id: '04-services', route: '/', selector: '#services', caption: 'What we do, set in wood type beside the business’s own photos, including camera footage from inside a line' },
      { id: '05-work', route: '/', selector: '#work', caption: 'Our work. The business’s own photos of the ute, the gear and finished jobs, printed in one ink until you hover' },
      { id: '06-areas', route: '/', selector: '#areas', caption: 'Where we work, billed like a poster: Campbelltown first, then the towns around it' },
      { id: '07-contact', route: '/', selector: '#contact', caption: 'Urgent jobs get the phone number. Planned jobs go on a yellow letterbox handbill with tear-off tabs' },
    ],
  },

  // Wooster Core concept, re-shot 4 Oct 2026 after "The Box and its Foam"
  // shipped (1fcf42c). The hero waits for the live print to build a while.
  'wooster-core-vercel-app': {
    site: 'https://wooster-henna.vercel.app',
    targets: [
      { id: '01-lid', route: '/', settle: 7000, caption: 'The lid. A live WebGL print stands in for the box’s line drawing, with the price and contents bottom-left as on the real lid, and the Woo Mount add-on beside the handle kit' },
      { id: '02-in-the-box', route: '/', selector: '#kit', caption: 'In the box. The real kraft tray, photographed from above, beside a packing list priced in Australian dollars' },
      { id: '03-part-lit', route: '/', selector: '#kit', caption: 'Point at a line in the packing list and that part lights up in the tray, with its part number', action: async (page) => {
        const items = page.locator('#kit li, #kit [role="listitem"], #kit button');
        if (await items.count() > 1) { await items.nth(1).hover(); await page.waitForTimeout(600); }
      } },
      { id: '04-specs', route: '/', selector: '#specs', caption: 'Specs, set beside real close-ups of the print: the 0.2 mm layer lines and the stainless washers' },
      { id: '05-ready', route: '/', anchor: 'Ready to ship', caption: 'Ready to ship. The real boxes, and the two kits to add from there' },
      { id: '06-cart', route: '/', caption: 'Add a kit and the cart slides in beside the lid', action: async (page) => {
        await page.evaluate(() => scrollTo(0, 0));
        await page.locator('button', { hasText: 'Add to cart' }).first().click();
        await page.waitForTimeout(900);
      } },
    ],
  },

  // Barry's Drink concept, re-shot 5 Oct 2026 after it was rebuilt as "The
  // Barry Shoot" (0b66914), replacing the vending machine shot the day before.
  // The site asks for 18+ first; captures answer with the site's own key, and
  // the last shot clears it to show the question itself.
  'barrys-drink-concept-vercel-app': {
    site: 'https://barrys-drink-concept.vercel.app',
    storage: { 'barry-concept-age': 'ok' },
    targets: [
      { id: '01-hero', route: '/', caption: 'Sidequests are better with Barry’s: the founders from Barry’s own banner and Instagram, and the mark as a giant die-cut sticker finishing the line' },
      { id: '02-range', route: '/', selector: '#range', caption: 'Pick your flavour. One can in your hand at a time, turning in 3D, with its base, strength and standard drinks on one label band' },
      { id: '03-flavour', route: '/', selector: '#range', caption: 'Each flavour floods the field with its own colour; here, Cherry Vanilla', action: async (page) => {
        await page.locator('#range button', { hasText: 'Cherry Vanilla' }).first().click();
        await page.waitForTimeout(400);
        await page.evaluate(() => { const r = document.querySelector('#range'); scrollTo(0, r.getBoundingClientRect().top + scrollY - 80); });
        await page.waitForTimeout(1600);
      } },
      { id: '04-loyals', route: '/', anchor: 'Win the Barry Boys', caption: 'Footy Loyals on the home page: win the Barry Boys for your local footy club' },
      { id: '05-esky', route: '/', caption: 'The esky. Add a can and it drops in. It’s a list to take to the bottle shop, because Barry’s doesn’t sell drinks online', action: async (page) => {
        for (const can of ['Tropical Mango', 'Cherry Vanilla', 'Grapefruit Paloma']) {
          await page.locator('#range button', { hasText: can }).first().click();
          await page.waitForTimeout(300);
          await page.locator('#range button', { hasText: 'Add to esky' }).first().click();
          await page.waitForTimeout(500);
        }
        await page.locator('a[href="/esky"]').first().click();
        await page.waitForURL('**/esky', { timeout: 15000 });
        await page.evaluate(() => scrollTo(0, 250));
        await page.waitForTimeout(3000);
      } },
      { id: '06-shop', route: '/shop', caption: 'Pick your Barry. The range by base, with every can’s strength up front' },
      { id: '07-mix', route: '/shop', selector: '#mixed-ten', caption: 'Whisky and cola, and the Mixed 10-Pack, Barry’s own fixed mix, with the flavour that has no can art yet marked as such' },
      { id: '08-merch', route: '/shop', selector: '#merch', caption: 'Merch, the part of Barry’s store that does sell online, at its own prices as listed on 2 October 2026' },
      { id: '09-footy-loyals', route: '/promos', caption: 'Footy Loyals. Pick your club’s home-ground session, each hosted by one of the four' },
      { id: '10-points', route: '/promos', anchor: 'How clubs rack up points', caption: 'How clubs rack up points, from 10 to 60, and the two ways to win' },
      { id: '11-the-four', route: '/who-is-barry', caption: 'Who is Barry? The four founders, in Barry’s own words' },
      { id: '12-stockists', route: '/stockists', caption: 'Find Barry’s across 1,144 stockists, by postcode or by state, from Barry’s own map on 2 October 2026' },
      { id: '13-contact', route: '/contact', caption: 'Contact. Pick what it’s about and the form changes to suit. The concept sends nothing, and says so' },
      { id: '14-age-gate', route: '/', caption: 'The first thing the site asks', action: async (page) => {
        await page.evaluate(() => { sessionStorage.setItem('cm-no-seed', '1'); localStorage.removeItem('barry-concept-age'); });
        await page.reload({ waitUntil: 'networkidle' });
        await page.waitForTimeout(2200);
        await page.evaluate(() => sessionStorage.removeItem('cm-no-seed'));
      } },
    ],
  },



  // …as He leads…, first shot 5 Oct 2026, retaken 5 Dec 2026 after the ministry's
  // 7, 21 and 30 Nov lists (as-He-leads repo 7d41e94, 702f3e7, 1240b4a): About Us,
  // Mission and Vision now sit at body size, so 02 frames all three together, and
  // 08 shows the Apps and Video lists, where a second video arrived. The contact
  // page is left out on purpose: it carries people's names and phone numbers,
  // which stay off the C4 site.
  'asheleads-com-au': {
    site: 'https://www.asheleads.com.au',
    targets: [
      { id: '01-about', route: '/', caption: 'The name as the ministry writes it, lowercase with an ellipsis at each end, over three photographs of Fremantle with shaded boxes between them' },
      { id: '02-vision', route: '/index.html', action: ahlLift('#who', [150, 140]), caption: 'About Us is followed by the Mission and Vision Statements, all in the ministry’s own words and at the same size as the text on the other pages' },
      /* At the top of the page the screen's bottom edge cuts through the next
         heading. A scroll shorter than the masthead keeps the masthead where it
         is and ends the frame on whole lines. Laptop only: on a phone no scroll
         keeps both the title clear of the masthead and the last line whole, and
         phone frames 05 to 07 already show how each page opens. */
      { id: '03-statement', route: '/what-we-believe.html', desktopOnly: true, action: async (page) => {
        await page.evaluate(() => scrollTo(0, 30));
        await page.waitForTimeout(900);
      }, caption: 'Statement of Faith. Every page opens the same way: masthead, title, then the row of photographs and shaded boxes' },
      /* On a phone the creed is a few pixels taller than the screen once the lines
         above and below are kept out, so the phone frame starts at its second
         line and ends on Amen. */
      { id: '04-creed', route: '/what-we-believe.html', action: ahlLift(['#h-creed', '#creed .line--creed + .line--creed'], [24, 12]), caption: 'The Apostles’ Creed, each line with its scripture references, all reproduced from the ministry’s own document' },
      { id: '05-policy', route: '/ministry-policy.html', caption: 'Ministry policy and procedure, in the ministry’s own words, section by section' },
      { id: '06-worker-agreement', route: '/worker-agreement.html', caption: 'The worker agreement, which prints for signing by hand, so nothing personal is collected online' },
      { id: '07-resources', route: '/resources.html', caption: 'Resources: the ministry’s booklets as PDFs, each with its page count and size' },
      /* Starts on the last booklet's row and stops above the footer. */
      { id: '08-apps-video', route: '/resources.html', desktopOnly: true, action: ahlLift('#apps', [149, 149]), caption: 'Apps and Video follow the booklets. Each title opens the app’s store page or the video on YouTube' },
    ],
  },

  // Jurassic PT, re-shot 5 Oct 2026 from its redesign (branch redesign-unearthed-lift)
  // before launch. The site here is the live domain, so a re-run after launch needs
  // no change. Until then, pass the preview's address in JPT_SITE: it stays out of
  // this public repo. The finder keeps its answers in sessionStorage, so the shot
  // that answers it runs last.
  'jurassic-pt-vercel-app': {
    site: process.env.JPT_SITE || 'https://www.jurassicpt.com',
    targets: [
      { id: '01-hero', route: '/', caption: 'Welcome to Jurassic PT. Shelley’s own badge is the crest, set on the red of the team’s singlets' },
      { id: '02-start', route: '/', selector: '#start', caption: 'Where are you starting from? The first of two questions, asked one at a time with three plain answers' },
      { id: '03-huskies', route: '/', caption: 'Bring the baby. Meet the huskies. Photos from Shelley’s Instagram, framed like a clubroom wall', action: async (page) => {
        await page.evaluate(() => {
          const h = [...document.querySelectorAll('h2')].find((e) => e.textContent.includes('Bring the baby'));
          const head = document.querySelector('header')?.getBoundingClientRect().height || 80;
          scrollTo(0, h.getBoundingClientRect().top + scrollY - head - 32);
        });
        await page.waitForTimeout(500);
      } },
      { id: '04-owner', route: '/', anchor: 'Owner-led, from the very first hello', caption: 'Owner-led, from the very first hello. Shelley’s background, and a member’s line quoted exactly, with an ellipsis where words are cut' },
      { id: '05-member-words', route: '/', selector: '#member-words', caption: 'The honour board: twelve members’ testimonials in full and word for word, narrowed by the situations a visitor picks' },
      { id: '06-classes', route: '/', selector: '#classes', caption: 'Find your class. Seven coached classes in one column, each opening to say what it involves. Here, Big Bang Circuit', action: async (page) => {
        const row = page.locator('#classes button', { hasText: 'Big Bang Circuit' }).first();
        if ((await row.getAttribute('aria-expanded')) !== 'true') await row.click();
        await page.mouse.move(4, 300);
        await page.waitForTimeout(700);
      } },
      { id: '07-join', route: '/', selector: '#join', caption: 'Ways to join: three memberships priced by the week, and the two-week intro offer underneath' },
      { id: '08-find', route: '/', anchor: 'Find the studio', caption: 'Find the studio: the shopfront on Federation Ln, with the address beside it' },
      { id: '09-memberships', route: '/memberships', caption: 'Memberships and prices, with the first-two-weeks offer in its own band' },
      { id: '10-personal-training', route: '/personal-training', caption: 'Personal training: one-on-one coaching around your schedule' },
      { id: '11-massage', route: '/remedial-massage', caption: 'Remedial massage, with the four treatments listed underneath' },
      { id: '12-contact', route: '/contact', caption: 'The consult request. Visitors choose how Shelley gets in touch, and their finder answers come with them', action: async (page) => {
        await page.evaluate(() => {
          const h = [...document.querySelectorAll('h2')].find((e) => e.textContent.includes('Request your free consult'));
          const head = document.querySelector('header')?.getBoundingClientRect().height || 80;
          scrollTo(0, h.getBoundingClientRect().top + scrollY - head - 64);
        });
        await page.waitForTimeout(500);
      } },
      { id: '13-finder', route: '/', selector: '#start', caption: 'Two answers later: the classes that suit and one button to book the consult, where Shelley checks the fit', action: async (page) => {
        await page.locator('#start button.answer', { hasText: 'Getting back into it' }).first().click();
        await page.waitForTimeout(500);
        await page.locator('#start button.answer', { hasText: 'Build strength' }).first().click();
        await page.waitForTimeout(900);
        await page.evaluate(() => { const r = document.querySelector('#start'); scrollTo(0, r.getBoundingClientRect().top + scrollY - 80); });
        await page.mouse.move(4, 300);
        await page.waitForTimeout(700);
      } },
    ],
  },

  'eurochem-concept-vercel-app': {
    site: 'https://eurochem-concept.vercel.app',
    targets: [
      { id: '01-hero', route: '/', caption: 'Home — a chemical catalogue that opens with the two questions a grower actually arrives with' },
      { id: '02-products', route: '/products', caption: 'Products — the full range, filterable, with every word taken verbatim from EuroChem’s own labels' },
      { id: '03-fungicide', route: '/products/fungicide', caption: 'Fungicides — one category, with active constituent and pack size on every card' },
      { id: '04-crops', route: '/crops', caption: 'By crop — a navigation aid derived from EuroChem’s own use statements, and labelled as one' },
      { id: '05-product', route: '/product/cppu10-pgr', caption: 'CPPU 10 — the only product with verified APVMA data, because it is the only brochure with readable text' },
      { id: '06-contact', route: '/contact', caption: 'Contact — the real representatives and districts, sourced and dated in the config' },
    ],
  },

  // ZaZa Silks, first shot 30 Oct 2026, the day the store launched on its own
  // domain. The bag shot adds one bonnet (the bag lives in the browser) and
  // never presses Checkout. Vercel Web Analytics is blocked so a capture run
  // isn't counted as visits in the owner's monthly report.
  'zazasilks-site': {
    site: 'https://zazasilks.site',
    channel: 'chrome',
    block: [/\/_vercel\/(insights|speed-insights)\//],
    targets: [
      { id: '01-hero', route: '/', settle: 4500, caption: 'The home page opens on ZaZa’s own film, with ZAZA across it in the colour of whichever bonnet is on screen' },
      { id: '02-bonnets', route: '/', selector: '#bonnets', caption: 'Three bonnets, two sides each, with a swatch card of all six sides beside the heading' },
      { id: '03-cherry-on-top', route: '/', selector: '#bonnet-cherry-on-top', caption: 'One bonnet to a screen. A lit Print and Solid switch turns the photo over' },
      { id: '04-turned', route: '/', selector: '#bonnet-cherry-on-top', desktopOnly: true, caption: 'The switch on Solid: Cherry on top turned over to its wine red side', action: async (page) => {
        await page.locator('#bonnet-cherry-on-top label', { hasText: 'Solid' }).first().click();
        await page.waitForTimeout(1200);
      } },
      { id: '05-crew', route: '/', selector: 'figure.crew', caption: 'The crew photo, with a tag on every bonnet that goes straight to it' },
      { id: '06-question', route: '/', selector: '#words-title', desktopOnly: true, caption: 'Do I need a bonnet? The brand’s own answer, row by row' },
      { id: '07-wake-up', route: '/', selector: '.words__close', desktopOnly: true, caption: 'The brand’s line, “wake up. Slay. Repeat.”, in the handwriting from its cards', action: async (page) => {
        await page.evaluate(() => {
          const r = document.querySelector('.words__close').getBoundingClientRect();
          scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2);
        });
        await page.waitForTimeout(900);
      } },
      { id: '08-wear-it', route: '/', selector: '#eve-title', desktopOnly: true, caption: 'For sleeping, lounging or out and about, with a photo for each' },
      { id: '09-fine-print', route: '/', selector: 'section.fine', desktopOnly: true, caption: 'The fine print, in big letters, set as woven labels' },
      { id: '10-shop', route: '/shop', desktopOnly: true, caption: 'The shop: all three bonnets, each with its own switch' },
      { id: '11-up-close', route: '/shop/cherry-on-top', caption: 'Up close: a gallery of the bonnet’s photos, with the facts folded under Description' },
      { id: '12-bag', route: '/shop/cherry-on-top', caption: 'The bag, with one bonnet in it. Shipping is free, and checkout goes to Stripe’s own page', action: async (page) => {
        await page.locator('main button', { hasText: 'Add to bag' }).first().click();
        await page.waitForTimeout(900);
        await page.goto('https://zazasilks.site/cart', { waitUntil: 'networkidle', timeout: 45000 });
        await page.waitForTimeout(2500);
      } },
    ],
  },

  // C4Site's website, first shot 30 Oct 2026. No frame shows a price, the
  // footer (it names the operator) or the About page (it shows the co-founder):
  // C4Site's own HQ owns its offers, prices and team.
  // Retaken 5 Dec 2026 from the live site, after C4Site's release fd5eb4a went
  // live that evening (an earlier run straddled it). The eight
  // laptop and five phone frames keep their ids, and the new pages since
  // October get frames from 09 on. Page views only: nothing is typed, nothing is
  // sent through the prompt enhancer, and no form is touched. The only clicks
  // are the glass folder and Look inside, as before, and one industry chip on
  // How industries use AI. How sessions work has no frame: it sets out
  // C4Site's session formats, which are its HQ's to describe. Cloudflare Web Analytics
  // and every /api/ call are blocked, so a run isn't counted as visits and can't
  // reach the forms or the enhancer. No frame names a person, so the tool
  // training chart is Gemini's (ChatGPT's names an executive). The site's
  // content security policy refuses recapture.mjs's style tag, so motion isn't
  // frozen here: the frames wait for it to finish instead. Every move is
  // downward from the top of the page, because scrolling up brings back the
  // site's slim header. Captions match caseStudyData.jsx.
  'c4site-com-au': {
    site: 'https://c4site.com.au',
    channel: 'chrome',
    block: [/cloudflareinsights\.com|\/cdn-cgi\/rum|\/api\//],
    targets: [
      { id: '01-home', route: '/', settle: 4500, action: c4siteFilmEnd, caption: 'The home page’s chalk word-search film ends on C4Site’s logo and a dictionary entry for the name, above the heading and the two actions' },
      /* On a phone the first screen cuts the line under the cards, so the
         frame starts under the menu and stops above the price. */
      { id: '02-schools', route: '/ai-training-for-schools/', action: byWidth(null, scrollToY(100)), caption: 'The schools page pins three picture cards to the board, with the machine’s wrong answer chalked beside them' },
      { id: '03-rules', route: '/ai-training-for-schools/', selector: '#safety', desktopOnly: true, caption: 'The schools page sets out the rules C4Site follows in a chalk frame on the board' },
      /* Both widths end just under the next row's labels, above its drawings.
         No selector, so the only move is down from the top. */
      { id: '04-library', route: '/library/', action: byWidth(lift('#lib-try-h', 111), lift('#lib-try-h', 28)), caption: 'The library’s activities sit on paper held to the board by a magnet' },
      { id: '05-folder', route: '/ai-training-for-business/', selector: '#keep', desktopOnly: true, caption: 'The sheets a team takes home sit in a glass folder, and each one is listed beside it' },
      /* On a phone the open folder pushes the list down, so the frame starts at
         the top of the section and ends under the third sheet's line. */
      { id: '06-folder-open', route: '/ai-training-for-business/', selector: '#keep', caption: 'The glass folder opens and fans out the three sheets a team takes home', action: async (page) => {
        await page.locator('#keep button.gf-hit').first().click();
        await page.waitForTimeout(2200);
        await byWidth(null, lift('#keep', -8))(page);
      } },
      /* At the very top the second pack's age range sits half under the bottom
         edge on a laptop. Ten pixels down it's whole. */
      { id: '07-packs', route: '/free-packs/', action: byWidth(scrollToY(10), null), caption: 'The free packs page shows the first pack and its cover in its first screen' },
      { id: '08-look-inside', route: '/free-packs/', selector: '#pk-head', desktopOnly: true, caption: 'Look inside opens two real pages of a pack in place', action: async (page) => {
        await page.locator('summary', { hasText: 'Look inside' }).first().click();
        await page.waitForTimeout(1500);
        /* Starts the frame under the first pack's blurb and ends it under the
           second pack's Look inside. */
        await lift('#pk-head', -242)(page);
      } },
      { id: '09-tools-hub', route: '/ai-in-your-tools/', action: byWidth(null, lift('main h1', 57)), caption: 'AI in your tools opens on a search for the guides and a diagram that joins the AI assistants to the tools a team already uses' },
      /* The guide's first screen would cut The short version in half, so the
         frame starts under the menu, above the guide's breadcrumb. */
      { id: '10-guide', route: '/ai-in-your-tools/microsoft-365/', action: byWidth(lift('#short-h', 701), lift('main h1', 123)), caption: 'The Microsoft 365 guide opens on a diagram of which assistants can read it and which can make changes' },
      { id: '11-guide-connect', route: '/ai-in-your-tools/microsoft-365/', desktopOnly: true, action: lift('#connect-h', 327), caption: 'Further down the guide, Connect another AI has a tab for each assistant, with what it can see and do' },
      { id: '12-enhancer', route: '/prompt-enhancer/', action: byWidth(null, lift('main h1', 104)), caption: 'The prompt enhancer opens on an empty box, with a puppy and the heading above it' },
      { id: '13-prompt-guide', route: '/prompt-enhancer/', desktopOnly: true, action: lift('#peg-tools-h', 37), caption: 'Further down, the prompt engineering guide sets out one job the way each maker’s guide suggests, with a button to rewrite a prompt for that assistant' },
      /* Law's first card is too tall to fit under the chips, so the frame
         presses the Accounting and finance chip, whose deck fits. */
      { id: '14-industries', route: '/how-industries-use-ai/', desktopOnly: true, action: async (page) => {
        await page.locator('section button', { hasText: 'Accounting and finance' }).first().click();
        await page.waitForTimeout(1500);
        await lift('#ix-cases', 31)(page);
        await page.waitForTimeout(600);
      }, caption: 'How industries use AI deals out one documented case at a time, with a chip for each of the 12 industries' },
      { id: '15-data', route: '/where-your-data-goes/', action: byWidth(lift('#dr-short-h', 142), lift('#dr-short-h', 30)), caption: 'Where your data goes gives the short answer first, then a table of which plans train on what you type' },
      { id: '16-rules-say', route: '/what-the-rules-say/', desktopOnly: true, action: lift('#ru-sec-courts-h', 421), caption: 'What the rules say lets a reader pick what matters to them, and lists each document under its date' },
      { id: '17-sounded-right', route: '/it-sounded-right/', action: byWidth(liftText('h2', 'Would you have caught', 47), liftText('h2', 'Would you have caught', 57)), caption: 'It sounded right puts each question’s source first, then marks every model’s answer Right or Wrong' },
      { id: '18-templates', route: '/templates/', desktopOnly: true, action: lift('#tp-ai-policy', 77), caption: 'The templates page pins the one-page AI policy to the paper as a sheet, beside the steps for filling it in' },
      { id: '19-agent', route: '/library/', desktopOnly: true, action: lift('#lib-agent-h', 62), caption: 'The library joins an agent to six apps, and a reader picks one of three jobs and watches it work' },
      /* The chart draws its line once it's on screen and is still by 4.9 s. */
      { id: '20-chart', route: '/gemini-training-perth/', desktopOnly: true, caption: 'A tool training page charts the monthly users Google has published for the Gemini app', action: async (page) => {
        await lift('#how-many', -1)(page);
        await page.waitForTimeout(6000);
      } },
    ],
  },

  // S1XTEEN, an unofficial concept, first shot 30 Oct 2026 for its case study.
  // Its concept notice stays in the frame on purpose, as with the others.
  // Just listen streams an episode from the crew's own podcast feed.
  's1xteen-concept-vercel-app': {
    site: 'https://s1xteen-concept.vercel.app',
    channel: 'chrome',
    block: [/\/_vercel\/(insights|speed-insights)\//],
    targets: [
      { id: '01-hero', route: '/', settle: 4500, caption: 'The name breaks up every second or two, over a black-and-white cut of the crew’s own sessions and concert reels' },
      { id: '02-show', route: '/', selector: '#show', caption: 'The Show. Both series in one quiet list, each episode with Watch, and Just listen where there’s audio' },
      { id: '03-listen', route: '/', selector: '#show', desktopOnly: true, caption: 'Just listen plays the episode from the podcast feed, drawn as a voice-memo waveform', action: async (page) => {
        await page.locator('#show button', { hasText: 'Just listen' }).first().click();
        await page.waitForTimeout(7000);
      } },
      { id: '04-nights', route: '/', selector: '#nights', caption: 'Nights. Every night S1XTEEN hosted, powered, supported or was part of, newest first' },
      { id: '05-room', route: '/', selector: '#room-title', desktopOnly: true, caption: 'In the room since 2022: the crew’s own photos from Perth’s big nights, each with its credit' },
      { id: '06-book', route: '/', selector: '#book', caption: 'Book the crew. As a concept, the form sends nothing, and says so' },
      { id: '07-night', route: '/nights/jeleel', caption: 'A night’s own page. The name glitches in over smoke, with the date and venue set large' },
      { id: '08-night-photo', route: '/nights/jeleel', scrollTo: 700, desktopOnly: true, caption: 'The lead photo runs full width and drifts as you scroll, with the crew’s own words as white caption boxes' },
      { id: '09-not-on-the-list', route: '/nope', desktopOnly: true, caption: 'The 404: Not on the list' },
    ],
  },

  // Neu, first shot 4 Dec 2026 for its case study. The age gate asks once a
  // tab, so `session` answers yes before the site's scripts run. The film is
  // stopped on its first frame (stillFilm). Captions match caseStudyData.jsx.
  'neu-drink-concept-vercel-app': {
    site: 'https://neu-drink-concept.vercel.app',
    channel: 'chrome',
    block: [/\/_vercel\/(insights|speed-insights)\//],
    session: { 'neu-concept-age': 'yes' },
    targets: [
      { id: '01-hero', route: '/', settle: 3500, caption: 'NO BUBBLES. over Neu’s own cheers photo, with Find Neu near you as the first button' },
      { id: '02-banner', route: '/', selector: 'section[aria-label^="Neu campaign"]', desktopOnly: true, caption: 'Neu’s black-and-white campaign banner runs full width under the hero' },
      { id: '03-film', route: '/', selector: '#the-can', action: stillFilm, caption: 'The product film. The can turns slowly in mid-air, and the name of the flavour facing the lens turns white' },
      { id: '04-neighbourhood', route: '/', selector: '#neighbourhood', action: lift('#neighbourhood [class*="columns"]', 30), caption: 'The Neu Neighbourhood: photos from Neu’s own Instagram, each with its place and date' },
      { id: '05-finder', route: '/find', action: findNear('2026'), caption: 'Neu near you. Type a postcode and the ten closest places come up, each with its distance and directions' },
    ],
  },

  // The WA Police Force concept, first shot 4 Dec 2026 for its case study.
  // 01-hero also refreshes the frame the About page has shown since September.
  // Captions match caseStudyData.jsx.
  'wapf-concept-vercel-app': {
    site: 'https://wapf-concept.vercel.app',
    channel: 'chrome',
    block: [/\/_vercel\/(insights|speed-insights)\//],
    targets: [
      { id: '01-hero', route: '/', settle: 3500, caption: 'The first screen. The three numbers to call sit under the crest, and the panel says how many station counters are open right now' },
      { id: '02-triage', route: '/', selector: '#triage-h', caption: 'What do you need? Three options sorted by how urgent it is: 000, 131 444 or Crime Stoppers' },
      { id: '03-map', route: '/map', action: twoAm, caption: 'The station map with its time moved to 2 am on a Friday, when 17 of the 159 counters are open' },
      { id: '04-open-24-hours', route: '/open-24-hours', selector: '#distance-h', caption: 'The stations furthest from a counter that never closes, by straight-line distance' },
      { id: '05-statistics', route: '/statistics', selector: '#groups-h', desktopOnly: true, caption: 'The force’s own published counts for six offence groups, each drawn with its 25-month trend' },
    ],
  },

  // Tidy Gardens Australia, re-shot 28 Nov 2026 from the refurbished site, which
  // went live that day in a look taken from Mark's trailer sign. Names that still
  // fit a page are kept (01-hero, desktop 04 to 10, mobile 02 to 05). The home
  // page's sections are new, so are its frames, and the old 02-home-vine and
  // 03-home-services were retired. The margin motifs show part-way down a page,
  // so the frames that name one are shot there. Vercel Web Analytics is blocked
  // so a capture run isn't counted as visits in Mark's report. `cover` also
  // shoots the first screen at 1600 x 1000 for the case study's cover and share
  // image. Captions match caseStudyData.jsx.
  // On 4 Dec 2026 mowing went from $40 to $50 and the hourly wording became
  // "Priced by the job". The frames that show a price were retaken on 5 Dec with
  //   --only 01-hero,02-prices,03-lawn-care,06-prices,cover
  // and the rest were left as they were.
  // Mark's Quotr price guide went live under the price board on 6 Dec 2026, and
  // its four frames were added on 7 Dec with
  //   --only 13-guide-question,14-guide-price,07-guide-question,08-guide-price
  // The guide is live and emails Mark, so the whole run is getOnly: anything
  // that isn't a GET or a HEAD is refused, in the frame as well. Nothing is
  // typed into the guide and its send form is never opened.
  'tidygardens-com-au': {
    site: 'https://tidygardens.com.au',
    getOnly: true,
    block: [/\/_vercel\/(insights|speed-insights)\//],
    cover: { file: 'tidy-gardens-australia.png', width: 1600, height: 1000 },
    targets: [
      { id: '01-hero', route: '/', caption: 'The home page opens on Mark’s photos of one back yard, before and after, and the line between the two slides across once as it loads. The headline is the tagline on his trailer sign' },
      { id: '02-prices', route: '/', selector: '#prices', desktopOnly: true, action: lift('#prices-title', 130), caption: 'The price list: one row per service, each with Mark’s photo of the work and how it’s priced. See prices on the first screen comes straight here' },
      { id: '06-prices', route: '/', selector: '#prices', mobileOnly: true, caption: 'The price list on a phone' },
      { id: '13-guide-question', route: '/', desktopOnly: true, action: tidyGuide('What do you need done?'), caption: 'The Quotr price guide sits under the price list, in the site’s own type and brown. The customer picks the job and the price shows straight away' },
      { id: '14-guide-price', route: '/', desktopOnly: true, action: tidyGuide(), caption: 'This is the guide’s price page. Send this to them opens a short form, and Mark gets the customer’s answers and this price by email' },
      { id: '07-guide-question', route: '/', mobileOnly: true, action: tidyGuide('What do you need done?'), caption: 'This is the price guide on a phone, with a job picked' },
      { id: '08-guide-price', route: '/', mobileOnly: true, action: tidyGuide(), caption: 'This is the price on a phone, before the customer sends it to Mark' },
      { id: '03-install', route: '/', selector: '#one-stop-title', desktopOnly: true, action: lift('#one-stop-title', 100), caption: 'The one-stop shop as a ruled list, then one front yard going from the old reticulation to new turf in seven of Mark’s photos, in the order the job happened' },
      { id: '11-quote', route: '/', selector: '#quote', desktopOnly: true, caption: 'The quote form sits on a white board inside the brown strip. The trailer sign carries Mark’s email and website in the same strip along its foot' },
      { id: '04-reticulation', route: '/reticulation', desktopOnly: true, caption: 'Reticulation. Each service page opens like the sign, with the lettering on a white board and the brown strip underneath, and the poly pipe runs down the margin' },
      { id: '02-reticulation', route: '/reticulation', mobileOnly: true, caption: 'Reticulation on a phone: Mark’s photo first, then the lettering' },
      { id: '05-reticulation-pipe', route: '/reticulation', selector: 'section[aria-labelledby="ba-title"]', desktopOnly: true, caption: 'Three reticulation jobs as before and after photos, each with a line to drag. In the margin, the poly pipe fills with water as you scroll' },
      { id: '06-lawn-care', route: '/lawn-care', selector: 'section[aria-labelledby="ba-title"]', desktopOnly: true, action: readTo('section[aria-labelledby="ba-title"]', 80), caption: 'Lawn care. The mower cuts the long grass in the margin as you scroll, beside the before and after of a new lawn' },
      { id: '03-lawn-care', route: '/lawn-care', mobileOnly: true, caption: 'Lawn care on a phone' },
      { id: '07-garden-maintenance', route: '/garden-maintenance', selector: 'section[aria-labelledby="group-0"]', desktopOnly: true, caption: 'Garden maintenance, set out in ruled lists where the old site had icon cards. The vine grows down the margin as you read' },
      { id: '12-mini-loader', route: '/cleanups-machinery', selector: 'section[aria-labelledby="group-0"]', desktopOnly: true, action: lift('#group-0', 130), caption: 'Mini loader and clean-ups, with Mark’s photo of the UHI mini loader, which comes with an operator' },
      { id: '08-gallery', route: '/gallery', scrollTo: 420, desktopOnly: true, caption: 'The gallery, in Mark’s photos from his jobs' },
      { id: '04-gallery', route: '/gallery', mobileOnly: true, caption: 'The gallery on a phone' },
      { id: '09-why-choose-us', route: '/why-choose-us', desktopOnly: true, caption: 'Why us, beside a photo of Mark’s trailer, the sign the whole look is taken from' },
      { id: '10-contact', route: '/contact', desktopOnly: true, caption: 'Contact: the quote form, with the phone number and email beside it' },
      { id: '05-contact', route: '/contact', mobileOnly: true, caption: 'Contact on a phone, with the call button above the form' },
    ],
  },

  // Quotr, C4's own price guide product, first shot with this script on
  // 7 Dec 2026, the day after its flat home page went live. Every frame before
  // this showed the calculator site from before the November relaunch, and
  // those are retired. quotr.us is production, so the run is getOnly: anything
  // that isn't a GET or a HEAD is refused, nothing is signed up for or signed
  // in to, and the example and the builder are only tapped. reducedMotion
  // shows the first screen's flat question, which is the picture the drop
  // lands as. Cloudflare's visitor count and Vercel's are blocked so a run
  // isn't counted as visits. Captions match caseStudyData.jsx.
  'quotr-us': {
    site: 'https://quotr.us',
    getOnly: true,
    reducedMotion: true,
    block: [/\/cdn-cgi\/rum|cloudflareinsights\.com|\/_vercel\/(insights|speed-insights)\//],
    cover: { file: 'quotr.png', width: 1600, height: 1000 },
    targets: [
      { id: '01-first-screen', route: '/', settle: 3500, caption: 'On the first screen a drop falls from the logo and its splash lands as “How much?”. Scrolling melts the words into the Quotr wordmark' },
      { id: '02-example', route: '/', caption: 'The home page plays an example guide for a made-up dog groomer. Each answer carries its own price, and the price so far shows as you tap', action: async (page) => {
        const place = byWidth(liftText('h2', 'This is what your customer', 100), lift(QUOTR_EXAMPLE, 76));
        await place(page);
        await playGuide(QUOTR_EXAMPLE, GROOM, 'How big is your dog?')(page);
        await place(page);
      } },
      { id: '03-enquiry', route: '/', caption: 'Under it, the example enquiry fills in as the guide is played, with every answer and the price the customer saw', action: async (page) => {
        /* On a laptop the foot of the example's frame reaches into this
           section, so the frame's send button is kept whole above the heading. */
        const place = byWidth(liftText('h2', 'The enquiry arrives', 150), liftSection('The enquiry arrives', 68));
        await place(page);
        await playGuide(QUOTR_EXAMPLE, GROOM)(page);
        await place(page);
      } },
      { id: '04-builder', route: '/try', settle: 3500, caption: 'The builder at quotr.us/try, which anyone can open without signing up. A new guide is one blank card, and the owner taps it and types' },
      { id: '05-install', route: '/', action: byWidth(liftSection('Put it on your website', 150), liftSection('Put it on your website', 68)), caption: 'Putting it on a website takes one line of code. A business without a website can send the link instead' },
      { id: '06-pricing', route: '/', action: byWidth(liftSection('one price and everything', 120), liftText('h2', 'one price and everything', 96)), caption: 'One price for everything: $79 a month or $790 a year, with the first 30 days free and no card needed to start' },
    ],
  },

  // Sharp Bricklaying, first shot with this script on 5 Dec 2026, the day after
  // its upgrade went live (a brick red loader wall, the gallery opening on four
  // jobs, a white menu logo over photos, one body type scale, section motion)
  // and the day Luke's new photos went up. Every frame before this was a
  // May 2026 capture of the single-page site, and those are retired.
  // reducedMotion shoots the pages at rest: the loader is skipped, the
  // slideshow holds its opening photo and nothing waits to scroll in. The
  // slideshow and loader frames turn motion back on for themselves. Nothing is
  // typed into the enquiry form. On a phone the floating back-to-top button
  // sits over the story text and the job tabs, so those two phone frames hide
  // it. Captions match caseStudyData.jsx.
  'sharpbricklaying-com-au': {
    site: 'https://sharpbricklaying.com.au',
    reducedMotion: true,
    targets: [
      { id: '01-hero', route: '/', settle: 3500, caption: 'The first screen opens on Luke’s photo of a red brick wall under a blue sky. The headline and both buttons sit on solid green under the photo' },
      { id: '02-services', route: '/', selector: '#services', caption: 'Our Services. Each service has one of Luke’s photos beside its own words' },
      /* 5 Dec review: 03 ends in the gap above Our Name, Our Story. The laptop
         13 scrolls 9px. That keeps the menu in its top-of-page state, which it
         leaves after about 60px, and the bottom edge falls in the 9px with no
         ink between the two lines of Getting a useful quote back (measured on
         the live page: the first line and the right column's first heading end
         by 904px down the page, and the second line starts at 914px). The phone 13 keeps the top of
         the page. */
      { id: '03-provide', route: '/', action: liftText('h3', 'What We Can Provide', 172), desktopOnly: true, caption: 'What We Can Provide, with a photo of the round window under the heading' },
      { id: '04-story', route: '/', caption: 'Our Story, with Luke’s site sign and the 15+ years of experience badge', action: async (page) => {
        const phone = (page.viewportSize()?.width || 1440) < 800;
        await (phone ? lift('#about img', 140) : liftText('h2', 'Our Name, Our Story', 90))(page);
        await sharpPhoneButton(page);
      } },
      { id: '05-featured', route: '/', desktopOnly: true, action: lift('.featured__grid', 120), caption: 'Three of Luke’s jobs on the home page, each with a line about the work, and a link to the full gallery' },
      { id: '18-menu', route: '/', mobileOnly: true, caption: 'On a phone the menu opens over the whole screen', action: async (page) => {
        await page.locator('#nav-hamburger').click();
        await page.waitForTimeout(900);
      } },
      { id: '06-slideshow', route: '/', desktopOnly: true, caption: 'Later in the slideshow, three tall photos stand side by side on a wide screen', action: async (page) => {
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await page.reload({ waitUntil: 'load' });
        await page.waitForTimeout(17500);
      } },
      { id: '07-loader', route: '/', desktopOnly: true, caption: 'While the site loads, a wall in brick red builds course by course, then lifts to show the page', action: async (page) => {
        await page.evaluate(() => sessionStorage.removeItem('sharp_visited'));
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await page.reload({ waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(1400);
      } },
      { id: '08-gallery', route: '/gallery', settle: 3500, caption: 'The gallery opens on four finished jobs, each photo as Luke took it and each opening its own tab' },
      { id: '09-showcase', route: '/gallery', caption: 'One tab for each job. Glass Brick, Subiaco is open, with its photos and three short films', action: async (page) => {
        await liftText('h2', 'PROJECT SHOWCASE', 100)(page);
        await sharpPhoneButton(page);
      } },
      { id: '10-elephant', route: '/gallery', desktopOnly: true, caption: 'The Elephant, Springs tab, with a few lines on the job above its photos', action: async (page) => {
        await page.locator('#job-tab-elephant').click();
        await page.waitForTimeout(800);
        await lift('#job-panel-elephant', 96)(page);
      } },
      { id: '11-viewer', route: '/gallery', desktopOnly: true, caption: 'Any photo in a tab opens full size in the viewer, with arrows to the next', action: async (page) => {
        await lift('.gallery-job-panel.active .job-media-grid', 300)(page);
        await page.locator('.gallery-job-panel.active .job-media-grid img').first().click();
        await page.waitForTimeout(1500);
      } },
      { id: '12-services-page', route: '/services/', desktopOnly: true, caption: 'The services page, under the same green head as every inner page' },
      { id: '14-footer', route: '/services/', desktopOnly: true, action: lift('footer', -32), caption: 'The footer on every page, with the Master Builders WA member badge' },
      { id: '13-contact', route: '/contact', action: byWidth(scrollToY(9)), caption: 'Contact. The enquiry form sits on the green with Luke’s email and phone number' },
      { id: '15-articles', route: '/articles/', desktopOnly: true, caption: 'Site Notes lists the articles, newest first, with a line on each' },
      { id: '16-article', route: '/articles/brick-front-wall-approvals/', desktopOnly: true, caption: 'One article asks whether a brick front wall in Perth needs approval' },
      { id: '17-affiliates', route: '/partners/', desktopOnly: true, caption: 'The brands Luke works with, each with its logo and a link to its own site' },
    ],
  },

  // Evidence Advisory, first shot with this script on 9 Dec 2026, two days after
  // the redesign went live (7 Dec 2026: new type and buttons around the same 3D
  // phone, the firm's three questions where a percentage readout used to be,
  // and a still picture of the phone on phones). Every frame before this was a
  // July 2026 capture of the earlier design (commit be0a8065). They are all
  // replaced, and the five ids that no longer fit are retired. A C4 note from
  // October 2026 says the 3D phone crashed under headless Chromium. It renders
  // on installed Chrome (channel 'chrome') with the GPU flags, so this runs
  // that way. The home page's contact form posts to a PHP mail handler, so
  // getOnly refuses anything that could send it, and nothing is typed into it. The site loads no analytics on 9 Dec
  // 2026, and the block list is there in case it ever does. Captions match
  // caseStudyData.jsx.
  'evidenceadvisory-com-au': {
    site: 'https://evidenceadvisory.com.au',
    channel: 'chrome',
    args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
    getOnly: true,
    block: [/google-analytics\.com|googletagmanager\.com|\/cdn-cgi\/rum|cloudflareinsights\.com/],
    cover: { file: 'evidence-advisory.png', width: 1200, height: 630, action: eaArrival },
    targets: [
      { id: '01-hero', route: '/', settle: 4000, action: eaArrival, desktopOnly: true, caption: 'The home page opens on a smashed phone, its pieces hanging in the dark among numbered evidence markers' },
      { id: '02-hero-rebuilt', route: '/', action: eaRebuilt, desktopOnly: true, caption: 'Scrolling down puts the phone back together, and the lock screen shows the case file marked verified' },
      { id: '03-services', route: '/', action: eaLift('#services'), desktopOnly: true, caption: 'The home page sets out the four services, and each one links to a page of its own' },
      { id: '04-casework', route: '/', action: eaLift('#casework'), desktopOnly: true, caption: 'Three anonymised matters show the kind of casework the firm takes on' },
      { id: '05-digital-forensics', route: '/services/digital-forensics/', desktopOnly: true, caption: 'Each service has its own page, with a list of what the firm delivers beside how the work is done' },
      { id: '06-expertise-perth', route: '/expertise/digital-forensics-perth/', desktopOnly: true, caption: 'Digital Forensics in Perth is one of five pages written for clients in Perth and Joondalup, where the firm has its offices' },
      /* At the top of the page the laptop's bottom edge cuts the fourth article
         in half. 100px down, the header has gone over white space and the edge
         falls in the gap under the list (measured on the live page). */
      { id: '07-insights', route: '/insights/', desktopOnly: true, action: scrollToY(100), caption: 'The insights page lists four articles, each with its topic and reading time' },
      { id: '08-insight-article', route: '/insights/chain-of-custody-phone-evidence/', desktopOnly: true, caption: 'An article on phone evidence opens with its date and reading time, then the title and a short summary' },
      { id: '01-hero', route: '/', action: eaCheck, mobileOnly: true, caption: 'On a phone the home page shows a still picture of the phone in place of the 3D scene' },
      { id: '02-digital-forensics', route: '/services/digital-forensics/', mobileOnly: true, caption: 'On a phone a bar to call or discuss a matter stays along the foot of the screen' },
      { id: '03-insights', route: '/insights/', mobileOnly: true, caption: 'On a phone the insights page stacks each article’s title above its summary' },
      { id: '04-insight-article', route: '/insights/chain-of-custody-phone-evidence/', mobileOnly: true, caption: 'On a phone an article reads in one column under its title and summary' },
    ],
  },

  // CIA Solutions, first shot with this script on 9 Dec 2026, two days after
  // its redesign went live (7 Dec 2026: the menu bar is navy now, and the home
  // page opens on a photo of a course in progress, with the doors set out as
  // rows below it). Every frame before this was a September 2026 capture of
  // the old design (commit 6c956080), and each one is replaced. The contact
  // form posts to a PHP mail handler, so getOnly refuses anything that could
  // send it, and nothing is typed into it. The site loads no analytics on
  // 9 Dec 2026, and the block list is there in case it ever does. Captions
  // match caseStudyData.jsx.
  'ciasolutions-com-au': {
    site: 'https://ciasolutions.com.au',
    getOnly: true,
    block: [/google-analytics\.com|googletagmanager\.com|\/cdn-cgi\/rum|cloudflareinsights\.com/],
    cover: { file: 'cia-solutions.png', width: 1200, height: 630 },
    targets: [
      { id: '01-hero', route: '/', desktopOnly: true, caption: 'The home page opens with the year the practice began and a photo of a course in progress' },
      /* At the top of the page the laptop's bottom edge cuts through What we
         teach. Scrolling 24px takes only white space off the top and puts the
         edge in the gap under that heading (measured on the live page). */
      { id: '02-training', route: '/training/', desktopOnly: true, action: scrollToY(24), caption: 'The training page says who teaches the courses and where they run' },
      { id: '03-lab-builds', route: '/lab-builds/', desktopOnly: true, caption: 'The lab builds page counts seven laboratories delivered across three continents' },
      { id: '04-contact', route: '/contact/', desktopOnly: true, caption: 'The contact page sets the enquiry form beside the phone number and email address' },
      { id: '01-hero', route: '/', mobileOnly: true, caption: 'On a phone the course photo sits under the opening lines' },
      { id: '02-training', route: '/training/', mobileOnly: true, caption: 'On a phone the training page opens with where courses run and how many can join remotely' },
      /* At the top of the page the phone's bottom edge cuts the 7 in half.
         56px down the edge falls in the gap under Laboratories delivered
         (measured on the live page), and the logo row above the menu bar has
         gone off the top. No scroll keeps both the logo and the 7 whole, and
         the other two phone frames show the logo. Those two end on a photo
         with no words cut, so they stay at the top of the page. */
      { id: '03-lab-builds', route: '/lab-builds/', mobileOnly: true, action: scrollToY(56), caption: 'On a phone the lab builds page opens on a photo of a forensic laboratory’s sign' },
    ],
  },

  // Brady Electrical, first shot with this script on 10 Dec 2026, the night its
  // redesign went live (brady-electrical PR #4, squash-merged as 109c713). The
  // site is built around the photos from Brady's branding shoot now, so every
  // frame of the old design (first shot 9 Aug 2026) is replaced. 03-standard is
  // retired: the commissioning certificate it showed is gone. The quote form
  // emails Brady, so getOnly refuses anything that could send it, and nothing is
  // typed into it. reducedMotion shoots the pages at rest: the opening photos
  // show in colour at once and the feeder map is already energised. Captions
  // match caseStudyData.jsx.
  'bradyelectrical-com-au': {
    site: 'https://www.bradyelectrical.com.au',
    getOnly: true,
    reducedMotion: true,
    block: [/\/_vercel\/(insights|speed-insights)\/|google-analytics\.com|googletagmanager\.com/],
    targets: [
      { id: '01-hero', route: '/', desktopOnly: true, caption: 'Hero — the headline sits above a run of photos from Brady’s branding shoot, with Brady’s years on the tools and its warranty on a charcoal strip underneath' },
      { id: '02-services', route: '/', desktopOnly: true, action: atHeader('#services'), caption: 'Services — the first two of four service cards, each opening on its own photo' },
      /* The section starts on two tall photos and is taller than the screen.
         Climbing from the heading lands on the section's own top, so the frame
         holds both photos and the start of the charcoal panel under them. */
      { id: '03-four-words', route: '/', desktopOnly: true, action: atHeader('#why-heading', { panel: true }), caption: 'Built on four words — an underground control panel beside a wall-mounted head unit, above the line “Same standard, same care.”' },
      { id: '04-recent-work', route: '/', desktopOnly: true, selector: '#recent-work', caption: 'Recent work — the gallery opens on three of its ten photos, each labelled with the job and its type' },
      /* Desktop only: on a phone the map comes after the seven questions. */
      { id: '05-coverage', route: '/', desktopOnly: true, selector: '#faq', caption: 'Questions — the Perth feeder map sits beside the FAQ, which starts with “Do you cover my suburb?”' },
      { id: '06-contact', route: '/', desktopOnly: true, selector: '#contact', caption: 'Contact — the quote form sits beside a photo of the phone number printed on a Brady work shirt' },
      { id: '07-air-conditioning', route: '/air-conditioning', desktopOnly: true, caption: 'Air conditioning — the page opens on its own strip of shoot photos, ending on a smiling technician under the call button' },
      { id: '08-careers', route: '/careers', desktopOnly: true, caption: 'Careers — “Good sparks, wanted.” sits above four portraits of the crew' },
      { id: '01-hero', route: '/', mobileOnly: true, caption: 'Mobile — the photos stack under the headline, with a call and quote bar pinned to the foot of the screen' },
      { id: '02-services', route: '/', mobileOnly: true, action: atHeader('#services'), caption: 'Mobile — each service card stacks to one column with its photo above the words' },
      { id: '03-four-words', route: '/', mobileOnly: true, action: atHeader('#why-heading', { panel: true }), caption: 'Mobile — the two photos sit above the charcoal panel, where the four words begin' },
      { id: '04-recent-work', route: '/', mobileOnly: true, selector: '#recent-work', caption: 'Mobile — the gallery photos keep their labels underneath' },
      { id: '06-contact', route: '/', mobileOnly: true, selector: '#contact', caption: 'Mobile — the shirt photo sits above the heading and the number to call' },
      { id: '07-air-conditioning', route: '/air-conditioning', mobileOnly: true, caption: 'Mobile — the air conditioning page opens on a large photo of the smiling technician' },
      { id: '08-careers', route: '/careers', mobileOnly: true, caption: 'Mobile — the four crew portraits sit two by two under the headline' },
    ],
  },
};
