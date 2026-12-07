// Ported from c4studios/quotr, components/site/logo/outlines.ts at commit
// b008287 (7 Dec 2026), for the Software section on /ServiceWeb
// (../SoftwareSection.jsx). Only the TypeScript types were taken out. The
// code and its numbers are Quotr's, so the wordmark and the question drawn
// here match quotr.us. The paths named below are in the Quotr repo.
//
// ============================================================
// The Quotr wordmark, and the letters of the question it answers, as outlines.
//
// The blue wordmark only ever existed as a picture (public/quotr-logo.png,
// 4 Jul to 12 Nov 2026, and the three files Caleb sent on 27 Nov 2026). This
// file is that mark redrawn by construction: ellipses, circles and straight
// lines fitted to measurements of his sample, never traced from its pixels.
// `docs/landing-slice/README.md` lists every place the redraw departs from
// the sample. It is a working draft made by Claude, and nobody drew it by
// hand. `.impeccable/logo/` has the scripts that measured the sample and
// that lay the redraw over it.
//
// One unit is one pixel of the 953-wide sample. Every glyph sits on a
// baseline at y = 0 with y going UP, and starts at x = 0. The same data
// draws the flat mark, the flat question and the drop on the home page's
// first screen (components/site/hero/drop.ts), so they can never drift apart.
//
// The Q is three pieces. An open ring. A comma: the ball that curls into the
// ring, with a tail that tucks under the ring's end. And a crescent. The
// comma and the crescent together are a closing quotation mark, which is the
// idea the home page's first screen is built on.
// ============================================================



const rad = (deg) => (deg * Math.PI) / 180;
/** The point on an ellipse at an angle. */
const pt = (cx, cy, rx, ry, a) => ({
  x: cx + rx * Math.cos(rad(a)),
  y: cy + ry * Math.sin(rad(a)),
});
/** The angle at which an ellipse passes x, on its upper (+1) or lower (-1) half. */
const angAtX = (cx, rx, x, half) => {
  const a = (Math.acos(Math.max(-1, Math.min(1, (x - cx) / rx))) * 180) / Math.PI;
  return half === 1 ? a : -a;
};
const M = (x, y) => ({ t: "M", x, y });
const L = (x, y) => ({ t: "L", x, y });
const E = (cx, cy, rx, ry, a0, a1, cw = false) => ({
  t: "E", cx, cy, rx, ry, a0, a1, cw,
});
const C = (x1, y1, x2, y2, x, y) => ({ t: "C", x1, y1, x2, y2, x, y });
const ring = (cx, cy, rx, ry) => [
  M(cx + rx, cy),
  E(cx, cy, rx, ry, 0, 360),
];

// ── Measurements of the sample (caleb-27-nov-1.png, 953 x 352) ──────────
/** The sample's ink, averaged: rgb(7, 77, 232). */
export const BLUE = "#074de8";
/** x-height of u, o, r. */
const X = 143;
/** Height of H, h and the question mark. The sample has no capital but Q, so this is a choice. */
const CAP = 200;
/** A stem. The sample's stems measure 45 to 47. */
const STEM = 45.5;

// ── The letters of the wordmark ─────────────────────────────────────────

/** u. A bowl on a left stem, and a right stem that runs to the baseline. */
const U = (() => {
  const w = 142;
  const xr = w - STEM; // left edge of the right stem
  const aN = -angAtX(51, 51, xr, 1); // where the bowl meets that stem
  return {
    w,
    parts: [
      {
        outline: [
          M(0, X), L(0, 38),
          E(51, 38, 51, 42, 180, 360 + aN),
          L(xr, 0), L(w, 0), L(w, X), L(xr, X), L(xr, 53),
          E(71.5, 53, 25, 19, 0, -180, true),
          L(STEM + 1, X),
        ],
      },
    ],
  };
})();

/** o. Wider than it is tall outside, taller than wide inside. */
const O = { w: 159, parts: [{ outline: ring(79.5, 71, 79.5, 76.5), holes: [ring(79.5, 71, 34, 38.5)] }] };

/** t. A flat top, a bar at the x-height and a foot that turns right. */
const T = {
  w: 107.5,
  parts: [
    {
      outline: [
        M(23, 189), L(23, 144), L(0, 144), L(0, 109), L(23, 109), L(23, 36),
        E(65, 36, 42, 40, 180, 270),
        L(102.5, -4),
        E(102.5, 1, 5, 5, 270, 360),
        L(107.5, 34), L(78.5, 34),
        E(78.5, 43, 9, 9, 270, 180, true),
        L(69.5, 109), L(107.5, 109), L(107.5, 144), L(69.5, 144), L(69.5, 189),
      ],
    },
  ],
};

/** r. A stem and an arm cut off square. */
const R = {
  w: 101.5,
  parts: [
    {
      outline: [
        M(0, X), L(0, 0), L(STEM, 0), L(STEM, 62),
        E(82, 62, 36.5, 39.5, 180, 90, true),
        L(101.5, 101.5), L(101.5, 144), L(86, 144),
        E(86, 106, 40.5, 38, 90, 180),
        L(STEM, X),
      ],
    },
  ],
};

// The Q, in its own frame: x = 0 at its left edge.
const QO = { cx: 139.5, cy: 109, rx: 139.5, ry: 132 }; // outside: an ellipse
const QI = { cx: 138.5, cy: 106, r: 83.5 }; // the counter: a circle
/** The ball of the comma. The home page's first screen drips from it (components/site/hero/drop.ts). */
export const BALL = { cx: 170.5, cy: 55, r: 39.5 };
/** The white gap between pieces. The sample's measures 12 to 13. */
const GAP = 13;

const qA = pt(QO.cx, QO.cy, QO.rx, QO.ry, -19); // where the slit above the crescent leaves the ring
const qB = pt(QO.cx, QO.cy, QO.rx, QO.ry, 285); // where the ring's outside ends, bottom right
const qC = pt(QI.cx, QI.cy, QI.r, QI.r, -72.6); // the point of the counter, under the ball
const ballRight = pt(BALL.cx, BALL.cy, BALL.r, BALL.r, 0);

/** The slit's upper edge, from the counter out to the ring's outside. */
const slit = C(240, 98, 262, 88, qA.x, qA.y);
/** The comma's right-hand edge, from the ring's end up to the ball. */
const commaOut = C(188, -8, 214, 26, ballRight.x, ballRight.y);
/** The underside of the ball, running to the point of the counter. */
const sliver = C(141, 31, 153, 28, qC.x, qC.y);

/** The Q's ring and comma as the one shape they are in the flat mark. */
const Q_BODY = {
  w: 279,
  parts: [
    {
      outline: [
        M(qA.x, qA.y),
        E(QO.cx, QO.cy, QO.rx, QO.ry, -19, 285),
        commaOut,
        E(BALL.cx, BALL.cy, BALL.r, BALL.r, 0, 204),
        sliver,
        E(QI.cx, QI.cy, QI.r, QI.r, -72.6, -363, true),
        slit,
      ],
    },
  ],
};

/** The ring alone, cut off square where the comma joins it. */
const Q_RING = {
  w: 279,
  parts: [
    {
      outline: [
        M(qA.x, qA.y),
        E(QO.cx, QO.cy, QO.rx, QO.ry, -19, 285),
        L(qC.x, qC.y),
        E(QI.cx, QI.cy, QI.r, QI.r, -72.6, -363, true),
        slit,
      ],
    },
  ],
};

/**
 * The comma alone. Its tail runs a little way inside the ring's end, so the
 * two overlap and read as one piece when the comma is home.
 */
const Q_COMMA = {
  w: 279,
  parts: [
    {
      outline: [
        M(ballRight.x, ballRight.y),
        E(BALL.cx, BALL.cy, BALL.r, BALL.r, 0, 204),
        sliver,
        C(157, 12, 160, -8, qB.x, qB.y),
        commaOut,
      ],
    },
  ],
};

/** The crescent. Its inside edge keeps one gap's width from the comma. */
const Q_CRESCENT = (() => {
  const tip = pt(BALL.cx, BALL.cy, BALL.r + GAP, BALL.r + GAP, 40);
  return {
    w: 279,
    parts: [
      {
        outline: [
          M(tip.x, tip.y),
          C(240, 84.5, 271.5, 66, 271.5, 38),
          C(271.5, 10, 238, -22, 181, -25.5),
          C(210, 2, BALL.cx + BALL.r + GAP, 32, BALL.cx + BALL.r + GAP, BALL.cy),
          E(BALL.cx, BALL.cy, BALL.r + GAP, BALL.r + GAP, 0, 40),
        ],
      },
    ],
  };
})();

// ── The letters of the question, drawn to match ─────────────────────────
// The sample has only Q, u, o, t and r. These are new letters in its manner:
// the same stem, the same bowl and arch (the u turned over), the same o.

const H = {
  w: 152,
  parts: [
    {
      outline: [
        M(0, CAP), L(0, 0), L(46.5, 0), L(46.5, 82), L(105.5, 82), L(105.5, 0), L(152, 0), L(152, CAP),
        L(105.5, CAP), L(105.5, 118), L(46.5, 118), L(46.5, CAP),
      ],
    },
  ],
};

/** An arch on two stems: the u turned over. `top` is how tall the left stem stands. */
const arch = (top) => {
  const w = 142;
  const aN = angAtX(91, 51, STEM, 1); // where the arch meets the left stem
  return {
    w,
    parts: [
      {
        outline: [
          M(0, top), L(0, 0), L(STEM, 0), L(STEM, 90),
          E(70.5, 90, 25, 19, 180, 0, true),
          L(95.5, 0), L(w, 0), L(w, 105),
          E(91, 105, 51, 42, 0, aN),
          L(STEM, top),
        ],
      },
    ],
  };
};
const h = arch(CAP);

const m = (() => {
  const w = 218.5;
  const c1 = 81; // centre of the first arch's outside
  const c2 = 167.5;
  const mid = (c1 + c2) / 2; // the two arches cross here
  return {
    w,
    parts: [
      {
        outline: [
          M(0, X), L(0, 0), L(STEM, 0), L(STEM, 90),
          E(66.5, 90, 21, 19, 180, 0, true),
          L(87.5, 0), L(132, 0), L(132, 90),
          E(153, 90, 21, 19, 180, 0, true),
          L(174, 0), L(w, 0), L(w, 105),
          E(c2, 105, 51, 42, 0, angAtX(c2, 51, mid, 1)),
          E(c1, 105, 51, 42, angAtX(c1, 51, mid, 1), angAtX(c1, 51, STEM, 1)),
          L(STEM, X),
        ],
      },
    ],
  };
})();

const w = {
  w: 216,
  parts: [
    {
      outline: [
        M(0, X), L(43, 0), L(90, 0), L(108, 78), L(126, 0), L(173, 0), L(216, X), L(169, X), L(148, 52),
        L(127, X), L(89, X), L(68, 52), L(47, X),
      ],
    },
  ],
};

/** c. The o with its right side open. */
const c = (() => {
  const open = 42;
  const o1 = pt(79.5, 71, 79.5, 76.5, open);
  const i2 = pt(79.5, 71, 34, 38.5, -open);
  return {
    w: 140,
    parts: [
      {
        outline: [
          M(o1.x, o1.y),
          E(79.5, 71, 79.5, 76.5, open, 360 - open),
          L(i2.x, i2.y),
          E(79.5, 71, 34, 38.5, -open, -(360 - open), true),
        ],
      },
    ],
  };
})();

/** The question mark. A bowl that turns back under itself into a short stem, and a dot one gap below. */
const QMARK = (() => {
  const b = { cx: 62, cy: 138 }; // the bowl
  const t = { cx: 101, cy: 70.4 }; // the turn back to the stem
  const start = pt(b.cx, b.cy, 62, 62, 170);
  return {
    w: 124,
    parts: [
      {
        outline: [
          M(start.x, start.y),
          E(b.cx, b.cy, 62, 62, 170, -60, true),
          E(t.cx, t.cy, 16, 16, 120, 180),
          L(85, 60), L(39, 60), L(39, 70.4),
          E(t.cx, t.cy, 62, 62, 180, 120, true),
          E(b.cx, b.cy, 16, 16, -60, 170),
        ],
      },
      { outline: ring(62, 22, 25, 25) },
    ],
  };
})();

export const GLYPHS = {
  qBody: Q_BODY, qRing: Q_RING, qComma: Q_COMMA, qCrescent: Q_CRESCENT,
  u: U, o: O, t: T, r: R, H, h, m, w, c, qmark: QMARK,
};


/** The wordmark, measured off the sample: Q at 0, then u, o, t, r. */
export const WORDMARK = (() => {
  const letters = [
    { id: "u", glyph: "u", x: 303, y: 0 },
    { id: "o", glyph: "o", x: 465, y: 0 },
    { id: "t", glyph: "t", x: 635, y: 0 },
    { id: "r", glyph: "r", x: 763, y: 0 },
  ];
  return {
    w: 865,
    top: 241,
    bottom: -25.5,
    flat: [{ id: "q", glyph: "qBody", x: 0, y: 0 }, { id: "crescent", glyph: "qCrescent", x: 0, y: 0 }, ...letters],
    solid: [
      { id: "ring", glyph: "qRing", x: 0, y: 0 },
      { id: "comma", glyph: "qComma", x: 0, y: 0 },
      { id: "crescent", glyph: "qCrescent", x: 0, y: 0 },
      ...letters,
    ],
  };
})();

/** The middle of the comma and crescent pair, which a quotation mark is turned and scaled about. */
export const MARK_PIVOT = { x: 203, y: 34 };
/** A quotation mark is the Q's comma and crescent at this size. */
export const MARK_SCALE = 0.62;

/**
 * The question, “How much?”, set on one line or on two. Each quotation mark
 * is the Q's own comma and crescent: as they sit in the Q for the closing
 * mark, and turned half way round for the opening one.
 */
export function question(lines) {
  const gap = 18;
  const word = 78;
  const markW = 92;
  const markY = CAP - 40; // a mark hangs from the tops of the capitals
  const placed = [];
  const mark = (id, cx, cy, rot) => {
    for (const g of ["qComma", "qCrescent"]) {
      placed.push({ id: `${id}-${g === "qComma" ? "comma" : "crescent"}`, glyph: g, x: cx - MARK_PIVOT.x, y: cy - MARK_PIVOT.y, rot, scale: MARK_SCALE, pivot: MARK_PIVOT });
    }
  };
  const set = (run, x0, y) => {
    let x = x0;
    for (const [id, g] of run) {
      placed.push({ id, glyph: g, x, y });
      x += GLYPHS[g].w + gap;
    }
    return x - gap;
  };
  const how = [["H", "H"], ["o1", "o"], ["w", "w"]];
  const much = [["m", "m"], ["u1", "u"], ["c", "c"], ["h", "h"], ["qmark", "qmark"]];

  if (lines === 1) {
    mark("open", markW / 2, markY, 180);
    const endHow = set(how, markW + gap, 0);
    const endMuch = set(much, endHow + word, 0);
    mark("close", endMuch + gap + markW / 2, markY, 0);
    return { w: endMuch + gap + markW, top: CAP + 6, bottom: -6, placed };
  }
  const lead = 262; // from one baseline to the next
  mark("open", markW / 2, lead + markY, 180);
  set(how, markW + gap, lead);
  const endMuch = set(much, markW + gap, 0);
  mark("close", endMuch + gap + markW / 2, markY, 0);
  return { w: endMuch + gap + markW, top: lead + CAP + 6, bottom: -6, placed };
}

// ── Drawing them flat ───────────────────────────────────────────────────

const n = (v) => (Math.round(v * 100) / 100).toString();

/** How far an arc turns, in degrees: positive anticlockwise, negative clockwise. */
export function sweepOf(s) {
  let total = s.a1 - s.a0;
  if (s.cw) while (total > 0) total -= 360;
  else while (total < 0) total += 360;
  return total;
}

/** One contour as SVG path data. `fx` and `fy` map a point into the picture. */
function contourToPath(segs, fx, fy, k) {
  let d = "";
  for (const s of segs) {
    if (s.t === "M" || s.t === "L") d += `${s.t}${n(fx(s.x, s.y))} ${n(fy(s.x, s.y))}`;
    else if (s.t === "C") {
      d += `C${n(fx(s.x1, s.y1))} ${n(fy(s.x1, s.y1))} ${n(fx(s.x2, s.y2))} ${n(fy(s.x2, s.y2))} ${n(fx(s.x, s.y))} ${n(fy(s.x, s.y))}`;
    } else {
      // Cut into arcs of a third of a turn at most, so none is ambiguous.
      const total = sweepOf(s);
      const steps = Math.max(1, Math.ceil(Math.abs(total) / 120));
      for (let i = 1; i <= steps; i++) {
        const p = pt(s.cx, s.cy, s.rx, s.ry, s.a0 + (total * i) / steps);
        // Anticlockwise to the eye is SVG's sweep 0. A half turn of the whole glyph keeps that; a mirror would not.
        d += `A${n(s.rx * k)} ${n(s.ry * k)} 0 0 ${s.cw ? 1 : 0} ${n(fx(p.x, p.y))} ${n(fy(p.x, p.y))}`;
      }
    }
  }
  return d + "Z";
}

/**
 * SVG path data for a set of placed glyphs, in a picture whose top left is
 * (0, 0). `top` is the height above the baseline that the picture starts at.
 */
export function flatPath(placed, top, k = 1) {
  let d = "";
  for (const p of placed) {
    const s = p.scale ?? 1;
    const r = rad(p.rot ?? 0);
    const cos = Math.cos(r);
    const sin = Math.sin(r);
    const px = p.pivot?.x ?? 0;
    const py = p.pivot?.y ?? 0;
    // Turn and scale about the pivot, move into place, then flip y for the screen.
    const gx = (x, y) => p.x + px + s * ((x - px) * cos - (y - py) * sin);
    const gy = (x, y) => p.y + py + s * ((x - px) * sin + (y - py) * cos);
    const fx = (x, y) => gx(x, y) * k;
    const fy = (x, y) => (top - gy(x, y)) * k;
    for (const part of GLYPHS[p.glyph].parts) {
      d += contourToPath(part.outline, fx, fy, k * s);
      for (const hole of part.holes ?? []) d += contourToPath(hole, fx, fy, k * s);
    }
  }
  return d;
}
