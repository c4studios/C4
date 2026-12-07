import React, { useMemo } from 'react';
import { Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/c4/SiteLink';
import { getCaseStudy } from '../components/portfolio/caseStudyData';
import CaseStudyHero from '../components/portfolio/CaseStudyHero';
import CaseStudySection from '../components/portfolio/CaseStudySection';
import CaseStudyBullets from '../components/portfolio/CaseStudyBullets';
import CaseStudyGallery from '../components/portfolio/CaseStudyGallery';
import CaseStudyCTA from '../components/portfolio/CaseStudyCTA';
import CaseStudyTOC from '../components/portfolio/CaseStudyTOC';
import DeviceScroll from '../components/portfolio/DeviceScroll';
import BeforeAfter from '../components/portfolio/BeforeAfter';
import { getMotion } from '../components/portfolio/portfolioMotion';
import useDocumentHead from '@/hooks/useDocumentHead';
import { breadcrumbSchema, caseStudyArticleSchema, caseStudyCapture, entitySchemas } from '@/lib/schema';

/* The share card. Facebook, LinkedIn and X don't render an SVG og:image, so a
   vector cover (Barry's Drink) shares the study's first capture instead. A
   study whose cover is a transparent logo brings its own card (Genesis). */
const shareImage = (study) => study.shareImage
  || (/\.svg$/i.test(study.cover || '') ? caseStudyCapture(study) : study.cover);

export default function CaseStudy() {
  /* /CaseStudy/<slug> is the real, canonical, prerendered URL. The legacy
     ?slug= form is kept only as an alias and redirects here.

     It used to be the other way around, which split every case study's signals:
     the sitemap listed the pretty path, the page then declared the ?slug= form
     as canonical, and ?slug= has no static file, so the _redirects catch-all
     served the HOMEPAGE to any crawler that does not run JavaScript. Nineteen
     pieces of client proof were effectively declaring themselves duplicates of
     the front page. Do not invert this again. */
  const { slug: pathSlug } = useParams();
  const [searchParams] = useSearchParams();
  const querySlug = searchParams.get('slug');
  const slug = pathSlug || querySlug;
  const study = getCaseStudy(slug);

  const studyJsonLd = useMemo(() => {
    if (!study) return null;
    return [
      ...entitySchemas(),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Portfolio', path: '/Portfolio' },
        { name: study.name, path: `/CaseStudy/${study.slug}` },
      ]),
      caseStudyArticleSchema(study),
    ];
  }, [study]);

  useDocumentHead(
    study
      ? {
          title: `${study.name} — ${study.tags?.[0] || 'Case Study'} Case Study`,
          description: study.oneLiner,
          path: `/CaseStudy/${study.slug}`,
          image: shareImage(study),
          type: 'article',
          jsonLd: studyJsonLd,
        }
      : {
          title: 'Case Study Not Found',
          description: 'The requested case study could not be found.',
          path: '/CaseStudy',
          noIndex: true,
        }
  );

  /* Legacy ?slug= arrivals move to the canonical path. Rendered after the head
     hook so hook order stays stable between renders. */
  if (!pathSlug && querySlug && study) {
    return <Navigate to={`/CaseStudy/${encodeURIComponent(querySlug)}`} replace />;
  }

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--c4-bg)' }}>
        <p className="text-[14px]" style={{ color: 'var(--c4-text-subtle)' }}>Case study not found.</p>
      </div>
    );
  }

  /* Captures of the live site, from scripts/capture-motion.mjs (2 Oct 2026). */
  const motion = getMotion(study.slug);
  const hasDevices = Boolean(motion?.scroll?.desktop && motion?.scroll?.mobile);
  const hasBefore = Boolean(motion?.before?.approved && motion.before.src && motion.before.after);
  /* A study can also bring its own before and after (a logo's Canva file
     against its redraw). It shows on the same terms: approved, both files. */
  const ownBefore = study.compare?.approved && study.compare.src && study.compare.after ? study.compare : null;
  const compare = hasBefore ? motion.before : ownBefore;

  /* A study can rename a stock section where its title doesn't fit the work
     (a logo has versions, not screenshots): sectionTitles: { features: '…' }. */
  const titled = (id, title) => study.sectionTitles?.[id] || title;

  const hasScreenshots = (study.screenshots?.length || 0) > 0
    || (study.desktopScreenshots?.length || 0) > 0
    || (study.mobileScreenshots?.length || 0) > 0;

  // Build the visible sections once — skipping those with no content — so the
  // numbering, the rendered body and the sticky table of contents all read from
  // a single source of truth and can never drift out of sync.
  const sections = [
    {
      id: 'overview',
      navLabel: 'Overview',
      title: 'Overview',
      className: 'mt-8',
      content: (
        <>
          <p className="text-[15px] leading-[1.8] max-w-[700px]" style={{ color: 'var(--c4-text-muted)' }}>
            {study.overview}
          </p>
          {/* A product of C4's own can list the clients' websites it's live
              on (`inUse`, Quotr since 7 Dec 2026), each with the live page and
              the client's case study. */}
          {study.inUse?.length > 0 && (
            <ul className="mt-6 max-w-[700px] space-y-4">
              {study.inUse.map((use) => (
                <li key={use.live} className="text-[15px] leading-[1.8]" style={{ color: 'var(--c4-text-muted)' }}>
                  {use.text}
                  <span className="flex flex-wrap gap-x-6">
                    <a
                      href={use.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-medium underline decoration-[color:var(--c4-border)] underline-offset-4 transition-colors duration-200 hover:decoration-current"
                      style={{ color: 'var(--c4-text)' }}
                    >
                      {use.liveLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                    </a>
                    <Link
                      to={`/CaseStudy/${use.caseStudy}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-medium underline decoration-[color:var(--c4-border)] underline-offset-4 transition-colors duration-200 hover:decoration-current"
                      style={{ color: 'var(--c4-text)' }}
                    >
                      {use.caseStudyLabel}
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    },
    hasDevices && {
      id: 'in-motion',
      navLabel: 'In motion',
      title: 'In motion',
      content: <DeviceScroll study={study} motion={motion} />,
    },
    compare && {
      id: 'before-after',
      navLabel: 'Before & after',
      title: 'Before and after',
      content: <BeforeAfter study={study} before={compare} capturedOn={motion?.capturedOn} />,
    },
    hasScreenshots && {
      id: 'screenshots',
      navLabel: titled('screenshots', 'Screenshots'),
      title: titled('screenshots', 'Screenshots'),
      content: (
        <>
          <CaseStudyGallery
            screenshots={study.screenshots}
            desktopScreenshots={study.desktopScreenshots}
            mobileScreenshots={study.mobileScreenshots}
          />
          {/* Where the screenshots show a client's own photos, one line of
              fine print says so (Caleb, 18 Oct 2026: client photos show with
              a fine-print line, and nobody gatekeeps on credit). It sits
              outside the gallery so the prerendered page carries it too. */}
          {study.photoCredit && (
            <p
              className="mt-4 max-w-[640px] font-mono text-[11.5px] leading-[1.55] tracking-[0.02em]"
              style={{ color: 'var(--c4-text-muted)' }}
            >
              {study.photoCredit}
            </p>
          )}
        </>
      ),
    },
    study.delivered?.length > 0 && {
      id: 'delivered',
      navLabel: 'Delivered',
      title: 'What I Delivered',
      content: <CaseStudyBullets items={study.delivered} />,
    },
    study.features?.length > 0 && {
      id: 'features',
      navLabel: titled('features', 'Features'),
      title: titled('features', 'Key Features'),
      content: <CaseStudyBullets items={study.features} />,
    },
    study.stack?.length > 0 && {
      id: 'stack',
      navLabel: 'Stack',
      title: 'Stack & Tooling',
      content: <CaseStudyBullets items={study.stack} columns={1} />,
    },
    study.integrations?.length > 0 && {
      id: 'integrations',
      navLabel: 'Integrations',
      title: 'Integrations & Backend',
      content: <CaseStudyBullets items={study.integrations} columns={1} />,
    },
    study.performance?.length > 0 && {
      id: 'performance',
      navLabel: 'Performance',
      title: 'Performance / SEO / Accessibility',
      content: <CaseStudyBullets items={study.performance} />,
    },
    study.challenges?.length > 0 && {
      id: 'challenges',
      navLabel: 'Challenges',
      title: 'Challenges & Constraints',
      content: <CaseStudyBullets items={study.challenges} />,
    },
    study.improvements?.length > 0 && {
      id: 'improvements',
      navLabel: 'Improvements',
      title: "What I'd Improve Next",
      content: <CaseStudyBullets items={study.improvements} columns={1} />,
    },
  ].filter(Boolean);

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--c4-bg)' }}>
      <CaseStudyHero study={study} />

      {sections.map((section, index) => (
        <CaseStudySection
          key={section.id}
          id={section.id}
          title={section.title}
          number={String(index + 1).padStart(2, '0')}
          className={section.className}
          style={{ borderTop: '1px solid var(--c4-border-light)' }}
        >
          {section.content}
        </CaseStudySection>
      ))}

      {/* CTA */}
      <div style={{ borderTop: '1px solid var(--c4-border-light)' }}>
        <CaseStudyCTA />
      </div>

      {/* Sticky, proximity-reactive section index — desktop only, portaled to body */}
      <CaseStudyTOC sections={sections.map(({ id, navLabel }) => ({ id, label: navLabel }))} />
    </div>
  );
}
