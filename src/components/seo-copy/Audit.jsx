/*
 * The example audit, pressed through like slides.
 *
 * Caleb, 23 Nov 2026: "Example audit probably needs to be more like a
 * PowerPoint or animation someone can press through rather then that ugly
 * table". 10 Dec 2026: "need the seo page to be designed to be a bit more
 * interactive and pretty to look at". So the eight-row table became a deck:
 * one finding a slide, then the ask.
 *
 * Each finding slide leads with what the fault means in plain words, then
 * the evidence (what was found, struck through), the fix (printed on a slip)
 * and which package does it. The last slide shows every check passing and
 * ends on "Start a project", with the audit's price read from pricing.js.
 *
 * The findings are the same eight as the table's, word for word, and they're
 * invented: the deck says "Example audit" on every slide and the page says
 * so under it. Which package fixes each one is read from the packages'
 * feature lines in pricing.js; a check whose feature line disappears loses
 * its package names, and a check nobody lists is dropped.
 *
 * How it moves. The slides sit in a horizontal scroll-snap track, so a
 * finger or a trackpad swipes them natively, and the page's static HTML is
 * a deck that works with no script at all: the first slide shows, the rest
 * are in the HTML and a swipe reaches them. Once the page has hydrated, the
 * buttons and the arrow keys (Home and End too) move it, and the slides off
 * screen go inert so Tab doesn't wander into them.
 *
 * The one moment. When a finding arrives, a line strikes the fault through,
 * line by line, then the fix is printed on a slip of the bench's selection
 * colour and its square fills. The first one plays when the deck comes on
 * screen. Under useStaticMode (the prerenderer, a page while it hydrates,
 * reduced motion) every slide is already in its finished state and the
 * buttons jump without scrolling smoothly.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '@/components/c4/SiteLink';
import { seoPackages, GST_NOTE } from '@/data/pricing';
import { createPageUrl } from '@/utils';
import useStaticMode from '@/hooks/useStaticMode';
import { PRERENDER, useHydrated } from '@/lib/hydration';
import { EXAMPLES, YOU_SITE } from './examples';
import { list, byKey, has, isPriced, money } from './plans';

const EX = EXAMPLES[0];
const START = createPageUrl('StartProject');

/* `why` is the fault in plain words and leads its slide. Until 10 Dec 2026
   these were the table's notes ("Says nothing about the job or the suburb.");
   each is now a sentence so it can stand as a heading. */
const CHECKS = [
  {
    key: 'title', check: 'Page title', re: /meta titles/i,
    was: EX.before.title, why: 'The page title says nothing about the job or the suburb.',
    now: EX.after.title,
  },
  {
    key: 'desc', check: 'Description', re: /descriptions/i,
    was: EX.before.desc, why: 'The description could be any business, anywhere.',
    now: EX.after.desc,
  },
  {
    key: 'address', check: 'Page address', re: /on-page optimisation/i,
    was: `/${EX.before.path}`, why: 'The page address is a number where the words should be.',
    now: `/${EX.after.path}`,
  },
  {
    key: 'console', check: 'Search Console', re: /search console/i,
    was: 'Not set up', why: 'Google has no way to tell you what it sees.',
    now: 'Set up and verified',
  },
  {
    key: 'sitemap', check: 'Sitemap', re: /sitemap/i,
    was: 'Never submitted', why: 'Google has to find every page by following links.',
    now: 'Submitted',
  },
  {
    key: 'robots', check: 'robots.txt', re: /robots\.txt/i,
    was: 'Missing', why: 'There’s no file telling crawlers what to skip or where the sitemap is.',
    now: 'Configured',
  },
  {
    key: 'schema', check: 'Structured data', re: /schema markup/i,
    was: 'None found', why: 'Your trade and area aren’t stated anywhere a machine reads.',
    now: 'Local business markup',
  },
  {
    key: 'analytics', check: 'Analytics', re: /analytics/i,
    was: 'Not installed', why: 'There’s no record of who visits or what they do.',
    now: 'Installed',
  },
].map((c) => ({ ...c, who: seoPackages.filter((p) => !/\/mo/.test(p.priceLabel || '')).filter((p) => (p.features || []).some((f) => c.re.test(f))).map((p) => p.name) }))
  .filter((c) => c.who.length);

const LAST = CHECKS.length; // the ask, after the findings
const TOTAL = CHECKS.length + 1;

const fixedBy = (who) => (who.length === 1 ? `${who[0]} fixes this.`
  : who.length === 2 ? `${who[0]} and ${who[1]} both fix this.`
    : `${list(who)} all fix this.`);

/* What an audit costs, said as the packages' own first lines say it. */
const CORE = byKey['seo-core'];
const FOUNDATION = byKey.foundation;
const HEALTH = has('seo-core', /technical seo health check/i) && isPriced(CORE);
const FULL = has('foundation', /technical seo audit/i) && isPriced(FOUNDATION);
const PRICE_LINE = HEALTH && FULL
  ? `${CORE.name} starts with a health check for ${money(CORE.price)}, and ${FOUNDATION.name} with a full audit for ${money(FOUNDATION.price)}.`
  : HEALTH ? `${CORE.name} starts with a health check for ${money(CORE.price)}.`
    : FULL ? `${FOUNDATION.name} starts with a full audit for ${money(FOUNDATION.price)}.` : null;

/* The strike and the print take longer for longer words, within bounds. */
const span = (chars, per, lo, hi) => Math.round(Math.min(hi, Math.max(lo, chars * per)));
function timing(c) {
  const strike = span(c.was.length, 9, 320, 850);
  const print = span(c.now.length, 8, 380, 900);
  const at = 380; // let the slide arrive first
  const slip = at + strike + 120;
  return {
    '--sd': `${at}ms`, '--sl': `${strike}ms`,
    '--wd': `${slip}ms`, '--wl': `${print}ms`,
    '--td': `${slip + Math.round(print * 0.55)}ms`, '--md': `${slip + print}ms`,
  };
}

const say = (i) => (i === LAST
  ? `${TOTAL} of ${TOTAL}. Every check passes now.`
  : `${i + 1} of ${TOTAL}. ${CHECKS[i].check}: ${CHECKS[i].why}`);

function Foot({ i }) {
  return (
    <div className="sc-deck-foot" aria-hidden="true">
      <span className="sc-deck-rail">
        {CHECKS.map((c, j) => (
          <span key={c.key} className={`sc-deck-pip${j < i ? ' is-done' : j === i ? ' is-here' : ''}`} />
        ))}
      </span>
      <span className="sc-deck-count">{i + 1} of {TOTAL}</span>
    </div>
  );
}

function Top() {
  return (
    <p className="sc-deck-top">
      <span className="sc-inspect-tag">Example audit</span>
      <span className="sc-deck-site">{YOU_SITE}</span>
    </p>
  );
}

const nearest = (track) => Math.max(0, Math.min(LAST, Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));

export default function Audit() {
  const staticMode = useStaticMode();
  const hydrated = useHydrated();
  const live = hydrated && !PRERENDER; // controls work; never in the static HTML
  const deckRef = useRef(null);
  const trackRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const aimRef = useRef(null); // the slide a button press is scrolling to
  const refocusRef = useRef(null); // the button to take focus once the slide has changed
  const [at, setAt] = useState(0);
  const [settled, setSettled] = useState(0);
  const [armed, setArmed] = useState(false);
  const [seen, setSeen] = useState(false);
  const [played, setPlayed] = useState(0); // a bit per slide whose moment has run
  const [announce, setAnnounce] = useState('');

  /* Arm the moment once the page has hydrated with motion allowed. A deck
     that's already on screen keeps what it shows; only slides nobody has
     seen wait in their unprinted state. */
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (staticMode || !track) { setArmed(false); return; }
    const i = nearest(track);
    const r = (deckRef.current || track).getBoundingClientRect();
    const onScreen = r.top < window.innerHeight && r.bottom > 0;
    setAt(i);
    setSettled(i);
    setSeen(onScreen);
    setPlayed(onScreen ? 1 << i : 0);
    setArmed(true);
  }, [staticMode]);

  /* The first slide plays when the deck comes into view. */
  useEffect(() => {
    if (!armed || seen || !deckRef.current) return undefined;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(deckRef.current);
    return () => io.disconnect();
  }, [armed, seen]);

  useEffect(() => {
    if (armed && seen) setPlayed((p) => p | (1 << settled));
  }, [armed, seen, settled]);

  /* Follow the track as it's swiped: the nearest slide is the current one,
     and it plays once the track comes to rest. */
  useEffect(() => {
    const track = trackRef.current;
    if (!live || !track) return undefined;
    let raf = 0;
    let rest = 0;
    /* A swipe or a wheel can reach either end while a button has focus.
       That button is about to be disabled, so focus moves to the other one
       as the slide changes, the same way go() handles it (review, 12 Dec 2026). */
    const holdFocus = (i) => {
      const f = document.activeElement;
      if (i === LAST && f === nextRef.current) refocusRef.current = prevRef;
      else if (i === 0 && f === prevRef.current) refocusRef.current = nextRef;
    };
    const read = () => {
      raf = 0;
      if (aimRef.current === null) { const i = nearest(track); holdFocus(i); setAt(i); }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
      clearTimeout(rest);
      rest = setTimeout(() => {
        const i = nearest(track);
        const swiped = aimRef.current === null;
        aimRef.current = null;
        if (swiped) holdFocus(i);
        setAt(i);
        setSettled(i);
        if (swiped) setAnnounce(say(i));
      }, 130);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(rest);
    };
  }, [live]);

  const go = useCallback((to) => {
    const track = trackRef.current;
    if (!track) return;
    const n = Math.max(0, Math.min(LAST, to));
    if (n === at) return;
    /* Focus inside a slide that's about to go inert, or on a button that's
       about to be disabled, would fall to the page and take the arrow keys
       with it. It moves to the control that still works, once the change
       has rendered and that control is enabled. */
    const focused = document.activeElement;
    const leaving = track.children[at];
    if ((leaving && leaving.contains(focused)) || (n === LAST && focused === nextRef.current) || (n === 0 && focused === prevRef.current)) {
      refocusRef.current = n > 0 ? prevRef : nextRef;
    }
    aimRef.current = n;
    setAt(n);
    setAnnounce(say(n));
    if (armed) { setSeen(true); setPlayed((p) => p | (1 << n)); }
    track.scrollTo({ left: n * track.clientWidth, behavior: staticMode ? 'auto' : 'smooth' });
  }, [at, armed, staticMode]);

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

  const slideProps = (i) => ({
    className: `sc-deck-slide${i === LAST ? ' sc-deck-end' : ''}${armed && !(played & (1 << i)) ? ' is-pre' : ''}`,
    role: 'group',
    'aria-roledescription': 'slide',
    'aria-label': `${i + 1} of ${TOTAL}`,
    inert: live && i !== at ? '' : undefined,
  });

  return (
    <section className="sc-sec sc-audit" aria-labelledby="sc-audit-h">
      <div className="sc-frame">
        <div className="sc-audit-head">
          <h2 className="sc-h2" id="sc-audit-h">What the audit turns up</h2>
          <div>
            <p className="sc-say">
              The audit is a list of what&rsquo;s holding the site back, written so you can read it, with who fixes each
              thing. This is one for the example business, before the work and after it.
            </p>
            <p className="sc-say">
              None of it is clever. A page title that says Home, or a sitemap nobody sent to Google, is easy to fix once
              someone has looked.
            </p>
          </div>
        </div>

        <div className="sc-deck-wrap" data-left={Math.min(2, LAST - at)}>
          <div
            ref={deckRef}
            className={`sc-inspect sc-deck${armed ? ' is-armed' : ''}`}
            role="group"
            aria-roledescription="carousel"
            aria-label={`Example audit of ${YOU_SITE}`}
            onKeyDown={onKeyDown}
            data-nosnippet=""
          >
            {/* Chrome makes a scroller with nothing focusable in it a Tab
                stop of its own, and the deck's frame clips its ring. Once
                the buttons work, the track stays out of the Tab order. */}
            <div className="sc-deck-track" ref={trackRef} tabIndex={live ? -1 : undefined}>
              {CHECKS.map((c, i) => (
                <div key={c.key} {...slideProps(i)} style={timing(c)}>
                  <Top />
                  <div className="sc-deck-body">
                    <h3 className="sc-deck-h">{c.why}</h3>
                    <div className="sc-deck-spec">
                      <p className="sc-deck-name">{c.check}</p>
                      <p className="sc-deck-line sc-deck-was">
                        <span className="sc-deck-state">Fault</span>
                        <span className="sc-deck-val"><s>{c.was}</s></span>
                      </p>
                      <p className="sc-deck-line sc-deck-now">
                        <span className="sc-deck-state">Fixed</span>
                        <span className="sc-deck-val"><mark>{c.now}</mark></span>
                      </p>
                      <p className="sc-deck-who">{fixedBy(c.who)}</p>
                    </div>
                  </div>
                  <Foot i={i} />
                </div>
              ))}

              <div {...slideProps(LAST)} style={{ '--sd': '380ms' }}>
                <Top />
                <div className="sc-deck-body">
                  <div>
                    <h3 className="sc-deck-h">Every check passes now.</h3>
                    <ul className="sc-deck-done">
                      {CHECKS.map((c, j) => <li key={c.key} style={{ '--i': j }}>{c.check}</li>)}
                    </ul>
                  </div>
                  <div className="sc-deck-ask">
                    <p className="sc-deck-say">
                      Send us the address of your site. We&rsquo;ll tell you what&rsquo;s worth fixing first, and what
                      it costs.
                    </p>
                    {PRICE_LINE && (
                      <p className="sc-deck-price">{PRICE_LINE} <a href="#prices">See every price</a>.</p>
                    )}
                    <Link to={`${START}?service=seo`} className="sc-btn-start">Start a project</Link>
                    <p className="sc-deck-fine">{GST_NOTE}</p>
                  </div>
                </div>
                <Foot i={LAST} />
              </div>
            </div>

            <div className="sc-deck-ctrl">
              <button
                type="button" ref={prevRef} className="sc-deck-btn" aria-label="Previous"
                disabled={!live || at === 0} onClick={() => go(at - 1)}
              >
                <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button" ref={nextRef} className="sc-deck-btn sc-deck-btn--next"
                disabled={!live || at === LAST} onClick={() => go(at + 1)}
              >
                <span className="sc-deck-btn-word">Next</span>
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <p className="sr-only" aria-live="polite">{announce}</p>
          </div>
        </div>

        <p className="sc-fine sc-audit-fine">An example with made-up findings. Yours lists what&rsquo;s actually wrong with your site.</p>
      </div>
    </section>
  );
}
