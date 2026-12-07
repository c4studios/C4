// Ported from c4studios/quotr, components/site/hero/drop.ts at commit
// b008287 (6 Dec 2026), for the Software section on /ServiceWeb
// (../SoftwareSection.jsx). It draws from ./outlines.js, which is
// components/site/logo/outlines.ts from the same commit. The timings, the
// splash and the melt are Quotr's. Quotr's rise is kept but switched off
// here (RISES, below).
//
// On quotr.us the drop falls from the logo in the page's header, and the
// question is on the first screen, so the page's scroll from the top drives
// the change. Here the section has its own wordmark, part way down a long
// page. What changed for that:
//   - Everything is drawn on one layer over the section's stage. Quotr draws
//     the drip and the rise on a second layer over the whole window, because
//     its logo is in the header. This wordmark is in the stage.
//   - The change follows where the stage is in the window, read each frame.
//     Nothing is pinned or sticky.
//   - The splash waits until the question is in view, and plays once. While
//     the stage comes up the window, the drop forms on the Q with the scroll
//     (LEAD), and the splash carries on from there. A visitor who first
//     meets the section well past where the change starts, or with it
//     already on screen, gets it as it stands, with no splash.
//   - The clock runs only while the stage is on screen and something moves.
//   - Once the question has set, it holds a little longer before scrolling
//     can melt it, because a visitor is usually still scrolling when it lands.
//   - The wordmark the question melts into stays big, and the small one fades
//     out as it forms, so there is only ever one. On quotr.us the big one
//     rises into the logo in the header, which stays on screen. Here the
//     small one is at the top of the stage and scrolls away with it, so the
//     rise left the stage empty while a reader was on the words under it
//     (found in review on 7 Dec 2026). RISES turns Quotr's rise back on.
//   - A pointer brushing a letter makes it jump only where there's a mouse.
//     A tap (a touch that lifts where it went down) still makes a letter
//     jump, once. A swipe to scroll doesn't.
//   - Quotr's line under the question, which changes as the question turns,
//     isn't ported, and neither is its three-second fallback for the flat
//     question. This page shows the flat question until the drop is ready.
//
// Quotr's own notes, with its header's logo read as the section's wordmark:
//
// After Harold Edgerton's milk-drop photographs. A drop swells on the ball
// of the Q in the logo, lets go and splashes on the question's second line.
// The splash throws up a crown, and each point of the crown flings a drop
// that lands as a letter of “How much?”, the quotation marks last. Once the
// letters have set, a pointer that brushes one makes it jump and flick a drop.
//
// Scrolling turns the question into the wordmark. Each letter melts back into
// a drop, and the drop runs to the letter of the wordmark nearest its own
// place along the line. The quotation marks keep their shape and glide into
// the Q. The closing one is the Q's own tail at a smaller size, and the
// opening one turns the right way up on its way. Further down, the wordmark
// rises and shrinks into the logo, which wobbles as it takes it. Scrolling
// back up runs all of it backwards.
//
// It is all SVG. The liquid edge is a blur cut off hard (gooFilter), so drops
// that touch run together, and it is on only while something is liquid.

import { BALL, BLUE, WORDMARK, flatPath, question } from './outlines';

const NS = 'http://www.w3.org/2000/svg';

// ── The letters, as path data in their own pictures (y runs down) ──────────

const pathOf = (p, top) => flatPath([p], top);

/** The question on two lines, drawn exactly as the section's flat picture draws it. */
const Q = question(2);
const Q_W = Q.w;
const Q_H = Q.top - Q.bottom;
/** The wordmark: the Q (its ring and comma in one), its crescent, then u, o, t and r. */
const M_W = WORDMARK.w;
const M_H = WORDMARK.top - WORDMARK.bottom;
const MARK_D = flatPath(WORDMARK.flat, WORDMARK.top);
/** The Q's comma and crescent where they sit in the wordmark: a closing quotation mark. */
const TAIL_COMMA = pathOf({ id: 'comma', glyph: 'qComma', x: 0, y: 0 }, WORDMARK.top);
const TAIL_CRESCENT = pathOf({ id: 'crescent', glyph: 'qCrescent', x: 0, y: 0 }, WORDMARK.top);
/** The Q's ring on its own. With the tail it is the whole Q. */
const RING_D = pathOf({ id: 'ring', glyph: 'qRing', x: 0, y: 0 }, WORDMARK.top);
/** The ball of the comma, in the wordmark's picture: where the drop swells. */
const BALL_AT = { x: BALL.cx, y: WORDMARK.top - BALL.cy, r: BALL.r };

// ── When things happen ─────────────────────────────────────────────────────

/** The drip, in seconds: it swells from T_DRIP, lets go at T_DETACH and lands at T_IMPACT. */
const T_DRIP = 0.15;
const T_DETACH = 0.72;
const T_IMPACT = 1.12;
/**
 * Shares of the change into the wordmark. A letter melts for MELT and its drop
 * runs for RUN. A letter of the wordmark spreads for SPREAD from the first
 * drop to reach it. The quotation marks are home at QUOTES_HOME.
 */
const MELT = 0.2;
const RUN = 0.26;
const SPREAD = 0.22;
const QUOTES_HOME = 0.5;
/** Where the clock starts when the splash isn't played: long after everything has set. */
const SETTLED = 60;
/** How long a wobble or a loose drop takes to come to rest, in seconds. */
const REST = 1.2;
/**
 * How long the question holds after it sets before scrolling can start to
 * melt it, and how long the hold takes to let go, in seconds. Quotr's first
 * screen uses 0.45 and 0.4.
 */
const HOLD = 0.9;
const LET_GO = 0.5;
/** The splash starts when the foot of the question is this far down the window. */
const START_AT = 0.92;
/**
 * Before that, the drop forms on the Q as the stage comes up the window, so
 * the room for the question is never just empty. It follows the scroll up to
 * this time on the drip's clock, just short of letting go (T_DETACH), and
 * the splash carries on from there.
 */
const LEAD = 0.62;
/** The change ends with the wordmark home this many pixels under the site's bar. */
const END_GAP = 24;
/**
 * Whether the big wordmark rises into the small one, as it does into the
 * header's logo on quotr.us. Off: the big one stays, and the small one fades
 * out while the big one forms (see the top of this file).
 */
const RISES = false;

// ── Small helpers ──────────────────────────────────────────────────────────

/** Keeps v between a and b. Not-a-number comes out as a, so it can't reach a drawing. */
const clamp = (v, a = 0, b = 1) => (v > a ? (v < b ? v : b) : a);
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut3 = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (a, b, t) => {
  const x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};
/** A damped spring, 1 at t = 0. */
const wobble = (t, freq, damp) => (t < 0 ? 0 : Math.exp(-damp * t) * Math.cos(freq * t));

/**
 * Moves v toward the target over dt seconds: quickly at first, and never
 * slower than 0.8 a second, so it always arrives. The change follows the
 * scroll this way, a moment behind, so a flick of the thumb still plays it.
 */
function chase(v, target, dt) {
  if (!Number.isFinite(v)) return target;
  if (dt <= 0) return v;
  const d = target - v;
  let step = d * (1 - Math.exp(-dt / 0.14));
  const least = dt * 0.8;
  if (Math.abs(step) < least) step = Math.sign(d) * Math.min(Math.abs(d), least);
  return v + step;
}

function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  parent.appendChild(e);
  return e;
}

/** A liquid edge: a blur, then the blur cut off hard, so drops that touch run together. */
function gooFilter(defs, id, sd) {
  const f = el('filter', { id, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' }, defs);
  const blur = el('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: sd }, f);
  el('feColorMatrix', { values: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10' }, f);
  return {
    blur,
    region(x, y, w, h) {
      f.setAttribute('x', String(x));
      f.setAttribute('y', String(y));
      f.setAttribute('width', String(w));
      f.setAttribute('height', String(h));
    },
  };
}

const boxFrom = (x0, y0, x1, y1) => ({
  x: x0,
  y: y0,
  w: x1 - x0,
  h: y1 - y0,
  cx: (x0 + x1) / 2,
  cy: (y0 + y1) / 2,
});
const union = (boxes) =>
  boxFrom(
    Math.min(...boxes.map((b) => b.x)),
    Math.min(...boxes.map((b) => b.y)),
    Math.max(...boxes.map((b) => b.x + b.w)),
    Math.max(...boxes.map((b) => b.y + b.h)),
  );

// ── The drop ───────────────────────────────────────────────────────────────

let made = 0;

/**
 * Starts the drop on a section's stage.
 *   art   the SVG laid over the whole stage, which the drop draws on
 *   slot  the box the question is fitted in, as the flat picture is
 *   logo  the section's own wordmark: the drop falls from it and returns to it
 *   intro true to wait for the question to come into view and splash it in,
 *         false to take the question over as it stands
 * Returns { dispose }, which takes everything it drew and set away again.
 */
export function createSectionDrop({ art, slot, logo, intro }) {
  const id = `lv-soft-drop-${++made}`;

  // ── Measure every glyph once ──
  const probe = el('g', { visibility: 'hidden' }, art);
  const boxOf = (d) => {
    const p = el('path', { d }, probe);
    const b = p.getBBox();
    p.remove();
    return boxFrom(b.x, b.y, b.x + b.width, b.y + b.height);
  };

  const defs = el('defs', null, art);
  const goo = gooFilter(defs, `${id}-goo`, 6);
  const liquid = el('g', { filter: `url(#${id}-goo)` }, art);
  const lettersG = el('g', null, liquid);
  const fxG = el('g', null, liquid);

  // The question's letters, with each quotation mark's comma and crescent kept together as one.
  const grouped = new Map();
  for (const p of Q.placed) {
    const key = p.id.startsWith('open-') ? 'open' : p.id.startsWith('close-') ? 'close' : p.id;
    grouped.set(key, [...(grouped.get(key) ?? []), p]);
  }
  const glyphBox = new Map();
  const units = [...grouped].map(([uid, placed]) => {
    const ds = placed.map((p) => pathOf(p, Q.top));
    placed.forEach((p, i) => glyphBox.set(p.id, boxOf(ds[i])));
    const box = union(placed.map((p) => glyphBox.get(p.id)));
    const d = ds.join('');
    const mask = el(
      'mask',
      { id: `${id}-m-${uid}`, maskUnits: 'userSpaceOnUse', x: -4000, y: -4000, width: 8000, height: 8000 },
      defs,
    );
    const circle = el('circle', { r: 0, fill: '#fff' }, mask);
    const g = el('g', { mask: `url(#${id}-m-${uid})` }, lettersG);
    const path = el('path', { d, fill: BLUE, 'fill-rule': 'evenodd' }, g);
    return {
      id: uid,
      d,
      box,
      quote: uid === 'open' || uid === 'close',
      full: Math.hypot(box.w, box.h) * 1.05,
      circle,
      path,
      kick: null,
      to: null,
      go: 0,
    };
  });
  const puddle = el('ellipse', { fill: BLUE, rx: 0, ry: 0 }, fxG);
  const crown = el('path', { fill: BLUE }, fxG);

  // ── What the question turns into as the page scrolls: the wordmark ──
  const tcB = boxOf(TAIL_COMMA);
  const tail = union([tcB, boxOf(TAIL_CRESCENT)]);
  const tailD = TAIL_COMMA + TAIL_CRESCENT;
  // The Q's ring grows out of drops like the other letters. Its comma and
  // crescent are the quotation marks themselves, which arrive whole.
  const markParts = [
    { id: 'q', d: RING_D },
    ...WORDMARK.flat
      .filter((p) => p.id !== 'q' && p.id !== 'crescent')
      .map((p) => ({ id: p.id, d: pathOf(p, WORDMARK.top) })),
  ];
  const markG = el('g', null, liquid);
  const marks = markParts.map(({ id: mid, d }) => {
    const box = boxOf(d);
    const { x: x0, y: y0 } = box;
    const x1 = box.x + box.w;
    const y1 = box.y + box.h;
    // The ring spreads from its left side, away from the tail.
    const o = mid === 'q' ? { x: x0 + 26, y: (y0 + y1) / 2 } : { x: box.cx, y: y0 + (y1 - y0) * 0.55 };
    const corners = [
      [x0, y0],
      [x1, y0],
      [x0, y1],
      [x1, y1],
    ];
    const full = 1.04 * Math.max(...corners.map(([x, y]) => Math.hypot(x - o.x, y - o.y)));
    const mask = el(
      'mask',
      { id: `${id}-mm-${mid}`, maskUnits: 'userSpaceOnUse', x: -4000, y: -4000, width: 8000, height: 8000 },
      defs,
    );
    const circle = el('circle', { r: 0, fill: '#fff', cx: o.x, cy: o.y }, mask);
    el('path', { d, fill: BLUE, 'fill-rule': 'evenodd', mask: `url(#${id}-mm-${mid})` }, markG);
    return { id: mid, box, o, full, circle, arrive: 1 };
  });
  // Left to right, each letter of the question feeds a letter of the wordmark
  // in the same order, so every letter of the wordmark gets at least one drop.
  const letters = units.filter((u) => !u.quote).sort((a, b) => a.box.cx - b.box.cx);
  const marksLR = [...marks].sort((a, b) => a.box.cx - b.box.cx);
  letters.forEach((u, i) => {
    u.to = marksLR[Math.floor((i * marksLR.length) / letters.length)];
    u.go = 0.04 + (0.12 * i) / (letters.length - 1);
  });
  for (const mk of marks) {
    mk.arrive = Math.min(1, ...letters.filter((u) => u.to === mk).map((u) => u.go + MELT + RUN));
  }
  // The quotation marks keep their shape the whole way, so they stay out of the liquid.
  const crispG = el('g', null, art);
  const qOpen = el('path', { d: tailD, fill: BLUE, 'fill-rule': 'evenodd' }, crispG);
  const qClose = el('path', { d: tailD, fill: BLUE, 'fill-rule': 'evenodd' }, crispG);
  // The closing quotation mark is the tail made smaller, and the opening one is it turned round.
  const closeComma = glyphBox.get('close-comma');
  const k2q = closeComma.w / tcB.w;
  const a2q = { k: k2q, x: closeComma.x - k2q * tcB.x, y: closeComma.y - k2q * tcB.y };
  const openU = units.find((u) => u.id === 'open');
  const openC = { x: openU.box.cx, y: openU.box.cy, k: glyphBox.get('open-comma').w / tcB.w };
  probe.remove();

  // ── The drip from the wordmark, and the wordmark's rise back into it, on top ──
  const dripGoo = gooFilter(defs, `${id}-drip`, 2);
  const dripG = el('g', { filter: `url(#${id}-drip)` }, art);
  const swell = el('circle', { fill: BLUE, r: 0 }, dripG);
  const dropEl = el('path', { d: TAIL_COMMA, fill: BLUE }, dripG);
  const riser = el('path', { d: MARK_D, fill: BLUE, 'fill-rule': 'evenodd' }, art);
  qOpen.style.display = qClose.style.display = riser.style.display = 'none';
  logo.style.transformOrigin = '50% 100%';

  // ── State ──
  let seed = 11;
  /** Seeded, so the splash is the same every time. */
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  let S = 1, ox = 0, oy = 0, W = 0, H = 0, R = 10, crownW = 100;
  let impact = { x: 0, y: 0 };
  let mx = 0, my = 0, morphLen = 1, flyLen = 1;
  /** The patch round the question and the wordmark, where everything liquid is while the page scrolls. */
  let near = { x: 0, y: 0, w: 0, h: 0 };
  /** Which patch the liquid edge is worked out over: the whole stage, or `near`. */
  let gooOver = '';
  /** Where the stage's top left is in the window, as of the last frame. */
  let vx = 0, vy = 0;
  /** In the stage: how far down the foot of the question is. */
  let slotFoot = 0;
  /** Where the stage's top is in the window when the question starts to melt. */
  let startLine = 0;
  /** Where the stage's top is when the drop starts to form, and when the splash starts. */
  let leadBegin = 0, leadEnd = 0;
  /** The wordmark, in the stage, and its size against the wordmark's picture. */
  let logoAt = { x: 0, y: 0, s: 1 };
  let beads = [];
  /** One circle for each letter's drop, kept from one layout to the next. */
  const beadEls = [];
  const drops = [];
  let setAt = 3;
  /** Holding the splash until the question is in view. Nothing is drawn meanwhile. */
  let waiting = Boolean(intro);
  let t = waiting ? 0 : SETTLED;
  // How far the change has got as shown, and where it is headed.
  let pmS = 0, pfS = 0, mT = 0, fT = 0;
  let snap = !waiting;
  let gooOn = true, dripOn = true, splashOn = true, spawned = false;
  let landed = false, landT = -1e9, kickAt = -1e9;
  let hover = null;
  let px = -1e5, py = -1e5, tapped = false;
  let squash = 0, lastTop = NaN;
  /** The stage is on screen, and has been wholly off it since it was last on. */
  let visible = false, wasAway = false;
  let raf = 0, last = 0, gone = false;

  function layout() {
    const a = art.getBoundingClientRect();
    const sr = slot.getBoundingClientRect();
    // Nothing to fit while the stage has no size (a printed page hides it).
    // The last layout stands until it has one again.
    if (!(a.width > 0 && a.height > 0 && sr.width > 0 && sr.height > 0)) return;
    W = a.width;
    H = a.height;
    gooOver = '';
    dripGoo.region(0, 0, W, H);
    // The question fitted in its box, as the flat picture is (xMidYMid meet).
    const r = { x: sr.left - a.left, y: sr.top - a.top, w: sr.width, h: sr.height };
    S = Math.min(r.w / Q_W, r.h / Q_H);
    ox = r.x + (r.w - Q_W * S) / 2;
    oy = r.y + (r.h - Q_H * S) / 2;
    lettersG.setAttribute('transform', `translate(${ox} ${oy}) scale(${S})`);
    // The drop lands in the middle of the second line, on its baseline.
    impact = { x: ox + (Q_W / 2) * S, y: oy + Q.top * S };
    R = 40 * S;
    crownW = Q_W * S * 0.36;
    // The wordmark forms at the letters' own size, centred under the question
    // and level with its foot.
    mx = ox + (Q_W * S - M_W * S) / 2;
    my = oy + Q_H * S - M_H * S;
    markG.setAttribute('transform', `translate(${mx} ${my}) scale(${S})`);
    // A drop on its way to the wordmark arcs up to about 140 of the picture's units above its path.
    const m = 160 * S;
    near = { x: ox - m, y: oy - m, w: Q_W * S + 2 * m, h: Q_H * S + 2 * m };
    // Where the wordmark sits, without the wobble it may be in the middle of.
    const was = logo.style.transform;
    logo.style.transform = '';
    const lr = logo.getBoundingClientRect();
    logo.style.transform = was;
    logoAt = { x: lr.left - a.left, y: lr.top - a.top, s: lr.height / M_H };
    slotFoot = r.y + r.h;
    // The change runs while the stage crosses the window: from where the
    // splash starts (the question's foot START_AT down the window) to the
    // wordmark sitting END_GAP under the site's bar. The question rests for
    // the first part, about two fifths, so it can be read in the middle of
    // the window. Then it melts into the wordmark, which rises into the
    // small one when RISES is on. With it off the melt keeps the same place
    // on the scroll, so the question rests for as long either way.
    // The bar's own height, read past the slide that hides it on phones, so
    // the bar coming and going never moves the change.
    const bar = document.querySelector('header.fixed');
    const barFoot = bar ? Math.max(0, bar.offsetTop + bar.offsetHeight) : 0;
    const vh = window.innerHeight;
    const from = START_AT * vh - slotFoot;
    // The drop forms from when the wordmark's foot comes up into the window.
    leadBegin = vh - (logoAt.y + lr.height);
    leadEnd = from;
    const to = barFoot + END_GAP - logoAt.y;
    const room = Math.max(0, from - to);
    morphLen = clamp(0.32 * room, 0.08 * vh, 0.3 * vh);
    flyLen = clamp(0.26 * room, 0.07 * vh, 0.26 * vh);
    startLine = to + flyLen + morphLen;
    plan();
  }

  function plan() {
    seed = 11;
    const order = [...units].sort((a, b) => a.box.cx - b.box.cx);
    // Letters first, nearest the splash first, and the quotation marks last of all.
    beads = order.map((u, k) => {
      const land = { x: ox + u.box.cx * S, y: oy + (u.box.y + u.box.h * (u.quote ? 0.5 : 0.45)) * S };
      const from = { x: impact.x + (k / (order.length - 1) - 0.5) * crownW, y: impact.y };
      const dist = Math.hypot(land.x - impact.x, land.y - impact.y);
      const t0 = T_IMPACT + 0.13 + rand() * 0.05;
      const flight =
        0.3 + 0.26 * clamp(dist / (Q_W * S * 0.5)) + (u.id === 'open' ? 0.16 : u.id === 'close' ? 0.24 : 0);
      const r = (u.quote ? 15 : 19) * S;
      beadEls[k] ??= el('circle', { fill: BLUE, r: 0 }, fxG);
      return { u, k, from, land, t0, t1: t0 + flight, r, el: beadEls[k] };
    });
    // The liquid sets this long after the last drop lands.
    setAt = Math.max(...beads.map((b) => b.t1)) + 0.35;
  }

  function spawn(x, y, vxs, vys, r) {
    drops.push({ x, y, vx: vxs, vy: vys, r, r0: r, age: 0, el: el('circle', { fill: BLUE, r: 0 }, fxG) });
  }

  /** Edgerton's coronet, side on and flat: a wall of liquid that flares out, with a point under every drop. */
  const tipX = (k, w) => impact.x - w / 2 + (w * (2 * k + 1)) / (2 * beads.length);
  const tipH = (k) => 0.86 + 0.14 * Math.cos((k / (beads.length - 1) - 0.5) * Math.PI);
  function crownPath(u) {
    const rise = smooth(0, 0.15, u) * (1 - smooth(0.2, 0.56, u));
    if (rise <= 0.001) return '';
    const h = rise * R * 4.4;
    const w = crownW * (0.55 + 0.45 * easeOut3(clamp(u / 0.3)));
    const base = w * 0.62;
    const n = beads.length;
    let d = `M${impact.x - base / 2} ${impact.y + 2}`;
    d += `L${impact.x - w / 2} ${impact.y - h * 0.4}`;
    for (let k = 0; k < n; k++) {
      const x = tipX(k, w);
      const half = w / (2 * n);
      // Up to the point, and round the bottom of the gap after it.
      d += `L${x} ${impact.y - h * tipH(k)}`;
      if (k < n - 1) d += `Q${x + half} ${impact.y - h * 0.18} ${x + 2 * half} ${impact.y - h * tipH(k + 1) * 0.55}`;
    }
    d += `L${impact.x + w / 2} ${impact.y - h * 0.4}L${impact.x + base / 2} ${impact.y + 2}`;
    d += `Q${impact.x} ${impact.y + R * 0.9} ${impact.x - base / 2} ${impact.y + 2}Z`;
    return d;
  }

  /**
   * Starts the splash once the question's foot is START_AT down the window.
   * A stage first met past where the question starts to melt (scrolling up
   * from below it, or after a jump past it) is shown as it stands instead.
   */
  function startIfDue(top) {
    if (!waiting || H <= 0) return;
    if (top + slotFoot > START_AT * window.innerHeight) return;
    waiting = false;
    // Scrolled down to on a window too short for the question to rest
    // before it melts, the splash still plays, and the melt waits for the
    // letters to set. Only a stage met well past the start is shown as is.
    if (startLine - top > 0 && top < leadEnd - 0.25 * window.innerHeight) {
      t = SETTLED;
      snap = true;
    } else {
      t = leadT(top);
    }
  }

  /** While waiting, the drip's clock as set by how far the stage has come up the window. */
  function leadT(top) {
    const span = leadBegin - leadEnd;
    return span > 0 ? LEAD * clamp((leadBegin - top) / span) : 0;
  }

  function frame(dt, a) {
    // Where the stage's top left is in the window now.
    vx = a.left;
    vy = a.top;
    // How far the page has scrolled past where the question starts to melt.
    const sc = startLine - vy;

    // The stage wholly out of the window, above it or below it: none of the
    // change can be seen, so it jumps to where the scroll says, and a splash
    // still playing ends.
    const away = vy + H <= 0 || vy >= window.innerHeight;
    if (away && !waiting && t < setAt + 0.85) t = SETTLED;

    // ── How far the question has turned into the wordmark (pm), and the
    // wordmark risen into the small one (pf). Nothing starts until the
    // letters have set and held, and on the way back the wordmark comes out
    // of the small one first.
    if (waiting) {
      pmS = pfS = mT = fT = 0;
    } else {
      const ready = clamp((t - setAt - HOLD) / LET_GO);
      const mS = clamp(sc / morphLen);
      const fS = RISES ? clamp((sc - morphLen) / flyLen) : 0;
      if (snap || away) {
        // Straight to where the scroll says.
        pmS = fS > 0 ? 1 : Math.min(mS, ready);
        pfS = pmS >= 0.96 ? fS : 0;
        // A wordmark found already home doesn't wobble as if it had just landed.
        if (pfS >= 1) landed = true;
        snap = false;
      }
      // By 0.96 the wordmark is whole and set, so it may start for the small one.
      fT = pmS >= 0.96 ? fS : 0;
      pfS = chase(pfS, fT, dt);
      mT = pfS > 0 ? 1 : Math.min(mS, ready);
      pmS = chase(pmS, mT, dt);
    }
    const pm = pmS;
    const pf = pfS;

    // ── The drip, from the Q in the wordmark ──
    if (t < T_IMPACT + 0.3) {
      const bx = logoAt.x + BALL_AT.x * logoAt.s;
      const by = logoAt.y + BALL_AT.y * logoAt.s;
      const br = BALL_AT.r * logoAt.s;
      const sw = smooth(T_DRIP, T_DETACH, t) * (1 - smooth(T_DETACH, T_DETACH + 0.2, t));
      swell.setAttribute('cx', String(bx));
      swell.setAttribute('cy', String(by));
      swell.setAttribute('r', String(t > T_DRIP && t < T_DETACH + 0.25 ? br * (1 + 0.7 * sw) : 0));
      if (t >= T_DRIP && t < T_IMPACT) {
        let x, y, k, ang;
        if (t < T_DETACH) {
          const e = easeInOut(clamp((t - T_DRIP) / (T_DETACH - T_DRIP)));
          x = bx;
          y = by + br * (0.5 + 3.4 * e);
          k = (br * (0.35 + 1.1 * e)) / BALL_AT.r;
          ang = 180;
        } else {
          // It falls to the splash, turning to point the way it travels.
          const e = clamp((t - T_DETACH) / (T_IMPACT - T_DETACH));
          const sx = bx, sy = by + br * 3.9;
          const tx = impact.x, ty = impact.y - R * 0.6;
          x = lerp(sx, tx, easeInOut(e));
          y = lerp(sy, ty, e * e);
          k = lerp(br * 1.45, R, e * e) / BALL_AT.r;
          const e0 = Math.max(0, e - 0.02);
          const x0 = lerp(sx, tx, easeInOut(e0)), y0 = lerp(sy, ty, e0 * e0);
          ang = x === x0 && y === y0 ? 180 : (Math.atan2(x - x0, -(y - y0)) * 180) / Math.PI;
        }
        dropEl.setAttribute(
          'transform',
          `translate(${x} ${y}) rotate(${ang}) scale(${k}) translate(${-BALL_AT.x} ${-BALL_AT.y})`,
        );
        dropEl.style.display = '';
      } else {
        dropEl.style.display = 'none';
      }
    } else if (dripOn) {
      dripOn = false;
      swell.setAttribute('r', '0');
      dropEl.style.display = 'none';
      dripG.removeAttribute('filter');
    }

    // ── The splash ──
    const u = t - T_IMPACT;
    if (u > 0 && u < 0.75) {
      const grow = easeOut3(clamp(u / 0.22));
      const fade = 1 - smooth(0.18, 0.75, u);
      puddle.setAttribute('cx', String(impact.x));
      puddle.setAttribute('cy', String(impact.y + R * 0.15));
      puddle.setAttribute('rx', String(R * (1 + 3.6 * grow) * fade));
      puddle.setAttribute('ry', String(R * 0.42 * fade));
      if (!spawned) {
        spawned = true;
        for (let i = 0; i < 12; i++) {
          const s = (-0.5 + rand()) * 2.4;
          spawn(
            impact.x + s * R * 0.8,
            impact.y - R * 0.3,
            s * 260 + (rand() - 0.5) * 120,
            -(520 + rand() * 520),
            (3 + rand() * 4) * S * 1.4,
          );
        }
      }
      crown.setAttribute('d', crownPath(u));
      splashOn = true;
    } else if (splashOn) {
      splashOn = false;
      puddle.setAttribute('rx', '0');
      puddle.setAttribute('ry', '0');
      crown.setAttribute('d', '');
    }

    // ── Drops that become letters ──
    for (const b of beads) {
      const unit = b.u;
      let x = 0, y = 0, r = 0;
      if (u <= 0) {
        r = 0;
      } else if (t < b.t0) {
        // Riding the point of its spike as the crown rises.
        const rise = smooth(0, 0.15, u);
        const w = crownW * (0.55 + 0.45 * easeOut3(clamp(u / 0.3)));
        x = tipX(b.k, w);
        y = impact.y - rise * R * 4.4 * tipH(b.k);
        r = b.r * smooth(0.04, 0.14, u);
        b.from = { x, y };
      } else if (t < b.t1) {
        const q = (t - b.t0) / (b.t1 - b.t0);
        const arc = R * 2.2 + Math.abs(b.land.x - b.from.x) * 0.22;
        x = lerp(b.from.x, b.land.x, q);
        y = lerp(b.from.y, b.land.y, q) - arc * 4 * q * (1 - q);
        r = b.r;
      } else {
        x = b.land.x;
        y = b.land.y;
        r = b.r * (1 - smooth(b.t1, b.t1 + 0.24, t));
      }
      // The letter spreads out from where its drop landed.
      const lx = (b.land.x - ox) / S;
      const ly = (b.land.y - oy) / S;
      const spread = t >= b.t1 ? easeOut3(clamp((t - b.t1) / 0.4)) : 0;
      let mr = t >= b.t1 ? b.r / S + (unit.full - b.r / S) * spread : 0;
      let pull = 1;

      // ── Scrolling pulls it back into a drop, and the drop runs to the wordmark ──
      if (pm > 0) {
        if (unit.quote) {
          mr = 0; // the quotation marks travel as copies of the Q's tail, below
        } else if (unit.to) {
          const m1 = unit.go + MELT;
          const a1 = m1 + RUN;
          if (pm < m1) {
            const q = smooth(unit.go, m1, pm);
            mr = lerp(unit.full, (b.r / S) * 0.85, q);
            pull = 1 - 0.4 * q;
            x = b.land.x;
            y = b.land.y;
            r = b.r * smooth(unit.go + 0.05, m1, pm);
          } else {
            mr = 0;
            const tx = mx + unit.to.o.x * S;
            const ty = my + unit.to.o.y * S;
            const q = smooth(m1, a1, pm);
            const arc = R * 1.4 + Math.abs(tx - b.land.x) * 0.16;
            x = lerp(b.land.x, tx, q);
            y = lerp(b.land.y, ty, q) - arc * 4 * q * (1 - q);
            r = b.r * (1 - smooth(a1, a1 + 0.1, pm));
          }
        }
      }
      b.el.setAttribute('cx', String(x));
      b.el.setAttribute('cy', String(y));
      b.el.setAttribute('r', String(Math.max(0, r)));
      unit.circle.setAttribute('cx', String(lx));
      unit.circle.setAttribute('cy', String(ly));
      unit.circle.setAttribute('r', String(Math.max(0, mr)));

      // A squash on landing, and again when the pointer brushes it.
      let sq = t >= b.t1 ? 0.22 * wobble(t - b.t1, 17, 5.5) : 0;
      if (unit.kick !== null) sq += 0.13 * wobble(t - unit.kick, 19, 6);
      const ax = unit.box.cx;
      const ay = unit.quote ? unit.box.cy : unit.box.y + unit.box.h;
      const sx = 1 + sq - squash * 0.5;
      const sy = 1 - sq * 1.15 + squash;
      const pulled = pull < 1 ? `translate(${lx} ${ly}) scale(${pull}) translate(${-lx} ${-ly}) ` : '';
      unit.path.setAttribute('transform', pulled + `translate(${ax} ${ay}) scale(${sx} ${sy}) translate(${-ax} ${-ay})`);
    }

    // ── The wordmark grows out of the drops that reach it ──
    for (const mk of marks) {
      const q = easeOut3(clamp((pm - mk.arrive) / SPREAD));
      mk.circle.setAttribute('r', String(pm > mk.arrive ? lerp(19, mk.full, q) : 0));
    }

    // ── The quotation marks glide into the Q's tail, and the Q's ring grows round them ──
    const copies = pm > 0 && pf === 0;
    qOpen.style.display = qClose.style.display = copies ? '' : 'none';
    if (copies) {
      const e = smooth(0.06, QUOTES_HOME, pm);
      const hx = mx + tail.cx * S;
      const hy = my + tail.cy * S;
      const place = (path, from, rot0, rot1, tilt, k0, lift) => {
        const x = lerp(from.x, hx, e);
        const y = lerp(from.y, hy, e) - lift * 4 * e * (1 - e);
        const rot = lerp(rot0, rot1, e) + tilt * Math.sin(Math.PI * e);
        const s = lerp(k0 * S, S, e);
        // The scroll's jelly squash, which the quotation mark had, fades as it goes.
        const sq = squash * (1 - e);
        path.setAttribute(
          'transform',
          `translate(${from.x} ${from.y}) scale(${1 - sq * 0.5} ${1 + sq}) translate(${-from.x} ${-from.y}) ` +
            `translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(${-tail.cx} ${-tail.cy})`,
        );
      };
      // The closing mark is the tail already. The opening one turns the right way up on its way.
      place(qClose, { x: ox + S * (a2q.x + a2q.k * tail.cx), y: oy + S * (a2q.y + a2q.k * tail.cy) }, 0, 0, -28, a2q.k, 150 * S);
      place(qOpen, { x: ox + S * openC.x, y: oy + S * openC.y }, 180, 360, 0, openC.k, 40 * S);
    }

    // ── Loose drops ──
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.age += dt;
      d.vy += 2400 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.r = d.r0 * (1 - smooth(0.45, 1.0, d.age));
      if (d.r < 0.3 || d.y > H + 20) {
        d.el.remove();
        drops.splice(i, 1);
        continue;
      }
      d.el.setAttribute('cx', String(d.x));
      d.el.setAttribute('cy', String(d.y));
      d.el.setAttribute('r', String(d.r));
    }

    // ── The liquid sets: the edges sharpen, then the blur goes. It runs again
    // while the question turns into the wordmark, and sets again after.
    const settling = !waiting && t < setAt + 0.45;
    const sdIntro = settling ? 6 * S * 1.1 * (1 - smooth(setAt, setAt + 0.45, t)) : 0;
    const sdMorph = 6 * S * 1.1 * smooth(0, 0.12, pm) * (1 - smooth(0.8, 0.96, pm));
    if (settling || sdMorph > 0.01) {
      if (!gooOn) {
        liquid.setAttribute('filter', `url(#${id}-goo)`);
        gooOn = true;
      }
      // The splash and loose drops can be anywhere on the stage. While the
      // page scrolls, only the patch round the letters needs the work.
      const area = settling || drops.length > 0 ? 'all' : 'near';
      if (area !== gooOver) {
        gooOver = area;
        if (area === 'all') goo.region(0, 0, W, H);
        else goo.region(near.x, near.y, near.w, near.h);
      }
      goo.blur.setAttribute('stdDeviation', String(Math.max(0.01, sdIntro, sdMorph)));
    } else if (gooOn) {
      liquid.removeAttribute('filter');
      gooOn = false;
    }

    // ── Then the wordmark rises into the small one ──
    const home = pf >= 1;
    if (pf > 0) {
      markG.style.display = 'none';
      const e = smooth(0, 1, pf);
      const c0x = mx + (M_W * S) / 2;
      const c0y = my + (M_H * S) / 2;
      const c1x = logoAt.x + (M_W * logoAt.s) / 2;
      const c1y = logoAt.y + (M_H * logoAt.s) / 2;
      // Its size shrinks by the same share each step, as a thing does going away from you.
      const s = S * Math.pow(logoAt.s / S, e);
      riser.style.display = home ? 'none' : '';
      if (!home) {
        riser.setAttribute(
          'transform',
          `translate(${lerp(c0x, c1x, e)} ${lerp(c0y, c1y, e)}) scale(${s}) translate(${-M_W / 2} ${-M_H / 2})`,
        );
      }
      // The small wordmark steps aside while the big one is on its way, so
      // there is only ever one, and it is back the moment the big one lands.
      logo.style.opacity = home ? '' : String(1 - smooth(0, 0.12, pf));
    } else {
      markG.style.display = '';
      riser.style.display = 'none';
      // Without the rise, the small wordmark fades out as the big one forms,
      // and back in as it melts back into the question.
      logo.style.opacity = RISES || pm <= 0 ? '' : String(1 - smooth(0.5, 0.92, pm));
    }
    if (home && !landed) landT = t;
    landed = home;
    // The small wordmark takes the big one the way a drop lands: a quick wobble.
    const lw = landed ? 0.14 * wobble(t - landT, 18, 6) : 0;
    logo.style.transform = Math.abs(lw) > 0.001 ? `scale(${1 + lw}, ${1 - lw})` : '';

    // ── Once it has set, the pointer makes a letter jump and flick a drop ──
    if (!waiting && t > setAt && pm === 0) {
      const hx = px - vx;
      const hy = py - vy;
      let under = null;
      if (px > -1e4) {
        for (const b of beads) {
          const bx0 = ox + b.u.box.x * S - 6;
          const by0 = oy + b.u.box.y * S - 6;
          if (hx >= bx0 && hx <= bx0 + b.u.box.w * S + 12 && hy >= by0 && hy <= by0 + b.u.box.h * S + 12) under = b.u;
        }
      }
      if (under && under !== hover) {
        under.kick = t;
        kickAt = t;
        for (let i = 0; i < 2; i++) {
          spawn(hx + (rand() - 0.5) * 20, oy + under.box.y * S, (rand() - 0.5) * 240, -(380 + rand() * 200), (3 + rand() * 3) * S * 1.3);
        }
      }
      hover = under;
    }
    // A tap is a point in time. Kept, the page would carry letters under it
    // as it scrolls, and each would jump as if brushed.
    if (tapped) {
      tapped = false;
      px = py = -1e5;
      hover = null;
    }

    // Scrolling stretches the letters a little, like jelly, while they can be seen.
    const v = dt > 0 && Number.isFinite(lastTop) ? (lastTop - vy) / dt : 0;
    lastTop = vy;
    if (away) squash = 0;
    else if (dt > 0) squash += (clamp(v * 0.00018, -0.07, 0.07) - squash) * (1 - Math.exp(-dt / 0.09));
    if (Math.abs(squash) < 1e-4) squash = 0;
  }

  /** Something is still moving, or still on its way to where the scroll says. */
  const busy = () =>
    !waiting &&
    (t < setAt + REST ||
      pmS !== mT ||
      pfS !== fT ||
      drops.length > 0 ||
      t - kickAt < REST ||
      (landed && t - landT < REST) ||
      squash !== 0);

  function tick(now) {
    raf = 0;
    if (gone) return;
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    const a = art.getBoundingClientRect();
    startIfDue(a.top);
    if (waiting) t = leadT(a.top);
    else t += dt;
    frame(dt, a);
    if (visible && busy()) raf = requestAnimationFrame(tick);
  }
  /** Starts the clock if it has stopped. It only runs while the stage is on screen. */
  function wake() {
    if (raf || gone || !visible) return;
    last = performance.now();
    lastTop = NaN;
    raf = requestAnimationFrame(tick);
  }

  const onResize = () => {
    layout();
    wake();
  };
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const onPointer = (e) => {
    px = e.clientX;
    py = e.clientY;
    if (!visible) return;
    // Only a pointer over the stage can brush a letter.
    const r = art.getBoundingClientRect();
    if (py >= r.top && py <= r.bottom) wake();
  };
  // Brushing is for a mouse. On a touch screen a finger only passes over
  // the letters to scroll, so only a tap counts there: a touch that lifts
  // where it went down, on the stage.
  const onMove = (e) => {
    if (e.pointerType === 'mouse' && fine.matches) onPointer(e);
  };
  let downAt = null;
  const onDown = (e) => {
    if (e.pointerType === 'mouse') onPointer(e);
    else downAt = { x: e.clientX, y: e.clientY, at: e.timeStamp };
  };
  const onUp = (e) => {
    const d = downAt;
    downAt = null;
    if (!d || e.pointerType === 'mouse' || !visible) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10 || e.timeStamp - d.at > 500) return;
    const r = art.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return;
    tapped = true;
    onPointer(e);
  };
  const onCancel = () => {
    downAt = null;
  };
  // Only a mouse leaving the page takes the pointer away. A finger "leaves"
  // as soon as it lifts, before the tap's frame has run, and a tap clears
  // itself once that frame has used it (tapped).
  const onLeave = (e) => {
    if (e.pointerType === 'mouse') px = py = -1e5;
  };
  const sizes = new ResizeObserver(onResize);
  const seen = new IntersectionObserver((entries) => {
    const on = entries[entries.length - 1].isIntersecting;
    if (on === visible) return;
    visible = on;
    if (on) {
      // Back after being wholly off screen: straight to where the scroll
      // says, and a splash that was still playing has ended.
      if (wasAway) {
        snap = true;
        if (!waiting && t < setAt + 0.85) t = SETTLED;
      }
      wake();
    } else {
      wasAway = true;
    }
  });

  layout();
  // The first frame is drawn now, so a question taken over as it stands is
  // never missing for a frame.
  if (waiting) t = leadT(art.getBoundingClientRect().top);
  frame(0, art.getBoundingClientRect());
  sizes.observe(art);
  sizes.observe(slot);
  seen.observe(art);
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', onResize);
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onDown, { passive: true });
  window.addEventListener('pointerup', onUp, { passive: true });
  window.addEventListener('pointercancel', onCancel, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);

  return {
    dispose() {
      gone = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      sizes.disconnect();
      seen.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      art.replaceChildren();
      logo.style.removeProperty('opacity');
      logo.style.removeProperty('transform');
      logo.style.removeProperty('transform-origin');
    },
  };
}
