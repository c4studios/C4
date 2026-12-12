/*
 * The opening of /seo-and-copywriting and the page's one authored moment:
 * the climb. The results page (Results.jsx) holds an example search; your
 * listing starts at the top of page two, and each piece of work moves it
 * up, until it's first.
 *
 * Pressed through, not scrolled (12 Dec 2026). Until then the page pinned
 * beside the steps, or as a band across the top of a phone, and the scroll
 * drove it: 5.4 phone screens, and in a short window the pinned card sat
 * over the words (row 450; Caleb's standing rule is no sticky stages). Now
 * nothing pins. The results page sits in a frame of its own size, and under
 * it (in the same column from 1024px) one step is shown at a time: what the
 * work is, where the listing now sits, and which plans do it. Prev and Next,
 * the arrow keys, a swipe or a sideways wheel move between the five steps,
 * the same way the example audit's deck moves (Audit.jsx).
 *
 * How it moves. The steps are slides in a horizontal scroll-snap track, so
 * swiping is native. The listing follows the track's position, not the
 * button: as the track travels from one step to the next, the listing
 * travels from one place to the next, overtaking the results it passes one
 * at a time, with a little weight (it follows through a short damping).
 * Nothing re-renders while it moves: positions are written straight to the
 * page. With reduced motion the track jumps and the listing jumps with it.
 *
 * Without a script (and in the static HTML until the page hydrates with
 * scripting off) the steps stack as a list, each with its own still of the
 * results, and every step says where the listing sits in plain text. With
 * a script, the static HTML is already laid out as the press-through, so
 * nothing moves when the page takes over: only the example inside the frame
 * changes, from the bars in the HTML to the live page.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '@/components/c4/SiteLink';
import useStaticMode from '@/hooks/useStaticMode';
import { PRERENDER, useHydrated, useMediaQuery } from '@/lib/hydration';
import { seoPackages, gbpPlan } from '@/data/pricing';
import { createPageUrl } from '@/utils';
import Results, { ordinal } from './Results';
import { EXAMPLES, RANKS } from './examples';

const WIDE = '(min-width: 1024px)';
const COMPACT = '(max-width: 639.98px)';
const START = createPageUrl('StartProject');

const STEPS = [
  {
    key: 'stand',
    title: 'Where you stand',
    body: 'First we find out where you actually sit for the searches that bring in work, and why. Usually a handful of faults does most of the damage, like a page title that just says Home, or nothing that says where you work.',
    where: 'at the top of page two',
  },
  {
    key: 'read',
    title: 'Google can read it',
    body: 'Before anything ranks, Google has to be able to find the page and make sense of it. That means Search Console, a sitemap, clean page addresses and structured data. It’s plumbing, and technical fixes can lift a site within weeks.',
    where: 'onto page one',
  },
  {
    key: 'say',
    title: 'It says what you do, and where',
    body: 'This is where SEO and copywriting meet. A result’s title and description are the first words anyone reads, so we write them the way people search, with the job and the suburb up front, and give people a reason to click.',
    where: '',
  },
  {
    key: 'ask',
    title: 'Pages for what people ask',
    body: 'People search with questions too, like what a job costs or how long it takes. A page that answers one plainly, near the top, keeps answering that search for years. The monthly plans add new ones every month.',
    where: '',
  },
  {
    key: 'point',
    title: 'Other sites point to you',
    body: 'Google trusts a business that relevant sites mention, like a supplier or an industry body. For local searches, a complete Google Business Profile can do more than the website. Bought links get sites burned, so we don’t buy them.',
    where: '',
  },
];
const LAST = STEPS.length - 1;

const byKey = Object.fromEntries(seoPackages.map((p) => [p.key, p]));
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/* The first feature line of a package matching a pattern, or null. */
const has = (key, re) => {
  for (const f of (byKey[key] && byKey[key].features) || []) {
    const m = re.exec(f);
    if (m) return m;
  }
  return null;
};

/* The plans that take in a package's work: "Everything in Foundation". */
function heirsOf(key) {
  const out = [];
  let from = byKey[key];
  while (from) {
    const next = seoPackages.find((p) => (p.features || []).some((f) => f.toLowerCase() === `everything in ${from.name.toLowerCase()}`));
    if (!next) break;
    out.push(next.name);
    from = next;
  }
  return out;
}

/* Which plans do each step's work, said exactly as the feature lists say it.
   A clause whose feature line has gone simply drops out. */
const WHO = {
  stand: () => {
    const audit = has('foundation', /technical seo audit/i);
    const words = has('foundation', /keyword research report \((\d+) keywords\)/i);
    return [
      has('seo-core', /technical seo health check/i) && 'Core runs a technical health check.',
      audit && `Foundation runs a full audit${words ? ` and researches ${words[1]} keywords` : ''}.`,
    ];
  },
  read: () => {
    const watchers = seoPackages.filter((p) => has(p.key, /ongoing technical seo monitoring/i)).map((p) => p.key);
    const watching = [...new Set(watchers.flatMap((k) => [byKey[k].name, ...heirsOf(k)]))];
    return [
      has('seo-core', /search console/i) && has('seo-core', /sitemap/i) && 'Core sets up Search Console and submits the sitemap.',
      has('foundation', /schema markup/i) && has('foundation', /robots\.txt/i) && 'Foundation adds schema markup and robots.txt.',
      watching.length ? `${list(watching)} keep watching it every month.` : null,
    ];
  },
  say: () => {
    const core = has('seo-core', /meta titles .*\(up to (\d+) pages\)/i);
    const fdn = has('foundation', /on-page optimisation \(up to (\d+) pages\)/i);
    return [
      core && `Core rewrites the titles and descriptions on up to ${core[1]} pages.`,
      fdn && `Foundation optimises up to ${fdn[1]} pages${heirsOf('foundation').length ? `, and ${list(heirsOf('foundation'))} include all of Foundation` : ''}.`,
    ];
  },
  ask: () => {
    const writes = seoPackages
      .map((p) => [p.name, (has(p.key, /^(\d+)\b[^/]*\b(?:posts?|articles?)\b.*month/i) || [])[1]])
      .filter(([, n]) => n);
    if (!writes.length) return [];
    const parts = writes.map(([name, n], i) => (i === 0 ? `${name} writes ${WORDS[n] || n} a month` : `${name} ${WORDS[n] || n}`));
    return [`${list(parts)}.`];
  },
  point: () => [
    has('growth', /backlink opportunit/i) && 'Growth finds the link opportunities.',
    has('dominate', /active backlink building/i) && has('dominate', /gbp|business profile/i)
      && 'Dominate builds the links and manages your Google Business Profile.',
    /* the GBP plan beside the SEO plans (gbpPlan, 25 Nov 2026) */
    gbpPlan && `${gbpPlan.name} looks after just the profile${typeof gbpPlan.price === 'number' ? `, for $${Math.round(gbpPlan.price).toLocaleString('en-AU')} a month` : ''}.`,
  ],
};

/* Worked out once: pricing.js doesn't change while the page is open. */
const SAID = Object.fromEntries(STEPS.map((s) => [s.key, (WHO[s.key] ? WHO[s.key]() : []).filter(Boolean)]));

function WhoDoesIt({ step }) {
  const said = SAID[step] || [];
  if (!said.length) return null;
  return <p className="sc-step-who">{said.join(' ')}</p>;
}

/* A media query as state, read synchronously on the first render so the
   page lays out right before it paints. A prerendered page hydrates with
   the prerenderer's answers (1280 wide), then takes the visitor's. */
function useMedia(query, enabled = true) {
  const on = useMediaQuery(query);
  return enabled && on;
}

/* Step i (0 to 4) puts the listing at RANKS[i + 1]; RANKS[0] is where it
   starts, before any work, which is the same place as the first step. */
const rankOf = (i) => RANKS[i + 1];
/* The listing's place for a track position p, 0 to LAST, between steps. */
const rankAt = (p) => {
  const q = Math.max(0, Math.min(LAST, p));
  const i = Math.min(LAST - 1, Math.floor(q));
  return rankOf(i) + (rankOf(i + 1) - rankOf(i)) * (q - i);
};
const trackPos = (track) => track.scrollLeft / Math.max(1, track.clientWidth);
const nearest = (track) => Math.max(0, Math.min(LAST, Math.round(trackPos(track))));
const say = (i) => `Step ${i + 1} of ${STEPS.length}. ${STEPS[i].title}. In the example your listing is now ${ordinal(rankOf(i))}.`;

export default function Climb() {
  const staticMode = useStaticMode();
  const hydrated = useHydrated();
  /* The illustration's words are bars in the static HTML (the results are
     made up), and so while the page hydrates; then the words. */
  const skeleton = PRERENDER || !hydrated;
  const live = hydrated && !PRERENDER; // the controls work; never in the static HTML
  const wide = useMedia(WIDE);
  const compact = useMedia(COMPACT);
  const [exKey, setExKey] = useState(EXAMPLES[0].key);
  const ex = EXAMPLES.find((e) => e.key === exKey) || EXAMPLES[0];
  const [at, setAt] = useState(0);
  const [said, setSaid] = useState('');
  const [announce, setAnnounce] = useState('');
  const stageApi = useRef(null);
  const trackRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const aimRef = useRef(null); // the step a button press is scrolling to
  const refocusRef = useRef(null); // the button to take focus once the step has changed
  const staticRef = useRef(staticMode);
  staticRef.current = staticMode;
  const atRef = useRef(0);
  atRef.current = at;

  /* The track drives the listing. Every scroll of the track (a press, a
     swipe, a wheel) sets where the listing should be; each frame it moves a
     share of the way there, so it travels with a little weight and settles. */
  useEffect(() => {
    const track = trackRef.current;
    if (!live || !track) return undefined;
    let raf = 0;
    let last = 0;
    let rest = 0;
    let drawn = rankAt(trackPos(track));
    let placed = NaN; // what the page was last drawn at; a hold redraws nothing
    let width = -1; // the track's width the last time its step was squared up

    /* A swipe or a wheel can reach either end while a button has focus.
       That button is about to be disabled, so focus moves to the other one
       as the step changes, the way a press already does (review, 12 Dec 2026). */
    const holdFocus = (i) => {
      const f = document.activeElement;
      if (i === LAST && f === nextRef.current) refocusRef.current = prevRef;
      else if (i === 0 && f === prevRef.current) refocusRef.current = nextRef;
    };
    const settle = (i) => { holdFocus(i); setAt(i); };

    const frame = (t) => {
      raf = 0;
      const target = rankAt(trackPos(track));
      if (staticRef.current) {
        drawn = target;
      } else {
        const dt = last ? Math.min(48, t - last) : 16;
        drawn += (target - drawn) * (1 - Math.exp(-dt / 140));
        if (Math.abs(target - drawn) < 0.002) drawn = target;
      }
      if (stageApi.current && drawn !== placed) { stageApi.current.place(drawn); placed = drawn; }
      if (aimRef.current === null) settle(nearest(track));
      if (drawn !== target) { last = t; raf = requestAnimationFrame(frame); } else { last = 0; }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const onScroll = () => {
      kick();
      clearTimeout(rest);
      rest = setTimeout(() => {
        const i = nearest(track);
        const swiped = aimRef.current === null;
        aimRef.current = null;
        if (swiped) { settle(i); setAnnounce(say(i)); } else setAt(i);
      }, 130);
    };
    /* a resize can change the scale, so the next frame redraws whatever it is */
    const resized = () => { placed = NaN; kick(); };
    /* A resize or a rotation changes the track's width while scrollLeft keeps
       its old pixels, which lands between steps or on the wrong one (review,
       12 Dec 2026: 768 to 1024 took step 3 to step 4). So whenever the width
       changes, the track is squared back up on the step it was showing. It
       counts as a press, so it says nothing. */
    const squareUp = () => {
      const w = track.clientWidth;
      if (!w || w === width) return;
      width = w;
      const n = atRef.current;
      if (Math.abs(track.scrollLeft - n * w) > 1) {
        aimRef.current = n;
        track.scrollTo({ left: n * w, behavior: 'auto' });
      }
      resized();
    };
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(squareUp) : null;
    if (ro) ro.observe(track);

    kick();
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resized);
    const fonts = typeof document !== 'undefined' && document.fonts && document.fonts.ready;
    if (fonts) fonts.then(resized, () => {});
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rest);
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resized);
      if (ro) ro.disconnect();
    };
  }, [live, wide, compact]);

  const go = useCallback((to) => {
    const track = trackRef.current;
    if (!track) return;
    const n = Math.max(0, Math.min(LAST, to));
    if (n === at) return;
    /* Focus inside a step that's about to go inert, or on a button that's
       about to be disabled, would fall to the page and take the arrow keys
       with it. It moves to the control that still works. */
    const focused = document.activeElement;
    const leaving = track.children[at];
    if ((leaving && leaving.contains(focused)) || (n === LAST && focused === nextRef.current) || (n === 0 && focused === prevRef.current)) {
      refocusRef.current = n > 0 ? prevRef : nextRef;
    }
    aimRef.current = n;
    setAt(n);
    setAnnounce(say(n));
    track.scrollTo({ left: n * track.clientWidth, behavior: staticMode ? 'auto' : 'smooth' });
  }, [at, staticMode]);

  useLayoutEffect(() => {
    const target = refocusRef.current;
    refocusRef.current = null;
    target?.current?.focus({ preventScroll: true });
  }, [at]);

  const onKeyDown = (e) => {
    if (!live || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: LAST }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  };

  const choose = (e) => {
    setExKey(e.key);
    setSaid(`Showing the example search “${e.query}”.`);
  };

  return (
    <section className={`sc-climb${live ? ' is-live' : ''}`} aria-labelledby="sc-h1">
      <div className="sc-frame sc-climb-grid">
        <header className="sc-intro">
          <h1 className="sc-h1" id="sc-h1">SEO and copywriting in Perth</h1>
          <p className="sc-lede">
            When someone searches Google for what you do, the first few results get the call. We do the work that moves
            your business up that page, and we write what people read when they get there.
          </p>
          <div className="sc-actions">
            <Link to={`${START}?service=seo`} className="sc-btn-start">Start a project</Link>
            <a href="#prices" className="sc-btn-ghost">See the prices</a>
          </div>
        </header>

        <div className="sc-stage-col">
          <figure className="sc-stage">
            {/* Keyed, so going live swaps in a fresh results page rather than
                reshaping the still one in place (15 Oct 2026). The frame has
                its own height either way, so nothing around it moves. */}
            {live ? (
              <Results key="live" ref={stageApi} ex={ex} step={at + 1} compact={compact} foot={wide} typing />
            ) : (
              <Results key="still" ex={ex} step={1} still skeleton={skeleton} compact={compact} windowH={compact ? 380 : 400} foot={wide} />
            )}
            <figcaption className="sr-only">
              {`An example search for “${ex.query}”. Your business starts ${ordinal(RANKS[0])}, at the top of page two, and each step below moves it up.`}
            </figcaption>
          </figure>

          <div
            className="sc-press"
            role="group"
            aria-roledescription="carousel"
            aria-label="What each piece of work does to your listing"
            onKeyDown={onKeyDown}
          >
            {/* The controls sit straight under the picture, so the listing
                and Next share the first screen and you watch it move as you
                press (review, 12 Dec 2026: under the words, Next fell below
                the fold on most laptops). */}
            <div className="sc-press-foot">
              {/* the five places, passed ones in ink: the climb at a glance */}
              <p className="sc-press-ranks" aria-hidden="true">
                {STEPS.map((s, i) => (
                  <span key={s.key} className={i < at ? 'is-done' : i === at ? 'is-here' : undefined}>{rankOf(i)}</span>
                ))}
              </p>
              <div className="sc-press-ctrl">
                <button
                  type="button" ref={prevRef} className="sc-press-btn" aria-label="Previous step"
                  disabled={!live || at === 0} onClick={() => go(at - 1)}
                >
                  <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button" ref={nextRef} className="sc-press-btn sc-press-btn--next"
                  disabled={!live || at === LAST} onClick={() => go(at + 1)}
                >
                  <span className="sc-press-btn-word">Next step</span>
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Chrome makes a scroller with nothing focusable in it a Tab
                stop of its own. Once the buttons work, the track stays out of
                the Tab order. */}
            <ol className="sc-steps" ref={trackRef} tabIndex={live ? -1 : undefined}>
              {STEPS.map((s, i) => (
                <li
                  key={s.key}
                  className={`sc-step${i === at ? ' is-on' : ''}`}
                  aria-roledescription="slide"
                  aria-label={`Step ${i + 1} of ${STEPS.length}`}
                  inert={live && i !== at ? '' : undefined}
                >
                  <div className="sc-step-text">
                    <h2 className="sc-step-h">{s.title}</h2>
                    <p className="sc-step-body">{s.body}</p>
                    <p className="sc-step-where">
                      In the example: <b className="sc-where">{ordinal(rankOf(i))}</b>
                      {s.where ? `, ${s.where}` : ''}.
                    </p>
                    <WhoDoesIt step={s.key} />
                  </div>
                  {!live ? (
                    <div className="sc-still">
                      <Results ex={ex} step={i + 1} still skeleton={skeleton} compact={compact} windowH={compact ? 380 : 400} query={false} foot={false} />
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
            <p className="sr-only" aria-live="polite">{announce}</p>
          </div>
        </div>

        <div className="sc-try">
          <p className="sc-try-label" id="sc-try-label">Try another example search</p>
          <div className="sc-chips" role="group" aria-labelledby="sc-try-label">
            {EXAMPLES.map((e) => (
              <button
                key={e.key}
                type="button"
                className="sc-chip"
                aria-pressed={e.key === ex.key}
                onClick={() => choose(e)}
              >
                {e.query}
              </button>
            ))}
          </div>
          <p className="sc-try-note">
            The search is an example. The other results are stand-ins, and in real life the climb takes months.
            {live ? ' Go through the steps and watch what each piece of work does to your listing.' : ' Each step shows where your listing sits once that work is done.'}
          </p>
          <p className="sr-only" aria-live="polite">{said}</p>
        </div>
      </div>
    </section>
  );
}
