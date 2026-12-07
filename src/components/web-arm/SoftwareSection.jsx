/**
 * The Software section on /ServiceWeb, between the concepts and the rate
 * card. Caleb, 7 Dec 2026: "a 'software' section in the 'web design' service
 * page, with similar animations to the quotr landing page".
 *
 * The software listed is every caseStudyData.jsx entry in category 'saas',
 * with its address, case study and the clients' sites it's live on (inUse).
 * Quotr is the only one so far, and it gets the stage: the drop from Quotr's
 * own home page (./quotr-drop/drop.js, ported from the Quotr repo). A drop
 * falls from the section's own Quotr wordmark and splashes into “How much?”.
 * Scrolling melts the question into a big wordmark, which stays while the
 * small one fades out, and scrolling back runs it backwards. Nothing is
 * pinned.
 *
 * The prerender, a page still hydrating, reduced motion, scripts off and
 * print get the flat question and the wordmark, with every word. The drop
 * hides the flat question only once it has drawn over it (data-drop="on").
 */
import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/c4/SiteLink';
import { getAllCaseStudies } from '../portfolio/caseStudyData';
import { BLUE, WORDMARK, flatPath, question } from './quotr-drop/outlines';
import { createSectionDrop } from './quotr-drop/drop';

const Q = question(2);
const Q_H = Q.top - Q.bottom;
const Q_PATH = flatPath(Q.placed, Q.top);
const M_H = WORDMARK.top - WORDMARK.bottom;
const MARK_PATH = flatPath(WORDMARK.flat, WORDMARK.top);

const SOFTWARE = getAllCaseStudies().filter((s) => s.category === 'saas');
const QUOTR = SOFTWARE.find((s) => s.slug === 'quotr');
const OTHERS = SOFTWARE.filter((s) => s.slug !== 'quotr');
/* The first client site Quotr is live on that brings a picture of it. */
const SHOT = QUOTR?.inUse?.find((use) => use.shot)?.shot;

/* What Quotr does, in the page's own voice. The facts are the case study's
   (caseStudyData.jsx, the quotr entry). */
const QUOTR_WORDS =
  'A business owner makes their own price guide and puts it on their website with one line of code. Customers see what their job costs before they get in touch. The owner gets each enquiry by email, with the customer’s answers and the price they saw.';

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

/* Opens in a new tab, says so to a screen reader, and keeps its visible
   words in its name. */
function OutLink({ href, children }) {
  return (
    <a className="lv-link lv-link--small" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRight size={12} strokeWidth={2.5} aria-hidden="true" />
    </a>
  );
}

function StudyLink({ slug, children }) {
  return (
    <Link className="lv-link lv-link--small" to={`/CaseStudy/${slug}`}>
      {children}
      <ArrowRight size={12} strokeWidth={2.5} aria-hidden="true" />
    </Link>
  );
}

export default function SoftwareSection({ staticMode }) {
  const root = useRef(null);
  const art = useRef(null);
  const slot = useRef(null);
  const mark = useRef(null);

  useEffect(() => {
    if (staticMode) return undefined;
    const section = root.current;
    const stage = art.current;
    const box = slot.current;
    const logo = mark.current;
    if (!section || !stage || !box || !logo) return undefined;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (calm.matches) return undefined;

    let drop = null;
    let gone = false;
    /** The flat question, with nothing moving. */
    const still = () => {
      drop?.dispose();
      drop = null;
      section.dataset.drop = 'off';
    };
    const begin = () => {
      if (gone || drop || calm.matches) return;
      try {
        // Below the window, the splash waits for the question to come into
        // view. On screen or above it, the drop takes the question over as
        // it stands, so nothing a visitor has seen disappears to replay.
        const intro = stage.getBoundingClientRect().top >= window.innerHeight;
        drop = createSectionDrop({ art: stage, slot: box, logo, intro });
        section.dataset.drop = 'on';
      } catch {
        // A start that failed part way leaves nothing of itself behind.
        stage.replaceChildren();
        for (const p of ['opacity', 'transform', 'transform-origin']) logo.style.removeProperty(p);
        still();
      }
    };
    (document.fonts?.ready ?? Promise.resolve()).then(begin, begin);

    // Asking for less motion part way through stops it where it is, and
    // asking for motion again starts it.
    const onCalm = () => {
      if (calm.matches) still();
      else begin();
    };
    calm.addEventListener('change', onCalm);
    return () => {
      gone = true;
      calm.removeEventListener('change', onCalm);
      drop?.dispose();
      drop = null;
      delete section.dataset.drop;
    };
  }, [staticMode]);

  if (!QUOTR) return null;

  return (
    <section className="lv-soft" ref={root} aria-labelledby="lv-soft-h">
      <div className="lv-frame">
        <div className="lv-soft-head">
          <div>
            <h2 className="lv-h2" id="lv-soft-h">
              We build software as well as websites.
            </h2>
            <p className="lv-sub">Quotr is our own product. We built it and we run it.</p>
          </div>
          <Link className="lv-link" to="/Portfolio?filter=software">
            Software in the portfolio
            <ArrowRight size={13} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="lv-soft-stage">
          <svg ref={art} className="lv-soft-art" aria-hidden="true" focusable="false" />
          <div className="lv-soft-in">
            <svg
              ref={mark}
              className="lv-soft-mark"
              viewBox={`0 0 ${WORDMARK.w} ${M_H}`}
              width={Math.round((40 * WORDMARK.w) / M_H)}
              height={40}
              role="img"
              aria-label="Quotr"
              focusable="false"
            >
              <path d={MARK_PATH} fill={BLUE} fillRule="evenodd" />
            </svg>
            <div ref={slot} className="lv-soft-slot" role="img" aria-label="“How much?”">
              <svg
                className="lv-soft-flat"
                viewBox={`0 0 ${Q.w} ${Q_H}`}
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
                focusable="false"
              >
                <path d={Q_PATH} fill={BLUE} fillRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
        <p className="lv-soft-note">The question and the wordmark are from Quotr’s own home page.</p>

        {/* The words on the left, and beside them the guide on the first
            client site it went live on. */}
        <div className="lv-soft-foot">
          <div className="lv-soft-words">
            <div className="lv-soft-block">
              <p className="lv-soft-text">{QUOTR_WORDS}</p>
              <div className="lv-soft-links">
                <OutLink href={QUOTR.liveUrl}>{`Visit ${hostOf(QUOTR.liveUrl)}`}</OutLink>
                <StudyLink slug={QUOTR.slug}>{`${QUOTR.name}’s case study`}</StudyLink>
              </div>
            </div>
            {(QUOTR.inUse || []).map((use) => (
              <div className="lv-soft-block" key={use.live}>
                <p className="lv-soft-text">{use.text}</p>
                <div className="lv-soft-links">
                  <OutLink href={use.live}>{use.liveLabel}</OutLink>
                  <StudyLink slug={use.caseStudy}>{use.caseStudyLabel}</StudyLink>
                </div>
              </div>
            ))}
            {OTHERS.map((s) => (
              <div className="lv-soft-block" key={s.slug}>
                <h3 className="lv-client">{s.name}</h3>
                <p className="lv-soft-text">{s.oneLiner}</p>
                <div className="lv-soft-links">
                  {s.liveUrl && <OutLink href={s.liveUrl}>{`Visit ${hostOf(s.liveUrl)}`}</OutLink>}
                  <StudyLink slug={s.slug}>{`${s.name}’s case study`}</StudyLink>
                </div>
              </div>
            ))}
          </div>
          {SHOT && (
            <img
              className="lv-soft-shot"
              src={SHOT.small || SHOT.src}
              srcSet={SHOT.small ? `${SHOT.small} 800w, ${SHOT.src} ${SHOT.width}w` : undefined}
              sizes="(min-width: 900px) 540px, calc(100vw - 40px)"
              width={SHOT.width}
              height={SHOT.height}
              loading="lazy"
              decoding="async"
              alt={SHOT.alt}
            />
          )}
        </div>
      </div>
    </section>
  );
}
