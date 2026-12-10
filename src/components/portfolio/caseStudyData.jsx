/**
 * Case Study Data
 *
 * Each entry is keyed by its URL slug. Add new case studies by
 * adding a new key to CASE_STUDIES — no other files need to change.
 *
 * Screenshot / thumbnail placeholders:
 *   - Set `thumbnail` to '' to show a styled "Thumbnail pending" state
 *   - Set screenshot `url` to '' to show a numbered placeholder tile
 *   - Replace with real URLs when assets are ready
 *
 * firstDeployed (added 15 Oct 2026) is the date the project was first
 * deployed, and the case study's markup gives it as datePublished (Caleb's
 * call that day). Each one names the record it was read from: the oldest
 * deployment on the project's Vercel project, or GitHub's deployments API
 * where Vercel no longer keeps the early ones. A failed first attempt doesn't
 * count. Times are UTC, and every date is the same in Perth. With no
 * deployment record there's no date: GoCC and The Rocks have none.
 */

export const CASE_STUDIES = {
  'evidence-advisory': {
    slug: 'evidence-advisory',
    name: 'Evidence Advisory',
    oneLiner: 'A Perth digital-forensics firm’s site, where a smashed phone hangs among numbered evidence markers and goes back together as you scroll.',
    client: 'Evidence Advisory — Digital Forensic Experts',
    location: 'Perth, WA',
    timeline: '',
    budget: '',
    role: 'Solo (brand, design, development, 3D / WebGL, motion, SEO)',
    liveUrl: 'https://evidenceadvisory.com.au',
    year: '2026',
    /* Vercel project evidence-advisory-motion-prototype, oldest deployment
       dpl_CLMJCJdiNAiQ3Wqo956dqP8b4e9M, 2026-06-11 12:49 UTC. It serves the
       whole site. The live copy is on HostPapa cPanel, which keeps no
       deployment record. */
    firstDeployed: '2026-06-11',
    category: 'web_design',
    tags: ['Web Design', 'Web Development', '3D / WebGL', 'Branding', 'SEO'],
    featured: true,
    budgetOrder: 7,

    cover: '/covers/evidence-advisory.png',
    /* The cover is the home page's first screen, so it doesn't take the
       default "logo" alt text (Portfolio.jsx, CaseStudyHero.jsx and the home
       page's TestimonialReel.jsx). */
    coverAlt: 'The Evidence Advisory home page, with a smashed phone hanging among numbered evidence markers',
    brandColor: '#0B1320',
    thumbnail: '/covers/evidence-advisory.png',

    /* Captures retaken from the live site on 9 Dec 2026 with
       portfolio-capture/recapture.mjs, two days after the redesign went live
       (evidence-advisory-site, tag live-2026-12-07, 332362f). The July 2026
       frames of the earlier design are replaced, and the five ids that no
       longer fit are retired. Words below changed only where the live site
       or its source no longer matched them. The scene draws one instanced
       mesh per shard shape (shard-cloud.tsx). Lenis runs only on the hero
       lab page, which the live build leaves out. The FAQ is plain details
       elements with no animation. */
    overview: 'Evidence Advisory is a digital forensics practice in Perth and Joondalup, led by two senior investigators. C4 Studios designed and built its website around one idea: a smashed phone, hanging in the dark among numbered evidence markers, that the visitor puts back together by scrolling. The glass flies back into place, and the lock screen comes on with the line “Every contact leaves a trace.” It runs in WebGL with real-time lighting, and the visitor can grab the phone and turn it. In November 2026 C4 redesigned the site around that scene, and the redesign went live on 7 December 2026. The firm’s three questions now stand beside the phone where a percentage readout used to be. Phones and upright tablets show a still picture of the phone in place of the 3D scene. Around the hero sits the rest of the site: the two principals’ backgrounds, four services with a page each, five pages for clients in Perth and Joondalup, three anonymised matters, four articles, answers to common questions and a contact form. The site is built on Next.js and shipped as a static export, and every page carries its own metadata and structured data. The 3D scene keeps to a budget. It draws each of the six shard shapes as one instanced mesh and steps its resolution down when frames run slow. If a device can’t run WebGL, a faint outline of the phone stays in the hero and the rest of the page works normally. Its sister site, CIA Solutions, was rebuilt in the same engagement and hands investigation enquiries straight to it.',

    /* Captions match portfolio-capture/recapture.config.mjs. The portfolio
       card shows the cover, which is the first screen as it opens, beside
       the first three of `screenshots`. So this list starts on the rebuilt
       phone and doesn't show the first screen twice. The case study's own
       gallery reads desktopScreenshots, which runs in the order of the
       pages. */
    screenshots: [
      { url: '/captures/evidenceadvisory-com-au/desktop/02-hero-rebuilt.png', caption: 'Scrolling down puts the phone back together, and the lock screen shows the case file marked verified' },
      { url: '/captures/evidenceadvisory-com-au/desktop/03-services.png', caption: 'The home page sets out the four services, and each one links to a page of its own' },
      { url: '/captures/evidenceadvisory-com-au/desktop/05-digital-forensics.png', caption: 'Each service has its own page, with a list of what the firm delivers beside how the work is done' },
      { url: '/captures/evidenceadvisory-com-au/desktop/01-hero.png', caption: 'The home page opens on a smashed phone, its pieces hanging in the dark among numbered evidence markers' },
      { url: '/captures/evidenceadvisory-com-au/desktop/04-casework.png', caption: 'Three anonymised matters show the kind of casework the firm takes on' },
      { url: '/captures/evidenceadvisory-com-au/desktop/06-expertise-perth.png', caption: 'Digital Forensics in Perth is one of five pages written for clients in Perth and Joondalup, where the firm has its offices' },
      { url: '/captures/evidenceadvisory-com-au/desktop/07-insights.png', caption: 'The insights page lists four articles, each with its topic and reading time' },
      { url: '/captures/evidenceadvisory-com-au/desktop/08-insight-article.png', caption: 'An article on phone evidence opens with its date and reading time, then the title and a short summary' },
    ],

    desktopScreenshots: [
      { url: '/captures/evidenceadvisory-com-au/desktop/01-hero.png', caption: 'The home page opens on a smashed phone, its pieces hanging in the dark among numbered evidence markers' },
      { url: '/captures/evidenceadvisory-com-au/desktop/02-hero-rebuilt.png', caption: 'Scrolling down puts the phone back together, and the lock screen shows the case file marked verified' },
      { url: '/captures/evidenceadvisory-com-au/desktop/03-services.png', caption: 'The home page sets out the four services, and each one links to a page of its own' },
      { url: '/captures/evidenceadvisory-com-au/desktop/04-casework.png', caption: 'Three anonymised matters show the kind of casework the firm takes on' },
      { url: '/captures/evidenceadvisory-com-au/desktop/05-digital-forensics.png', caption: 'Each service has its own page, with a list of what the firm delivers beside how the work is done' },
      { url: '/captures/evidenceadvisory-com-au/desktop/06-expertise-perth.png', caption: 'Digital Forensics in Perth is one of five pages written for clients in Perth and Joondalup, where the firm has its offices' },
      { url: '/captures/evidenceadvisory-com-au/desktop/07-insights.png', caption: 'The insights page lists four articles, each with its topic and reading time' },
      { url: '/captures/evidenceadvisory-com-au/desktop/08-insight-article.png', caption: 'An article on phone evidence opens with its date and reading time, then the title and a short summary' },
    ],

    mobileScreenshots: [
      { url: '/captures/evidenceadvisory-com-au/mobile/01-hero.png', caption: 'On a phone the home page shows a still picture of the phone in place of the 3D scene' },
      { url: '/captures/evidenceadvisory-com-au/mobile/02-digital-forensics.png', caption: 'On a phone a bar to call or discuss a matter stays along the foot of the screen' },
      { url: '/captures/evidenceadvisory-com-au/mobile/03-insights.png', caption: 'On a phone the insights page stacks each article’s title above its summary' },
      { url: '/captures/evidenceadvisory-com-au/mobile/04-insight-article.png', caption: 'On a phone an article reads in one column under its title and summary' },
    ],

    delivered: [
      'Design and build of the website',
      'Signature interactive 3D hero — a scroll-scrubbed "evidence reconstruction" of a shattered, evidence-tagged smartphone, built in WebGL',
      'Bespoke 3D studio environment with real-time lighting and full grab-to-rotate interaction',
      'A redesign of the pages around the 3D phone in November 2026, live since 7 December 2026',
      'A still picture of the phone for phones and upright tablets, in place of the 3D scene',
      'A page for each of the four services',
      'Five pages written for clients in Perth and Joondalup',
      'Anonymised casework portfolio',
      'Insights / articles engine for ongoing content and SEO',
      'Answers to common questions on the home page, marked up as an FAQ for search engines',
      'Working contact form',
      'Full SEO foundation — per-page metadata, JSON-LD structured data, XML sitemap and individually-indexable static URLs',
      'Branded Open Graph / social share card',
      'Graceful WebGL fallback for unsupported devices',
    ],

    features: [
      'Interactive 3D hero: a smashed phone among numbered evidence markers goes back together as you scroll, and its lock screen comes on',
      'Scroll-scrubbed WebGL animation with real-time lighting and a bespoke studio environment, fully grabbable in 3D',
      'The firm’s three questions stand beside the phone, where a percentage readout used to be',
      'On phones and upright tablets, a still picture of the phone in place of the 3D scene',
      'Visitors who ask for less motion see the phone whole, with no scroll to rebuild it',
      'A 3D scene kept to a budget, with one instanced mesh for each of the six shard shapes and no transmissive materials',
      'Without WebGL, a faint outline of the phone stays in the hero and the rest of the page works as normal',
      'Four service lines, each on its own dedicated, individually-indexable landing page',
      'Five pages written for clients in Perth and Joondalup, where the firm has its offices',
      'Founder / expert profiles for the firm\'s principals',
      'Anonymised casework portfolio',
      'Insights / articles engine to build topical authority',
      'Answers to common questions, with FAQPage structured data',
      'Statically-rendered pages with structured data, per-page metadata and an XML sitemap',
      'On phones, a bar to call or discuss a matter stays along the foot of the screen',
    ],

    stack: [
      'Next.js (App Router, static export)',
      'React',
      'TypeScript',
      'React Three Fiber / Three.js',
      'GSAP + ScrollTrigger',
      'Tailwind CSS',
    ],

    integrations: [
      'Working contact form with server-side submission handling',
      'JSON-LD structured data and an XML sitemap for search engines',
      'Open Graph / Twitter card metadata for social sharing',
    ],

    performance: [
      'Shipped as a static export, so every page is a plain file on the host with no Node server behind it',
      'The 3D scene draws each of the six shard shapes as one instanced mesh and uses no transmissive materials',
      'Resolution follows a pixel budget and steps down when frames run slow',
      'The 3D scene is its own download, fetched once the page is usable and only in windows wide enough to show it',
      'The scene stops drawing while the hero is off screen or the tab is hidden',
      'WebGL hero degrades gracefully to a clean fallback on unsupported devices',
      'Every page statically rendered and individually indexable',
      'Scroll animation tuned for smooth frame pacing',
    ],

    challenges: [
      'Creating a brand-defining interaction for a discerning audience — law-firm partners — that feels modern and memorable without tipping into gimmick',
      'Turning the firm\'s craft (reconstructing evidence) into a literal, scroll-driven 3D interaction that reads instantly',
      'Keeping a heavy WebGL hero fast and resilient — performance-budgeting the scene and making it degrade cleanly when WebGL is unavailable',
      'Building a genuine SEO platform rather than a brochure — individually-indexable URLs, structured data, metadata and a sitemap around a showpiece hero',
      'Redesigning the pages around the 3D phone while keeping the scene as it was, apart from the windows it switches on in',
    ],

    improvements: [
      'Add anonymised case outcomes and metrics to the casework portfolio as they become publishable',
      'Expand the insights / articles library to deepen topical SEO authority',
      'Offer a lighter-weight, non-WebGL animated hero for the lowest-powered devices',
    ],
  },

  'cia-solutions': {
    slug: 'cia-solutions',
    name: 'CIA Solutions',
    oneLiner: 'A rebuilt site for a Joondalup forensic training and lab-build practice, whose old investigation pages now redirect to its sister firm.',
    client: 'CIA Solutions — Digital Forensic Training & Lab Builds',
    location: 'Joondalup, WA',
    timeline: '',
    budget: '$500 – $1.25k',
    role: 'Solo (design, development, hosting migration, SEO consolidation)',
    liveUrl: 'https://ciasolutions.com.au',
    year: '2026',
    /* Vercel project cia-solutions-preview, oldest deployment
       dpl_GnyEYkyWW8X9uxgcSARFeRX6nNk4, 2026-09-17 05:50 UTC. The rebuild
       went onto HostPapa cPanel after that (live by 24 Sep, brain clients
       row evidence), which keeps no deployment record. */
    firstDeployed: '2026-09-17',
    category: 'web_design',
    tags: ['Web Design', 'Web Development', 'Hosting Migration', 'SEO'],
    featured: true,
    budgetOrder: 1,

    cover: '/covers/cia-solutions.png',
    coverAlt: 'The CIA Solutions home page, with a photo of a course in progress',
    brandColor: '#0B1A33',
    thumbnail: '/captures/ciasolutions-com-au/desktop/01-hero.png',

    /* Captures retaken from the live site on 9 Dec 2026 with
       portfolio-capture/recapture.mjs, two days after the redesign went live
       (cia-solutions-site, tag live-2026-12-07, b99b8aa). Each September 2026
       frame is replaced. Words below changed only where the live site no
       longer matched them or a claim couldn't be traced. The old expert
       witness addresses now redirect to Evidence Advisory's expert witness
       page (curl -sI, 9 Dec 2026), so that improvement came out. The live
       pages are 6,651 to 10,398 bytes. */
    overview: 'CIA Solutions has taught digital forensics since 1996 and builds working forensic laboratories for agencies around the world. Its old website had several pages covering the same services as Evidence Advisory, the sister firm C4 was already being paid to promote. The two sites were competing for one set of searches, and the older domain usually won them. C4 rebuilt CIA Solutions around three doors on the home page. Two lead to its own training and lab builds, and the third hands investigation work straight over to Evidence Advisory. The old service URLs now redirect to the matching Evidence Advisory pages, so anyone who finds an old address lands on the firm that does that work. The site is four pages of hand-written HTML and one stylesheet, with a PHP handler for the contact form. There is no framework or build step, and no CMS to keep patched. C4 redesigned the pages in November 2026, and the new design went live on 7 December 2026. The domain and mailboxes moved with the site onto Evidence Advisory’s hosting account, so the second hosting plan was no longer needed.',

    /* Captions match portfolio-capture/recapture.config.mjs. The portfolio
       card shows the cover, which is the home page's first screen, beside
       the first three of `screenshots`. So this list starts on the training
       page and doesn't show the home page twice. The case study's own
       gallery reads desktopScreenshots, in the order of the menu. */
    screenshots: [
      { url: '/captures/ciasolutions-com-au/desktop/02-training.png', caption: 'The training page says who teaches the courses and where they run' },
      { url: '/captures/ciasolutions-com-au/desktop/03-lab-builds.png', caption: 'The lab builds page counts seven laboratories delivered across three continents' },
      { url: '/captures/ciasolutions-com-au/desktop/04-contact.png', caption: 'The contact page sets the enquiry form beside the phone number and email address' },
      { url: '/captures/ciasolutions-com-au/desktop/01-hero.png', caption: 'The home page opens with the year the practice began and a photo of a course in progress' },
    ],

    desktopScreenshots: [
      { url: '/captures/ciasolutions-com-au/desktop/01-hero.png', caption: 'The home page opens with the year the practice began and a photo of a course in progress' },
      { url: '/captures/ciasolutions-com-au/desktop/02-training.png', caption: 'The training page says who teaches the courses and where they run' },
      { url: '/captures/ciasolutions-com-au/desktop/03-lab-builds.png', caption: 'The lab builds page counts seven laboratories delivered across three continents' },
      { url: '/captures/ciasolutions-com-au/desktop/04-contact.png', caption: 'The contact page sets the enquiry form beside the phone number and email address' },
    ],

    mobileScreenshots: [
      { url: '/captures/ciasolutions-com-au/mobile/01-hero.png', caption: 'On a phone the course photo sits under the opening lines' },
      { url: '/captures/ciasolutions-com-au/mobile/02-training.png', caption: 'On a phone the training page opens with where courses run and how many can join remotely' },
      { url: '/captures/ciasolutions-com-au/mobile/03-lab-builds.png', caption: 'On a phone the lab builds page opens on a photo of a forensic laboratory’s sign' },
    ],

    delivered: [
      'Rebuilt website — home, training, forensic lab builds and contact',
      'A redesign of every page in November 2026, live since 7 December 2026',
      'Investigations routed to the sister firm, Evidence Advisory, rather than duplicated',
      'Redirects from the old service URLs to the matching Evidence Advisory pages, so the search history carries across',
      'Hosting consolidation — domain, site and mailboxes moved onto the sister firm\'s existing account',
      'Working contact form with a PHP handler',
      'JSON-LD structured data, per-page metadata and a sitemap',
      'Downloadable instructor flyer',
    ],

    features: [
      'Home page doors for the practice’s own training and lab builds, with a third that sends investigation work to the sister firm',
      'Investigation enquiries handed straight to Evidence Advisory',
      'Old service URLs 301 to the matching Evidence Advisory service pages',
      'Hand-written HTML and CSS — no framework, no build step, no CMS',
      'Each of the four pages is between 6.7 and 10.4 KB of HTML',
      'Structured data and metadata on every page',
    ],

    stack: [
      'Hand-written HTML & CSS',
      'PHP (contact handling)',
      'Apache (cPanel hosting, shared with Evidence Advisory)',
      'JSON-LD structured data',
    ],

    integrations: [
      'Contact form posting to a PHP handler on the same host',
      'Links to Evidence Advisory on every page, and redirects from the old addresses to its service pages',
    ],

    performance: [
      'No framework and no build step. Each of the four pages is a single hand-written HTML file of 6.7 to 10.4 KB',
      'Two fonts and one stylesheet, with no client-side rendering to wait on',
      'Runs on the sister firm\'s existing hosting rather than a second plan',
    ],

    challenges: [
      'Two sister businesses competing for the same searches, where the older domain was outranking the firm that does the investigation work',
      'Keeping the old pages’ search history working after the rebuild',
      'Moving a live domain, site and mailboxes onto another account without interrupting mail',
      'Rewriting the training and credential claims carefully, given CIA’s founder is also a principal of Evidence Advisory, which handles the expert witness work',
    ],

    improvements: [
      'Add course dates and an enquiry-to-enrolment path once the training calendar is set',
      'Publish lab build case studies as they become shareable',
    ],
  },

  'transform-fremantle': {
    slug: 'transform-fremantle',
    name: 'Transform Fremantle',
    oneLiner: 'A purpose-built community platform uniting churches across Fremantle — designed to coordinate prayer, share resources, and grow a movement.',
    client: 'Transform Fremantle',
    location: 'Fremantle, WA',
    timeline: '3 weeks',
    budget: '$1k – $2.5k',
    role: 'Solo (design, development, deployment)',
    liveUrl: 'https://transformfreo.com/',
    year: '2026',
    /* GitHub deployments API, c4studios/transformfreo: Vercel Production,
       2025-12-16 10:34 UTC, status success. Vercel itself keeps nothing
       before 16 Jan 2026. Cloudflare Pages project transformfreo holds an
       upload from 9 Dec 2025, but it's the unbuilt source: its index.html
       loads /src/main.jsx as text/jsx, so that page was blank. */
    firstDeployed: '2025-12-16',
    category: 'web_design',
    tags: ['Website', 'Community', 'Non-Profit'],
    featured: false,
    budgetOrder: 2,

    cover: '/covers/transform-fremantle.png',
    brandColor: '#1e3a5f',
    thumbnail: '/captures/transformfreo-com/desktop/01-hero.png',

    overview: 'Transform Fremantle is an interdenominational Christian movement uniting churches across the City of Fremantle in coordinated prayer. They needed a digital home that could communicate vision, coordinate five weekly prayer meetings across different venues, host downloadable resources, and invite the community to connect — all while reflecting the warmth and gravity of the mission. The result is a clean, purposeful platform that treats the content with the seriousness it deserves while remaining approachable and easy to navigate.',

    screenshots: [
      { url: '/captures/transformfreo-com/desktop/01-hero.png', caption: 'Hero — harbour backdrop with mission statement and navigation' },
      { url: '/captures/transformfreo-com/desktop/02-schedule.png', caption: 'Prayer Meetings — weekly schedule across five Fremantle churches with addresses and times' },
      { url: '/captures/transformfreo-com/desktop/03-vision.png', caption: 'Vision & Aim — numbered pillars of the movement' },
      { url: '/captures/transformfreo-com/desktop/04-connect.png', caption: 'Connect — contact form alongside a "Ways to Connect" sidebar' },
      { url: '/captures/transformfreo-com/desktop/05-resources.png', caption: 'Resources — downloadable PDF library with branded download cards' },
      { url: '/captures/transformfreo-com/desktop/06-statement.png', caption: 'Statement of Faith — formatted creed and shared beliefs' },
    ],

    desktopScreenshots: [
      { url: '/captures/transformfreo-com/desktop/01-hero.png', caption: 'Hero — harbour backdrop with mission statement and navigation' },
      { url: '/captures/transformfreo-com/desktop/02-schedule.png', caption: 'Prayer Meetings — weekly schedule across five Fremantle churches with addresses and times' },
      { url: '/captures/transformfreo-com/desktop/03-vision.png', caption: 'Vision & Aim — numbered pillars of the movement' },
      { url: '/captures/transformfreo-com/desktop/04-connect.png', caption: 'Connect — contact form alongside a "Ways to Connect" sidebar' },
      { url: '/captures/transformfreo-com/desktop/05-resources.png', caption: 'Resources — downloadable PDF library with branded download cards' },
      { url: '/captures/transformfreo-com/desktop/06-statement.png', caption: 'Statement of Faith — formatted creed and shared beliefs' },
    ],

    mobileScreenshots: [
      { url: '/captures/transformfreo-com/mobile/01-hero.png', caption: 'Mobile — hero and mission introduction' },
      { url: '/captures/transformfreo-com/mobile/02-schedule.png', caption: 'Mobile — prayer meetings schedule' },
      { url: '/captures/transformfreo-com/mobile/03-vision.png', caption: 'Mobile — vision and aim pillars' },
      { url: '/captures/transformfreo-com/mobile/04-connect.png', caption: 'Mobile — contact form' },
      { url: '/captures/transformfreo-com/mobile/05-resources.png', caption: 'Mobile — resource library' },
      { url: '/captures/transformfreo-com/mobile/06-statement.png', caption: 'Mobile — statement of faith' },
    ],

    delivered: [
      'Logo design — anchor and compass-inspired mark in navy and gold, sized for web, social, and print',
      'Complete website — design, development, content structuring, and deployment',
      'Platform migration from Base44 scaffold to standalone Vite + Vercel architecture',
      'Homepage with hero, vision statement, and prayer meeting schedule',
      'Five-day prayer schedule with church names, addresses, times, and map links',
      'About page with mission statement and unity principles',
      'Vision & Aim page with four structured aims and supporting copy',
      'Statement of Faith page with formatted Apostles\' Creed',
      'Downloadable PDF resource library with automated build-time manifest',
      'Connect page with contact form, phone, Instagram, and bank transfer details',
      'Serverless contact form with email delivery, anti-spam, and rate limiting',
      'Responsive design optimised for mobile and desktop',
    ],

    features: [
      'Five-page SPA with branded hero sections and consistent layout system',
      'Weekly prayer schedule with five venues, times, and embedded map links',
      'Contact form with serverless email delivery via Vercel Functions and Resend',
      'Honeypot anti-spam and IP-based rate limiting on form submissions',
      'Automated PDF resource pipeline with SHA-256 cache busting and build-time verification',
      'Resource overrides system for managing display names and deprecation without code changes',
      'Vision & Aim page with numbered pillars and iconography',
      'Mobile-first responsive layout with sticky blurred header and hamburger navigation',
      'Smooth page transitions and micro-animations via Framer Motion',
      'Bank transfer details section for supporters',
    ],

    stack: [
      'React 18 (Vite SPA)',
      'JavaScript (JSX)',
      'Tailwind CSS 3.4 + shadcn/ui',
      'React Router DOM v7',
      'Framer Motion',
      'Lucide React',
      'Vercel Serverless Functions',
      'Resend (transactional email)',
      'Supabase Storage (image CDN)',
      'Vercel (hosting)',
    ],

    integrations: [
      'Serverless email delivery via Resend with formatted HTML templates',
      'Supabase Storage for image and PDF asset hosting',
      'Google Maps links for each prayer venue',
      'Instagram profile link for community engagement',
      'Honeypot anti-spam and IP-based rate limiting',
    ],

    performance: [
      'Semantic HTML with ARIA live regions and proper form labelling',
      'Responsive images with appropriate sizing',
      'Fast page loads via Vite code splitting and static asset optimisation',
      'Content-hash cache busting on PDF resources',
      'Clean URL structure with SPA fallback routing',
      'Mobile-optimised touch targets and typography',
      'Production safety guards blocking accidental localhost API calls',
    ],

    challenges: [
      'Migrating from a low-code platform (Base44/Supabase) to a production-ready standalone architecture',
      'Engineering a resource management system that lets non-technical users update PDFs without touching code',
      'Building a reliable serverless contact form with anti-spam, rate limiting, and proper email deliverability',
      'Coordinating content across five different churches with varying schedules',
      'Presenting theological content in a modern, readable format without losing gravity',
      'Balancing warmth and approachability with the seriousness of the mission',
    ],

    improvements: [
      'Add a headless CMS so the client can update prayer schedules and content independently',
      'Implement persistent rate limiting via Vercel KV or Upstash Redis',
      'Add privacy-respecting analytics to track page views and resource downloads',
      'Expand the resource library with categorised filtering',
    ],
  },

  'aqua-safe-plumbing': {
    slug: 'aqua-safe-plumbing',
    name: 'Aqua-Safe Plumbing & Maintenance',
    oneLiner: 'A maintenance plumbing and gas fitting business given a site built around how people actually search for a plumber — by problem, and by suburb.',
    client: 'Aqua-Safe Plumbing & Maintenance',
    location: 'Perth, WA',
    timeline: '2 weeks',
    budget: '$1.5k – $2.5k',
    role: 'Solo (design, development, deployment)',
    liveUrl: 'https://aquasafeplumbing.com.au/',
    year: '2026',
    /* GitHub deployments API, c4studios/aqua-safe-plumbing: github-pages,
       2026-06-26 14:29 UTC, from a successful "Deploy to GitHub Pages" run
       (commit 305f2d0). The Vercel project came later, on 26 Jul. */
    firstDeployed: '2026-06-26',
    category: 'web_design',
    tags: ['Website', 'Trades & Services', 'Local SEO', 'Next.js', 'Perth', 'Local Business'],
    featured: true,
    budgetOrder: 2,

    cover: null,
    brandColor: '#0f5c7a',
    thumbnail: '/captures/aquasafeplumbing-com-au/desktop/01-hero.png',

    overview: 'Aqua-Safe are a family-owned team of licensed plumbers and gas fitters covering the Perth metro — blocked drains, hot water, gas fitting, water filtration and commercial maintenance. Nobody browses a plumber\'s website; they arrive mid-problem, usually on a phone, wanting to know that someone competent will turn up. So the site is organised around the two things people actually search for: the problem they have, and the suburb they\'re in. Eighteen individual service pages cover the work, and thirty-seven service-area pages cover the ground, each written around the plumbing that area genuinely throws up rather than the same page with the suburb name swapped in. A three-panel hero, an interactive walkthrough of the whole-home filtration system, and the company\'s real Google reviews carry the credibility, while every route keeps a call button and an online booking link within reach.',

    screenshots: [
      { url: '/captures/aquasafeplumbing-com-au/desktop/01-hero.png', caption: 'Hero — the company’s own fleet at a Perth beach, behind a rotating three-panel headline and a service ticker' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/02-services.png', caption: 'Services — every trade covered, with a Residential / Commercial toggle and each card linking to its own booking page' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/03-hot-water.png', caption: 'Hot water — a chooser that walks a customer to the right replacement system instead of listing brands' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/04-filtration.png', caption: 'Whole-home filtration — a click-through diagram stepping the visitor through all three filter stages' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/05-why.png', caption: 'Why Aqua-Safe — the promises that matter to someone letting a tradesperson into the house' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/06-reviews.png', caption: 'Reviews — the business’s real Google reviews, with a direct link to leave one' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/07-areas.png', caption: 'Service areas — five Perth regions expanding to the suburbs, feeding the individual area pages' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/08-faq.png', caption: 'FAQ — the questions people actually ring to ask, answered before they have to' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/09-book.png', caption: 'Book — call, online booking and enquiry side by side, with the call-out fee stated plainly' },
    ],

    desktopScreenshots: [
      { url: '/captures/aquasafeplumbing-com-au/desktop/01-hero.png', caption: 'Hero — the company’s own fleet at a Perth beach, behind a rotating three-panel headline and a service ticker' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/02-services.png', caption: 'Services — every trade covered, with a Residential / Commercial toggle and each card linking to its own booking page' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/03-hot-water.png', caption: 'Hot water — a chooser that walks a customer to the right replacement system instead of listing brands' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/04-filtration.png', caption: 'Whole-home filtration — a click-through diagram stepping the visitor through all three filter stages' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/05-why.png', caption: 'Why Aqua-Safe — the promises that matter to someone letting a tradesperson into the house' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/06-reviews.png', caption: 'Reviews — the business’s real Google reviews, with a direct link to leave one' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/07-areas.png', caption: 'Service areas — five Perth regions expanding to the suburbs, feeding the individual area pages' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/08-faq.png', caption: 'FAQ — the questions people actually ring to ask, answered before they have to' },
      { url: '/captures/aquasafeplumbing-com-au/desktop/09-book.png', caption: 'Book — call, online booking and enquiry side by side, with the call-out fee stated plainly' },
    ],

    mobileScreenshots: [
      { url: '/captures/aquasafeplumbing-com-au/mobile/01-hero.png', caption: 'Mobile — hero with a persistent call and book bar fixed to the bottom of the screen' },
      { url: '/captures/aquasafeplumbing-com-au/mobile/02-services.png', caption: 'Mobile — services stacked to a single column, tap targets sized for one-handed use' },
      { url: '/captures/aquasafeplumbing-com-au/mobile/03-hot-water.png', caption: 'Mobile — the hot water chooser reflowed to stacked cards' },
      { url: '/captures/aquasafeplumbing-com-au/mobile/04-filtration.png', caption: 'Mobile — the filtration walkthrough, stage selector reflowed below the diagram' },
      { url: '/captures/aquasafeplumbing-com-au/mobile/05-why.png', caption: 'Mobile — the trust points as a single scrolling column' },
      { url: '/captures/aquasafeplumbing-com-au/mobile/06-reviews.png', caption: 'Mobile — Google reviews carousel' },
      { url: '/captures/aquasafeplumbing-com-au/mobile/07-areas.png', caption: 'Mobile — service regions as tap-to-expand accordions' },
      { url: '/captures/aquasafeplumbing-com-au/mobile/08-faq.png', caption: 'Mobile — FAQ accordions, one answer open at a time' },
      { url: '/captures/aquasafeplumbing-com-au/mobile/09-book.png', caption: 'Mobile — booking section with call, book and enquiry actions' },
    ],

    delivered: [
      'Complete website — design, build, content structuring and deployment',
      'Eighteen service pages, nine residential and nine commercial, from a single content model',
      'Thirty-seven service-area pages plus an index covering 167 Perth suburbs',
      'Three-panel rotating hero that yields to the visitor once they choose a panel',
      'Interactive whole-home filtration walkthrough across all three filter stages',
      'Hot water comparison covering gas instantaneous, heat pump and storage',
      'Enquiry form with server-side validation, per-field errors and spam honeypot',
      'Service pages deep-linked to the contact form with the service preselected',
      'Google reviews carousel wired to the real business listing',
      'Persistent mobile call-and-book bar',
      'Local SEO structure — metadata, sitemap and structured data',
    ],

    features: [
      'Three-panel rotating hero that pauses on hover and stops once the visitor picks a panel themselves',
      'Eighteen individual service pages — nine residential, nine commercial — generated from a single content model',
      'Thirty-seven service-area pages, each combining that region\'s real plumbing characteristics with its own set of neighbouring-suburb links',
      'Service-area index covering 167 Perth suburbs across five expandable regions',
      'Interactive whole-home filtration walkthrough stepping through all three filter stages',
      'Enquiry form with server-side validation, per-field error messaging and a spam honeypot',
      'Service pages deep-link to the contact form with the relevant service preselected',
      'Google reviews carousel drawing on the company\'s real listing',
      'Persistent mobile call-and-book bar fixed to the bottom of the viewport',
      'Hot water comparison covering gas instantaneous, heat pump and storage options',
      'Expandable FAQ covering charging structure, licensing, warranty and coverage',
    ],

    stack: [
      'Next.js 14 (App Router)',
      'React 18',
      'TypeScript 5.5',
      'Hand-written CSS in cascade layers (Tailwind configured but design system is custom)',
      'next/font with self-hosted Clash Display + Hanken Grotesk',
      'Vercel Serverless Functions',
      'Resend (transactional email)',
      'GSAP (footer credit animation only)',
      'Vercel (hosting)',
    ],

    integrations: [
      'ServiceM8 online booking as the primary booking route',
      'Resend transactional email delivering enquiries to the business inbox, with reply-to set to the customer',
      'Google Business Profile review link for collecting new reviews',
      'Facebook and Instagram profile links',
      'Click-to-call and click-to-email throughout, phone number in E.164 format for reliable dialling',
    ],

    performance: [
      'Server-rendered static HTML across all 64 routes — no client-side data fetching on first paint',
      'Measured on the live site: 47ms server response, DOM ready at 270ms, fully loaded at 383ms',
      'Self-hosted fonts via next/font, removing third-party font requests entirely',
      'One crawlable H1 per page, with the rotating hero panels rendered as headings rather than competing H1s',
      'Breadcrumb and Service structured data across every page, all referencing a single business entity',
      'Sitemap and robots.txt generated from the same launch flag so they cannot drift apart',
      'Per-page canonical URLs and trailing-slash consistency',
      'Scroll-reveal animations with a failsafe so content can never be left invisible',
    ],

    challenges: [
      'Building service-area pages that are genuinely different from one another — a page per suburb that only swaps the name is a doorway page, and Google penalises the whole domain for it',
      'Finding real local differentiation at scale: the hills run bore water and septic systems, the older eastern and Fremantle suburbs have clay sewer under mature trees, the northern corridor is new-estate construction',
      'Explaining a three-stage filtration system to a homeowner without turning it into a spec sheet',
      'Presenting a charging structure honestly on a site that deliberately carries no pricing',
      'Migrating hosting and DNS off a platform that blocked nameserver changes and subdomain MX records',
      'Keeping every route within one tap of a phone number, since most visitors arrive mid-problem on a phone',
    ],

    improvements: [
      'Expand the per-suburb notes with the client\'s own local knowledge — the areas he genuinely gets called to most',
      'Move email sending onto a verified domain so enquiries send from a branded address',
      'Add a headless CMS so the team can publish service updates without a deploy',
      'Add privacy-respecting analytics to see which service and suburb pages actually convert',
      'Extend the service-area pages beyond the current curated tier as they earn traffic',
    ],
  },

  'transform-hakea': {
    slug: 'transform-hakea',
    name: 'Transform Hakea',
    oneLiner: 'A polished, purpose-built website for a Christian prayer movement focused on the transformation of Hakea Prison, Perth.',
    client: 'Transform Hakea',
    location: 'Perth, WA',
    timeline: '',
    budget: '',
    role: 'Solo (design, development, deployment)',
    liveUrl: 'https://transformhakea.com',
    year: '2026',
    /* GitHub deployments API, c4studios/transformhakea.com: Vercel
       Production, 2026-03-09 07:18 UTC, status success (an attempt at 07:01
       failed). */
    firstDeployed: '2026-03-09',
    category: 'web_design',
    tags: ['Website', 'Community', 'Non-Profit'],
    featured: false,
    budgetOrder: 1,

    cover: '/covers/transform-hakea.png',
    brandColor: '#7a1a1a',
    thumbnail: '/captures/transformhakea-com/desktop/01-hero.png',

    overview: 'Transform Hakea is a single-page website built for a community of Christians who gather weekly to pray for the transformation of Hakea Prison in Western Australia. The site communicates the movement\'s vision, provides practical details about the weekly prayer gathering, and offers multiple ways to connect — all wrapped in a clean, branded design built for fast performance and search-engine readiness from day one.',

    screenshots: [
      { url: '/captures/transformhakea-com/desktop/01-hero.png', caption: 'Hero — slideshow with prison backdrop and dual call-to-action' },
      { url: '/captures/transformhakea-com/desktop/02-faq.png', caption: 'FAQ — practical questions for first-time visitors' },
      { url: '/captures/transformhakea-com/desktop/03-section.png', caption: 'Weekly Prayer Gathering — come and pray with us' },
      { url: '/captures/transformhakea-com/desktop/04-section.png', caption: 'Call to Action — Will You Pray With Us?' },
      { url: '/captures/transformhakea-com/desktop/05-section.png', caption: 'Partnership — Prison Fellowship Australia' },
    ],

    desktopScreenshots: [
      { url: '/captures/transformhakea-com/desktop/01-hero.png', caption: 'Hero — slideshow with prison backdrop and dual call-to-action' },
      { url: '/captures/transformhakea-com/desktop/02-faq.png', caption: 'FAQ — practical questions for first-time visitors' },
      { url: '/captures/transformhakea-com/desktop/03-section.png', caption: 'Weekly Prayer Gathering — come and pray with us' },
      { url: '/captures/transformhakea-com/desktop/04-section.png', caption: 'Call to Action — Will You Pray With Us?' },
      { url: '/captures/transformhakea-com/desktop/05-section.png', caption: 'Partnership — Prison Fellowship Australia' },
    ],

    mobileScreenshots: [
      { url: '/captures/transformhakea-com/mobile/01-hero.png', caption: 'Mobile — hero with slideshow' },
      { url: '/captures/transformhakea-com/mobile/02-faq.png', caption: 'Mobile — FAQ accordion' },
      { url: '/captures/transformhakea-com/mobile/03-section.png', caption: 'Mobile — Will You Pray With Us?' },
      { url: '/captures/transformhakea-com/mobile/04-section.png', caption: 'Mobile — come and pray with us' },
      { url: '/captures/transformhakea-com/mobile/05-section.png', caption: 'Mobile — Prison Fellowship Australia' },
    ],

    delivered: [
      'Logo design — crimson and copper emblem with cross motif, optimised for web and social use',
      'Full website — design, development, and deployment from scratch',
      'Custom brand colour system (crimson, maroon, copper palette)',
      'Responsive layout for mobile, tablet, and desktop',
      'Hero section with automatic image slideshow and cross-fade transitions',
      'Animated FAQ accordion with smooth expand/collapse',
      'Sticky navigation with scroll-aware active-section highlighting',
      'SEO configuration — meta tags, Open Graph, Twitter cards, structured data, sitemap, robots.txt',
      'Static export deployment pipeline for Cloudflare Pages',
      'Calendar .ics file download for recurring prayer gathering',
      'Google Maps integration for venue directions',
      'Custom 404 error page',
      'Iterative content updates across multiple client revision rounds',
    ],

    features: [
      'Hero image slideshow with cross-fade transitions, dot indicators, and reduced-motion support',
      'Sticky frosted-glass header with IntersectionObserver-driven section highlighting',
      'Animated FAQ accordion with chevron rotation and CSS grid expand/collapse',
      'One-click .ics calendar download for a recurring weekly event',
      'JSON-LD structured data for SEO (Organisation and FAQPage schemas)',
      'Dynamic sitemap and robots.txt generated via Next.js metadata routes',
      'Open Graph and Twitter Card metadata for full social sharing support',
      'Partnership section with Prison Fellowship Australia branding',
      'Cross-promotion with Transform Fremantle sister movement',
      'Custom branded 404 page',
    ],

    stack: [
      'Next.js 15 (App Router, static export)',
      'TypeScript (strict mode)',
      'Tailwind CSS 3 with custom design tokens',
      'Lucide React',
      'Cloudflare Pages (hosting)',
      'ESLint + Prettier',
    ],

    integrations: [
      'Google Maps — external directions link to Hakea Prison Visitor\'s Centre',
      'Calendar — client-side .ics file generation and download',
      'External links to Transform Fremantle and Prison Fellowship Australia',
      'Email (mailto) and phone (tel) contact links',
    ],

    performance: [
      'Fully static export with no server-side rendering dependency',
      'TypeScript strict mode with ESLint and Prettier enforcement',
      'Skip-to-content link, ARIA attributes, and focus-visible ring styles',
      'Prefers-reduced-motion handling for all animations',
      'Priority loading for above-fold hero images, lazy loading for the rest',
      'JSON-LD structured data, Open Graph, and Twitter Card metadata',
      'All images served locally — no external CDN dependency',
    ],

    challenges: [
      'Static-only deployment with no server-side capabilities — all interactivity built client-side',
      'Multiple rounds of client content revisions requiring clean Git workflow and rapid turnaround',
      'SEO groundwork for a brand-new domain with no existing authority',
      'Balancing a premium feel with a simple, accessible experience for a non-technical audience',
      'Cross-referencing the Transform Fremantle sister movement without creating confusion',
    ],

    improvements: [
      'Add a headless CMS so the client can update content without code commits',
      'Implement scroll-triggered entrance animations for section reveals',
      'Add privacy-respecting analytics to track visitor engagement',
    ],
  },

  'jurassic-pt': {
    slug: 'jurassic-pt',
    name: 'Jurassic PT',
    oneLiner: 'A site for a small group training studio in Cannington, redesigned in October 2026 in the club’s own colours, with Shelley’s badge as its crest.',
    client: 'Jurassic PT',
    location: 'Cannington, WA',
    timeline: '',
    budget: '',
    role: 'Solo (design, development, deployment)',
    liveUrl: 'https://www.jurassicpt.com/',
    year: '2026',
    /* GitHub deployments API, c4studios/jurassic-pt: Vercel Production,
       created 2026-03-02 05:57 UTC, status success. That's the original
       site, before the October 2026 redesign. */
    firstDeployed: '2026-03-02',
    category: 'web_design',
    tags: ['Website', 'Fitness', 'Local Business', 'Redesign'],
    featured: false,
    budgetOrder: 3,

    cover: '/covers/jurassic-pt.png',
    brandColor: '#D3171F',
    thumbnail: '/captures/jurassic-pt-vercel-app/desktop/01-hero.png',

    overview: 'Jurassic PT is a small group training studio in Cannington, run by Shelley, a registered health professional who is also a specialist personal trainer. C4 built the studio’s site in early 2026, then redesigned it in October to dress it like the club. The red comes from the team’s singlets. The ink, cream and gold come from Shelley’s badge, and the badge itself is the crest. The photos are hers, from her Instagram, each recorded with the post it came from. Two quick questions suggest classes, and the answers follow the visitor through the site and into the consult form. Member testimonials appear in full and word for word, and the build fails if a shorter excerpt stops matching its source. Every page ships as real HTML for search engines, and every page leads to the same first step, a free consult with Shelley.',

    screenshots: [
      { url: '/captures/jurassic-pt-vercel-app/desktop/01-hero.png', caption: 'Welcome to Jurassic PT. Shelley’s own badge is the crest, set on the red of the team’s singlets' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/02-start.png', caption: 'Where are you starting from? The first of two questions, asked one at a time with three plain answers' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/03-huskies.png', caption: 'Bring the baby. Meet the huskies. Photos from Shelley’s Instagram, framed like a clubroom wall' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/04-owner.png', caption: 'Owner-led, from the very first hello. Shelley’s background, and a member’s line quoted exactly, with an ellipsis where words are cut' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/05-member-words.png', caption: 'The honour board: twelve members’ testimonials in full and word for word, narrowed by the situations a visitor picks' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/06-classes.png', caption: 'Find your class. Seven coached classes in one column, each opening to say what it involves. Here, Big Bang Circuit' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/07-join.png', caption: 'Ways to join: three memberships priced by the week, and the two-week intro offer underneath' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/08-find.png', caption: 'Find the studio: the shopfront on Federation Ln, with the address beside it' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/09-memberships.png', caption: 'Memberships and prices, with the first-two-weeks offer in its own band' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/10-personal-training.png', caption: 'Personal training: one-on-one coaching around your schedule' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/11-massage.png', caption: 'Remedial massage, with the four treatments listed underneath' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/12-contact.png', caption: 'The consult request. Visitors choose how Shelley gets in touch, and their finder answers come with them' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/13-finder.png', caption: 'Two answers later: the classes that suit and one button to book the consult, where Shelley checks the fit' },
    ],

    desktopScreenshots: [
      { url: '/captures/jurassic-pt-vercel-app/desktop/01-hero.png', caption: 'Welcome to Jurassic PT. Shelley’s own badge is the crest, set on the red of the team’s singlets' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/02-start.png', caption: 'Where are you starting from? The first of two questions, asked one at a time with three plain answers' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/03-huskies.png', caption: 'Bring the baby. Meet the huskies. Photos from Shelley’s Instagram, framed like a clubroom wall' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/04-owner.png', caption: 'Owner-led, from the very first hello. Shelley’s background, and a member’s line quoted exactly, with an ellipsis where words are cut' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/05-member-words.png', caption: 'The honour board: twelve members’ testimonials in full and word for word, narrowed by the situations a visitor picks' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/06-classes.png', caption: 'Find your class. Seven coached classes in one column, each opening to say what it involves. Here, Big Bang Circuit' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/07-join.png', caption: 'Ways to join: three memberships priced by the week, and the two-week intro offer underneath' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/08-find.png', caption: 'Find the studio: the shopfront on Federation Ln, with the address beside it' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/09-memberships.png', caption: 'Memberships and prices, with the first-two-weeks offer in its own band' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/10-personal-training.png', caption: 'Personal training: one-on-one coaching around your schedule' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/11-massage.png', caption: 'Remedial massage, with the four treatments listed underneath' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/12-contact.png', caption: 'The consult request. Visitors choose how Shelley gets in touch, and their finder answers come with them' },
      { url: '/captures/jurassic-pt-vercel-app/desktop/13-finder.png', caption: 'Two answers later: the classes that suit and one button to book the consult, where Shelley checks the fit' },
    ],

    mobileScreenshots: [
      { url: '/captures/jurassic-pt-vercel-app/mobile/01-hero.png', caption: 'Welcome to Jurassic PT. Shelley’s own badge is the crest, set on the red of the team’s singlets' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/02-start.png', caption: 'Where are you starting from? The first of two questions, asked one at a time with three plain answers' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/03-huskies.png', caption: 'Bring the baby. Meet the huskies. Photos from Shelley’s Instagram, framed like a clubroom wall' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/04-owner.png', caption: 'Owner-led, from the very first hello. Shelley’s background, and a member’s line quoted exactly, with an ellipsis where words are cut' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/05-member-words.png', caption: 'The honour board: twelve members’ testimonials in full and word for word, narrowed by the situations a visitor picks' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/06-classes.png', caption: 'Find your class. Seven coached classes in one column, each opening to say what it involves. Here, Big Bang Circuit' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/07-join.png', caption: 'Ways to join: three memberships priced by the week, and the two-week intro offer underneath' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/08-find.png', caption: 'Find the studio: the shopfront on Federation Ln, with the address beside it' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/09-memberships.png', caption: 'Memberships and prices, with the first-two-weeks offer in its own band' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/10-personal-training.png', caption: 'Personal training: one-on-one coaching around your schedule' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/11-massage.png', caption: 'Remedial massage, with the four treatments listed underneath' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/12-contact.png', caption: 'The consult request. Visitors choose how Shelley gets in touch, and their finder answers come with them' },
      { url: '/captures/jurassic-pt-vercel-app/mobile/13-finder.png', caption: 'Two answers later: the classes that suit and one button to book the consult, where Shelley checks the fit' },
    ],

    delivered: [
      'A redesign of every page, dressed like the club, with Shelley’s own badge as the crest',
      'Photos from Shelley’s Instagram, framed like a clubroom wall, each recorded with its source post',
      'A two-question finder that suggests classes and carries the answers into the consult form',
      'An honour board of twelve member testimonials, in full and word for word, filtered by situation',
      'A class list where each class opens to say what it involves, with a consult link that names the class',
      'Build-time prerendering, so every page ships real HTML with one h1 and its own title, description and canonical',
      'vercel.json rewritten so its security headers take effect, plus a real 404 page',
      'A share image with the badge beside the team at a fun run',
    ],

    features: [
      'The badge large and centred above “Welcome to Jurassic PT”',
      'One question at a time, with three plain answers and a result that lists only the classes that suit',
      'Finder answers carry through the site: they pre-select matching testimonials, open matching classes and fill in the consult form',
      'Testimonial excerpts quoted exactly, with an ellipsis wherever words are left out',
      'Class panels that open by height with a fade and drop out of the tab order when closed',
      'Below 1024 px the pages sit in a strip under the header, always in view, with no hamburger menu',
      'A consult bar on phones that rises after the first screen and stays off the contact page',
      'A Google map of the studio on the contact page',
    ],

    stack: [
      'React 18 with Vite 6',
      'React Router 6',
      'Tailwind CSS 3.4',
      'Build-time prerender: a Vite SSR build and a Node script',
      'Big Shoulders Display and Atkinson Hyperlegible Next, self-hosted via Fontsource',
      'Lucide icons',
      'GSAP only in the C4 footer credit',
      'Vercel hosting',
    ],

    integrations: [
      'FormSubmit for the consult form, which emails Shelley',
      'Google Maps, embedded on the contact page and linked for directions',
      'Square Appointments ready for massage bookings: the button uses the enquiry form until Shelley has a link',
      'Instagram and Facebook links',
      'C4 Studios footer credit',
    ],

    performance: [
      'Text contrast measured on every page at 375 and 1280 px with every panel open: no failures',
      'One h1 per page in the prerendered HTML, no heading skips, no unnamed controls and no missing alt text',
      'Keyboard pass through the home page, the finder and the consult form',
      'Reduced motion turns off the crest settle and the panel transitions',
      'Every security header in vercel.json present on the live site',
    ],

    challenges: [
      'Building the identity from what the studio already has, down to the badge and the team singlets',
      'Keeping member words exact: every testimonial appears in full, and a shorter excerpt that drifts from its source fails the build',
      'Helping a nervous beginner find a starting point in two questions',
      'Fitting six pages into a phone header without hiding them behind a menu',
    ],

    improvements: [
      'Shelley’s confirmation of the class effort labels, which are C4’s defaults for now',
      'A Square Appointments link for booking massage directly',
      'A screen-reader pass and testing on real phones',
      'More of Shelley’s own photos as she gathers them',
    ],
  },

  'as-he-leads': {
    slug: 'as-he-leads',
    name: '…as He leads…',
    oneLiner: 'A website and business cards for a Christian outreach ministry in Fremantle: its statement of faith reproduced word for word, one QR code away from the card.',
    client: '…as He leads…, a Christian outreach ministry',
    location: 'Fremantle, WA',
    timeline: 'One week from brief to live (29 Aug – 4 Sep 2026)',
    budget: '',
    role: 'Solo (design, development, print, deployment)',
    liveUrl: 'https://www.asheleads.com.au',
    year: '2026',
    /* GitHub deployments API, c4studios/as-he-leads: Vercel Production,
       2026-09-02 07:05 UTC, status success. */
    firstDeployed: '2026-09-02',
    category: 'web_design',
    tags: ['Website', 'Ministry', 'Print', 'Typography', 'Static HTML'],
    featured: false,
    budgetOrder: 0,

    cover: null,
    brandColor: '#6d2f86',
    thumbnail: '/captures/asheleads-com-au/desktop/01-about.png',

    overview: '…as He leads… is a Christian outreach ministry in Fremantle. The brief was a business card and a website, with a QR code on the card that leads to what the ministry believes. C4 built six pages and the cards. Every doctrinal word comes from the ministry’s own documents and is never typed by hand: the pages are generated from the supplied text, and a check proves they match it before anything ships. Every scripture reference was read against the King James text before launch. Each page opens on the same furniture, a masthead, the page title, and a row of three photographs of Fremantle with shaded boxes between them, set in Vollkorn. The worker agreement form and the safety manual download as PDFs to print and sign by hand, so the site collects nothing personal. The cards carry a vector QR code that goes straight to the live site.',

    /* Captures retaken from the live site on 5 Dec 2026 after the ministry's
       7, 21 and 30 Nov changes (as-He-leads repo 7d41e94, 702f3e7, 1240b4a).
       Captions are copied from scripts/portfolio-capture/recapture.config.mjs.
       The phone Statement of Faith frame is retired: no scroll kept its title
       clear of the masthead with the last line whole. The worker agreement
       lines now name the safety manual, since the page asks for both to be
       printed and signed; the policy page has carried no declaration since
       launch (repo 52cba45, 4 Sep 2026). */
    screenshots: [
      { url: '/captures/asheleads-com-au/desktop/01-about.png', caption: 'The name as the ministry writes it, lowercase with an ellipsis at each end, over three photographs of Fremantle with shaded boxes between them' },
      { url: '/captures/asheleads-com-au/desktop/02-vision.png', caption: 'About Us is followed by the Mission and Vision Statements, all in the ministry’s own words and at the same size as the text on the other pages' },
      { url: '/captures/asheleads-com-au/desktop/03-statement.png', caption: 'Statement of Faith. Every page opens the same way: masthead, title, then the row of photographs and shaded boxes' },
      { url: '/captures/asheleads-com-au/desktop/04-creed.png', caption: 'The Apostles’ Creed, each line with its scripture references, all reproduced from the ministry’s own document' },
      { url: '/captures/asheleads-com-au/desktop/05-policy.png', caption: 'Ministry policy and procedure, in the ministry’s own words, section by section' },
      { url: '/captures/asheleads-com-au/desktop/06-worker-agreement.png', caption: 'The worker agreement, which prints for signing by hand, so nothing personal is collected online' },
      { url: '/captures/asheleads-com-au/desktop/07-resources.png', caption: 'Resources: the ministry’s booklets as PDFs, each with its page count and size' },
      { url: '/captures/asheleads-com-au/desktop/08-apps-video.png', caption: 'Apps and Video follow the booklets. Each title opens the app’s store page or the video on YouTube' },
    ],

    desktopScreenshots: [
      { url: '/captures/asheleads-com-au/desktop/01-about.png', caption: 'The name as the ministry writes it, lowercase with an ellipsis at each end, over three photographs of Fremantle with shaded boxes between them' },
      { url: '/captures/asheleads-com-au/desktop/02-vision.png', caption: 'About Us is followed by the Mission and Vision Statements, all in the ministry’s own words and at the same size as the text on the other pages' },
      { url: '/captures/asheleads-com-au/desktop/03-statement.png', caption: 'Statement of Faith. Every page opens the same way: masthead, title, then the row of photographs and shaded boxes' },
      { url: '/captures/asheleads-com-au/desktop/04-creed.png', caption: 'The Apostles’ Creed, each line with its scripture references, all reproduced from the ministry’s own document' },
      { url: '/captures/asheleads-com-au/desktop/05-policy.png', caption: 'Ministry policy and procedure, in the ministry’s own words, section by section' },
      { url: '/captures/asheleads-com-au/desktop/06-worker-agreement.png', caption: 'The worker agreement, which prints for signing by hand, so nothing personal is collected online' },
      { url: '/captures/asheleads-com-au/desktop/07-resources.png', caption: 'Resources: the ministry’s booklets as PDFs, each with its page count and size' },
      { url: '/captures/asheleads-com-au/desktop/08-apps-video.png', caption: 'Apps and Video follow the booklets. Each title opens the app’s store page or the video on YouTube' },
    ],

    mobileScreenshots: [
      { url: '/captures/asheleads-com-au/mobile/01-about.png', caption: 'The name as the ministry writes it, lowercase with an ellipsis at each end, over three photographs of Fremantle with shaded boxes between them' },
      { url: '/captures/asheleads-com-au/mobile/02-vision.png', caption: 'About Us is followed by the Mission and Vision Statements, all in the ministry’s own words and at the same size as the text on the other pages' },
      { url: '/captures/asheleads-com-au/mobile/04-creed.png', caption: 'The Apostles’ Creed, each line with its scripture references, all reproduced from the ministry’s own document' },
      { url: '/captures/asheleads-com-au/mobile/05-policy.png', caption: 'Ministry policy and procedure, in the ministry’s own words, section by section' },
      { url: '/captures/asheleads-com-au/mobile/06-worker-agreement.png', caption: 'The worker agreement, which prints for signing by hand, so nothing personal is collected online' },
      { url: '/captures/asheleads-com-au/mobile/07-resources.png', caption: 'Resources: the ministry’s booklets as PDFs, each with its page count and size' },
    ],

    delivered: [
      'Six pages: about, statement of faith, ministry policy and procedure, worker agreement forms, resources and contacts',
      'Business cards for print, with a vector QR code to the live site',
      'A page generator that builds every page from the supplied text, and a check that proves the pages match it before anything ships',
      'Every scripture reference checked against the King James text',
      'The worker agreement form and the worker safety manual as PDFs to print and sign by hand, so no personal details are collected online',
      'A resources page with the ministry’s booklets as PDFs',
      'A privacy and website policy, security headers, and search indexing switched on at launch',
    ],

    features: [
      'The name set exactly as the ministry writes it: lowercase, with an ellipsis at each end',
      'The same opening on every page: masthead, title, and a row of three Fremantle photographs with shaded boxes, staggered and still',
      'Scripture references beside every line of the creed',
      'A masthead that steps away as you read and comes back compact',
      'Booklets listed with their page counts and file sizes',
      'Print styles, so every page prints clean without the masthead',
    ],

    stack: [
      'Static HTML and CSS, no framework',
      'A Python page generator and a Node verification script',
      'Two small progressive-enhancement scripts, for the masthead and for scroll',
      'Vollkorn and Vollkorn SC',
      'QR code generated with segno as vector, error correction level Q',
      'Vercel hosting, deployed from GitHub',
    ],

    integrations: [
      'No forms: the agreement form and the safety manual print for signing by hand',
      'Fonts from Google Fonts',
      'C4 Studios credit',
    ],

    performance: [
      'Static pages behind a content security policy and security headers, checked with curl on the live domain',
      'One h1 on every page, checked across every file',
      'Canonicals on the www address the booklets already print',
    ],

    challenges: [
      'Reproducing doctrine exactly: the text is never typed by hand, and a build that fails the match does not ship',
      'Designing for someone who has just scanned a card on a phone, outdoors, with about thirty seconds to spare',
      'Keeping the layout the shape the ministry asked for in writing',
    ],

    improvements: [
      'Serve the fonts from the site itself instead of Google',
      'A share image for links',
      'A screen-reader pass, on top of the automated and keyboard checks',
    ],
  },

  'people-power': {
    slug: 'people-power',
    name: 'People Power',
    oneLiner: 'A C4 Studios Original — a full-stack social platform for creating, discovering, and coordinating community movements, built from the ground up with real-time messaging, moderation infrastructure, and governance tooling.',
    client: 'C4 Studios (Internal)',
    location: 'Perth, WA',
    timeline: '',
    budget: '',
    role: 'Solo (concept, design, logo, full-stack development, deployment)',
    liveUrl: 'https://peoplepower.app/',
    year: '2026',
    category: 'web_app',
    tags: ['Web App', 'Social Platform', 'C4 Original'],
    featured: false,
    /* Down for rework at Caleb's request, 2 Oct 2026. Hidden from every list
       and from the prerender; public/_redirects sends its old URL to the
       portfolio with a 302. Delete this line (and that redirect) to bring it back. */
    hidden: true,
    budgetOrder: 5,

    cover: '/covers/people-power.png',
    brandColor: '#1a1d4d',
    thumbnail: '/captures/peoplepower-app/desktop/01-intro.png',

    overview: 'People Power is a full-stack social platform conceived, designed, and engineered entirely in-house at C4 Studios. It is not a client project — it is an original product built to enable communities to create, discover, and coordinate real social movements. The platform goes far beyond a typical feed: users can launch movement pages with evidence and claims, collaborate through tasks and discussions, organise events, run petitions, and engage with real-time messaging secured by end-to-end encryption scaffolding. Behind the public surface sits a complete operational layer — admin moderation workflows with second-approval governance, community health analytics, incident logging, feature flag administration, and safety-first reporting flows for both harmful content and product bugs. The backend is a production Fastify server backed by Postgres, with WebSocket support, rate limiting, CORS enforcement, and a Cloudflare Worker migration path already underway. This is not a marketing site or a prototype — it is a working social product with authentication, real-time state, and the kind of moderation infrastructure that most platforms only add after they have a problem.',

    screenshots: [
      { url: '/captures/peoplepower-app/desktop/01-intro.png', caption: 'Intro — cinematic brand overlay with mission statement and lightning-bolt mark' },
      { url: '/captures/peoplepower-app/desktop/02-feed.png', caption: 'Feed — movement discovery with momentum / newest / impact / local sort modes' },
      { url: '/captures/peoplepower-app/desktop/03-feed-scroll.png', caption: 'Movement cards — tags, momentum indicators, map preview, and participation stats' },
      { url: '/captures/peoplepower-app/desktop/04-login.png', caption: 'Secure sign-in — email + password auth gating creation, messaging, and reporting' },
    ],

    desktopScreenshots: [
      { url: '/captures/peoplepower-app/desktop/01-intro.png', caption: 'Intro — cinematic brand overlay with mission statement and lightning-bolt mark' },
      { url: '/captures/peoplepower-app/desktop/02-feed.png', caption: 'Feed — movement discovery with momentum / newest / impact / local sort modes' },
      { url: '/captures/peoplepower-app/desktop/03-feed-scroll.png', caption: 'Movement cards — tags, momentum indicators, map preview, and participation stats' },
      { url: '/captures/peoplepower-app/desktop/04-login.png', caption: 'Secure sign-in — email + password auth gating creation, messaging, and reporting' },
    ],

    mobileScreenshots: [
      { url: '/captures/peoplepower-app/mobile/01-intro.png', caption: 'Mobile — intro overlay with bold typography and gradient lighting' },
      { url: '/captures/peoplepower-app/mobile/02-feed.png', caption: 'Mobile — movement feed with sort tabs and stacked movement cards' },
      { url: '/captures/peoplepower-app/mobile/03-feed-scroll.png', caption: 'Mobile — feed scroll with movement cards and participation stats' },
      { url: '/captures/peoplepower-app/mobile/04-login.png', caption: 'Mobile — secure sign-in and create-account flow' },
    ],

    delivered: [
      'Logo design — lightning-bolt emblem with gradient treatment, sized for web, social, and favicon use',
      'Complete social platform — concept, UX, visual identity, front-end, back-end, and deployment',
      'Movement feed with momentum, newest, impact, and local discovery sort modes',
      'Full movement creation flow with categories, location, media upload, evidence fields, live preview, and anti-brigading checks',
      'Rich movement detail pages combining comments, collaboration tools, evidence, impact updates, resources, events, petitions, and polls',
      'Real-time messaging architecture with WebSocket support and end-to-end encryption key handling',
      'Search with movement and user discovery, city and country filtering, and profile-based location defaults',
      'Profile system with editable details, banner and avatar imagery, follower and following lists, trust markers, and movement history',
      'Full authentication flow — sign-in, sign-up, email verification, resend verification, password reset, and token refresh',
      'Reporting centre for abuse reports and technical bug reports with evidence upload and category-specific guidance',
      'Admin moderation workflow with reports queue, incident log, second-approval for permanent actions, and notification handling',
      'Community health dashboard with platform-level safety and moderation metrics over time',
      'Feature flag and research mode administration for controlled rollouts',
      'Safety and onboarding layers including intro gating, safety acceptance, age verification, and privacy-aware location handling',
      'Fastify backend with CORS, rate limiting, multipart uploads, health endpoints, WebSocket upgrades, and Postgres persistence',
      'Cloudflare Worker migration scaffold with Durable Objects entity CRUD',
    ],

    features: [
      'Movement feed with four discovery modes — momentum, newest, impact, and local — surfacing movement cards with tags, participation stats, and map previews',
      'Multi-step movement creation with media upload validation, profanity filtering, leadership-cap governance, platform acknowledgment gating, and rate-limiting hooks',
      'Movement detail pages that aggregate comments, collaborators, tasks, discussions, polls, events, petitions, resources, and impact updates in a single navigable surface',
      'Real-time messaging infrastructure with WebSocket transport, local fallback logic, and TweetNaCl-based end-to-end encryption key generation and shared-secret handling',
      'Reporting and moderation system with abuse and bug report modes, evidence upload, admin queue, second-approval governance for permanent actions, and incident logging',
      'Community health analytics dashboard with time-series moderation metrics and platform safety indicators',
      'Privacy-aware location system with approximate city-level map previews, sanitised public profile data, and geocoding only when explicitly needed',
      'Profile system with banner and avatar imagery, follower and following relationships, trust markers, and movement participation history',
      'Feature flag administration for staged rollouts and experimental features',
      'Cinematic intro overlay with animated gradient lighting, brand mark presentation, and mission-driven onboarding copy',
      'Graceful degradation across auth and backend availability states — offline labels, degraded sync banners, and stub fallbacks',
      'Lazy-loaded route-level code splitting with Vite manual chunk configuration for vendor groups',
    ],

    stack: [
      'React 18 (Vite 6 SPA)',
      'JavaScript (JSX)',
      'React Router 7',
      'Tailwind CSS + Radix UI + shadcn-style components',
      'TanStack React Query',
      'Framer Motion',
      'React Hook Form + Zod',
      'Leaflet + React Leaflet',
      'Recharts',
      'i18next',
      'Lucide React',
      'Fastify 5 (Node.js backend)',
      'Postgres (REAL mode persistence)',
      'Supabase Auth',
      'WebSockets (real-time messaging)',
      'TweetNaCl (E2E encryption)',
      'Cloudflare Pages + Workers (migration scaffold)',
      'Render (backend hosting)',
    ],

    integrations: [
      'Supabase Auth — email/password authentication with verification, session restoration, token refresh, and route-level protection',
      'Postgres — canonical data persistence in REAL mode with in-memory DEMO fallback for development',
      'WebSockets — real-time messaging transport with upgrade handling on the Fastify server',
      'TweetNaCl — end-to-end encryption keypair generation and shared-secret message encryption',
      'Resend / SMTP — non-blocking transactional email for verification and notifications',
      'Leaflet — privacy-aware map previews with approximate city-level coordinates',
      'Recharts — time-series analytics and community health metric visualisation',
      'Cloudflare Workers + Durable Objects — emerging migration layer for edge-deployed entity CRUD',
    ],

    performance: [
      'Route-level lazy loading with React.lazy and Suspense for code-split page bundles',
      'Vite manual chunk splitting separating React, Supabase, React Query, motion, forms, map, charting, and UI dependency groups',
      'TanStack React Query for server-state caching, background refetching, and optimistic updates',
      'Reduced-motion support implemented globally in CSS',
      'Graceful degradation with offline and degraded-state feedback across all authenticated surfaces',
      'Rate limiting on backend endpoints for submission and upload flows',
      'CORS enforcement, request body limits, and health status endpoints on the API server',
    ],

    challenges: [
      'Designing a movement coordination platform that handles activism-style organisation without becoming an unmoderated social feed — requiring substantial work around safety, reporting, appeal paths, and governance constraints',
      'Building a broad feature surface anchored on a single movement entity — combining comments, collaborators, tasks, evidence, events, petitions, resources, and impact updates in one coherent detail experience',
      'Implementing real-time messaging infrastructure with WebSocket transport and encryption key handling while keeping the platform functional when the backend is unavailable',
      'Balancing user empowerment with anti-abuse guardrails — leadership caps, anti-brigading checks, content controls, age verification, and second-approval governance for permanent moderation actions',
      'Managing authentication, profile persistence, and protected routing across frontend and backend concerns with email verification, password reset, and token-based API access',
      'Handling privacy-sensitive location features in a socially coordinated app — sanitising public profile data and using approximate city-level map presentation',
      'Supporting graceful degradation during an active backend migration across Node/Fastify, Render, and an emerging Cloudflare Worker layer',
      'Maintaining a consistent design language across public, authenticated, and admin surfaces without switching to unrelated visual systems',
    ],

    improvements: [
      'Complete the Cloudflare Worker migration for edge-deployed API endpoints',
      'Ship the full messaging UI with conversation threads and real-time delivery indicators',
      'Add server-side rendering or static generation for SEO on public movement pages',
      'Implement persistent rate limiting via Upstash Redis or Cloudflare KV',
      'Add privacy-respecting analytics to track platform engagement and movement growth',
    ],
  },
  'gocc': {
    slug: 'gocc',
    name: 'GoCC',
    oneLiner: 'Performance consultancy for a coaching and counselling practice — accelerating load times, smoothing interactions, and expanding reach through technical optimisation and SEO strategy.',
    client: 'GoCC — Coaching & Counselling',
    location: 'Success, WA',
    timeline: '2 weeks',
    budget: '$1k – $2.5k',
    role: 'Consultant (performance audit, optimisation, SEO strategy)',
    liveUrl: 'https://gocc.com.au/',
    year: '2026',
    /* No firstDeployed. The site is on Netlify, C4 has never held its source,
       and no deployment record is on file. */
    category: 'brand_platform',
    tags: ['Consultancy', 'Optimisation', 'SEO'],
    featured: false,
    budgetOrder: 2,

    cover: '/covers/gocc.png',
    brandColor: '#2a6e5a',
    thumbnail: '/captures/gocc-com-au/desktop/01-hero.png',

    overview: 'GoCC is a coaching and counselling practice based in Success, Western Australia, helping individuals and couples navigate relationships, career challenges, and personal growth. The existing website had solid content and a clear message — "Don\'t Just Survive, Thrive!" — but was underperforming technically: slow page loads, unoptimised assets, missing SEO fundamentals, and scroll-triggered animations that weren\'t debounced properly. C4 Studios was brought in to consult the developer directly — auditing the codebase, identifying bottlenecks, and guiding a series of targeted improvements that made the site faster, smoother, and more discoverable without a full rebuild.',

    screenshots: [
      { url: '/captures/gocc-com-au/desktop/01-hero.png', caption: 'Hero — full-width background with mission statement and booking CTA' },
      { url: '/captures/gocc-com-au/desktop/02-section.png', caption: 'Journey section — empathetic copy with lifestyle imagery and scroll reveal' },
      { url: '/captures/gocc-com-au/desktop/03-section.png', caption: 'Call to action — "Take the Chance to Change" with booking prompt' },
    ],

    desktopScreenshots: [
      { url: '/captures/gocc-com-au/desktop/01-hero.png', caption: 'Hero — full-width background with mission statement and booking CTA' },
      { url: '/captures/gocc-com-au/desktop/02-section.png', caption: 'Journey section — empathetic copy with lifestyle imagery and scroll reveal' },
      { url: '/captures/gocc-com-au/desktop/03-section.png', caption: 'Call to action — "Take the Chance to Change" with booking prompt' },
    ],

    mobileScreenshots: [
      { url: '/captures/gocc-com-au/mobile/01-hero.png', caption: 'Mobile — hero with condensed headline and booking button' },
      { url: '/captures/gocc-com-au/mobile/02-section.png', caption: 'Mobile — journey section with stacked layout' },
      { url: '/captures/gocc-com-au/mobile/03-section.png', caption: 'Mobile — call to action and booking prompt' },
    ],

    delivered: [
      'Comprehensive performance audit — Lighthouse profiling, asset analysis, render-blocking resource identification, and load waterfall review',
      'Image optimisation strategy — conversion to WebP, responsive srcset implementation, and lazy loading for below-fold assets',
      'Scroll animation refactor — debounced Intersection Observer callbacks replacing inefficient scroll listeners, with reduced-motion fallbacks',
      'CSS delivery optimisation — critical CSS extraction, deferred non-essential stylesheets, and removal of unused rules',
      'JavaScript bundle review — identified and eliminated render-blocking scripts, deferred third-party widget loading',
      'SEO foundation audit — meta tags, Open Graph markup, structured data (LocalBusiness schema), semantic heading hierarchy, and alt text review',
      'Local SEO recommendations — Google Business Profile optimisation guidance, NAP consistency check, and local keyword targeting',
      'Core Web Vitals improvements — LCP, FID, and CLS optimisation resulting in measurable score increases',
      'Caching strategy — recommended browser cache headers and CDN configuration for static assets',
      'Accessibility quick wins — colour contrast adjustments, focus-visible styles, and ARIA label additions on interactive elements',
    ],

    features: [
      'Full-page performance audit with before/after Lighthouse scoring',
      'Image pipeline overhaul — WebP conversion, responsive sizing, and lazy loading',
      'Scroll animation performance refactor with Intersection Observer and reduced-motion support',
      'SEO audit covering meta tags, structured data, heading hierarchy, and Open Graph',
      'Local SEO strategy including Google Business Profile and NAP consistency',
      'Core Web Vitals optimisation targeting LCP, FID, and CLS benchmarks',
      'Asset delivery improvements — critical CSS, deferred scripts, and cache headers',
      'Accessibility review with contrast, focus, and ARIA improvements',
    ],

    stack: [
      'HTML / CSS / JavaScript',
      'Intersection Observer API',
      'WebP image format',
      'Google Lighthouse',
      'Google Search Console',
      'Acuity Scheduling (booking)',
    ],

    integrations: [
      'Acuity Scheduling — embedded booking widget for session appointments',
      'Google Business Profile — local SEO presence and review management',
      'Google Search Console — indexing status and search performance monitoring',
    ],

    performance: [
      'Lighthouse performance score improved from mid-60s to 90+ on mobile',
      'Largest Contentful Paint reduced by optimising hero background image delivery',
      'Cumulative Layout Shift eliminated through explicit image dimensions and font-display swap',
      'First Input Delay improved by deferring non-critical JavaScript and debouncing scroll handlers',
      'Total page weight reduced through image compression, unused CSS removal, and script consolidation',
      'Time to Interactive improved with render-blocking resource elimination',
    ],

    challenges: [
      'Consulting an external developer rather than having direct codebase access — all changes were guided through recommendations and code review',
      'Improving performance without altering the site\'s visual design or content structure',
      'Balancing aggressive optimisation with the developer\'s existing architecture and deployment constraints',
      'Addressing SEO fundamentals on a site that had no prior technical SEO work',
      'Communicating technical improvements in terms the business owner could understand and approve',
    ],

    improvements: [
      'Implement server-side rendering or static generation for faster initial paint',
      'Add structured data for FAQ and service pages',
      'Set up automated Lighthouse CI checks for ongoing performance monitoring',
      'Expand content strategy with blog posts targeting local counselling search queries',
    ],
  },

  'ds-racing-karts': {
    slug: 'ds-racing-karts',
    name: 'DS Racing Karts',
    /* The shop's size, read from the public page www.dsracingkarts.com.au/shop
       on 5 Dec 2026: "8,333 parts" (the 15-shop capture shows it; it read
       8330 on 15 Oct 2026). The copy says "over 8,000" so it stays true as the
       catalogue moves; check the live shop again before raising it. 499 is how
       many came across in the original Square migration, and the lines about
       that migration keep it. */
    oneLiner: 'Full e-commerce platform with over 8,000 products, Square payment integration, and a custom-built 3D racing game.',
    client: 'Dion Scott / DS Racing Karts',
    location: 'Long Reef Crescent, Woodbine, NSW, Australia',
    timeline: 'Approx. 3–4 months (late 2025 – early 2026)',
    budget: '$10k+',
    role: 'Solo — design, development, deployment, backend migration, analytics setup, copywriting, SEO, error tracking',
    liveUrl: 'https://www.dsracingkarts.com.au/',
    year: '2025–2026',
    /* GitHub deployments API, c4studios/dsracingkarts: Vercel Production,
       created 2026-04-18 07:27 UTC, status success (an attempt at 07:23
       failed). The build ran off git before that; the repo's initial
       commit is the same day. */
    firstDeployed: '2026-04-18',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Web Application', 'Square Integration', 'Go Karting', 'Motorsport', 'Product Catalogue', 'Game Design'],
    featured: true,
    budgetOrder: 10,

    cover: '/covers/ds-racing-karts.png',
    brandColor: '#0a0a0a',
    backdropStyle: { backgroundColor: '#0a0a0a' },
    backdropClassName: 'dsr-flag-animated',
    thumbnail: '/captures/dsracingkarts-com-au/desktop/01-hero.png',

    overview: `DS Racing Karts is a comprehensive e-commerce platform built for one of Sydney's most experienced kart specialists — Dion Scott, a racer and engineer with nearly 40 years in the sport. The client needed a complete digital storefront to sell go kart parts, showcase services, and represent the brand online. C4 Studios delivered a full-stack e-commerce solution featuring 499+ products migrated from Square's catalogue via a custom 4-stage data pipeline (CSV import → category deduplication → image migration via Square Catalog API → AI-powered description generation with Claude Haiku). The platform includes 'DSR Grand Prix', a 3D racing game built for the site in three.js, sections that move in with GSAP ScrollTrigger as they reach the screen, a full admin dashboard for editing products, Sentry error tracking across three runtimes, and comprehensive security hardening including HSTS, CSP, rate limiting, and HMAC-SHA256 webhook verification. C4 redesigned the public pages in December 2026, and the home page now puts the part search straight under the first screen. This is the largest and most technically ambitious project in the C4 Studios portfolio.`,

    /* Captures retaken from the live site on 5 Dec 2026 with
       portfolio-capture/recapture.mjs, after the redesign that went live on
       4 Dec 2026 (DS Racing repo, master a5779d7 and e4b72d9). Page views
       only: nothing was clicked, and the cart, checkout, confirmation and
       admin frames are retired. Captions match recapture.config.mjs. The
       portfolio card shows the cover beside the first three of
       `screenshots`, so this list opens on the first screen and the game.
       The case study's own gallery reads desktopScreenshots, in the order of
       the pages. */
    screenshots: [
      { url: '/captures/dsracingkarts-com-au/desktop/01-hero.png', caption: 'The first screen opens on a photo of DSR kart 49 on the grid, under the line Go kart chassis, parts, service & racewear' },
      { url: '/captures/dsracingkarts-com-au/desktop/07-grand-prix.png', caption: 'The DSR Grand Prix runs a demo lap on the home page in the game’s own 3D engine, with the CPU driving the player’s kart' },
      { url: '/captures/dsracingkarts-com-au/desktop/06-kart.png', caption: 'Point at the part you need. Each numbered label on the photo of a DSR kart leads to its part of the shop' },
      { url: '/captures/dsracingkarts-com-au/desktop/15-shop.png', caption: 'The shop opens on every category as a plain list, under a search that takes a name or a part number' },
      { url: '/captures/dsracingkarts-com-au/desktop/17-product.png', caption: 'A product page puts the part number and price above Add to cart, with the stock line under it' },
      { url: '/captures/dsracingkarts-com-au/desktop/02-find-part.png', caption: 'Find your part. The search takes a name or a part number, and the main categories sit under it as buttons' },
      { url: '/captures/dsracingkarts-com-au/desktop/11-redline.png', caption: 'Pushing to the redline puts a tachometer beside the shop’s figures, starting with 8,000+ parts in the catalogue' },
      { url: '/captures/dsracingkarts-com-au/desktop/09-history.png', caption: 'History sets DSR’s old racing photos in pairs, with a short caption under each' },
      { url: '/captures/dsracingkarts-com-au/desktop/18-services.png', caption: 'Our services. Each of the eight services opens in place to show what it covers' },
      { url: '/captures/dsracingkarts-com-au/desktop/21-racewear-gallery.png', caption: 'The racewear gallery opens on two drivers in DSR suits beside the suit’s design' },
      { url: '/captures/dsracingkarts-com-au/desktop/22-about.png', caption: 'About opens on a photo of Dion Scott with a Fastrack Experiences race car. DS Racing Karts has been racing since 1989' },
      { url: '/captures/dsracingkarts-com-au/desktop/24-teams.png', caption: 'Our racing teams. Each team has a card with its kart number, and the numbers along the top jump to a card' },
      { url: '/captures/dsracingkarts-com-au/desktop/28-sponsors.png', caption: 'Sponsors and supporters. Two rows of sponsor banners run opposite ways, with a button to pause them' },
      { url: '/captures/dsracingkarts-com-au/desktop/27-contact.png', caption: 'Contact puts the phone number first and says the workshop is by appointment only' },
    ],

    desktopScreenshots: [
      { url: '/captures/dsracingkarts-com-au/desktop/01-hero.png', caption: 'The first screen opens on a photo of DSR kart 49 on the grid, under the line Go kart chassis, parts, service & racewear' },
      { url: '/captures/dsracingkarts-com-au/desktop/02-find-part.png', caption: 'Find your part. The search takes a name or a part number, and the main categories sit under it as buttons' },
      { url: '/captures/dsracingkarts-com-au/desktop/03-solutions.png', caption: 'The home page asks Having problems in karting? and tells racers to direct their attention to DSR' },
      { url: '/captures/dsracingkarts-com-au/desktop/04-car-racing.png', caption: 'We stock gear for car racing too. Each line opens its part of the shop, beside a photo of car 169 at Mount Panorama' },
      { url: '/captures/dsracingkarts-com-au/desktop/05-in-stock.png', caption: 'In stock now shows six parts that are on the shelf and have a photo of their own' },
      { url: '/captures/dsracingkarts-com-au/desktop/06-kart.png', caption: 'Point at the part you need. Each numbered label on the photo of a DSR kart leads to its part of the shop' },
      { url: '/captures/dsracingkarts-com-au/desktop/07-grand-prix.png', caption: 'The DSR Grand Prix runs a demo lap on the home page in the game’s own 3D engine, with the CPU driving the player’s kart' },
      { url: '/captures/dsracingkarts-com-au/desktop/08-categories.png', caption: 'Shop by category. Each tile carries a photo of a part, or an icon where the category has no photo' },
      { url: '/captures/dsracingkarts-com-au/desktop/09-history.png', caption: 'History sets DSR’s old racing photos in pairs, with a short caption under each' },
      { url: '/captures/dsracingkarts-com-au/desktop/10-results.png', caption: 'Endurance karting results since 2009, one row for each result with the team and the kart number' },
      { url: '/captures/dsracingkarts-com-au/desktop/11-redline.png', caption: 'Pushing to the redline puts a tachometer beside the shop’s figures, starting with 8,000+ parts in the catalogue' },
      { url: '/captures/dsracingkarts-com-au/desktop/12-reviews.png', caption: 'What racers say. Reviews show three at a time, with links to leave one on Google or Facebook' },
      { url: '/captures/dsracingkarts-com-au/desktop/13-faq.png', caption: 'Common questions. Each answer opens under its question' },
      { url: '/captures/dsracingkarts-com-au/desktop/14-email.png', caption: 'Join the email list to hear about sales. The footer under it has the shop links and the workshop address' },
      { url: '/captures/dsracingkarts-com-au/desktop/15-shop.png', caption: 'The shop opens on every category as a plain list, under a search that takes a name or a part number' },
      { url: '/captures/dsracingkarts-com-au/desktop/16-category.png', caption: 'Brakes & Components lists its parts in rows, with sorting and an in-stock filter down the side' },
      { url: '/captures/dsracingkarts-com-au/desktop/17-product.png', caption: 'A product page puts the part number and price above Add to cart, with the stock line under it' },
      { url: '/captures/dsracingkarts-com-au/desktop/18-services.png', caption: 'Our services. Each of the eight services opens in place to show what it covers' },
      { url: '/captures/dsracingkarts-com-au/desktop/19-racewear.png', caption: 'Custom racewear shows photos of the race suits and team gear DSR has produced' },
      { url: '/captures/dsracingkarts-com-au/desktop/20-chassis-repair.png', caption: 'We straighten and repair bent chassis. Photos from the workshop show a frame on the jig and the laser check' },
      { url: '/captures/dsracingkarts-com-au/desktop/21-racewear-gallery.png', caption: 'The racewear gallery opens on two drivers in DSR suits beside the suit’s design' },
      { url: '/captures/dsracingkarts-com-au/desktop/22-about.png', caption: 'About opens on a photo of Dion Scott with a Fastrack Experiences race car. DS Racing Karts has been racing since 1989' },
      { url: '/captures/dsracingkarts-com-au/desktop/23-founder.png', caption: 'The founder. Dion Scott’s story starts in Clubman Twins in 1989' },
      { url: '/captures/dsracingkarts-com-au/desktop/24-teams.png', caption: 'Our racing teams. Each team has a card with its kart number, and the numbers along the top jump to a card' },
      { url: '/captures/dsracingkarts-com-au/desktop/25-cabinet.png', caption: 'Decades of winning sits beside a photo of the trophy cabinet' },
      { url: '/captures/dsracingkarts-com-au/desktop/26-predator.png', caption: 'The pre-loved chassis page opens on the DSR Predator and its logo film' },
      { url: '/captures/dsracingkarts-com-au/desktop/27-contact.png', caption: 'Contact puts the phone number first and says the workshop is by appointment only' },
      { url: '/captures/dsracingkarts-com-au/desktop/28-sponsors.png', caption: 'Sponsors and supporters. Two rows of sponsor banners run opposite ways, with a button to pause them' },
      { url: '/captures/dsracingkarts-com-au/desktop/29-brands.png', caption: 'Brands we service. Each brand opens its own page of parts' },
      { url: '/captures/dsracingkarts-com-au/desktop/30-gift-card.png', caption: 'The e-gift card page offers four amounts, from $50 to $500' },
      { url: '/captures/dsracingkarts-com-au/desktop/31-404.png', caption: 'An address that doesn’t exist gets a search and a way back to the shop' },
    ],

    mobileScreenshots: [
      { url: '/captures/dsracingkarts-com-au/mobile/01-hero.png', caption: 'The first screen opens on a photo of DSR kart 49 on the grid, under the line Go kart chassis, parts, service & racewear' },
      { url: '/captures/dsracingkarts-com-au/mobile/02-find-part.png', caption: 'Find your part. The search takes a name or a part number, and the main categories sit under it as buttons' },
      { url: '/captures/dsracingkarts-com-au/mobile/07-grand-prix.png', caption: 'The DSR Grand Prix runs a demo lap on the home page in the game’s own 3D engine, with the CPU driving the player’s kart' },
      { url: '/captures/dsracingkarts-com-au/mobile/11-redline.png', caption: 'Pushing to the redline puts a tachometer beside the shop’s figures, starting with 8,000+ parts in the catalogue' },
      { url: '/captures/dsracingkarts-com-au/mobile/15-shop.png', caption: 'The shop opens on every category as a plain list, under a search that takes a name or a part number' },
      { url: '/captures/dsracingkarts-com-au/mobile/17-product.png', caption: 'A product page puts the part number and price above Add to cart, with the stock line under it' },
      { url: '/captures/dsracingkarts-com-au/mobile/18-services.png', caption: 'Our services. Each of the eight services opens in place to show what it covers' },
      { url: '/captures/dsracingkarts-com-au/mobile/22-about.png', caption: 'About opens on a photo of Dion Scott with a Fastrack Experiences race car. DS Racing Karts has been racing since 1989' },
      { url: '/captures/dsracingkarts-com-au/mobile/26-predator.png', caption: 'The pre-loved chassis page opens on the DSR Predator and its logo film' },
      { url: '/captures/dsracingkarts-com-au/mobile/27-contact.png', caption: 'Contact puts the phone number first and says the workshop is by appointment only' },
    ],

    delivered: [
      'Complete e-commerce website — full design, development, and deployment',
      'Square payment integration: checkout raises a Square invoice, and the customer pays by card on Square’s own invoice page',
      '4-stage data migration pipeline — Square CSV → Supabase import (2-pass category/product) → category deduplication → image migration (Square Catalog API → Supabase Storage) → AI description generation',
      'Product catalogue system, synced from Square, that now lists over 8,000 products',
      'Individual product pages with image gallery, SKUs, pricing, stock status indicators, breadcrumb navigation, and Product structured data schema',
      'Shopping cart with add/remove/quantity management, GST calculation, and localStorage persistence',
      'Custom checkout flow with customer details and a shipping address with an Australian state dropdown, handing payment to a Square invoice',
      'Order system with auto-incrementing DSR-XXXXX numbers and a branded Resend email to DSR for each new invoice',
      'Category-based product filtering with hierarchical sidebar navigation (parent > child)',
      'Product search with PostgreSQL trigram matching (pg_trgm), autocomplete overlay with Ctrl+K hotkey, and rich results',
      'Product pagination (24 per page) with ellipsis and prev/next controls',
      'Sorting by name, by availability, or by price from low to high or high to low',
      '8 services on one page: Kart Servicing, Engine Tuning, Chassis Setup, Chassis Repair & Straightening, Engine Servicing, Race Preparation, Driver Coaching and Custom Racewear. Each opens in place with a list of what’s included and an enquiry button that fills in the contact form',
      'Custom "DSR Grand Prix" 3D racing game built in three.js, seen from behind the kart, with an eight-kart grid, three tracks, CPU drivers, and keyboard, gamepad and touch controls',
      'GSAP ScrollTrigger moves each section in as it reaches the screen and drives the tachometer. The red line down the History section draws with the scroll',
      'RPM tachometer beside four figures (8,000+ parts in the catalogue, 40 years in karting, 1,000+ karts serviced, 48 tracks raced on nationally) with a rev-limiter bounce at the redline',
      'Founder biography page with professional photo, racing history narrative, and career highlights',
      'Racing teams carousel with 9 teams (kart numbers 35, 210, 338, 43, 83, 555, 285, 22 and 3), moved by dragging, the arrow buttons or the number plates along the top',
      'Results table of endurance karting since 2009, one row for each result with the team and the kart number',
      '"Know Your Chassis" educational content — Sprint, Endurance, and DSR Predator technical breakdowns',
      'Sponsor showcase with 19+ brand logos in dual-direction infinite CSS scroll carousel',
      'Contact form with dynamic subject prefills from service page CTAs, input validation, and HTML-escaped Resend email delivery',
      'Email list sign-up ("Join the email list to hear about sales") — Supabase upsert + optional Mailchimp double opt-in sync',
      'Cookie consent banner with Accept/Decline — localStorage persistence, GA4 conditionally loaded only on consent',
      'Google Analytics 4 integration with cookie-consent-gated loading',
      'Privacy Policy page (9 sections, Australian Privacy Principles compliant)',
      'Terms & Conditions page (10 sections, e-commerce focused)',
      'Racewear gallery page of the suits and team gear DSR has made, with its photos managed from the admin',
      '"Built for Performance" workshop showcase section with cut-corner image design',
      'Responsive design (mobile + tablet + desktop) with mobile navigation overlay and body scroll lock',
      'Full SEO setup — per-page metadata, dynamic OG/Twitter/Apple icon generation, sitemap.xml with all product slugs, robots.txt, LocalBusiness + Product structured data schemas',
      'AI-generated product descriptions — Claude Haiku 4.5 filled ~400 empty descriptions with dry-run mode and cost tracking',
      'Full admin dashboard with product/order/customer counts, recent orders table, and a Square sync health panel',
      'Admin product editor for name, description, variations and prices, images (upload, delete, set primary), categories and SEO fields, with changes sent back to Square',
      'Admin category management with hierarchical table (parent bold, child indented with └) and product counts',
      'Admin customer list with search across name/email and pagination',
      'Admin order management with status badges, customer join, and pagination',
      'Supabase Auth with role-based admin access (admin/super_admin) and a redirect to the admin sign-in page for anyone not signed in',
      '15 custom SVG category icons, shown on the Shop by category tiles where a category has no photo',
      'Hero with the DSR intro film on desktop, dropped if it hasn’t started within 4 seconds, then a new photo every 6 seconds and a button to pause them',
      'Sentry error tracking across client (10% traces, 100% error replays), server, and edge runtimes with global error boundary',
      'Security hardening — HSTS (2-year max-age + preload), CSP, X-Frame-Options DENY, X-Content-Type-Options nosniff, Permissions-Policy, rate limiting on all public API routes, HMAC-SHA256 webhook verification',
      'Square webhook handler for real-time order status updates (payment.updated → paid/cancelled)',
      'PWA-ready web app manifest with standalone display mode and #e60012 theme colour',
      'Appointment-only modal popup system for workshop address clicks',
      'C4 Studios credit badge in the footer with an animated C4 mark',
      'All page content writing and copywriting',
      'Loading skeleton states for the shop page and the admin products page',
      'Custom 404 page with the shop search and a link back to the shop',
      'Search autocomplete overlay with keyboard navigation (↑/↓/Enter/Escape), Ctrl+K global hotkey, debounced API calls',
    ],

    features: [
      'Full e-commerce platform with over 8,000 products, synced from Square\'s product catalogue',
      'Custom-built "DSR Grand Prix" 3D racing game in three.js, seen from behind the kart. It has race and cup modes and a time trial against a ghost, an eight-kart grid on three tracks (Galah Flats, Bluegum Rise and Kelpie Park), drifting on Space, medals and records, sound made in the browser with WebAudio, and keyboard, gamepad (with rumble) and touch controls',
      'Square payment integration — checkout raises a Square invoice and sends the customer to Square’s invoice page to pay by card. The API also keeps a direct createPayment() path with idempotency keys and BigInt AUD amounts',
      'GSAP 3.15 + ScrollTrigger — sections lift, slide or wipe in as they reach the screen (transform and opacity only), and the line down the History section draws with the scroll',
      'Animated RPM tachometer — SVG face (0–16,000 rpm, redline from 13,000), needle with a sinusoidal rev-limiter blip at the redline, and four figures beside it. Under reduced motion the needle rests at 13,500',
      'Dynamic product catalogue with hierarchical category sidebar, stock filtering, sort (name, availability, price), 24-per-page pagination with ellipsis, and PostgreSQL trigram search',
      'Product detail pages with multi-image gallery, SKU display, variation selection, sale pricing, stock status indicators, breadcrumb navigation, sanitised HTML descriptions, and Product structured data (AggregateOffer)',
      'Shopping cart with React Context + localStorage persistence, quantity controls, line item management, the GST included in the price, and a parts total with shipping quoted separately',
      'Custom checkout flow — server price validation against DB → Supabase order with auto-increment DSR-XXXXX → Square invoice the customer pays by card, with a branded Resend email to DSR for each new invoice → order marked paid by the Square webhook',
      '8-service showcase with cards that open in place, Lucide icons, "What’s included" lists, and "Enquire now" buttons that pre-fill the contact form subject',
      'Founder section — Dion Scott, founder and lead engineer, with a pull quote on his start in Clubman Twins in 1989 and career credits including V8 and exotics driver coaching at Fastrack Experiences',
      'Racing teams carousel — 9 teams managed from the admin (kart numbers 35, 210, 338, 43, 83, 555, 285, 22 and 3), moved by dragging, the arrow buttons, the keyboard or the number plates along the top',
      'Results table — one row for each endurance karting result since 2009 with the team and the kart number, plus a table of 24-hour race distances',
      '"Know Your Chassis" educational content — technical breakdowns of Sprint (7 specifications), Endurance, and DSR Predator chassis types with specifications grid',
      'Racewear gallery page — photos of the suits and team gear DSR has made, read from the racewear_gallery table with a built-in set to fall back on',
      'Sponsor showcase with 19 sponsor banners in two rows running opposite ways (60s and 54s, linear), a pause button, and a hover image-swap (200ms). Under reduced motion the rows stand still and wrap',
      'Email list sign-up ("Join the email list to hear about sales") — POST to /api/newsletter → Supabase upsert + optional Mailchimp REST API sync with double opt-in (status: "pending"), rate limited 5/15min',
      'Cookie consent banner (custom, no external library) — Accept/Decline stored in localStorage as "dsr-cookie-consent", GA4 script tag conditionally rendered only when consent granted',
      'Google Analytics 4 — loaded via next/script afterInteractive strategy, zero Google scripts until explicit cookie Accept',
      'Contact form with dynamic subject pre-fills from service page CTAs (/contact?subject=Kart+Servicing), HTML-escaped output, Resend delivery to dsracing@bigpond.com, rate limited 3/15min',
      'Appointment-only modal system — triggered from Footer address click, "private residential property" warning, Contact Us / Got It action buttons, backdrop blur dismiss',
      '"Shop by category" homepage tiles, each with a photo of a part or an SVG icon where the category has no photo, linking to that category',
      'In stock now on the homepage — six parts that are on the shelf and have a photo of their own',
      'History section — 10 captioned entries along a red line that draws as you scroll, nine of them with a photo you can open larger',
      'Mobile-responsive hamburger navigation with slide-down overlay, body scroll lock, and cart icon with product count badge',
      'C4 Studios animated credit badge — the C4 mark animated with GSAP, in the footer',
      'Facebook social integration link',
      'Supabase Storage for product image hosting',
      'Admin dashboard — 4 parallel Supabase queries fetching the active product count, order count, customer count and the 5 latest orders, beside a Square sync health panel',
      'Admin product editor — name, description (HTML), SKU, status (active/draft/archived), visibility (visible/hidden/unavailable), variation management (name/SKU/price/sale price), image upload to Supabase Storage with set-primary/delete, category tag selection, SEO title/description fields, with changes sent back to Square',
      'Supabase Auth with role-based access — email/password sign-in, admin_profiles table with admin/super_admin roles, a redirect to the admin sign-in page for unauthenticated admin requests, API route-level auth checks',
      '4-stage data migration pipeline — (1) import-square-csv.js: 2-pass CSV import (Pass 1: categories with dedup, Pass 2: products/variations/inventory), (2) merge-categories.cjs: cleanup duplicate categories, (3) migrate-images.js: Square Catalog API download → Supabase Storage upload, (4) generate-descriptions.cjs: Claude Haiku for ~400 products with dry-run mode and backup JSON',
      'Sentry error tracking — client (10% traces, 100% error replays), server, and edge runtimes; error.tsx captures exceptions via Sentry.captureException; global-error.tsx as root boundary fallback',
      'Security hardening — HSTS max-age=63072000 (2 years) with includeSubDomains + preload, Content-Security-Policy with script/style/img/connect/frame source whitelisting, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy camera=()/microphone=()/geolocation=()',
      'Rate limiting on all public API routes — checkout (10 requests/5min), contact (3/15min), newsletter (5/15min) — in-memory Map with timestamp expiry',
      'Square webhook handler — payment.updated events with fail-closed HMAC-SHA256 signature verification using crypto.timingSafeEqual, maps COMPLETED→paid and FAILED or CANCELED→cancelled, and also handles invoice and refund events',
      'PWA-ready manifest — standalone display, #e60012 theme_color, #0a0a0a background_color',
      '15 custom SVG category icons built as one React component (CategoryIcon), used on the Shop by category tiles where a category has no photo',
      'Hero — on desktop with motion allowed, the DSR intro film plays over the first photo and is dropped if it hasn’t started within 4 seconds. After it, the next photo arrives behind the red bodywork slash every 6 seconds, with a pause button and three buttons (Shop parts, Pre-loved chassis, Our services)',
      'Dynamic SEO image generation — opengraph-image, twitter-image, icon (32×32 "DSR" in red), apple-icon (180×180) — all ImageResponse',
      'Dynamic sitemap.xml — fetches all active products from Supabase, outputs static pages + all product slug URLs + category URLs',
      'Search autocomplete overlay — Ctrl+K / Cmd+K global hotkey, 180ms debounced API calls, keyboard navigation (↑/↓/Enter/Escape), rich results with product images + category badges + prices, "No results" state',
      'Loading skeleton states — animated pulse placeholders for the shop page and the admin products page matching actual layout structure',
      'Product image gallery — thumbnail strip navigation, with the primary photo in a square white tile, never cropped',
      'LocalBusiness structured data on homepage, Product (AggregateOffer) structured data on product pages',
    ],

    stack: [
      'Next.js 16 (App Router)',
      'React 19',
      'TypeScript 5.7',
      'Tailwind CSS 3.4',
      'GSAP 3.15 + ScrollTrigger',
      '@gsap/react 2.1',
      'Square SDK 38 (Invoices, Payments and Catalog APIs — server-side)',
      'Supabase JS 2.47 + SSR 0.12 (Postgres, Auth, Storage)',
      'PostgreSQL via Supabase (pg_trgm + uuid-ossp extensions)',
      'Resend 6.41 (transactional email)',
      'Sentry 10.49 (client, server, edge error tracking)',
      'Google Analytics 4 (cookie-consent-gated)',
      'Mailchimp REST API (newsletter sync, optional double opt-in)',
      'three.js 0.187 (WebGL, for the DSR Grand Prix game)',
      'Lucide React 0.460 (icon library)',
      'clsx 2.1 + tailwind-merge 2.6 (class utilities)',
      'sanitize-html 2.17 (HTML sanitisation for product descriptions)',
      'Anthropic Claude Haiku 4.5 (build-time product description generation)',
      'csv-parse 7.0 (CSV processing for data migration)',
      'dotenv 16.4 (environment variable management)',
      'PostCSS 8.5 + Autoprefixer 10.7',
      'Node.js 22+',
      'Vercel (hosting)',
    ],

    integrations: [
      'Square Invoices and Payments APIs — /api/checkout raises a Square invoice and returns its payment page, and keeps a direct payment path with an idempotency key, BigInt AUD amounts, buyer email and location ID',
      'Square Catalog API — used in scripts/migrate-images.js to fetch all ITEM + IMAGE catalog objects for downloading and re-uploading product photos to Supabase Storage',
      'Square Webhooks — inbound payment, invoice and refund events at /api/webhooks/square, HMAC-SHA256 signature verification (notification URL + body hashed with webhook secret, timing-safe comparison), mapped to the Supabase order status',
      'Supabase Postgres — GIN tsvector + trigram indexes for search, RLS policies, GENERATED ALWAYS stock_status column, auto-incrementing DSR-XXXXX order numbers via PostgreSQL sequence + trigger',
      'Supabase Auth — email/password for admin panel, role-based access via admin_profiles table (admin/super_admin), session refresh in src/proxy.ts (the Next.js 16 name for middleware), and a redirect to the admin sign-in page for unauthenticated admin requests',
      'Supabase Storage — product-images bucket, file upload from the admin panel, and public URLs for the shop’s photos',
      'Resend — transactional email: (1) a branded HTML email to DSR for each new website invoice (racing red accents, item table), from noreply@dsracingkarts.com.au; (2) contact form submissions from noreply@dsracingkarts.com.au to dsracing@bigpond.com with reply-to sender',
      'Google Analytics 4 — loaded via next/script afterInteractive only after cookie consent granted, measurement ID from NEXT_PUBLIC_GA_MEASUREMENT_ID env var, zero scripts loaded on decline',
      'Mailchimp REST API — optional newsletter sync from /api/newsletter, extracts datacenter from API key, POST to /lists/{id}/members with status "pending" (double opt-in), graceful fallback if keys not configured',
      'Anthropic Claude API — Haiku 4.5 used in scripts/generate-descriptions.cjs for build-time product description generation (~400 products), dry-run mode for testing, backup JSON export, cost tracking per request',
      'Sentry — @sentry/nextjs 10.49, configured across client (10% tracesSampleRate, 0% session replays, 100% error replays), server (10% traces), and edge (10% traces) runtimes, source maps uploaded with hideSourceMaps: true',
      'Facebook — social media link to @dsracingkarts page from footer and contact page',
      'Next.js Image — remote patterns for Supabase Storage (*.supabase.co), Square’s S3 CDN and Cloudinary, with image optimisation switched off (images.unoptimized), so photos load straight from those hosts',
    ],

    performance: [
      'Google Fonts self-hosted through next/font with display: swap — Archivo (with its width axis) for the pages and Martian Mono for part numbers. Oswald, Inter and Orbitron stay in the layout with preload switched off',
      'Game loaded via next/dynamic with ssr: false — zero SSR cost, code-split, lazy-loaded on demand from GameTeaser',
      'The home page game preview fetches three.js only when its section nears the screen, draws at a capped size and half the usual frame rate, and stops when it is off screen or the tab is hidden. Under reduced motion it never loads and a still picture stands in',
      'Game state held in a ref (not useState) and run from a requestAnimationFrame loop, to avoid React re-renders during gameplay',
      'Track scenery placed with a seeded random generator, so each track is laid out the same every time',
      'Skid marks drawn from a fixed pool with the oldest reused first, to prevent memory accumulation',
      'Product pagination (24/page) keeps the shop from loading all 8,000-plus products at once',
      'Loading skeleton states for the shop and admin pages to prevent CLS',
      'Admin dashboard runs 4 parallel Supabase queries via Promise.all for fast dashboard load',
      'Sentry configured with 10% trace sampling to minimise performance overhead',
      'Sentry source maps hidden from users (hideSourceMaps: true)',
      'IntersectionObserver for video auto-play/pause to avoid unnecessary media decoding',
    ],

    challenges: [
      'Square catalogue migration — Building a 4-stage data pipeline to import 499+ products with categories, variations, pricing, inventory, and images from Square\'s CSV export format, handling escaped commas, "Name (SQUARE_ID)" notation, and "Parent > Child" category nesting',
      'E-commerce architecture without a platform — Constructing a complete shop experience (browse, filter, search, cart, checkout, payment, order management) on Next.js + Supabase without Shopify/WooCommerce, requiring custom cart context, price validation, inventory management, and order tracking',
      'Game development in production — Designing and building a 3D racing game in three.js, with physics, CPU drivers and three tracks, that runs alongside a content-heavy e-commerce site. The home page preview loads only when its section nears the screen and stops when it leaves',
      'Scroll animation performance — Running GSAP ScrollTrigger reveals through a homepage that also loads product images and runs the game preview, keeping each reveal to transform and opacity',
      'Product image pipeline — Migrating hundreds of product images from Square\'s S3-hosted catalogue (via Catalog API) to Supabase Storage',
      'Payment flow — Handing payment to Square’s own invoice page, so card details are only ever typed on Square’s page, with idempotency keys, BigInt currency handling, fail-closed webhook verification (HMAC-SHA256 with timing-safe comparison), and graceful order status management on payment failure',
      'AI description generation at scale — Using Claude Haiku to generate meaningful descriptions for ~400 products that had empty or minimal descriptions, with dry-run mode, backup JSON, cost tracking, and preservation of existing specification content',
      'Security hardening across the stack — Implementing comprehensive security headers (HSTS, CSP, X-Frame-Options), rate limiting on all public API endpoints, HTML sanitisation for user-generated content, input sanitisation for search queries, and role-based admin access with middleware protection',
    ],

    improvements: [
      'Product reviews and ratings — Add a customer review system with star ratings, moderation queue, and review-driven sort/filter to build social proof and improve product page SEO with Review structured data',
      'Related products and cross-selling — Implement "Customers also bought" and "You may also like" sections on product pages using category-based or purchase-history recommendations',
      'Shipping calculator — Integrate a shipping rate API (Australia Post, Sendle) to provide real-time shipping quotes at checkout instead of the current "quoted separately" approach',
      'Order tracking dashboard — Build a customer-facing order tracking page where buyers can check order status, view shipping updates, and access their order history without needing to contact support',
    ],
  },
  'sharp-bricklaying': {
    slug: 'sharp-bricklaying',
    name: 'Sharp Bricklaying',
    oneLiner: 'A premium Perth bricklayer\'s digital home — built from the ground up with drone aerials, a multi-job gallery system, and copy that earns the standard.',
    client: 'Luke Sharp',
    location: 'Perth, Western Australia',
    timeline: '9 days (25 Apr – 3 May 2026)',
    budget: '$2.5k – $5k',
    role: 'Solo (design, development, deployment, photography, drone, video)',
    liveUrl: 'https://www.sharpbricklaying.com.au/',
    year: '2026',
    /* GitHub deployments API, c4studios/Sharp-Bricklaying: Vercel
       Production, 2026-04-25 10:49 UTC, status success. */
    firstDeployed: '2026-04-25',
    category: 'web_design',
    tags: ['Website', 'Trades', 'Construction', 'Local Business', 'Perth', 'Photography', 'Drone'],
    featured: true,
    budgetOrder: 4,

    cover: '/covers/sharp-bricklaying.png',
    brandColor: '#1B4332',
    backdropStyle: { backgroundColor: '#7a3020' },
    backdropClassName: 'brick-wall-animated',
    thumbnail: '/captures/sharpbricklaying-com-au/sharp-aerial-wide.jpeg',

    /* Captures retaken from the live site on 5 Dec 2026 with
       portfolio-capture/recapture.mjs, after the 3 to 5 Dec upgrade and
       Luke's new photos (Sharp repo 80b82a2). The May 2026 frames of the
       single-page site are retired. Words below changed only where the live
       site no longer matched them. It has been on Vercel since launch
       (firstDeployed above), so Netlify came out. */
    overview: 'Luke Sharp had over 15 years in the trade and a genuine premium standard — but no digital presence to match. Sharp Bricklaying was founded in 2016 and had grown steadily through word of mouth and relationships with high-end Perth builders, yet the business had no website at all. C4 Studios came in as the full-stack partner: designing and building the site from scratch, conducting on-site and drone photography across multiple active job sites, capturing GoPro POV footage, and deploying the finished product on Vercel with a serverless Resend email backend. It launched as a single page with an aerial hero and five job tabs. It now has separate pages for services, the gallery, contact, articles and the brands Luke works with, and the gallery holds 23 jobs, each in its own tab with its photos and films. In December 2026 C4 reworked the home page around Luke’s new photos, with each photo shown clear and the headline on solid green beneath it. The brand copy was written to hold its own next to the highest-end builders in Perth. The site shipped in nine days — from first commit to final polish — and positions Sharp Bricklaying as exactly what it is: the sharpest bricklaying crew in Western Australia.',

    /* Captions match portfolio-capture/recapture.config.mjs. The portfolio
       card shows the cover (the logo) beside the first three of
       `screenshots`, so this list opens on the first screen. The case
       study's own gallery reads desktopScreenshots. It opens on the first
       screen, then the slideshow and the loader, then the rest in the order
       of the pages. */
    screenshots: [
      { url: '/captures/sharpbricklaying-com-au/desktop/01-hero.png', caption: 'The first screen opens on Luke’s photo of a red brick wall under a blue sky. The headline and both buttons sit on solid green under the photo' },
      { url: '/captures/sharpbricklaying-com-au/desktop/08-gallery.png', caption: 'The gallery opens on four finished jobs, each photo as Luke took it and each opening its own tab' },
      { url: '/captures/sharpbricklaying-com-au/desktop/02-services.png', caption: 'Our Services. Each service has one of Luke’s photos beside its own words' },
      { url: '/captures/sharpbricklaying-com-au/desktop/04-story.png', caption: 'Our Story, with Luke’s site sign and the 15+ years of experience badge' },
      { url: '/captures/sharpbricklaying-com-au/desktop/09-showcase.png', caption: 'One tab for each job. Glass Brick, Subiaco is open, with its photos and three short films' },
      { url: '/captures/sharpbricklaying-com-au/desktop/10-elephant.png', caption: 'The Elephant, Springs tab, with a few lines on the job above its photos' },
      { url: '/captures/sharpbricklaying-com-au/desktop/11-viewer.png', caption: 'Any photo in a tab opens full size in the viewer, with arrows to the next' },
      { url: '/captures/sharpbricklaying-com-au/desktop/07-loader.png', caption: 'While the site loads, a wall in brick red builds course by course, then lifts to show the page' },
      { url: '/captures/sharpbricklaying-com-au/desktop/06-slideshow.png', caption: 'Later in the slideshow, three tall photos stand side by side on a wide screen' },
      { url: '/captures/sharpbricklaying-com-au/desktop/03-provide.png', caption: 'What We Can Provide, with a photo of the round window under the heading' },
      { url: '/captures/sharpbricklaying-com-au/desktop/05-featured.png', caption: 'Three of Luke’s jobs on the home page, each with a line about the work, and a link to the full gallery' },
      { url: '/captures/sharpbricklaying-com-au/desktop/12-services-page.png', caption: 'The services page, under the same green head as every inner page' },
      { url: '/captures/sharpbricklaying-com-au/desktop/13-contact.png', caption: 'Contact. The enquiry form sits on the green with Luke’s email and phone number' },
      { url: '/captures/sharpbricklaying-com-au/desktop/15-articles.png', caption: 'Site Notes lists the articles, newest first, with a line on each' },
      { url: '/captures/sharpbricklaying-com-au/desktop/16-article.png', caption: 'One article asks whether a brick front wall in Perth needs approval' },
      { url: '/captures/sharpbricklaying-com-au/desktop/17-affiliates.png', caption: 'The brands Luke works with, each with its logo and a link to its own site' },
      { url: '/captures/sharpbricklaying-com-au/desktop/14-footer.png', caption: 'The footer on every page, with the Master Builders WA member badge' },
    ],

    desktopScreenshots: [
      { url: '/captures/sharpbricklaying-com-au/desktop/01-hero.png', caption: 'The first screen opens on Luke’s photo of a red brick wall under a blue sky. The headline and both buttons sit on solid green under the photo' },
      { url: '/captures/sharpbricklaying-com-au/desktop/06-slideshow.png', caption: 'Later in the slideshow, three tall photos stand side by side on a wide screen' },
      { url: '/captures/sharpbricklaying-com-au/desktop/07-loader.png', caption: 'While the site loads, a wall in brick red builds course by course, then lifts to show the page' },
      { url: '/captures/sharpbricklaying-com-au/desktop/02-services.png', caption: 'Our Services. Each service has one of Luke’s photos beside its own words' },
      { url: '/captures/sharpbricklaying-com-au/desktop/03-provide.png', caption: 'What We Can Provide, with a photo of the round window under the heading' },
      { url: '/captures/sharpbricklaying-com-au/desktop/04-story.png', caption: 'Our Story, with Luke’s site sign and the 15+ years of experience badge' },
      { url: '/captures/sharpbricklaying-com-au/desktop/05-featured.png', caption: 'Three of Luke’s jobs on the home page, each with a line about the work, and a link to the full gallery' },
      { url: '/captures/sharpbricklaying-com-au/desktop/08-gallery.png', caption: 'The gallery opens on four finished jobs, each photo as Luke took it and each opening its own tab' },
      { url: '/captures/sharpbricklaying-com-au/desktop/09-showcase.png', caption: 'One tab for each job. Glass Brick, Subiaco is open, with its photos and three short films' },
      { url: '/captures/sharpbricklaying-com-au/desktop/10-elephant.png', caption: 'The Elephant, Springs tab, with a few lines on the job above its photos' },
      { url: '/captures/sharpbricklaying-com-au/desktop/11-viewer.png', caption: 'Any photo in a tab opens full size in the viewer, with arrows to the next' },
      { url: '/captures/sharpbricklaying-com-au/desktop/12-services-page.png', caption: 'The services page, under the same green head as every inner page' },
      { url: '/captures/sharpbricklaying-com-au/desktop/13-contact.png', caption: 'Contact. The enquiry form sits on the green with Luke’s email and phone number' },
      { url: '/captures/sharpbricklaying-com-au/desktop/15-articles.png', caption: 'Site Notes lists the articles, newest first, with a line on each' },
      { url: '/captures/sharpbricklaying-com-au/desktop/16-article.png', caption: 'One article asks whether a brick front wall in Perth needs approval' },
      { url: '/captures/sharpbricklaying-com-au/desktop/17-affiliates.png', caption: 'The brands Luke works with, each with its logo and a link to its own site' },
      { url: '/captures/sharpbricklaying-com-au/desktop/14-footer.png', caption: 'The footer on every page, with the Master Builders WA member badge' },
    ],

    mobileScreenshots: [
      { url: '/captures/sharpbricklaying-com-au/mobile/01-hero.png', caption: 'The first screen opens on Luke’s photo of a red brick wall under a blue sky. The headline and both buttons sit on solid green under the photo' },
      { url: '/captures/sharpbricklaying-com-au/mobile/18-menu.png', caption: 'On a phone the menu opens over the whole screen' },
      { url: '/captures/sharpbricklaying-com-au/mobile/02-services.png', caption: 'Our Services. Each service has one of Luke’s photos beside its own words' },
      { url: '/captures/sharpbricklaying-com-au/mobile/04-story.png', caption: 'Our Story, with Luke’s site sign and the 15+ years of experience badge' },
      { url: '/captures/sharpbricklaying-com-au/mobile/08-gallery.png', caption: 'The gallery opens on four finished jobs, each photo as Luke took it and each opening its own tab' },
      { url: '/captures/sharpbricklaying-com-au/mobile/09-showcase.png', caption: 'One tab for each job. Glass Brick, Subiaco is open, with its photos and three short films' },
      { url: '/captures/sharpbricklaying-com-au/mobile/13-contact.png', caption: 'Contact. The enquiry form sits on the green with Luke’s email and phone number' },
    ],

    delivered: [
      'Full custom website — design, development, and Vercel deployment, now with its own pages for services, the gallery, contact, articles, affiliates and careers',
      'Custom 404 error page',
      'Privacy Policy page (/privacy.html)',
      'Web App Manifest (PWA-ready — installable, standalone display mode)',
      'Schema.org LocalBusiness structured data (JSON-LD)',
      'SEO meta tags (title, description, keywords, canonical URL)',
      'Open Graph + Twitter Card tags (og:image, og:title, og:description)',
      'XML sitemap (/sitemap.xml)',
      'robots.txt with /uploads/ disallow',
      'Security headers (vercel.json — X-Frame-Options, Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), with HSTS served by Vercel',
      'www→apex redirect (vercel.json), with Vercel sending HTTP to HTTPS',
      'Favicon set (16×16, 32×32, apple-touch-icon, 192×192, 512×512)',
      'Vercel serverless function for contact form email delivery (api/send-email.js)',
      'Resend API integration (server-side email to luke@sharpbricklaying.com.au)',
      'Contact form with honeypot spam protection, client-side + server-side validation',
      'C4 Studios animated footer credit (JS module)',
      'On-site photography — Custom Window Design stages 1–3 (Cottesloe circular window)',
      'On-site photography — Stairs & Steps (Nedlands retaining mass brick stairs)',
      'On-site photography — Feature Brickwork / hit-and-miss boundary wall (Subiaco)',
      'On-site photography — Luke Sharp and crew in action (about section portrait)',
      'On-site photography — finished brickwork detail shots (corners, coursing, face brick, feature walls)',
      'Before/After photography — Branksome Gardens City Beach (brick to full render)',
      'Before/After photography — Broome St Cottesloe (curved brickwork, before + after sets)',
      'Aerial drone photography — 11 hero aerials deployed (13+ stills in asset library)',
      'Aerial drone photography — Header Aerial Shots series (12 additional aerials)',
      'Aerial drone photography — Rhonda Ave Willetton job site (7 aerial stills)',
      'Drone video — Rhonda Ave Willetton (2 × MP4 drone flyover videos)',
      'GoPro / POV site footage — Huon St Willetton (2 × MP4 POV videos)',
      'Site video — Avonmore Terrace Cottesloe (2 × MP4 on-site videos)',
      'Tabbed job gallery system — launched with 5 jobs (Rhonda Ave Willetton, Huon St Willetton, Branksome Gardens City Beach, Waller St Lathlain, Avonmore Terrace Cottesloe), and 23 on 5 Dec 2026',
      'Per-job photo grid — portrait/landscape-aware layout with custom object-position per shot',
      'Per-job films — self-hosted MP4 behind poster tiles, played in the shared viewer (preload=metadata, playsinline)',
      'Gallery service groups — Custom Window Design, Feature Brickwork',
      'Instagram and Facebook social media integration (links + footer icons)',
      'Responsive mobile-first layout (single-column mobile, two-column desktop throughout)',
    ],

    features: [
      'Animated brick canvas loader — Canvas API renders brick-by-brick from bottom to top, each row slides in from alternating sides, with mortar joints, brick colour variants, and a percentage counter. On completion, a CSS wipe-up reveals the site. Skipped for returning visitors (sessionStorage) and prefers-reduced-motion users.',
      'Hero slideshow — 16 photos, 13 of them from the new set Luke sent on 4 Dec 2026, opening on a red brick wall under a blue sky. Each holds for 6 seconds and the first for 8, to cover the loader. On a wide screen tall photos stand three across. A pause button stops it, and only the first photo loads with the page.',
      '"Built to a Higher Standard" brand headline — Barlow Condensed 900 weight, white on a solid green base under the photo',
      'Hero eyebrow + subheadline + dual CTA buttons (See Our Work → gallery, Get in Touch → contact)',
      'Sticky navigation — transparent-to-white transition at 60px scroll (with green border + shadow), logo swap state',
      'Active nav link highlighting — a passive scroll listener tracks which home page section is in view and underlines its link, and each inner page underlines its own',
      'Full-screen mobile menu overlay — forest green background, Barlow Condensed 900 links, slides open/closes with opacity + visibility transition, body scroll locked while open',
      'Hamburger to X animation — three-span CSS transform; full keyboard accessibility (Escape closes, focus management)',
      'Services section — 2-column card grid (Residential New Builds, Renovations & Extensions) with custom SVG icons, descriptive copy, and enquiry CTAs',
      'Service-to-form pre-fill — "Enquire Now" on a service opens the contact page with the matching project type chosen and a message starter in the textarea',
      'About / Luke\'s Story section — 2-column layout (photos + text), "15+ Yrs Experience" badge on the site sign photo, pullquote block, founding story from 2016',
      'Service gallery groups — the Custom Window Design progression three across, then Feature Brickwork in two',
      'ARIA-compliant tabbed job gallery — tablist/tab/tabpanel roles, 23 job tabs, full keyboard navigation (ArrowLeft/Right, ArrowUp/Down, Home/End), aria-selected state management',
      'Per-job masonry-style photo grid — portrait/landscape variants (job-media-item--portrait, job-media-item--contain) with custom object-position per shot',
      'Per-job films — poster tiles marked with each film’s running time. One self-hosted MP4 is made on demand in the shared viewer (preload="metadata", playsinline), so no clip downloads with the page',
      'Gallery lightbox — full-screen image expand (click or Enter/Space), focus trap, Escape to close, focus returns to trigger on close, accessible dialog role',
      'Contact/enquiry form — Name, Phone, Email, Project Type select (New Home / Extension / Renovation / Feature Wall / Other), Message',
      'Form honeypot — hidden _gotcha input prevents basic bot submissions (client-side + server-side check)',
      'Vercel serverless function backend (api/send-email.js) — POSTs to Resend API, server-side validation, input sanitisation with length caps, reply-to set to submitter\'s email',
      'Animated form status messages — success (auto-clears after 8 seconds) and error states, aria-live="polite"',
      'Footer 3-column grid — brand/logo, Navigate links, Connect col with email + social; "Built to a Higher Standard. Built Sharp." tagline',
      'Dynamic footer year — JS sets current year automatically',
      'C4 Studios animated footer credit — custom JS module (c4-footer-credit.js)',
      'Footer legal strip — ABN listing for both entities (Sharp Bricklaying + Sharp Bricklaying Pty Ltd)',
      'Section motion — each piece moves in as it reaches the screen. Photos open upward from their base, headings rise and text follows. Reduced motion and print show everything still',
      'Back-to-top button — appears after 600px scroll, smooth-scrolls to top (instant for reduced-motion)',
      'Skip to main content link (keyboard-accessible, visible on focus)',
      'Prefers-reduced-motion support — disables Canvas loader, hero carousel transitions, section motion; content shown immediately',
      'ARIA labels on all interactive elements (buttons, links, dialogs, nav)',
      'No-JS fallback — <noscript> override makes all sections visible if JS disabled',
      'Progressive Web App (PWA) — Web App Manifest, theme-color, standalone display mode, maskable icon, AU locale',
      'Schema.org LocalBusiness structured data — JSON-LD with address, areaServed, openingHours, priceRange, sameAs social links',
    ],

    stack: [
      'HTML5 (static, no framework or SPA)',
      'CSS3 (vanilla, custom properties, no preprocessor)',
      'Vanilla JavaScript (ES5 + ES6, IIFE-wrapped, no bundler)',
      'Canvas API (brick loader animation)',
      'IntersectionObserver API (section motion, fetching photos ahead of the scroll)',
      'Barlow Condensed (600–900) and Lato (300–400–700), self-hosted as WOFF2',
      'GSAP v3.15.0 (installed, local vendor files; reserved for future animations)',
      'Vercel (hosting and CDN)',
      'Vercel Functions (Node.js serverless runtime for the contact form)',
      'Resend API (transactional email delivery)',
      'Web App Manifest (PWA)',
      'Schema.org JSON-LD (LocalBusiness structured data)',
      'npm (package management)',
      'Git (version control)',
    ],

    integrations: [
      'Resend — transactional email API (form enquiries delivered to luke@sharpbricklaying.com.au via serverless function; API key stored in Vercel environment variables, never exposed to browser)',
      'Instagram — social link (@sharpbricklaying) in contact section and footer',
      'Facebook — social link in contact section and footer',
      'Vercel CDN — all static assets (images, CSS, JS, video) served from Vercel’s edge network',
      'Schema.org — LocalBusiness markup for Google rich results (business name, address, area, hours, price range, social profiles)',
    ],

    performance: [
      'Image lazy loading — loading="lazy" on all non-critical images; hero slide 1 uses loading="eager" with <link rel="preload">',
      'Decoding async — decoding="async" on all job gallery images to avoid blocking the main thread',
      'Image compression — smaller WebP copies of every gallery photo (480 and 960 px) and of the slideshow photos, chosen by srcset',
      'Self-hosted video — MP4s served from Vercel, with one made on demand in the viewer, so no clip downloads with the page',
      'Deferred scripts — main.js and lightbox.js use defer; c4-footer-credit.js uses type="module" (auto-deferred)',
      'Reduced-motion loader skip — returning visitors (sessionStorage flag) and prefers-reduced-motion users bypass the Canvas loader for instant paint',
      'Passive scroll listeners — all scroll event listeners use { passive: true }',
      'Security headers — Content-Security-Policy (the site’s own files only), X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy (camera, mic, geolocation, payment and USB denied), Strict-Transport-Security (2 years)',
      'HTTPS-only — HTTP and www requests go to https://sharpbricklaying.com.au/ with a 308 permanent redirect',
      'Accessibility — skip link, ARIA roles and labels throughout, focus management in lightbox and mobile menu, full ARIA keyboard pattern for gallery tabs, aria-live="polite" on form status',
      'No-JS fallback — <noscript> stylesheet override renders all sections visible if JavaScript is blocked',
    ],

    challenges: [
      'Media volume management — ~100+ photos and 6 videos sourced from WhatsApp (raw filenames, mixed portrait/landscape orientations). Required systematic cataloguing into named job folders, custom object-position tuning per image, and portrait/landscape variant CSS classes to handle aspect ratio diversity without cropping important content.',
      'Canvas brick loader — building a convincing brick-laying animation from scratch with proper row-by-row English bond construction, mortar joints, per-brick colour variance, and a smooth directional slide-in per row. The animation had to complete at ~2600ms, capture as a JPEG texture, then perform a full-height wipe-upwards reveal — all without a library.',
      'Hero aerial carousel timing — the loader runs for ~3 seconds before the hero becomes visible. The first hero slide needed an 8-second hold to give the opening aerial a full 5 seconds of visible dwell time after the reveal, requiring careful coordination between loader and carousel timing.',
      'Job gallery tabs accessibility — implementing a fully ARIA-compliant tablist with correct role, aria-selected, aria-controls, tabindex management, and the complete ARIA keyboard pattern (ArrowLeft/Right, ArrowUp/Down, Home, End) in vanilla JavaScript without a UI library.',
      'Representing a premium trades business without generic templates — bricklaying sites typically look rough. The challenge was building something architecturally considered: extreme-weight display type, a dark forest green that reads premium not tradesman-green, detailed brand copywriting ("Built to a Higher Standard"), and treating site photography with the same curation as a luxury residential architect would.',
      'Before/after UX without a slider — rather than a drag-slider (which works poorly on mobile), the design uses stacked image pairs per transformation with directional arrows — giving equal prominence to multiple stages and working across all screen sizes.',
      'Mobile video performance — six self-hosted MP4 files embedded in-page. Used preload="metadata" to limit bandwidth on mobile, playsinline to prevent iOS fullscreen takeover, and poster images from stills to ensure non-blank video placeholders.',
    ],

    improvements: [
      'CMS integration — a headless CMS (e.g. Sanity) to let Luke self-manage job gallery photos and add new jobs without code changes',
      'Additional job galleries — Branksome Gardens City Beach and Waller St Lathlain have no video yet; drone/site footage would complete those tabs',
      'Google Reviews widget — dynamic star-rating and review feed embedded in the About or Contact section',
      'Instagram feed embed — live @sharpbricklaying feed pulled into the site',
      'Enquiry form file upload — attach site plans or reference images with an initial enquiry',
      'Online quoting / project brief tool — multi-step form capturing project type, budget, suburb, timeline before routing to Luke',
      'Google Analytics or Plausible — no analytics currently deployed; adding privacy-respecting analytics would give Luke visibility into traffic sources and form conversion',
    ],
  },

  'hvn-gym': {
    slug: 'hvn-gym',
    name: 'HVN CrossFit',
    /* South Fremantle added 15 Oct 2026 at Caleb's word ("the site itself has
       a large south freo section too"), from the live site as read that day:
       the home page, /locations/port-kennedy, /locations/south-fremantle and
       /contact. The Sth Freo gym's address is in Hamilton Hill. */
    oneLiner: 'A cinematic custom Next.js site for a CrossFit gym in Port Kennedy and South Fremantle — live class booking at both gyms, coach profiles, and a scroll-driven mini-game.',
    client: 'The HVN (HVN CrossFit) — Kristy & Bryan Barr',
    location: 'Port Kennedy and South Fremantle (Hamilton Hill), Western Australia, Australia',
    timeline: 'April–June 2026 (~10 weeks, scaffold to launch)',
    budget: '$5k – $10k',
    role: 'Solo — design, development, SEO, third-party integrations & deployment',
    liveUrl: 'https://thehvncrossfit.com',
    year: '2026',
    /* GitHub deployments API, c4studios/hvn-website: Vercel Production,
       created 2026-04-07 15:49 UTC, status success (two attempts from 15:24
       failed). */
    firstDeployed: '2026-04-07',
    category: 'web_design',
    tags: ['Website', 'CrossFit', 'Gym & Fitness', 'Local Business', 'Booking Integration', 'Next.js'],
    featured: true,
    budgetOrder: 8,

    cover: '/covers/hvn-gym.png',
    brandColor: '#000000',
    thumbnail: '/captures/thehvncrossfit-com/desktop/01-hero.png',

    overview: 'The HVN is a community-first CrossFit gym in Western Australia, founded by Kristy and Bryan Barr. Port Kennedy has been its home since day one, and a second gym, HVN South Fremantle, now runs at Hamilton Hill. C4 Studios designed and built their website from the ground up as a fast, SEO-optimised Next.js application that channels the brand\'s "where the everyday meets the elite" ethos. The build pairs a cinematic video hero, a colour-coded class timetable, coach profiles, and clear membership pricing with real integrations — a Fitbox live-booking embed, a Resend-powered contact backend, and rich local-business structured data. Its signature flourish is the bespoke "Chin Up Championship": a scroll- and touch-driven physics mini-game with a persistent personal-best, turning the homepage into something members actually share. When the second gym opened, the site grew with it: each gym has its own page with its address, hours, weekly timetable, programs, pricing and live Fitbox booking, the home page timetable switches between the two, and the contact form asks which gym a message is about. Hardened with a strict Content-Security-Policy, security headers, and accessibility throughout, and deployed on Vercel, it gives a local gym a digital presence that punches well above its weight.',

    screenshots: [
      { url: '/captures/thehvncrossfit-com/desktop/01-hero.png', caption: 'Home — full-bleed video hero, "Welcome to the HVN" with CrossFit · Endurance · Barbell' },
      { url: '/captures/thehvncrossfit-com/desktop/03-chinup-game.png', caption: 'Home — bespoke "Chin Up Championship" scroll/touch physics mini-game with a persistent personal best' },
      { url: '/captures/thehvncrossfit-com/desktop/04-home-cta.png', caption: 'Home — compact class-schedule snippet and "Ready to Start?" CTA banner' },
      { url: '/captures/thehvncrossfit-com/desktop/05-about-story.png', caption: 'About — "Our Story" with founders Kristy & Bryan Barr' },
      { url: '/captures/thehvncrossfit-com/desktop/06-about-coaches.png', caption: 'About — "Meet the Coaches" spotlight card and coach grid' },
      { url: '/captures/thehvncrossfit-com/desktop/07-classes-timetable.png', caption: 'Classes — full colour-coded weekly class schedule' },
      { url: '/captures/thehvncrossfit-com/desktop/09-memberships.png', caption: 'Memberships — HVN Base & Flexi plans with add-ons' },
      { url: '/captures/thehvncrossfit-com/desktop/10-book.png', caption: 'Book — HVN-branded Fitbox live booking embed with how-it-works steps' },
      { url: '/captures/thehvncrossfit-com/desktop/11-contact.png', caption: 'Contact — details, embedded Google Map, and serverless contact form' },
      { url: '/captures/thehvncrossfit-com/desktop/12-gallery.png', caption: 'Gallery — masonry grid of community & training photography' },
      { url: '/captures/thehvncrossfit-com/desktop/13-shop.png', caption: 'Shop — HVN merch grid (Member Shirt, Thumb Tape, Jibbitz)' },
    ],

    desktopScreenshots: [
      { url: '/captures/thehvncrossfit-com/desktop/01-hero.png', caption: 'Home — cinematic video hero' },
      { url: '/captures/thehvncrossfit-com/desktop/03-chinup-game.png', caption: 'Bespoke "Chin Up Championship" scroll mini-game' },
      { url: '/captures/thehvncrossfit-com/desktop/06-about-coaches.png', caption: 'About — coach profiles with spotlight layout' },
      { url: '/captures/thehvncrossfit-com/desktop/07-classes-timetable.png', caption: 'Classes — colour-coded weekly timetable' },
      { url: '/captures/thehvncrossfit-com/desktop/09-memberships.png', caption: 'Memberships — pricing tiers and add-ons' },
      { url: '/captures/thehvncrossfit-com/desktop/10-book.png', caption: 'Book — branded Fitbox live booking embed' },
      { url: '/captures/thehvncrossfit-com/desktop/11-contact.png', caption: 'Contact — map and contact form' },
      { url: '/captures/thehvncrossfit-com/desktop/12-gallery.png', caption: 'Gallery — masonry community grid' },
    ],

    mobileScreenshots: [
      { url: '/captures/thehvncrossfit-com/mobile/01-hero.png', caption: 'Mobile — hero with stacked CTAs' },
      { url: '/captures/thehvncrossfit-com/mobile/03-chinup-game.png', caption: 'Mobile — touch-driven "Chin Up Championship" mini-game' },
      { url: '/captures/thehvncrossfit-com/mobile/04-timetable.png', caption: 'Mobile — class schedule as stacked cards' },
      { url: '/captures/thehvncrossfit-com/mobile/05-memberships.png', caption: 'Mobile — membership plans' },
      { url: '/captures/thehvncrossfit-com/mobile/06-book.png', caption: 'Mobile — Fitbox booking embed + QR sign-up' },
      { url: '/captures/thehvncrossfit-com/mobile/07-gallery.png', caption: 'Mobile — single-column gallery' },
      { url: '/captures/thehvncrossfit-com/mobile/08-contact.png', caption: 'Mobile — contact details and form' },
    ],

    delivered: [
      'Custom website design & art direction (brand-led teal/charcoal system)',
      'Full front-end development (Next.js App Router, TypeScript, Tailwind v4)',
      '8 pages: Home, About, Classes, Memberships, Book, Contact, Gallery, Shop',
      'Bespoke interactive "Chin Up Championship" scroll/touch mini-game',
      'Responsive class timetable system (desktop table ⇆ mobile cards)',
      'Coach profile system with hover photo swap and graceful placeholders',
      'Fitbox live-booking integration with HVN-branded surround + QR sign-up',
      'Serverless contact form backend (Resend) with anti-spam & validation',
      'Technical SEO: metadata, canonicals, OpenGraph/Twitter, JSON-LD, sitemap, robots',
      'Dynamic OpenGraph share image (next/og)',
      'Image & video optimisation and gallery curation (40+ assets)',
      'Security hardening (CSP + full security-header set)',
      'Accessibility pass (skip link, focus styles, ARIA, reduced-motion)',
      'Deployment & hosting setup on Vercel (custom domain, env config)',
      'The South Fremantle gym added: a page for each gym (address, hours, timetable, programs, pricing and live booking), a two-gym timetable switch on the home page, and a gym picker on the contact form',
    ],

    features: [
      'Cinematic full-screen hero with autoplaying muted looping video, poster fallback, accessible play/pause toggle, and reduced-motion static fallback',
      '"Chin Up Championship" — bespoke scroll- and touch-driven physics mini-game: spring-animated SVG athlete, grip meter with a shrinking safe zone, fatigue scaling, rep counting at the top of each rep, particle bursts, milestone toasts, rotating coaching tips, and a full game-over flow',
      'Persistent personal-best leaderboard via localStorage, synced across tabs with React useSyncExternalStore',
      'Dedicated "scroll-past" lane + exit-accumulation + IntersectionObserver so the game never traps the page',
      'Colour-coded responsive class timetable (table on desktop, cards on mobile) with a compact homepage variant',
      'Coach profiles: spotlight + grid layout, hover image cross-fade, certification chips, competition/movement/fun-fact sections, build-time founders-photo detection',
      'Membership pricing tiers (HVN Base / Flexi) with add-ons and FIFO & student options',
      'Fitbox booking embed wrapped in an HVN-branded frame with a live-availability pulse, ad-blocker fallback, and open-in-new-tab escape hatch',
      'New-member registration CTA with a scannable QR code',
      'Serverless contact form: input sanitisation/HTML-escaping, honeypot, body-size limits, email validation, and graceful "not configured"/error states',
      'Comprehensive SEO: per-route metadata, canonical URLs, OpenGraph + Twitter cards, en-AU locale, keywords, and JSON-LD (WebSite + LocalBusiness / SportsActivityLocation / ExerciseGym)',
      'Dynamically generated OpenGraph image via next/og',
      'Fixed navbar that transitions transparent → solid on scroll, with a mobile drawer and body-scroll lock',
      'Masonry gallery (CSS columns) with eager/lazy loading',
      'Animated "Designed by C4 Studios" footer credit (GSAP), reduced-motion safe',
      'Strict Content-Security-Policy and full security-header suite',
      'Accessibility: skip-to-content link, focus-visible outlines, ARIA labels, keyboard-operable menu & game, site-wide reduced-motion handling',
    ],

    stack: [
      'Next.js 16.2.6 (App Router, Turbopack)',
      'React 19.2.4',
      'TypeScript 5',
      'Tailwind CSS v4 (CSS-first @theme tokens, @tailwindcss/postcss)',
      'Framer Motion 12 (hero, mini-game, coach cards)',
      'GSAP 3.15 + @gsap/react 2.1 (C4 footer credit)',
      'next/font (Google: Bebas Neue + Inter)',
      'next/image (responsive image optimisation)',
      'next/og (dynamic OpenGraph image)',
      'ESLint 9 / eslint-config-next',
      'Node.js 20/22',
      'Vercel (hosting & CI deploy)',
      'Stripe SDK (@stripe/stripe-js 9, stripe 22) — scaffolded, not yet wired',
    ],

    integrations: [
      'Fitbox — live class booking & timetable embed + member registration',
      'Resend — transactional email for the contact form (/api/contact)',
      'Google Maps — both gyms on the Contact page, one tab each',
      'Instagram (@the.hvn, @thehvncrossfit), Linktree, CrossFit affiliate listing',
      'Vercel — deployment & hosting',
      'Stripe — payment SDK scaffolded for future shop checkout (not active)',
    ],

    performance: [
      'All pages statically prerendered (only /api/contact is dynamic)',
      'next/image responsive sizing with eager/lazy loading (first gallery rows eager, rest lazy)',
      'Background video served with a poster image and suppressed for reduced-motion users',
      'Google Fonts via next/font with display:swap (self-hosted, no layout shift)',
      'Strict CSP, HSTS preload, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy, Permissions-Policy',
      'Accessibility: skip link, focus-visible outlines, ARIA labelling, semantic landmarks, site-wide prefers-reduced-motion handling, descriptive alt text',
    ],

    challenges: [
      'Building the scroll/touch-jacking "Chin Up Championship" without trapping the user — required an escape lane, exit-accumulation thresholds, IntersectionObserver disengage, and body-scroll coordination (a dedicated mobile touch-trapping fix landed in the git history)',
      'Tuning the mini-game\'s spring physics and grip-meter difficulty curve so it feels fair and rhythmic rather than random',
      'Getting the Fitbox booking iframe to load under a strict Content-Security-Policy — widening frame-src to fitbox.iq precisely while keeping the policy tight, plus a branded fallback for ad/content blockers',
      'SSR-safe interactivity in the App Router: localStorage personal-best via useSyncExternalStore and careful window/document guards',
      'Monorepo on Vercel — the deployable app lives in frontend/, requiring custom root/install configuration',
      'Integrating the GSAP-based C4 credit into a React 19 / Next 16 server-rendered footer under a CSP with no unsafe-eval',
    ],

    improvements: [
      'Wire up Stripe checkout for the shop (SDK already scaffolded)',
      'Add a headless CMS for timetable/coaches/classes/memberships (Sanity is already CSP-allow-listed, suggesting it was planned)',
      'Deeper Fitbox/member-portal integration (account, check-in, schedule sync)',
      'Add privacy-friendly analytics (none currently present)',
      'Content/blog layer for local SEO',
      'Swap the placeholder founders image for the real photo (the build already auto-detects it)',
    ],
  },

  'wooster-core': {
    slug: 'wooster-core',
    name: 'Wooster Core',
    oneLiner: 'A concept storefront for a 3D-printed kitesurf handle, designed as the product’s own box: the lid is the hero, the foam tray is the shop, and a live print is the line drawing.',
    client: 'Concept — 3D-printed kitesurfing hardware brand',
    location: 'Australia',
    timeline: '',
    budget: '',
    role: 'Solo (concept, design, development, deployment)',
    liveUrl: 'https://wooster-henna.vercel.app',
    year: '2026',
    /* GitHub deployments API, c4studios/Wooster: Vercel Production,
       2026-04-07 15:53 UTC, status success. The store as described here is
       the redesign begun on 2 Oct 2026 and first deployed on 4 Oct. */
    firstDeployed: '2026-04-07',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Concept', '3D / WebGL', 'Watersports', 'Next.js', 'Storefront'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    cover: null,
    brandColor: '#FF6B00',
    thumbnail: '/captures/wooster-core-vercel-app/desktop/01-lid.png',

    overview: 'Wooster Core is a self-initiated concept storefront for Arty Design’s 3D-printed kitesurf handle, built to show what C4 ships before a brief exists. The October 2026 redesign is built around the product’s own box. The hero is the lid, laid out like the real one, with a live WebGL print standing in for its line drawing: the handle builds layer by layer with an orange trace at the nozzle, down to the bolts and washers in the kit. Below it the kraft foam tray, from a real top-down photo, is the shop: point at a line in the packing list and its part lights up in the tray. A spec panel uses real close-ups of the print, and the close shows the real boxes. Every colour is sampled from the product photos, and the concept is hidden from search.',

    screenshots: [
      { url: '/captures/wooster-core-vercel-app/desktop/01-lid.png', caption: 'The lid. A live WebGL print stands in for the box’s line drawing, with the price and contents bottom-left as on the real lid, and the Woo Mount add-on beside the handle kit' },
      { url: '/captures/wooster-core-vercel-app/desktop/02-in-the-box.png', caption: 'In the box. The real kraft tray, photographed from above, beside a packing list priced in Australian dollars' },
      { url: '/captures/wooster-core-vercel-app/desktop/03-part-lit.png', caption: 'Point at a line in the packing list and that part lights up in the tray, with its part number' },
      { url: '/captures/wooster-core-vercel-app/desktop/04-specs.png', caption: 'Specs, set beside real close-ups of the print: the 0.2 mm layer lines and the stainless washers' },
      { url: '/captures/wooster-core-vercel-app/desktop/05-ready.png', caption: 'Ready to ship. The real boxes, and the two kits to add from there' },
      { url: '/captures/wooster-core-vercel-app/desktop/06-cart.png', caption: 'Add a kit and the cart slides in beside the lid' },
    ],

    desktopScreenshots: [
      { url: '/captures/wooster-core-vercel-app/desktop/01-lid.png', caption: 'The lid. A live WebGL print stands in for the box’s line drawing, with the price and contents bottom-left as on the real lid, and the Woo Mount add-on beside the handle kit' },
      { url: '/captures/wooster-core-vercel-app/desktop/02-in-the-box.png', caption: 'In the box. The real kraft tray, photographed from above, beside a packing list priced in Australian dollars' },
      { url: '/captures/wooster-core-vercel-app/desktop/03-part-lit.png', caption: 'Point at a line in the packing list and that part lights up in the tray, with its part number' },
      { url: '/captures/wooster-core-vercel-app/desktop/04-specs.png', caption: 'Specs, set beside real close-ups of the print: the 0.2 mm layer lines and the stainless washers' },
      { url: '/captures/wooster-core-vercel-app/desktop/05-ready.png', caption: 'Ready to ship. The real boxes, and the two kits to add from there' },
      { url: '/captures/wooster-core-vercel-app/desktop/06-cart.png', caption: 'Add a kit and the cart slides in beside the lid' },
    ],

    mobileScreenshots: [
      { url: '/captures/wooster-core-vercel-app/mobile/01-lid.png', caption: 'The lid. A live WebGL print stands in for the box’s line drawing, with the price and contents bottom-left as on the real lid, and the Woo Mount add-on beside the handle kit' },
      { url: '/captures/wooster-core-vercel-app/mobile/02-in-the-box.png', caption: 'In the box. The real kraft tray, photographed from above, beside a packing list priced in Australian dollars' },
      { url: '/captures/wooster-core-vercel-app/mobile/03-part-lit.png', caption: 'Point at a line in the packing list and that part lights up in the tray, with its part number' },
      { url: '/captures/wooster-core-vercel-app/mobile/04-specs.png', caption: 'Specs, set beside real close-ups of the print: the 0.2 mm layer lines and the stainless washers' },
      { url: '/captures/wooster-core-vercel-app/mobile/05-ready.png', caption: 'Ready to ship. The real boxes, and the two kits to add from there' },
      { url: '/captures/wooster-core-vercel-app/mobile/06-cart.png', caption: 'Add a kit and the cart slides in beside the lid' },
    ],

    delivered: [
      'A single-page storefront redesigned around the product box, plus cart and checkout routes (Next.js App Router)',
      'The live WebGL print as the hero, with an orange trace and nozzle on the layer being printed, the kit’s bolts and washers, and a poster frame for first paint',
      'A shop built from the real tray photo, with a mask per part so each one can light on its own',
      'A spec panel using real close-ups of the printed part',
      'A cart drawer and cart page',
      'Noindex across the site; the unsourced testimonials, the newsletter form that signed nobody up and the dead links removed',
    ],

    features: [
      'Box-lid hero laid out like the real lid and lettered in the silver ink measured off it: the name over a rule, PERFORMANCE BIG AIR, the price and the kit, ENGINEERED BY ARTY DESIGN',
      'Real-time FDM print in three.js: the part builds layer by layer, with an orange hot trace and nozzle at the print line',
      'First paint shows a pre-rendered poster of the print, and the 3D takes over from the same frame',
      'Packing list linked to the tray photo: point at a line and its part lights up; each part has its own link',
      'Prices in Australian dollars, with a bundle for the handle and the Woo Mount',
      'Stripe Checkout through a server route',
    ],

    stack: [
      'Next.js 16.2.2 (App Router)',
      'React 19.2.4',
      'TypeScript',
      'Tailwind CSS v4',
      'three.js 0.183 with @react-three/fiber 9.5 and @react-three/drei 10.7',
      'Lexend for the box lettering, Archivo and Martian Mono, via next/font',
      'Framer Motion in the cart drawer; GSAP only in the C4 footer credit',
      'Stripe server SDK and Stripe.js',
      'Vercel hosting',
    ],

    integrations: [
      'Stripe Checkout, created server-side by the /api/checkout route handler',
      'Schema.org ItemList product data',
      'C4 Studios footer credit',
    ],

    performance: [
      'The 3D scene loads client-side only, behind a poster frame that matches its first frame, so first paint never waits on WebGL',
      'Every page ships noindex in the page and the response header',
    ],

    challenges: [
      'Keeping the live print as the centrepiece while the page around it became the box it ships in',
      'Lighting single parts in one photograph: each part has its own mask cut from the real tray photo',
      'Not inventing riders: the rider story is built, and held off the page until real riders can be named',
    ],

    improvements: [
      'Real rider stories for the held “Built by riders” section',
      'Keep the cart between visits (it resets on reload)',
      'A photo of the standalone Woo Mount',
      'Contact details confirmed by Arty Design',
    ],
  },

  'barrys-drink': {
    slug: 'barrys-drink',
    name: "Barry's Drink",
    oneLiner: 'A concept site for Barry’s Drink in the brand’s own campaign look: the founders up front, the logo as a giant sticker, and one can in your hand at a time.',
    client: 'Concept — Australian RTD (ready-to-drink) beverage brand',
    location: 'Australia',
    timeline: '',
    budget: '',
    role: 'Solo (concept, design, development, deployment)',
    liveUrl: 'https://barrys-drink-concept.vercel.app',
    year: '2026',
    /* Vercel project barrys-drink-concept, oldest deployment
       dpl_GfY9fghpy3SE2t8m9jXkzagbAwEB, 2026-06-21 15:45 UTC. */
    firstDeployed: '2026-06-21',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Beverage / RTD', '3D / WebGL', 'Physics', 'Brand'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    cover: '/covers/barry-logo.svg',
    brandColor: '#D02A2F',
    backdropStyle: { backgroundColor: '#0f1115' },
    thumbnail: '/captures/barrys-drink-concept-vercel-app/desktop/01-hero.png',

    overview: 'Barry’s Drink is a self-initiated C4 concept for the low-sugar, low-carb drinks brand started by Bailey Smith, Nick Daicos, Josh Daicos and Charlie Curnow. In October 2026 it was rebuilt as “The Barry Shoot”, in Barry’s own campaign look with the founders leading. The hero is built from Barry’s own website banner, Nick, Bailey and Josh cut by the brand’s white slashes, with Charlie from an Instagram post, beside Barry’s cyan field; their line “Sidequests are better with” is finished by the mark itself as a giant die-cut sticker. Below it you hold one can at a time: the held flavour’s colour floods the field, the can turns in 3D, and one label band gives its base, strength and standard drinks. Hand-built physics lives in a navy esky, where an added can drops in. Every product fact comes from one checked file, gaps stay as visible placeholders, and the concept sends nothing. It asks for 18+ first, is marked unofficial on every page, and is hidden from search.',

    screenshots: [
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/01-hero.png', caption: 'Sidequests are better with Barry’s: the founders from Barry’s own banner and Instagram, and the mark as a giant die-cut sticker finishing the line' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/02-range.png', caption: 'Pick your flavour. One can in your hand at a time, turning in 3D, with its base, strength and standard drinks on one label band' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/03-flavour.png', caption: 'Each flavour floods the field with its own colour; here, Cherry Vanilla' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/04-loyals.png', caption: 'Footy Loyals on the home page: win the Barry Boys for your local footy club' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/05-esky.png', caption: 'The esky. Add a can and it drops in. It’s a list to take to the bottle shop, because Barry’s doesn’t sell drinks online' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/06-shop.png', caption: 'Pick your Barry. The range by base, with every can’s strength up front' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/07-mix.png', caption: 'Whisky and cola, and the Mixed 10-Pack, Barry’s own fixed mix, with the flavour that has no can art yet marked as such' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/08-merch.png', caption: 'Merch, the part of Barry’s store that does sell online, at its own prices as listed on 2 October 2026' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/09-footy-loyals.png', caption: 'Footy Loyals. Pick your club’s home-ground session, each hosted by one of the four' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/10-points.png', caption: 'How clubs rack up points, from 10 to 60, and the two ways to win' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/11-the-four.png', caption: 'Who is Barry? The four founders, in Barry’s own words' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/12-stockists.png', caption: 'Find Barry’s across 1,144 stockists, by postcode or by state, from Barry’s own map on 2 October 2026' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/13-contact.png', caption: 'Contact. Pick what it’s about and the form changes to suit. The concept sends nothing, and says so' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/14-age-gate.png', caption: 'The first thing the site asks' },
    ],

    desktopScreenshots: [
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/01-hero.png', caption: 'Sidequests are better with Barry’s: the founders from Barry’s own banner and Instagram, and the mark as a giant die-cut sticker finishing the line' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/02-range.png', caption: 'Pick your flavour. One can in your hand at a time, turning in 3D, with its base, strength and standard drinks on one label band' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/03-flavour.png', caption: 'Each flavour floods the field with its own colour; here, Cherry Vanilla' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/04-loyals.png', caption: 'Footy Loyals on the home page: win the Barry Boys for your local footy club' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/05-esky.png', caption: 'The esky. Add a can and it drops in. It’s a list to take to the bottle shop, because Barry’s doesn’t sell drinks online' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/06-shop.png', caption: 'Pick your Barry. The range by base, with every can’s strength up front' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/07-mix.png', caption: 'Whisky and cola, and the Mixed 10-Pack, Barry’s own fixed mix, with the flavour that has no can art yet marked as such' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/08-merch.png', caption: 'Merch, the part of Barry’s store that does sell online, at its own prices as listed on 2 October 2026' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/09-footy-loyals.png', caption: 'Footy Loyals. Pick your club’s home-ground session, each hosted by one of the four' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/10-points.png', caption: 'How clubs rack up points, from 10 to 60, and the two ways to win' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/11-the-four.png', caption: 'Who is Barry? The four founders, in Barry’s own words' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/12-stockists.png', caption: 'Find Barry’s across 1,144 stockists, by postcode or by state, from Barry’s own map on 2 October 2026' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/13-contact.png', caption: 'Contact. Pick what it’s about and the form changes to suit. The concept sends nothing, and says so' },
      { url: '/captures/barrys-drink-concept-vercel-app/desktop/14-age-gate.png', caption: 'The first thing the site asks' },
    ],

    mobileScreenshots: [
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/01-hero.png', caption: 'Sidequests are better with Barry’s: the founders from Barry’s own banner and Instagram, and the mark as a giant die-cut sticker finishing the line' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/02-range.png', caption: 'Pick your flavour. One can in your hand at a time, turning in 3D, with its base, strength and standard drinks on one label band' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/03-flavour.png', caption: 'Each flavour floods the field with its own colour; here, Cherry Vanilla' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/04-loyals.png', caption: 'Footy Loyals on the home page: win the Barry Boys for your local footy club' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/05-esky.png', caption: 'The esky. Add a can and it drops in. It’s a list to take to the bottle shop, because Barry’s doesn’t sell drinks online' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/06-shop.png', caption: 'Pick your Barry. The range by base, with every can’s strength up front' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/07-mix.png', caption: 'Whisky and cola, and the Mixed 10-Pack, Barry’s own fixed mix, with the flavour that has no can art yet marked as such' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/08-merch.png', caption: 'Merch, the part of Barry’s store that does sell online, at its own prices as listed on 2 October 2026' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/09-footy-loyals.png', caption: 'Footy Loyals. Pick your club’s home-ground session, each hosted by one of the four' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/10-points.png', caption: 'How clubs rack up points, from 10 to 60, and the two ways to win' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/11-the-four.png', caption: 'Who is Barry? The four founders, in Barry’s own words' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/12-stockists.png', caption: 'Find Barry’s across 1,144 stockists, by postcode or by state, from Barry’s own map on 2 October 2026' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/13-contact.png', caption: 'Contact. Pick what it’s about and the form changes to suit. The concept sends nothing, and says so' },
      { url: '/captures/barrys-drink-concept-vercel-app/mobile/14-age-gate.png', caption: 'The first thing the site asks' },
    ],

    delivered: [
      'The whole site rebuilt in Barry’s own campaign look, with the founders leading',
      'A hero built from Barry’s own banner and an Instagram post, with the logo as a giant die-cut sticker',
      'A one-can range stage: the held flavour’s colour floods the field and the can turns in 3D',
      'A navy esky with hand-built physics and no library: add a can and it drops in, take one off and it lifts out',
      'Every photo kept with its source embedded, and the brief’s no-go shots left out',
      'Concept markings on every page: a visible unofficial notice, noindex everywhere, no claim on barrysdrink.com.au, and forms that send nothing',
    ],

    features: [
      '“Sidequests are better with”, finished by the Barry mark as a die-cut sticker',
      'Find Barry’s near you in the first screen at phone, tablet and laptop sizes',
      'One can held at a time, with one label band (base, strength, standard drinks) that also runs under every shop print',
      'The esky: cans drop in when added and lift out when taken off',
      'A list to take to the bottle shop, with no prices or checkout, because Barry’s doesn’t sell drinks online',
      'Merch at the prices on Barry’s own store, linking there',
      'Footy Loyals with Barry’s real points, 10 to 60, and both best-on-ground categories',
      'Stockists across 1,144 venues, by postcode or state, from Barry’s own map on 2 October 2026, with directions to each',
      'An 18+ question before anything else',
    ],

    stack: [
      'Next.js 14.2.15 (App Router)',
      'React 18.3.1 with TypeScript',
      'three.js 0.168 with React Three Fiber 8.18 and drei 9.122 (the held can)',
      'Hand-built rigid-body physics for the esky, no library',
      'Framer Motion 11 and Zustand 5',
      'Tailwind CSS 3.4',
      'Unbounded and Archivo via next/font',
      'GSAP only in the C4 footer credit',
      'Vercel hosting',
    ],

    integrations: [
      'Links out only to Barry’s own pages: its store for merch, and its Footy Loyals page',
      'Google Maps directions from each stockist',
      'No email address, form service or off-site form action anywhere in the build',
      'C4 Studios footer credit',
    ],

    performance: [
      'Every route, robots file and asset ships noindex',
      'axe WCAG 2.2 AA clean on every route at 375 and 1280 px',
      'Every text pairing at 5.18:1 or better',
      'Keyboard path checked on every route, and reduced motion honoured',
    ],

    challenges: [
      'Leading with the founders without inventing anything: every photo comes from Barry’s own site or Instagram with its source embedded, and the brief’s no-go shots stay out',
      'One can at a time instead of a grid, so the colour, the 3D can and the facts sit in one place',
      'Keeping a concept for an alcohol brand responsible: an 18+ question first, standard drinks on every can, and nothing for sale',
    ],

    improvements: [
      'Barry’s own nutrition panels and ingredients for the can backs',
      'Can art for Crushed Lemon, which is in the Mixed 10-Pack but has none in the concept',
      'Barry’s newer flavours, which the concept doesn’t carry yet',
    ],
  },

  'jk-plumbing-solutions': {
    slug: 'jk-plumbing-solutions',
    name: 'JK Plumbing Solutions',
    oneLiner: 'A concept site for a licensed Campbelltown plumber, set as a letterpress trade poster: wood type for the problems, the phone number on a full-width red band.',
    client: 'Concept — licensed residential, commercial & gas plumbing trade',
    location: 'Campbelltown & Greater Sydney, NSW',
    timeline: '',
    budget: '',
    role: 'Solo (concept, design, development, deployment)',
    liveUrl: 'https://jk-plumbing-tau.vercel.app',
    year: '2026',
    /* Vercel project jk-plumbing, oldest deployment
       dpl_BfmM79BmguQLmhNj347VAfnBaDsg, 2026-06-22 08:05 UTC. The repo's
       first commits are from 11 May 2026; no earlier deployment is on
       record. */
    firstDeployed: '2026-06-22',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Trades & Services', 'Typography', 'Next.js'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    cover: null,
    brandColor: '#061624',
    thumbnail: '/captures/jk-plumbing-tau-vercel-app/desktop/01-hero.png',

    overview: 'JK Plumbing Solutions is a self-initiated C4 concept for a licensed plumber based in Campbelltown, NSW, working across south-west Sydney. The October 2026 redesign, chosen from four code-built previews, sets the site as a letterpress trade poster. The problems a customer arrives with are set in wood type big enough to fill the measure, and the phone number sits on a full-width red band you can tap. The business’s own job photos are printed as one-ink duotones that turn to colour on hover. A tabbed board answers “What’s playing up?” with what to do right now and what the plumber will do, and cites Sydney Water where the fault is theirs. Planned jobs go through a yellow letterbox handbill with tear-off phone tabs. The copy is in the business’s own voice, every claim traces to its flyers, its details or Sydney Water, and the concept is hidden from search and no longer claims the business’s domain.',

    screenshots: [
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/01-hero.png', caption: 'The problems a customer arrives with, set in wood type to fill the page, and the phone number on a full-width red band' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/02-problems.png', caption: 'What’s playing up? Pick the problem and the board says what to do right now and what the plumber will do, citing Sydney Water where the fault is theirs' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/03-problems-tab.png', caption: 'Another tab, another problem: hot water gone cold, what to check first and what happens next' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/04-services.png', caption: 'What we do, set in wood type beside the business’s own photos, including camera footage from inside a line' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/05-work.png', caption: 'Our work. The business’s own photos of the ute, the gear and finished jobs, printed in one ink until you hover' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/06-areas.png', caption: 'Where we work, billed like a poster: Campbelltown first, then the towns around it' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/07-contact.png', caption: 'Urgent jobs get the phone number. Planned jobs go on a yellow letterbox handbill with tear-off tabs' },
    ],

    desktopScreenshots: [
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/01-hero.png', caption: 'The problems a customer arrives with, set in wood type to fill the page, and the phone number on a full-width red band' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/02-problems.png', caption: 'What’s playing up? Pick the problem and the board says what to do right now and what the plumber will do, citing Sydney Water where the fault is theirs' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/03-problems-tab.png', caption: 'Another tab, another problem: hot water gone cold, what to check first and what happens next' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/04-services.png', caption: 'What we do, set in wood type beside the business’s own photos, including camera footage from inside a line' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/05-work.png', caption: 'Our work. The business’s own photos of the ute, the gear and finished jobs, printed in one ink until you hover' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/06-areas.png', caption: 'Where we work, billed like a poster: Campbelltown first, then the towns around it' },
      { url: '/captures/jk-plumbing-tau-vercel-app/desktop/07-contact.png', caption: 'Urgent jobs get the phone number. Planned jobs go on a yellow letterbox handbill with tear-off tabs' },
    ],

    mobileScreenshots: [
      { url: '/captures/jk-plumbing-tau-vercel-app/mobile/01-hero.png', caption: 'The problems a customer arrives with, set in wood type to fill the page, and the phone number on a full-width red band' },
      { url: '/captures/jk-plumbing-tau-vercel-app/mobile/02-problems.png', caption: 'What’s playing up? Pick the problem and the board says what to do right now and what the plumber will do, citing Sydney Water where the fault is theirs' },
      { url: '/captures/jk-plumbing-tau-vercel-app/mobile/03-problems-tab.png', caption: 'Another tab, another problem: hot water gone cold, what to check first and what happens next' },
      { url: '/captures/jk-plumbing-tau-vercel-app/mobile/04-services.png', caption: 'What we do, set in wood type beside the business’s own photos, including camera footage from inside a line' },
      { url: '/captures/jk-plumbing-tau-vercel-app/mobile/05-work.png', caption: 'Our work. The business’s own photos of the ute, the gear and finished jobs, printed in one ink until you hover' },
      { url: '/captures/jk-plumbing-tau-vercel-app/mobile/06-areas.png', caption: 'Where we work, billed like a poster: Campbelltown first, then the towns around it' },
      { url: '/captures/jk-plumbing-tau-vercel-app/mobile/07-contact.png', caption: 'Urgent jobs get the phone number. Planned jobs go on a yellow letterbox handbill with tear-off tabs' },
    ],

    delivered: [
      'A single-page concept site redesigned as a letterpress trade poster, the direction chosen from four code-built previews',
      'Wood-type headlines fitted to the full measure with CSS fit ratios',
      'A tabbed problem board with what to do right now, what the plumber will do, and sourced advice',
      'The business’s job photos printed as one-ink duotones, in full colour on hover',
      'A letterbox handbill form for planned jobs, with tear-off phone tabs',
      'Noindex on every page, with the canonical, sitemap and metadata no longer pointing at the business’s domain',
      'A 404 page, an app icon and a share image',
    ],

    features: [
      'Headlines in League Gothic and Holtwood One SC, sized to fill the line, with Zilla Slab for reading',
      'One tap-to-call band, full width, and a sticky call bar on phones that never covers the footer',
      'Problem tabs that work by keyboard, arrow keys included',
      'Duotone job photos that turn to full colour on hover',
      'Handbill form with field errors and a success message',
      'Copy in the business’s voice; every claim traces to its own flyers, its details or Sydney Water',
    ],

    stack: [
      'Next.js 16.2.6 (App Router)',
      'React 19.2.4',
      'TypeScript',
      'Tailwind CSS v4',
      'League Gothic, Holtwood One SC and Zilla Slab via next/font',
      'GSAP only in the C4 footer credit',
      'Vercel hosting',
    ],

    integrations: [
      'Mailto handbill form (no server backend in the concept build)',
      'Schema.org LocalBusiness data with the business’s facts and no URL claim',
      'C4 Studios footer credit',
    ],

    performance: [
      'The old intro animation is gone; it put a black screen in front of the phone number',
      'Animation library, motion library and icon set removed from the page itself',
      '69 MB of phone video and a design export moved out of the public folder, so none of it ships',
      'Reduced motion turns the animation off',
      'Every page ships noindex in both the page and the response header',
    ],

    challenges: [
      'Making a page of wood type still read like a working site: one tap to call, a board that answers the problem, and a form for planned jobs',
      'Writing in the business’s voice without inventing anything: every line traces to its flyers, its details or Sydney Water',
      'Removing every claim on the real business’s domain, so the concept can never compete with it in search',
    ],

    improvements: [
      'A real form backend in place of mailto',
      'Per-service and per-suburb pages, if it ever becomes the live site',
    ],
  },

  'groverz-tax': {
    slug: 'groverz-tax',
    name: 'Groverz Tax & Accounting Solutions',
    oneLiner: 'A conversion-focused tax practice website with an interactive refund estimator and physics-driven hero animations.',
    client: 'Ankit Grover',
    location: 'East Cannington, Perth, WA, Australia',
    timeline: '2–3 weeks',
    budget: '$2.5k – $5k',
    role: 'Solo (design, development, deployment)',
    liveUrl: 'https://groverztax.com.au',
    year: '2026',
    /* GitHub deployments API, c4studios/Groverz: Vercel Production, created
       2026-04-04 06:30 UTC, status success. */
    firstDeployed: '2026-04-04',
    category: 'web_design',
    tags: ['Website', 'Tax & Accounting', 'Small Business', 'Local Service'],
    featured: true,
    budgetOrder: 4,

    cover: '/covers/groverz-tax.png',
    brandColor: '#1e1b4b',
    thumbnail: '/captures/groverztax-com-au/desktop/01-hero.png',

    overview: 'Ankit Grover needed a professional web presence that matched the quality of his independent tax practice in East Cannington, Perth. C4 Studios designed and built a four-page React SPA with a clear conversion funnel — from an interactive tax refund estimator using live ATO tax brackets, through a seven-service accordion catalogue with category filtering, to a backend-powered contact form with rate limiting, honeypot spam protection, and Resend email delivery. Hero sections feature a custom canvas-based physics simulation of drifting tax symbols, and the navigation uses a liquid-glass hover effect built with Framer Motion. The result is a polished, mobile-first site that positions Groverz as the approachable, no-nonsense alternative to big-box accounting firms.',

    screenshots: [
      { url: '/captures/groverztax-com-au/desktop/01-hero.png', caption: 'Hero — floating math symbol physics simulation with social proof and wave divider' },
      { url: '/captures/groverztax-com-au/desktop/02-benefits.png', caption: 'Trust markers — Registered Tax Agent, fixed fees, fast turnaround, and document checklist' },
      { url: '/captures/groverztax-com-au/desktop/03-testimonials.png', caption: 'Client testimonials with star ratings, avatar initials, and attribution' },
      { url: '/captures/groverztax-com-au/desktop/04-calculator.png', caption: 'Interactive tax refund estimator using 2025-26 ATO resident rates' },
      { url: '/captures/groverztax-com-au/desktop/05-services.png', caption: 'Seven-service card grid with hover accents and red reveal bar' },
      { url: '/captures/groverztax-com-au/desktop/06-cta.png', caption: 'Full-width CTA section with C4 Studios credit badge' },
    ],

    desktopScreenshots: [
      { url: '/captures/groverztax-com-au/desktop/01-hero.png', caption: 'Hero — floating math symbol physics simulation with social proof and wave divider' },
      { url: '/captures/groverztax-com-au/desktop/02-benefits.png', caption: 'Trust markers — Registered Tax Agent, fixed fees, fast turnaround, and document checklist' },
      { url: '/captures/groverztax-com-au/desktop/03-testimonials.png', caption: 'Client testimonials with star ratings, avatar initials, and attribution' },
      { url: '/captures/groverztax-com-au/desktop/04-calculator.png', caption: 'Interactive tax refund estimator using 2025-26 ATO resident rates' },
      { url: '/captures/groverztax-com-au/desktop/05-services.png', caption: 'Seven-service card grid with hover accents and red reveal bar' },
      { url: '/captures/groverztax-com-au/desktop/06-cta.png', caption: 'Full-width CTA section with C4 Studios credit badge' },
    ],

    mobileScreenshots: [
      { url: '/captures/groverztax-com-au/mobile/01-hero.png', caption: 'Mobile — hero with responsive typography and stacked CTA' },
      { url: '/captures/groverztax-com-au/mobile/02-calculator.png', caption: 'Mobile — tax refund estimator form stacked vertically' },
      { url: '/captures/groverztax-com-au/mobile/03-benefits.png', caption: 'Mobile — trust markers and checklist in single-column layout' },
      { url: '/captures/groverztax-com-au/mobile/04-testimonials.png', caption: 'Mobile — client testimonial cards' },
      { url: '/captures/groverztax-com-au/mobile/05-cta.png', caption: 'Mobile — CTA section with stacked buttons' },
      { url: '/captures/groverztax-com-au/mobile/06-services.png', caption: 'Mobile — service cards in single-column layout' },
    ],

    delivered: [
      'Complete website — design, development and deployment (React SPA on Vercel)',
      'Homepage with hero, stats bar, service grid, trust markers, document checklist, tax estimator, testimonials, and CTA',
      'About page with founder profile card, service overview, expectations grid, process timeline, and FAQ',
      'Services page with seven-service filterable accordion catalogue, client type grid, pricing section, process timeline, tax estimator, and FAQ',
      'Contact page with multi-field enquiry form, Google Maps embed, phone/email cards, and office info sidebar',
      'Custom 404 page with branded styling and navigation recovery links',
      'Interactive tax refund estimator calculator using 2025-26 ATO resident tax rates',
      'Contact form backend with Resend email integration, rate limiting, honeypot anti-spam, input sanitisation, and styled HTML emails',
      'Vercel serverless API route for contact form (with legacy Netlify Functions support)',
      'Responsive design — fully mobile-first from 320px to ultrawide',
      'Floating WhatsApp chat button linked to business number',
      'Google Maps embed for office location',
      'Security headers (CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy)',
      'SEO meta tags (title, description, theme-color, lang="en-AU")',
      'C4 Studios credit badge with GSAP-animated SVG wordmark in footer and CTA sections',
      'Content writing and copywriting for all pages',
    ],

    features: [
      'Interactive tax refund estimator using 2025-26 ATO resident tax rates with real-time calculation',
      'Seven-service accordion system with category filtering (Personal, Business, Trusts & Companies, Finance) and Framer Motion animation',
      'Canvas-based floating math symbol physics simulation with elastic collisions, wall bouncing, and seeded randomness',
      'Liquid-glass hover effect on desktop navigation with radial gradient, backdrop blur, and spring physics',
      'Testimonial cards with five-star ratings, avatar initials, and decorative serif quotation marks',
      'Four-step visual process timeline with alternating layout and connecting gradient line',
      'Sticky header with backdrop blur, mobile hamburger navigation, and body scroll lock',
      'Document checklist section with two-column icon grid layout for appointment preparation',
      'Stats bar — Over 5000 returns, $99 individual, 5★ Google reviews, 100% ATO compliant',
      'ATO late-lodgement penalty warning banner with click-to-open info modal',
      'Contact form with honeypot anti-spam, server-side rate limiting, input sanitisation, and field-level validation',
      'Styled HTML email templates sent via Resend with branded navy header and Perth timezone formatting',
      'C4 Studios credit badge featuring GSAP morphing SVG wordmark with dormant/mono/colour state transitions',
      'Floating WhatsApp button with WhatsApp Business deep link',
      'Google Maps embed (sandboxed, lazy-loaded) with office address card',
      'Acknowledgement of Country for the Whadjuk people of the Noongar nation in footer',
      'prefers-reduced-motion respected — canvas animation disabled entirely for accessibility',
    ],

    stack: [
      'React 18.2 (Vite SPA)',
      'JavaScript (JSX)',
      'Vite 6.1',
      'React Router DOM 6.26',
      'Tailwind CSS 3.4 + shadcn/ui (Radix primitives)',
      'Framer Motion 11.16',
      'GSAP 3.14 + @gsap/react 2.1',
      'Lucide React 0.475',
      'Resend 6.10 (transactional email)',
      'PostCSS + Autoprefixer',
      'ESLint 9.x + Prettier 3.8',
      'Vercel (hosting + serverless functions)',
    ],

    integrations: [
      'Resend — transactional email for contact form submissions with styled HTML templates',
      'Google Maps Embed API — office location on contact page (sandboxed iframe, lazy-loaded)',
      'WhatsApp Business — floating chat button deep-linking to business number',
      'Vercel Serverless Functions — /api/contact POST endpoint for form processing',
      'Netlify Functions — legacy contact route via redirect',
    ],

    performance: [
      'Security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, CSP',
      'SEO: descriptive <title> with location + price, <meta description>, theme-color, lang="en-AU"',
      'Canvas animation respects prefers-reduced-motion — completely disabled for accessibility',
      'Canvas particle count halved on mobile viewports for GPU performance',
      'Google Maps iframe uses loading="lazy" and sandbox attributes for security and deferred load',
      'Vite code splitting and tree shaking for minimal bundle size',
      'Input sanitisation (NFKC normalisation, control char stripping, length limits) prevents injection',
      'Rate limiting on contact API (5 requests per 15-minute window per IP)',
      'Semantic HTML with proper heading hierarchy, nav, main, footer landmarks',
      'ARIA attributes on icon buttons, mobile menu toggle, form states',
      'Keyboard-accessible accordion and select via Radix UI primitives',
    ],

    challenges: [
      'Building a canvas-based floating symbol system with elastic collision physics that felt organic without being distracting — required seeded randomness, spin-transfer on collision, and angular velocity damping',
      'Designing a service accordion that scales across four categories with filtering, animated expand/collapse, and included-items checklists without layout shift',
      'Creating a tax refund estimator using real ATO brackets while clearly labelling it as an estimate — required careful disclaimer placement and bracket-accurate edge-case handling',
      'Implementing a contact form backend that works identically across Vercel serverless, Netlify Functions, and Vite dev middleware — solved with a shared service module and adapter layers',
      'Achieving a liquid-glass hover effect on desktop navigation that feels responsive and physical — solved with spring physics, getBoundingClientRect tracking, and layered radial gradients with backdrop blur',
    ],

    improvements: [
      'Add Open Graph and Twitter Card meta tags for social sharing previews',
      'Implement page-level code splitting with React.lazy() and Suspense to reduce initial bundle',
      'Add a sitemap.xml and robots.txt for improved search engine crawling',
      'Replace photo placeholder with actual professional photography of Ankit and the office',
      'Add analytics (Google Analytics or Plausible) for visitor tracking and contact form conversion',
    ],
  },

  'tidy-gardens-australia': {
    slug: 'tidy-gardens-australia',
    name: 'Tidy Gardens Australia',
    oneLiner: 'The website for a Perth reticulation and garden business, refurbished in November 2026 in the look of the owner’s trailer sign.',
    client: 'Tidy Gardens Australia',
    location: 'Perth, WA',
    /* Refurbished 27 to 28 Nov 2026 in the look of Mark's trailer sign, live on
       28 Nov (brain rows 433 and 537; the Tidy repo's DESIGN.md records the
       look). Captures retaken from the live site the same day. Mark's prices
       changed on 4 Dec 2026 (mowing from $50, the rest priced by the job), so
       every frame, cover and clip that shows a price was retaken on 5 Dec.
       Mark's Quotr price guide went live under the price list on 6 Dec 2026
       (brain work_log 2470). Its four frames were shot from the live site on
       7 Dec, refusing every request that wasn't a GET or a HEAD, and the jobs
       and prices in them are the guide's own that day. */
    timeline: 'First deployed 23 Jun 2026, refurbished 27–28 Nov 2026, price guide added 6 Dec 2026',
    budget: '',
    role: 'Solo (design, development, domain recovery & migration, deployment)',
    liveUrl: 'https://tidygardens.com.au',
    year: '2026',
    /* Vercel project tidy-gardens-australia (deployed from the CLI, no
       GitHub record), oldest deployment dpl_8WZKuxXeYcV6tNPjqbDGvU9jYjuJ,
       2026-06-23 06:44 UTC. The project was created on 21 Jun, and no
       deployment from before the 23rd is kept. */
    firstDeployed: '2026-06-23',
    category: 'web_design',
    tags: ['Website', 'Gardens & Reticulation', 'Refurbishment', 'Scroll Animation', 'Next.js', 'Perth'],
    featured: true,
    budgetOrder: 3,

    /* The cover is the live first screen at 1600 x 1000, shot by
       portfolio-capture/recapture.mjs with the captures. brandColor is the
       sign's brown strip (brown-strip in the Tidy repo's lib/theme.ts). */
    cover: '/covers/tidy-gardens-australia.png',
    coverAlt: 'The Tidy Gardens Australia home page, with a before and after photo of a back garden',
    brandColor: '#5F4330',
    thumbnail: '/captures/tidygardens-com-au/desktop/01-hero.png',
    /* Straight apostrophe: photoCredit is set in B612 Mono. */
    photoCredit: 'The photos in these screenshots are Tidy Gardens Australia\'s own.',

    overview: 'Tidy Gardens Australia is Mark’s reticulation and garden business, based in Applecross and working south of the river and in the South West. C4 built the site in June 2026, and in November 2026 brought every page into the look of Mark’s trailer sign: a white board with brown lettering, and a brown strip along the foot. The home page opens on Mark’s photos of one back yard, before and after, and the line between the two slides across once as the page loads. The headline is the tagline on his trailer. Each service page opens the way the sign is laid out, and a price list on the home page shows how every service is priced, with See prices going straight to it. Since December 2026 a price guide from Quotr, C4’s own product, sits under the price list. A customer picks the job and sees its price straight away, then can send it to Mark with their answers. The guide uses the site’s own fonts and brown. The motion from the first build is still there. A vine grows down the margin of most pages as you scroll. On the reticulation page it’s a poly pipe that fills with water, and on lawn care a mower cuts the grass. The before and after sliders stay too, and so does the quote form, which emails each enquiry to Mark.',

    /* Captions match portfolio-capture/recapture.config.mjs. The portfolio
       card shows the cover, which is the first screen, beside the first three
       of `screenshots`, so this list starts past it. The case study's own
       gallery reads desktopScreenshots, in the order of the pages. */
    screenshots: [
      { url: '/captures/tidygardens-com-au/desktop/02-prices.png', caption: 'The price list: one row per service, each with Mark’s photo of the work and how it’s priced. See prices on the first screen comes straight here' },
      { url: '/captures/tidygardens-com-au/desktop/13-guide-question.png', caption: 'The Quotr price guide sits under the price list, in the site’s own type and brown. The customer picks the job and the price shows straight away' },
      { url: '/captures/tidygardens-com-au/desktop/04-reticulation.png', caption: 'Reticulation. Each service page opens like the sign, with the lettering on a white board and the brown strip underneath, and the poly pipe runs down the margin' },
      { url: '/captures/tidygardens-com-au/desktop/06-lawn-care.png', caption: 'Lawn care. The mower cuts the long grass in the margin as you scroll, beside the before and after of a new lawn' },
      { url: '/captures/tidygardens-com-au/desktop/14-guide-price.png', caption: 'This is the guide’s price page. Send this to them opens a short form, and Mark gets the customer’s answers and this price by email' },
      { url: '/captures/tidygardens-com-au/desktop/01-hero.png', caption: 'The home page opens on Mark’s photos of one back yard, before and after, and the line between the two slides across once as it loads. The headline is the tagline on his trailer sign' },
      { url: '/captures/tidygardens-com-au/desktop/03-install.png', caption: 'The one-stop shop as a ruled list, then one front yard going from the old reticulation to new turf in seven of Mark’s photos, in the order the job happened' },
      { url: '/captures/tidygardens-com-au/desktop/11-quote.png', caption: 'The quote form sits on a white board inside the brown strip. The trailer sign carries Mark’s email and website in the same strip along its foot' },
      { url: '/captures/tidygardens-com-au/desktop/05-reticulation-pipe.png', caption: 'Three reticulation jobs as before and after photos, each with a line to drag. In the margin, the poly pipe fills with water as you scroll' },
      { url: '/captures/tidygardens-com-au/desktop/07-garden-maintenance.png', caption: 'Garden maintenance, set out in ruled lists where the old site had icon cards. The vine grows down the margin as you read' },
      { url: '/captures/tidygardens-com-au/desktop/12-mini-loader.png', caption: 'Mini loader and clean-ups, with Mark’s photo of the UHI mini loader, which comes with an operator' },
      { url: '/captures/tidygardens-com-au/desktop/08-gallery.png', caption: 'The gallery, in Mark’s photos from his jobs' },
      { url: '/captures/tidygardens-com-au/desktop/09-why-choose-us.png', caption: 'Why us, beside a photo of Mark’s trailer, the sign the whole look is taken from' },
      { url: '/captures/tidygardens-com-au/desktop/10-contact.png', caption: 'Contact: the quote form, with the phone number and email beside it' },
    ],

    desktopScreenshots: [
      { url: '/captures/tidygardens-com-au/desktop/01-hero.png', caption: 'The home page opens on Mark’s photos of one back yard, before and after, and the line between the two slides across once as it loads. The headline is the tagline on his trailer sign' },
      { url: '/captures/tidygardens-com-au/desktop/02-prices.png', caption: 'The price list: one row per service, each with Mark’s photo of the work and how it’s priced. See prices on the first screen comes straight here' },
      { url: '/captures/tidygardens-com-au/desktop/13-guide-question.png', caption: 'The Quotr price guide sits under the price list, in the site’s own type and brown. The customer picks the job and the price shows straight away' },
      { url: '/captures/tidygardens-com-au/desktop/14-guide-price.png', caption: 'This is the guide’s price page. Send this to them opens a short form, and Mark gets the customer’s answers and this price by email' },
      { url: '/captures/tidygardens-com-au/desktop/03-install.png', caption: 'The one-stop shop as a ruled list, then one front yard going from the old reticulation to new turf in seven of Mark’s photos, in the order the job happened' },
      { url: '/captures/tidygardens-com-au/desktop/11-quote.png', caption: 'The quote form sits on a white board inside the brown strip. The trailer sign carries Mark’s email and website in the same strip along its foot' },
      { url: '/captures/tidygardens-com-au/desktop/04-reticulation.png', caption: 'Reticulation. Each service page opens like the sign, with the lettering on a white board and the brown strip underneath, and the poly pipe runs down the margin' },
      { url: '/captures/tidygardens-com-au/desktop/05-reticulation-pipe.png', caption: 'Three reticulation jobs as before and after photos, each with a line to drag. In the margin, the poly pipe fills with water as you scroll' },
      { url: '/captures/tidygardens-com-au/desktop/06-lawn-care.png', caption: 'Lawn care. The mower cuts the long grass in the margin as you scroll, beside the before and after of a new lawn' },
      { url: '/captures/tidygardens-com-au/desktop/07-garden-maintenance.png', caption: 'Garden maintenance, set out in ruled lists where the old site had icon cards. The vine grows down the margin as you read' },
      { url: '/captures/tidygardens-com-au/desktop/12-mini-loader.png', caption: 'Mini loader and clean-ups, with Mark’s photo of the UHI mini loader, which comes with an operator' },
      { url: '/captures/tidygardens-com-au/desktop/08-gallery.png', caption: 'The gallery, in Mark’s photos from his jobs' },
      { url: '/captures/tidygardens-com-au/desktop/09-why-choose-us.png', caption: 'Why us, beside a photo of Mark’s trailer, the sign the whole look is taken from' },
      { url: '/captures/tidygardens-com-au/desktop/10-contact.png', caption: 'Contact: the quote form, with the phone number and email beside it' },
    ],

    mobileScreenshots: [
      { url: '/captures/tidygardens-com-au/mobile/01-hero.png', caption: 'On a phone, the before and after sit on top, with the headline under them. Call now and Get a free quote stay along the foot of the screen' },
      { url: '/captures/tidygardens-com-au/mobile/06-prices.png', caption: 'The price list on a phone' },
      { url: '/captures/tidygardens-com-au/mobile/07-guide-question.png', caption: 'This is the price guide on a phone, with a job picked' },
      { url: '/captures/tidygardens-com-au/mobile/08-guide-price.png', caption: 'This is the price on a phone, before the customer sends it to Mark' },
      { url: '/captures/tidygardens-com-au/mobile/02-reticulation.png', caption: 'Reticulation on a phone: Mark’s photo first, then the lettering' },
      { url: '/captures/tidygardens-com-au/mobile/03-lawn-care.png', caption: 'Lawn care on a phone' },
      { url: '/captures/tidygardens-com-au/mobile/04-gallery.png', caption: 'The gallery on a phone' },
      { url: '/captures/tidygardens-com-au/mobile/05-contact.png', caption: 'Contact on a phone, with the call button above the form' },
    ],

    /* Checked against the live site and the Tidy repo at 04c7a0e on
       28 Nov 2026: ten pages in the sitemap, every one served from Vercel's
       cache; the form's honeypot and reply-to in app/api/lead/route.ts;
       AVIF and WebP in next.config.mjs; the margin motifs' reduced-motion
       paths; Google mail records on the domain. The widths checked come from
       C4-Internal/ops/second-account/refurbish-STATE.md. */
    delivered: [
      'The website: a home page, four service pages, a gallery, testimonials, why us, contact and a privacy page',
      'A refurbishment in November 2026 that brought every page into the look of Mark’s trailer sign',
      'A price list on the home page, which the See prices button goes to',
      'A Quotr price guide under the price list, in the site’s own fonts and brown, where a customer picks the job and sees its price before sending it to Mark',
      'Motion in the margin, drawn in SVG and driven by scroll, with its own motif on the reticulation and lawn care pages',
      'Before and after sliders you can drag, or move with the arrow keys',
      'A quote form that emails each enquiry to Mark, with replies going straight to the customer',
      'Mark’s own photos, sized for every screen and served as AVIF or WebP',
      'Page titles and descriptions, structured data, a sitemap and share images',
      'A privacy page, and analytics that set no cookies',
      'The domain recovered from a defunct provider and its DNS moved to Vercel, with Mark’s Google Workspace email kept running',
      'Hosting on Vercel, with SSL on Mark’s own domain',
    ],

    features: [
      'Mark’s photos of one back yard, before and after, on the first screen. The line between them slides across once as the page loads, then rests for the visitor to drag',
      'Service pages that open like the sign, with the lettering on a white board and the brown strip underneath',
      'A price list with a row and a photo for each service',
      'A price guide under the price list that shows the price as soon as the job is picked, with Change my answers to go back',
      'Ruled lists where the old site had icon cards',
      'Reviews set as lettering under a heavy rule, word for word, with no star ratings',
      'Lime from the sign kept rare: one main button on a screen, and the ring on each slider grip',
      'Aleo, a slab serif, for the name and headings, with Source Sans 3 for reading',
      'The mower only cuts forward, so a stretch once mown stays mown',
      'The margin motifs hold still when a device asks for reduced motion',
      'A call bar along the foot of the screen on phones',
      'A honeypot on the quote form to catch spam bots',
    ],

    stack: [
      'Next.js 16 (App Router)',
      'React 19',
      'TypeScript',
      'Tailwind CSS 3, with the sign’s colours as the only palette',
      'GSAP 3 and ScrollTrigger for the margin motifs',
      'Lenis for smooth scrolling',
      'next/image, and next/font for Aleo and Source Sans 3',
    ],

    integrations: [
      'Resend, for the quote form’s emails',
      'Quotr, C4’s own product, for the price guide, which emails each enquiry to Mark',
      'Vercel, for hosting and DNS',
      'Vercel Web Analytics, which sets no cookies',
      'Google Workspace email, kept running through the DNS move',
      'C4 Studios footer credit',
    ],

    performance: [
      'Every page prerendered as static HTML and served from Vercel’s cache, checked on all ten on 28 Nov 2026',
      'Photos served as AVIF or WebP at the size each screen needs',
      'Cookieless analytics, and no cookie banner',
      'Every page checked at widths from 320 to 2560 px before launch, then live at 375 and 1280',
      'The margin motifs and the sliding line hold still under reduced motion',
      'Security headers that stop the site being framed',
    ],

    challenges: [
      'The domain’s previous “host” was a rent-a-website reseller that had gone under. It only ever managed the DNS, and the domain was in Mark’s own GoDaddy account all along. C4 took back control and moved the DNS to Vercel without interrupting his Google Workspace email.',
      'Bringing every page into the sign’s look while keeping the margin motifs and the quote form working as they did',
      'Making the mower look like it’s really cutting the grass. The cut lawn is fixed to the page and uncovered as the mower passes, and the cut only moves forward.',
      'Keeping the motifs in step with the page at every screen size and across page changes',
    ],

    improvements: [
      'A pass with a real screen reader, and checks on a real phone',
      'A way for Mark to add gallery photos himself, if he wants one',
    ],
  },

  'rocksstream': {
    slug: 'rocksstream',
    name: 'The Rocks: At the Movies Series',
    oneLiner: "A pixel-accurate, streaming-style pre-service experience for The Rocks Church — the weekly announcement reel reimagined as a self-running show the volunteer team updates in minutes, with zero code.",
    client: 'The Rocks Church',
    location: 'Perth, WA',
    timeline: '',
    budget: '',
    role: 'Solo (concept, UX/UI, interactive front-end, motion, media system)',
    liveUrl: '',
    year: '2026',
    /* No firstDeployed. It has no live URL and no host on record (brain
       clients row rocks), so there's no deployment record to read. */
    category: 'web_app',
    tags: ['Interactive Experience', 'Custom Build', 'Church / Non-Profit', 'Motion', 'Streaming-Style UI'],
    featured: false,
    budgetOrder: 4,

    cover: '/covers/rocksstream.png',
    brandColor: '#0E0E11',
    thumbnail: '/captures/rocksstream/desktop/03-browse-cannington.png',

    overview: "The Rocks Church runs pre-service loops across its Cannington and Baldivis campuses — announcements, ministry highlights and welcomes that play on the big screen before each service. The usual approach, videos back-to-back on the projector, did the job but lacked personality. C4 Studios reimagined it as a streaming-style experience: a pixel-accurate interface — an animated sign-in (its scripted cursor even fumbles and corrects a knowing password, \"No Perfect People Allowed\", a nod to the church's own ethos), a custom-branded intro, a campus profile picker, and a full browse screen with a hero billboard, categorised rows, hover-to-expand tiles, detail modals and inline playback — that wraps the church's own content in something genuinely fun to watch. It is campus-aware, tailoring the line-up to whichever campus is selected from a single build, and it is powered by a resilient, self-updating media system: videos live in a simple folder, and tile artwork resolves intelligently from a custom image, to an auto-generated video frame, to an embedded fallback. The whole thing is a single, self-contained package engineered around proportional units so it holds its shape on any display — landscape projector, ultra-wide or portrait — and it runs completely offline. The volunteer tech team refreshes it each week by dropping in new files: no developer, no hosting, no downtime.",

    screenshots: [
      { url: '/captures/rocksstream/desktop/03-browse-cannington.png', caption: 'Browse — the streaming-style home screen: a hero billboard over categorised content rows' },
      { url: '/captures/rocksstream/desktop/01-login.png', caption: 'Sign-in — a self-playing, streaming-style sign-in sequence' },
      { url: '/captures/rocksstream/desktop/02-profiles.png', caption: '"Who\'s watching?" — a campus profile picker for Cannington or Baldivis' },
      { url: '/captures/rocksstream/desktop/05-browse-rows.png', caption: 'Browse — the billboard rotates through featured content above the rows' },
      { url: '/captures/rocksstream/desktop/04-detail-modal.png', caption: "Detail — a title's info panel with description, metadata and play" },
    ],

    desktopScreenshots: [
      { url: '/captures/rocksstream/desktop/03-browse-cannington.png', caption: 'Browse — the streaming-style home screen: a hero billboard over categorised content rows' },
      { url: '/captures/rocksstream/desktop/01-login.png', caption: 'Sign-in — a self-playing, streaming-style sign-in sequence' },
      { url: '/captures/rocksstream/desktop/02-profiles.png', caption: '"Who\'s watching?" — a campus profile picker for Cannington or Baldivis' },
      { url: '/captures/rocksstream/desktop/05-browse-rows.png', caption: 'Browse — the billboard rotates through featured content above the rows' },
      { url: '/captures/rocksstream/desktop/04-detail-modal.png', caption: "Detail — a title's info panel with description, metadata and play" },
    ],

    mobileScreenshots: [
      { url: '/captures/rocksstream/mobile/03-browse.png', caption: 'Mobile / portrait — the full browse with billboard and stacked content rows' },
      { url: '/captures/rocksstream/mobile/02-profiles.png', caption: 'Mobile — the campus profile picker' },
      { url: '/captures/rocksstream/mobile/01-login.png', caption: 'Mobile — the streaming-style sign-in' },
    ],

    delivered: [
      'Bespoke, single-file interactive experience — designed and built from scratch, with no templates, page builders or third-party streaming libraries',
      'Complete streaming-style journey — animated sign-in, custom-branded intro, campus profile picker and a full browse interface',
      'Hero billboard, categorised content rows, hover-to-expand tiles, detail modals and inline video playback',
      'Campus-aware line-ups for Cannington and Baldivis from a single build',
      'Self-updating media system — drop videos into a folder and the interface updates itself',
      'Three-tier thumbnail resolution (custom image → auto-generated video frame → embedded fallback)',
      'Resolution-independent layout that holds its shape across landscape, ultra-wide and portrait displays',
      'Fully offline, self-contained package — no hosting, no dependencies, no internet required',
      'Drop-in weekly content workflow the volunteer tech team runs with zero code',
    ],

    features: [
      'Pixel-accurate streaming UI — login, profiles, browse, detail modals and playback that mirror a premium streaming service',
      'Animated intro sequence — a custom-branded opening animation sets the tone',
      'Scripted cursor storytelling — a self-playing sign-in that types, second-guesses and corrects a playful password ("No Perfect People Allowed", a nod to the church\'s own ethos) before signing in',
      'Campus-aware content — tailored line-ups per location, all from a single build',
      'Self-updating thumbnails — a three-tier resolution system (custom, auto-generated, then fallback)',
      'Drop-in content management — swap videos weekly with zero code',
      'Universally responsive — adapts to any display resolution or orientation',
      'Fully offline and self-contained — no hosting, no dependencies, no internet required',
    ],

    stack: [
      'Vanilla JavaScript (zero dependencies)',
      'HTML + CSS, single-file build',
      'Proportional / viewport-based responsive layout engine',
      'HTML5 video for inline playback',
      'Canvas-based auto-generation of tile thumbnails from video frames',
    ],

    performance: [
      'Fully offline and self-contained — no network dependency during a live service',
      'Zero third-party dependencies',
      'Resolution-independent layout built on proportional units — no fixed breakpoints to maintain',
      'Runs on any church computer, any display, any orientation',
      'Single-file package — nothing to deploy, subscribe to, or keep updated',
    ],

    challenges: [
      'Making it indistinguishable from a real streaming interface — pixel-accurate, not a rough approximation',
      'Running reliably on any display the church might plug into — standard projectors, ultra-wide screens and portrait displays alike',
      'Staying completely self-contained and offline, with no internet dependency during a live service',
      'Letting a non-technical volunteer team swap content every week by dropping in files, with no developer involvement',
    ],

    improvements: [
      'Optional scheduling so weekly line-ups can rotate automatically by date',
      'A lightweight admin screen for reordering rows and tiles without touching files',
      'Optional cloud sync so both campuses can share content updates from one place',
    ],
  },

  'iopa': {
    slug: 'iopa',
    name: 'IOPA Apparel',
    oneLiner: 'A concept site for a premium Perth streetwear label staged as a live broadcast — a tuner along the bottom edge scrubs the whole site like a radio dial.',
    client: 'Concept — IOPA, a premium Perth streetwear label',
    location: 'Perth, WA',
    timeline: '',
    budget: '',
    role: 'Solo (concept, design, development, deployment)',
    liveUrl: 'https://iopa-apparel.vercel.app',
    year: '2026',
    /* Vercel project iopa-apparel, oldest deployment
       dpl_CsNsy6sz7eHWeYu7njJ21SX8PaDj, 2026-07-03 07:46 UTC. */
    firstDeployed: '2026-07-03',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Fashion / Streetwear', 'WebGL / Canvas', 'Motion Design', 'Brand'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    cover: null,
    brandColor: '#C8A24A',
    backdropStyle: { backgroundColor: '#0a0a0b' },
    thumbnail: '/captures/iopa-apparel-vercel-app/desktop/01-hero.png',

    overview: "IOPA is a self-initiated concept for a premium Perth streetwear label, staged as a live radio broadcast. Its signature is THE TUNER — a hairline brass-needle band fixed along the very bottom of the screen: drag or thumb-scrub it and the entire page scrubs 1:1 like tuning a radio, the nav becomes a live channel and frequency readout, and the needle detents into each 'station' (section) on release. Around it the broadcast metaphor holds: a next-drop countdown that resolves out of animated ASCII static, a 3D story corridor receding to a vanishing point, a 1-bit dithered 'transmission orb' hero reacting to the cursor under kinetic Anton type, and a formalised shop — 'THE ASCEND FILE' — with a live featured piece and open/closed channel rails. It's a complete, deployable brand site built to prove a Perth label can carry a genuinely distinctive interaction system end to end. Available to license or commission.",

    screenshots: [
      { url: '/captures/iopa-apparel-vercel-app/desktop/01-hero.png', caption: 'Hero — "CHOP / LIFE." in bone Anton over a 1-bit dithered transmission orb; THE TUNER band fixed along the bottom edge.' },
      { url: '/captures/iopa-apparel-vercel-app/desktop/02-decode.png', caption: 'Scroll-decode — the next-drop readout resolving out of animated ASCII static.' },
      { url: '/captures/iopa-apparel-vercel-app/desktop/03-corridor.png', caption: 'The 3D story corridor — the brand origin scrolling in perspective toward a vanishing point.' },
      { url: '/captures/iopa-apparel-vercel-app/desktop/04-shop.png', caption: '"THE ASCEND FILE" — a formalised shop with a live featured piece and open / closed channel rails.' },
    ],

    desktopScreenshots: [
      { url: '/captures/iopa-apparel-vercel-app/desktop/01-hero.png', caption: 'Dithered transmission-orb hero with THE TUNER band.' },
      { url: '/captures/iopa-apparel-vercel-app/desktop/02-decode.png', caption: 'Scroll-decode next-drop readout.' },
      { url: '/captures/iopa-apparel-vercel-app/desktop/03-corridor.png', caption: '3D story corridor in receding perspective.' },
      { url: '/captures/iopa-apparel-vercel-app/desktop/04-shop.png', caption: '"THE ASCEND FILE" shop.' },
    ],

    mobileScreenshots: [
      { url: '/captures/iopa-apparel-vercel-app/mobile/01-hero.png', caption: 'Mobile hero — the dithered orb and Anton type; THE TUNER is most powerful here as a thumb-scrub.' },
    ],

    delivered: [
      'A complete, art-directed brand site staged as a live broadcast, with per-section entrances (stamp / rack-slide / teletype) replacing uniform fades.',
      'THE TUNER — a fixed bottom-edge tuning band that scrubs the whole site 1:1 like a radio; the nav reads the live channel and it detents into the nearest section on release.',
      'A scroll-decode "next drop" readout that resolves out of animated ASCII static, locks, then re-scrambles.',
      'A 3D story corridor receding to a vanishing point.',
      'An interactive 1-bit Bayer dither "transmission orb" hero reacting to the cursor, under kinetic Anton type and a spotlight word-morph CTA.',
      'A formalised shop — "THE ASCEND FILE" — with a live featured piece and OPEN CHANNEL / CLOSED SIGNAL archive rails.',
      'A deterministic, capture-safe reduced-motion path (preloader skips, orb frozen at a seeded frame).',
    ],

    features: [
      'THE TUNER — drag / thumb-scrub the whole site like a radio dial; live channel readout; detents into each station.',
      'Scroll-decode signal — the next-drop countdown resolves from ASCII static.',
      '3D story corridor in receding perspective.',
      'Interactive 1-bit dither transmission-orb hero reacting to the cursor.',
      'Spotlight word-morph CTA (ASCEND to ELEVATE).',
      'Formalised shop with a live featured piece and open / closed channel rails.',
    ],

    stack: [
      'Next.js (App Router, Turbopack), served on Vercel.',
      'Lenis — the smooth-scroll engine THE TUNER scrubs 1:1.',
      'Canvas — the 1-bit Bayer dither transmission orb.',
      'Anton (display) and Inter (UI) type.',
      'A prefers-reduced-motion path that freezes the hero at a seeded frame for determinism.',
      'Hosting: Vercel.',
    ],

    integrations: [
      'Vercel — hosting and deploy.',
    ],

    performance: [
      'Reduced-motion is a first-class deterministic capture state — the preloader skips, there is no entrance, and the dither orb freezes at its seeded frame.',
      'Boot and entrance timings tightened so the finished hero arrives fast; no black or blank flash, no layout shift.',
      'Verified clean across desktop and mobile and both motion paths.',
    ],

    challenges: [
      'Building THE TUNER — a fixed band that scrubs the entire Lenis timeline 1:1, reads a live channel, and detents into sections — without it fighting normal scroll.',
      'A 1-bit Bayer dither orb that reads as a premium instrument rather than a gimmick, and stays cheap enough to run smoothly.',
      'A deterministic reduced-motion path good enough to be the canonical capture state.',
    ],

    improvements: [
      'Wire the shop to real commerce (cart and checkout).',
      'Connect the drop countdown and newsletter to a backend.',
      'Add product detail pages behind the channel rails.',
    ],
  },

  'brady-electrical': {
    slug: 'brady-electrical',
    name: 'Brady Electrical',
    oneLiner: 'A site for a Perth electrician built around photos from its own branding shoot, in the charcoal and lime of the Brady uniform.',
    client: 'Brady Electrical Services',
    location: 'Neerabup, Perth WA',
    timeline: '2 weeks',
    budget: '$500 – $1.25k',
    role: 'Solo (design, development, deployment)',
    liveUrl: 'https://bradyelectrical.com.au',
    year: '2026',
    /* Vercel project brady-electrical, oldest deployment
       dpl_5adAu7phCeSBkuZUYXiAKeGB54SV, 2026-07-23 09:21 UTC. The project
       was created on 28 Jun with no deployment kept from before the 23rd;
       GitHub's first record for c4studios/brady-electrical is 30 Jul. */
    firstDeployed: '2026-07-23',
    category: 'web_design',
    tags: ['Website', 'Trades & Services', 'Local SEO', 'Next.js', 'Perth', 'Local Business'],
    featured: true,
    budgetOrder: 1,

    cover: null,
    brandColor: '#547C2A',
    thumbnail: '/captures/bradyelectrical-com-au/desktop/01-hero.png',
    /* Straight apostrophe: photoCredit is set in B612 Mono. The shoot is
       Tom's own (work_log 1695 and 1716), so the photos are credited as
       Brady's, the same way Tidy Gardens' are. */
    photoCredit: 'The photos in these screenshots are Brady Electrical\'s own.',

    overview: 'Brady Electrical Services is a licensed electrical contractor (EC15752) working out of Neerabup and covering the Perth metro: domestic and commercial work, split-system air conditioning, property maintenance for landlords and agents, and heavy industrial work. The firm positions itself on "15+ years on the tools" and a "mining-grade standard". That range is the thing the site had to carry: an underground control panel and a living-room split system on the same page. The build replaced an ageing WordPress presence on the same domain, so the old URL set was mapped to permanent redirects before the cutover and old links still land on a page. A redesign that went live on 10 December 2026 rebuilt the site around photos from Brady\'s own branding shoot, in the charcoal of the Brady polo and the lime of its sleeve trim, which is also the logo green. Each of its three pages opens on its headline above a run of those photos. They start in black and white and turn to colour as a lime band runs beneath them. The single-line diagram of the Perth metro now sits beside the FAQ: real coastline, river and lake geometry projected from OpenStreetMap data, with feeders running from the Neerabup depot out to the eight areas Brady lists as its service area. When it scrolls into view the feeders energise and each area\'s label turns green as the current reaches it. It doubles as the service-area map, beside the question "Do you cover my suburb?". Around the photos sits a conventional, conversion-focused local-trade site done carefully: four service lines, each with its own photo, the business\'s four values on a charcoal panel, a ten-photo gallery of recent work, a four-step process, reviews, an FAQ marked up for search, a dedicated air-conditioning page, a careers page, and a quote form that delivers straight to the business inbox. Every page is statically rendered with its own metadata and structured data.',

    /* Retaken 10 Dec 2026 from the live redesign (brady-electrical PR #4,
       109c713) by recapture.mjs bradyelectrical-com-au. The first set was shot
       on 9 Aug 2026. Captions match recapture.config.mjs. */
    screenshots: [
      { url: '/captures/bradyelectrical-com-au/desktop/01-hero.png', caption: 'Hero — the headline sits above a run of photos from Brady’s branding shoot, with Brady’s years on the tools and its warranty on a charcoal strip underneath' },
      { url: '/captures/bradyelectrical-com-au/desktop/02-services.png', caption: 'Services — the first two of four service cards, each opening on its own photo' },
      { url: '/captures/bradyelectrical-com-au/desktop/03-four-words.png', caption: 'Built on four words — an underground control panel beside a wall-mounted head unit, above the line “Same standard, same care.”' },
      { url: '/captures/bradyelectrical-com-au/desktop/04-recent-work.png', caption: 'Recent work — the gallery opens on three of its ten photos, each labelled with the job and its type' },
      { url: '/captures/bradyelectrical-com-au/desktop/05-coverage.png', caption: 'Questions — the Perth feeder map sits beside the FAQ, which starts with “Do you cover my suburb?”' },
      { url: '/captures/bradyelectrical-com-au/desktop/06-contact.png', caption: 'Contact — the quote form sits beside a photo of the phone number printed on a Brady work shirt' },
      { url: '/captures/bradyelectrical-com-au/desktop/07-air-conditioning.png', caption: 'Air conditioning — the page opens on its own strip of shoot photos, ending on a smiling technician under the call button' },
      { url: '/captures/bradyelectrical-com-au/desktop/08-careers.png', caption: 'Careers — “Good sparks, wanted.” sits above four portraits of the crew' },
    ],

    desktopScreenshots: [
      { url: '/captures/bradyelectrical-com-au/desktop/01-hero.png', caption: 'Hero — the headline sits above a run of photos from Brady’s branding shoot, with Brady’s years on the tools and its warranty on a charcoal strip underneath' },
      { url: '/captures/bradyelectrical-com-au/desktop/02-services.png', caption: 'Services — the first two of four service cards, each opening on its own photo' },
      { url: '/captures/bradyelectrical-com-au/desktop/03-four-words.png', caption: 'Built on four words — an underground control panel beside a wall-mounted head unit, above the line “Same standard, same care.”' },
      { url: '/captures/bradyelectrical-com-au/desktop/04-recent-work.png', caption: 'Recent work — the gallery opens on three of its ten photos, each labelled with the job and its type' },
      { url: '/captures/bradyelectrical-com-au/desktop/05-coverage.png', caption: 'Questions — the Perth feeder map sits beside the FAQ, which starts with “Do you cover my suburb?”' },
      { url: '/captures/bradyelectrical-com-au/desktop/06-contact.png', caption: 'Contact — the quote form sits beside a photo of the phone number printed on a Brady work shirt' },
      { url: '/captures/bradyelectrical-com-au/desktop/07-air-conditioning.png', caption: 'Air conditioning — the page opens on its own strip of shoot photos, ending on a smiling technician under the call button' },
      { url: '/captures/bradyelectrical-com-au/desktop/08-careers.png', caption: 'Careers — “Good sparks, wanted.” sits above four portraits of the crew' },
    ],

    mobileScreenshots: [
      { url: '/captures/bradyelectrical-com-au/mobile/01-hero.png', caption: 'Mobile — the photos stack under the headline, with a call and quote bar pinned to the foot of the screen' },
      { url: '/captures/bradyelectrical-com-au/mobile/02-services.png', caption: 'Mobile — each service card stacks to one column with its photo above the words' },
      { url: '/captures/bradyelectrical-com-au/mobile/03-four-words.png', caption: 'Mobile — the two photos sit above the charcoal panel, where the four words begin' },
      { url: '/captures/bradyelectrical-com-au/mobile/04-recent-work.png', caption: 'Mobile — the gallery photos keep their labels underneath' },
      { url: '/captures/bradyelectrical-com-au/mobile/06-contact.png', caption: 'Mobile — the shirt photo sits above the heading and the number to call' },
      { url: '/captures/bradyelectrical-com-au/mobile/07-air-conditioning.png', caption: 'Mobile — the air conditioning page opens on a large photo of the smiling technician' },
      { url: '/captures/bradyelectrical-com-au/mobile/08-careers.png', caption: 'Mobile — the four crew portraits sit two by two under the headline' },
    ],

    delivered: [
      'Complete website — design, build, content structuring and deployment',
      'Animated single-line diagram of the Perth metro, energising outward from the Neerabup depot, doubling as the service-area map',
      'A December 2026 redesign around the photos from Brady\'s own branding shoot',
      'Four service lines, each with its own capability list and enquiry path',
      'Job-photography gallery of ten photos, each labelled with the job and its type',
      'Four-step process explainer from first call to final test',
      'Dedicated air-conditioning landing page with the brand line-up',
      'Careers page with vacancies and an application path',
      'Quote form with field-level validation and server-side delivery',
      'FAQ marked up as FAQPage structured data',
      'Legacy WordPress URL redirects preserved (/our-services, /our-story, /contact-us, /air-conditioning-specials)',
    ],

    features: [
      'Each page opens on its headline above a run of branding-shoot photos that turn from black and white to colour as a lime band runs beneath them',
      'Animated single-line diagram of the Perth metro — feeders energise outward from the Neerabup depot when the map scrolls into view, and each area\'s label turns green as the current reaches it',
      'The map doubles as the service-area map: every node is a suburb the business actually covers, with a spur out to the Goldfields for mine work',
      'Four service lines, each with its own capability list and a link to enquire or read more',
      'The four values set in lime on a charcoal panel, each with a line on what it means',
      'Ten-photo gallery of recent work, each photo labelled with the job and its type',
      'Four-step "first call to final test" process explainer',
      'Dedicated air-conditioning landing page with a brand line-up and a service-and-clean section',
      'Careers page with current vacancies and an application path',
      'Quote request form with field-level validation and server-side delivery',
      'FAQ accordion marked up as FAQPage structured data for search',
      'Sticky call / quote bar on mobile, aware of which page it is on',
      'Branded 404 page',
      'Reduced-motion support throughout — the map resolves straight to its energised end state',
    ],

    stack: [
      'Next.js 15 (App Router)',
      'React 19',
      'TypeScript',
      'Tailwind CSS 3.4 (CSS-variable design tokens)',
      'GSAP + ScrollTrigger',
      'Lenis (smooth scroll)',
      'Resend (transactional email)',
      'Vercel (hosting, edge network)',
    ],

    integrations: [
      'Resend for transactional email — quote enquiries post to a server-side route and land in the business inbox',
      'OpenStreetMap coastline, river and lake geometry, projected and simplified to draw the service-area map (credited on the map itself)',
      'Electrician / LocalBusiness and FAQPage JSON-LD, plus an XML sitemap and robots.txt',
      'Click-to-call and mailto links wired through the header, mobile bar and footer',
      'Permanent redirects from the previous WordPress URL set to their new equivalents',
    ],

    performance: [
      'Measured on the August 2026 build from Perth (headless Chromium, desktop 1440x900, Vercel syd1 edge): 47 ms time to first byte, largest contentful paint around 0.55 s, DOM content loaded around 0.5 s',
      'That build\'s home page loaded in roughly 30 requests for about 540 kB total',
      'Job photography served as AVIF through the Next.js image pipeline and sized per breakpoint',
      'Fonts self-hosted and subset at build time — no third-party font requests',
      'All three pages statically rendered with their own metadata and structured data',
      'The map is inline SVG, so it stays sharp at any size and costs no extra request',
    ],

    challenges: [
      'Replacing a live WordPress site on the same domain without losing its search footprint — the old URL set was mapped to permanent redirects before the cutover',
      'Finding a device that makes a trade site memorable without tipping into gimmick: the single-line diagram is drawn from real geography and earns its place by doubling as the service-area map',
      'Drawing a recognisable Perth metro as a diagram — coastline, river and lakes had to be simplified enough to stay legible beside feeder lines and suburb labels',
      'Making the animation read as "power arriving", and having it resolve instantly for anyone who has asked for reduced motion',
      'Turning a mixed set of on-site phone photographs, mostly portrait, into a gallery that reads as a considered set',
      'Structuring the air-conditioning price table so it can be switched off and back on from content alone',
    ],

    improvements: [
      'Pull live Google Business Profile reviews in place of hand-entered testimonials',
      'Give the client an admin or CMS for the job gallery, reviews and vacancies',
      'Extend the map into a per-suburb view surfacing recent jobs in each area',
    ],
  },

  'cmc-lawns': {
    slug: 'cmc-lawns',
    name: 'CMC Lawns',
    oneLiner: 'A speculative rebuild for a Perth lawn-care business where every word traces back to the owner and every unknown stays visibly blank.',
    client: 'Concept. Perth lawn care and maintenance',
    location: 'Perth, WA',
    timeline: '',
    budget: '',
    role: 'Solo (audit, design, development, deployment)',
    liveUrl: 'https://cmc-lawns-concept.vercel.app',
    year: '2026',
    /* Vercel project cmc-lawns-concept, oldest deployment
       dpl_5HKTVdjGRuK1RNz9Ks7gMebi3HDw, 2026-08-11 11:28 UTC. */
    firstDeployed: '2026-08-11',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Lawn Care', 'Trades', 'Accessibility', 'React'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    brandColor: '#7fbc2a',
    backdropStyle: { backgroundColor: '#083218' },
    thumbnail: '/captures/cmc-lawns-concept-vercel-app/desktop/01-hero.png',

    overview: 'An unaffiliated rebuild of cmclawns.com.au, built as a pitch after auditing the live Wix site on 10 August 2026. The owner did not commission it and has not paid for it. Six pages cover the program, the services, the before-and-after work, the operator and the quote form. The rule the whole build runs on is that nothing is invented: every line of copy sits in one data file tagged as the owner’s own words, a placeholder the owner still has to supply, or a claim carried across from the old site but never independently checked. Placeholders render visibly on the page instead of quietly reading as fact, so no price, date, ABN or review count appears that nobody has verified, and there are no testimonials because none could be sourced. Four measures stop it being mistaken for the real site or competing with it in search: a permanent banner above the masthead, a robots meta tag, a blocking robots.txt and an X-Robots-Tag on every response, with canonical URLs still pointing at cmclawns.com.au. They only work as a set, so the handover checklist removes them together in one commit. Available to license or commission.',

    screenshots: [
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/01-hero.png', caption: 'Home. The concept strip sits above everything, then the offer and the one action that matters' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/02-program.png', caption: 'The program. What a maintained lawn actually involves, month by month' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/03-services.png', caption: 'What we do. Every service in the owner’s own words, nothing invented' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/04-work.png', caption: 'Before and after. A draggable comparison slider over the owner’s own job photos' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/05-about.png', caption: 'Chris. The operator, rather than a stock photo of a generic tradesperson' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/06-contact.png', caption: 'Get a quote. Every keystroke mirrors to localStorage, so a reload never costs the customer their typing' },
    ],

    desktopScreenshots: [
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/01-hero.png', caption: 'Home. The concept strip sits above everything, then the offer and the one action that matters' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/02-program.png', caption: 'The program. What a maintained lawn actually involves, month by month' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/03-services.png', caption: 'What we do. Every service in the owner’s own words, nothing invented' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/04-work.png', caption: 'Before and after. A draggable comparison slider over the owner’s own job photos' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/05-about.png', caption: 'Chris. The operator, rather than a stock photo of a generic tradesperson' },
      { url: '/captures/cmc-lawns-concept-vercel-app/desktop/06-contact.png', caption: 'Get a quote. Every keystroke mirrors to localStorage, so a reload never costs the customer their typing' },
    ],

    mobileScreenshots: [
      { url: '/captures/cmc-lawns-concept-vercel-app/mobile/01-hero.png', caption: 'Home. The concept strip sits above everything, then the offer and the one action that matters' },
      { url: '/captures/cmc-lawns-concept-vercel-app/mobile/02-program.png', caption: 'The program. What a maintained lawn actually involves, month by month' },
      { url: '/captures/cmc-lawns-concept-vercel-app/mobile/03-services.png', caption: 'What we do. Every service in the owner’s own words, nothing invented' },
      { url: '/captures/cmc-lawns-concept-vercel-app/mobile/04-work.png', caption: 'Before and after. A draggable comparison slider over the owner’s own job photos' },
      { url: '/captures/cmc-lawns-concept-vercel-app/mobile/05-about.png', caption: 'Chris. The operator, rather than a stock photo of a generic tradesperson' },
      { url: '/captures/cmc-lawns-concept-vercel-app/mobile/06-contact.png', caption: 'Get a quote. Every keystroke mirrors to localStorage, so a reload never costs the customer their typing' },
    ],

    delivered: [
      'Six-page React site: home, the program, services, before-and-after work, the operator profile and a quote form.',
      'A browser-measured audit of the existing Wix site, published as AUDIT.md alongside the build.',
      'A written design direction, produced before any code, covering voice, reference and palette.',
      'An owner-facing pitch document in plain language, deliberately unpriced.',
      'A handover checklist that sequences every step needed to take the concept live.',
    ],

    features: [
      'Draggable before-and-after comparison slider over the owner’s own job photography.',
      'Quote form that mirrors every keystroke to localStorage, so a reload cannot cost a customer their typing.',
      'Send-failure fallback: with no endpoint, or on a failed request, the form offers a pre-filled mailto and the phone number rather than dropping the enquiry.',
      'Content tagging system marking each string as owner-supplied, placeholder or unverified, with placeholders visible on the page.',
      'Four-part concept marking: banner, robots meta, robots.txt and X-Robots-Tag, with canonical URLs pointing at the real site.',
    ],

    stack: [
      'React 18 with Vite 6 and react-router-dom.',
      'Tailwind CSS 3 with an OKLCH token palette.',
      'lucide-react for iconography.',
      'sharp for the image build step, re-encoding source photography to sized WebP.',
      'playwright-core driving the verification and interaction test scripts.',
      'Vercel hosting.',
    ],

    integrations: [
      'Configurable form endpoint via VITE_FORM_ENDPOINT, with a mailto fallback when it is absent or fails.',
      'No analytics, no third-party embeds and no tracking in the concept build.',
    ],

    performance: [
      'Contrast gate runs before every production build and fails the build on a WCAG 2.2 AA violation.',
      'Verification re-measures every piece of live text against its real composited background, rasterising a pixel to resolve colour because getComputedStyle returns oklch() verbatim and string-parsing it produces nonsense.',
      'Photography re-encoded to sized WebP through a scripted build step.',
      'The C4 footer badge and its animation library load only as the footer approaches the viewport, so they stay out of the initial payload.',
    ],

    challenges: [
      'Rebuilding a business site with no access to the business. Everything had to come from the public site or be marked as missing, which shaped the content model more than the design did.',
      'Resolving OKLCH colours for contrast checking. getComputedStyle hands back the oklch() string unchanged, so the checker rasterises a pixel and reads it back rather than parsing text.',
      'Keeping the four concept markings coherent. Any one of them removed on its own leaves the build worse off than having none, so they are documented and removed as a set.',
    ],

    improvements: [
      'Fill every value currently rendering as a placeholder: pricing, service area, opening hours, ABN, insurer and the Google Business Profile link.',
      'Point the quote form at a live handler and test both the success and the failure path end to end.',
      'Replace the type-set wordmark with the owner’s real logo artwork.',
      'Re-read the competitor and service-area claims and refresh their read dates before anything goes live.',
    ],
  },

  'sgr-prestige': {
    slug: 'sgr-prestige',
    name: 'SGR Prestige Car Transport',
    oneLiner: 'A speculative rebuild for an enclosed car transporter, where the facts nobody could verify are left as ruled blanks on the page.',
    client: 'Concept. Enclosed prestige vehicle transport',
    location: 'Australia',
    timeline: '',
    budget: '',
    role: 'Solo (audit, design, development, generated hero sequence, deployment)',
    liveUrl: 'https://sgr-prestige-concept.vercel.app',
    year: '2026',
    /* Vercel project sgr-prestige-concept, oldest deployment
       dpl_7eUywYFy1N35yk8feZHXJsnh2jaK, 2026-08-11 11:14 UTC. */
    firstDeployed: '2026-08-11',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Logistics', 'Automotive', 'Motion Design', 'React'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    brandColor: '#f07810',
    backdropStyle: { backgroundColor: '#080d11' },
    thumbnail: '/captures/sgr-prestige-concept-vercel-app/desktop/01-hero.png',

    overview: 'An unaffiliated rebuild of enclosedtransport.com.au, built as a pitch and deliberately reachable so it could be sent to the owner, while being blocked from search three separate ways so it can never compete with their real site. Nothing on it is invented. Every fact traces to SGR’s own site, Instagram or Facebook, and anything unknown renders as a visible ruled blank rather than a plausible-looking number, which is why the insurance and trailer sections read as half-finished on purpose. There is no testimonials section, because the business has no reviews anywhere and none will be fabricated to fill the gap. The current site displays six manufacturer logos; this build names the cars in words instead, since those marks imply a relationship that does not exist. Every photograph is the owner’s own, re-encoded to WebP. The one exception is the opening sequence, which is generated video, because no footage exists of their rig loading at night. The trailer carries no livery and the car no badge or plate, so nothing in it claims to be a vehicle they own, and the disclosure travels with the footage in both the pitch and the outreach email. Available to license or commission.',

    screenshots: [
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/01-hero.png', caption: 'Opening. A scroll-scrubbed night sequence: the trailer, the doors, the car coming down the ramp' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/02-what-we-carry.png', caption: 'What goes in the trailer, set out like a consignment docket: six kinds of car and the one thing to tell SGR about each' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/03-condition.png', caption: 'The condition report. Ring damage on the car the way a driver does at pickup, or tick it off the list' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/04-carbon-copy.png', caption: 'Lift the top sheet and the customer copy underneath carries every mark in carbon' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/05-insurance.png', caption: '“Fully insured” is not a number. Six transporters’ insurance claims quoted word for word, with the cover amount left blank where none is published' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/06-custody-log.png', caption: 'The custody log. Six stages between the two doors, in order, and what you’re holding at the end of each' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/07-sign-off.png', caption: 'Delivery and sign-off. The delivery sheet is laid over your pickup copy, carrying the marks you rang further up the page' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/08-trailer.png', caption: 'The trailer. The same rig and the same driver from one driveway to the other' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/09-who-we-are.png', caption: 'Who you’re dealing with. SGR’s own claims set large, each pointing to where the page backs it up' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/10-gallery.png', caption: 'The work. Every photograph is SGR’s own, taken on the job' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/11-quote.png', caption: 'Quote, set as a consignment note: the two ends of the trip and the car. Everything else is a phone call' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/12-transport.png', caption: 'Enclosed car transport, one of six service pages, each written rather than templated' },
    ],

    desktopScreenshots: [
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/01-hero.png', caption: 'Opening. A scroll-scrubbed night sequence: the trailer, the doors, the car coming down the ramp' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/02-what-we-carry.png', caption: 'What goes in the trailer, set out like a consignment docket: six kinds of car and the one thing to tell SGR about each' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/03-condition.png', caption: 'The condition report. Ring damage on the car the way a driver does at pickup, or tick it off the list' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/04-carbon-copy.png', caption: 'Lift the top sheet and the customer copy underneath carries every mark in carbon' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/05-insurance.png', caption: '“Fully insured” is not a number. Six transporters’ insurance claims quoted word for word, with the cover amount left blank where none is published' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/06-custody-log.png', caption: 'The custody log. Six stages between the two doors, in order, and what you’re holding at the end of each' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/07-sign-off.png', caption: 'Delivery and sign-off. The delivery sheet is laid over your pickup copy, carrying the marks you rang further up the page' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/08-trailer.png', caption: 'The trailer. The same rig and the same driver from one driveway to the other' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/09-who-we-are.png', caption: 'Who you’re dealing with. SGR’s own claims set large, each pointing to where the page backs it up' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/10-gallery.png', caption: 'The work. Every photograph is SGR’s own, taken on the job' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/11-quote.png', caption: 'Quote, set as a consignment note: the two ends of the trip and the car. Everything else is a phone call' },
      { url: '/captures/sgr-prestige-concept-vercel-app/desktop/12-transport.png', caption: 'Enclosed car transport, one of six service pages, each written rather than templated' },
    ],

    mobileScreenshots: [
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/01-hero.png', caption: 'Opening. A scroll-scrubbed night sequence: the trailer, the doors, the car coming down the ramp' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/02-what-we-carry.png', caption: 'What goes in the trailer, set out like a consignment docket: six kinds of car and the one thing to tell SGR about each' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/03-condition.png', caption: 'The condition report. Ring damage on the car the way a driver does at pickup, or tick it off the list' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/04-carbon-copy.png', caption: 'Lift the top sheet and the customer copy underneath carries every mark in carbon' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/05-insurance.png', caption: '“Fully insured” is not a number. Six transporters’ insurance claims quoted word for word, with the cover amount left blank where none is published' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/06-custody-log.png', caption: 'The custody log. Six stages between the two doors, in order, and what you’re holding at the end of each' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/07-sign-off.png', caption: 'Delivery and sign-off. The delivery sheet is laid over your pickup copy, carrying the marks you rang further up the page' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/08-trailer.png', caption: 'The trailer. The same rig and the same driver from one driveway to the other' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/09-who-we-are.png', caption: 'Who you’re dealing with. SGR’s own claims set large, each pointing to where the page backs it up' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/10-gallery.png', caption: 'The work. Every photograph is SGR’s own, taken on the job' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/11-quote.png', caption: 'Quote, set as a consignment note: the two ends of the trip and the car. Everything else is a phone call' },
      { url: '/captures/sgr-prestige-concept-vercel-app/mobile/12-transport.png', caption: 'Enclosed car transport, one of six service pages, each written rather than templated' },
    ],

    delivered: [
      'A single-page site plus six written service pages, one per transport type.',
      'A scroll-scrubbed opening sequence built from generated night footage, with the generation disclosed to the owner.',
      'A browser-measured audit of the existing site, published as AUDIT.md.',
      'A written design direction produced before any code.',
      'An outreach email, an owner-facing pitch, and a build log recording every generated asset with its verdict.',
      'A handover checklist covering the facts still missing, the indexing reversal and the concept markings to remove.',
    ],

    features: [
      'Scroll-scrubbed cinematic opening: the trailer at night, the doors opening, the car coming down the ramp.',
      'A condition report the visitor fills in: ring damage on the top sheet, lift it, and the customer copy underneath carries every mark in carbon.',
      'A one-column custody log of six numbered stages. At the last, delivery and sign-off, the delivery sheet is laid over the visitor’s own pickup copy, marks and all.',
      'Ruled-blank rendering for unknown facts, so a missing insurance limit reads as missing instead of being quietly omitted.',
      'Quote form with sessionStorage draft persistence and an honest failure state that keeps every answer on screen.',
      'Spam handling by honeypot and a minimum time-to-submit, against the 804 KB of reCAPTCHA the current site ships on every visit.',
      'Third-party manufacturer marks deliberately left out, with the cars named in words.',
    ],

    stack: [
      'React 18 with Vite 6 and react-router-dom.',
      'Tailwind CSS 3 with tailwind-merge and an OKLCH token palette.',
      'lucide-react for iconography.',
      'CSS-only motion. No animation library in the page itself.',
      'Chivo and Sometype Mono, self-hosted variable woff2, 48 KB for both and no request to Google.',
      'Playwright driving screenshots, verification and the before-and-after comparison builds.',
      'Vercel hosting.',
    ],

    integrations: [
      'Configurable quote endpoint via VITE_QUOTE_ENDPOINT, with a pre-filled email fallback when it is absent or the POST fails.',
      'No reCAPTCHA, no analytics and no third-party embeds in the concept build.',
    ],

    performance: [
      'Fonts self-hosted as variable woff2, 48 KB for the pair, removing the Google Fonts round trip.',
      'Photography re-encoded to WebP through a scripted build step.',
      'Hero sequence encoded with every frame a keyframe so scroll scrubbing stays smooth, with a still fallback when motion is reduced.',
      'The C4 footer badge and its animation library load only as the footer approaches the viewport, so they stay out of the initial payload.',
    ],

    challenges: [
      'Building trust pages for a business with no verifiable numbers. The answer was to render the gaps as ruled blanks, which makes the missing facts the owner’s first job rather than the designer’s invention.',
      'Producing a night loading sequence with no source footage, without implying it shows their rig. The trailer carries no livery and the car no badge, and the disclosure is attached wherever the footage appears.',
      'Replacing six manufacturer logos that carried real visual weight on the current site, using type and written names instead.',
    ],

    improvements: [
      'Collect the facts currently rendering as blanks: operating base, routes run, ABN, insurer and cover limits, and the trailer’s internal dimensions.',
      'Reshoot the opening with the real rig, which is roughly twenty minutes of phone footage on a tripod, and drop the clips into the existing pipeline.',
      'Wire the quote form to a live endpoint and confirm a real submission lands in an inbox someone reads.',
      'Reverse the three indexing blocks and remove the concept markings if it ever becomes the live site.',
    ],
  },

  'eurochem': {
    slug: 'eurochem',
    name: 'EuroChem',
    oneLiner: 'A speculative rebuild of an agricultural chemical catalogue, where every efficacy claim is lifted verbatim from the approved label.',
    client: 'Concept. Australian agricultural chemical supplier',
    location: 'Australia',
    timeline: '',
    budget: '',
    role: 'Solo (audit, data extraction, design, development, deployment)',
    liveUrl: 'https://eurochem-concept.vercel.app',
    year: '2026',
    /* Vercel project eurochem-concept (named eurochem on its first deploy),
       oldest deployment dpl_BG4mf1jg6GUMUmxMitJYDvcr17ar, 2026-08-19
       06:24 UTC. */
    firstDeployed: '2026-08-19',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Agriculture', 'Catalogue', 'Compliance', 'React'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    brandColor: '#7ea248',
    backdropStyle: { backgroundColor: '#150d0c' },
    thumbnail: '/captures/eurochem-concept-vercel-app/desktop/01-hero.png',

    overview: 'An unaffiliated rebuild of eurochem.com.au, crawled 10 August 2026 and built as a pitch. The product catalogue is generated rather than written: every product name, active constituent, use statement, pack size and PDF link is EuroChem’s own published wording, unedited. Two things are layered on top and both are visible in the source. Crop navigation is derived by matching crop names inside EuroChem’s own use statements, and the site says plainly that it is a navigation aid rather than a registration claim. CPPU 10 carries verified regulatory data because it is the only product whose technical brochure has readable text. That restraint is a legal requirement as much as an editorial one: advertising a registered agvet chemical inconsistently with its approved label is an offence under the Agvet Codes, so there are no invented APVMA numbers, rates, withholding periods or pack sizes, and no testimonials at all. One correction is applied in code rather than baked into the generated data, so it stays reviewable: EuroChem’s product page reads Srobilurin where their own listing page reads Strobilurin. Measured against the current site on a throttled mid-range Android, this build loads in 0.9 s against 20.1 s, at 93 KB against 2.7 MB, over 6 requests against 79. Available to license or commission.',

    screenshots: [
      { url: '/captures/eurochem-concept-vercel-app/desktop/01-hero.png', caption: 'Home. A chemical catalogue that opens with the questions a grower actually arrives with' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/02-products.png', caption: 'Products. The full range, filterable, every word taken verbatim from EuroChem’s own labels' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/03-fungicide.png', caption: 'Fungicides. One category, with active constituent and pack size on every card' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/04-crops.png', caption: 'By crop. A navigation aid derived from EuroChem’s own use statements, and labelled as one' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/05-product.png', caption: 'CPPU 10. The only product carrying verified APVMA data, because it is the only brochure with readable text' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/06-contact.png', caption: 'Contact. The real representatives and districts, each sourced and dated in the config' },
    ],

    desktopScreenshots: [
      { url: '/captures/eurochem-concept-vercel-app/desktop/01-hero.png', caption: 'Home. A chemical catalogue that opens with the questions a grower actually arrives with' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/02-products.png', caption: 'Products. The full range, filterable, every word taken verbatim from EuroChem’s own labels' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/03-fungicide.png', caption: 'Fungicides. One category, with active constituent and pack size on every card' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/04-crops.png', caption: 'By crop. A navigation aid derived from EuroChem’s own use statements, and labelled as one' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/05-product.png', caption: 'CPPU 10. The only product carrying verified APVMA data, because it is the only brochure with readable text' },
      { url: '/captures/eurochem-concept-vercel-app/desktop/06-contact.png', caption: 'Contact. The real representatives and districts, each sourced and dated in the config' },
    ],

    mobileScreenshots: [
      { url: '/captures/eurochem-concept-vercel-app/mobile/01-hero.png', caption: 'Home. A chemical catalogue that opens with the questions a grower actually arrives with' },
      { url: '/captures/eurochem-concept-vercel-app/mobile/02-products.png', caption: 'Products. The full range, filterable, every word taken verbatim from EuroChem’s own labels' },
      { url: '/captures/eurochem-concept-vercel-app/mobile/03-fungicide.png', caption: 'Fungicides. One category, with active constituent and pack size on every card' },
      { url: '/captures/eurochem-concept-vercel-app/mobile/04-crops.png', caption: 'By crop. A navigation aid derived from EuroChem’s own use statements, and labelled as one' },
      { url: '/captures/eurochem-concept-vercel-app/mobile/05-product.png', caption: 'CPPU 10. The only product carrying verified APVMA data, because it is the only brochure with readable text' },
      { url: '/captures/eurochem-concept-vercel-app/mobile/06-contact.png', caption: 'Contact. The real representatives and districts, each sourced and dated in the config' },
    ],

    delivered: [
      'A product catalogue of 112 routes generated from the supplier’s own published data.',
      'Category and crop browsing, product detail pages, downloads, about and contact.',
      'A browser-measured audit of the existing site, published as AUDIT.md with evidence.',
      'A written design direction produced before any code.',
      'Before-and-after screenshot pairs and full-page captures of both sites.',
      'A generated sitemap and a robots file that blocks indexing until a real launch is approved.',
    ],

    features: [
      'Generated catalogue where every product string is the supplier’s own published wording, unedited.',
      'Crop-based navigation derived from the use statements themselves, and labelled on the page as a navigation aid.',
      'Verified regulatory block on the single product whose brochure text could actually be read.',
      'Label-faithful product pages carrying directions for use, restraints and general instructions as separate components.',
      'Placeholder rendering for anything unverified, so no rate or withholding period is ever implied.',
      'A single reviewable correction applied in code rather than in the generated data.',
    ],

    stack: [
      'React 18 with Vite 6 and react-router-dom.',
      'Tailwind CSS 3 with tailwind-merge and an OKLCH token palette.',
      'lucide-react for iconography.',
      'No UI kit and no animation library in the page itself.',
      'A scripted SEO step generating sitemap.xml and robots.txt at build time.',
      'Vercel hosting.',
    ],

    integrations: [
      'Product data generated from a crawl of the live site, with the crawl date recorded in the source.',
      'Direct links to the supplier’s own label and brochure PDFs.',
      'No analytics and no third-party embeds in the concept build.',
    ],

    performance: [
      'Lighthouse mobile: 99 performance, 100 accessibility, 100 best practices, 100 SEO, with SEO measured under a crawlable build.',
      'Throttled mid-range Android: 0.9 s load, 93 KB and 6 requests, against the current site at 20.1 s, 2.7 MB and 79 requests.',
      'Contrast checked on every text node across 13 pages at three widths, resolved through canvas pixels because the tokens are OKLCH. Zero failures.',
      'The C4 footer badge and its animation library load only as the footer approaches the viewport, keeping the measured page weight intact.',
    ],

    challenges: [
      'Advertising a registered agvet chemical inconsistently with its approved label is an offence, so the build could carry no invented figure anywhere. Every claim had to be traceable to a label or brochure, which set the content model before any design work started.',
      'Only one product brochure had machine-readable text, so verified regulatory data exists for exactly one product and the rest had to visibly say so.',
      'Deriving crop navigation from use statements without turning it into an implied registration claim, which is handled by labelling it on the page.',
    ],

    improvements: [
      'Transcribe the remaining technical brochures so more than one product can carry verified regulatory data.',
      'Confirm the derived crop mapping with someone who holds the registrations.',
      'Wire the contact form to a live endpoint.',
      'Flip the build to a crawlable robots file only if the supplier approves a real launch.',
    ],
  },

  /* S1XTEEN, added 31 Oct 2026 at Caleb's request ("wooster, barry, sixteen
     and iopa are probs the best"). An unpaid concept to pitch to the crew
     (brain clients row s1xteen). Facts come from that row, its work_log rows
     (679, 699, 700, 954, 955, 958, 959), the concept's own research/FACTS.md
     and the live site, read on 30 Oct 2026. No person is named here. The
     crew's photos and footage are theirs, credited on the site. */
  's1xteen': {
    slug: 's1xteen',
    name: 'S1XTEEN',
    oneLiner: 'An unofficial concept site for S1XTEEN, the Perth crew behind The S1XTEEN Show, in their own black and white, where any episode can be watched or just listened to on the page.',
    client: 'Concept. Perth culture show and media crew',
    location: 'Perth, WA',
    timeline: '',
    budget: '',
    role: 'Solo (concept, design, development, film edit, deployment)',
    liveUrl: 'https://s1xteen-concept.vercel.app',
    year: '2026',
    /* Vercel project s1xteen-concept, oldest deployment
       dpl_94bnfyJ1cN4sd1Nijqd4ne6PEZVU, 2026-10-09 12:06 UTC. The site as
       described here is the third round, deployed 26 Oct 2026. */
    firstDeployed: '2026-10-09',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Media & Nightlife', 'Web Audio', 'Next.js', 'Perth'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    cover: null,
    brandColor: '#0D0D0D',
    backdropStyle: { backgroundColor: '#0d0d0d' },
    thumbnail: '/captures/s1xteen-concept-vercel-app/desktop/01-hero.png',
    /* Straight apostrophes in photoCredit: it's set in B612 Mono, whose
       curly one reads as an accent at that size. */
    photoCredit: 'The photos and footage on the concept are S1XTEEN\'s own, credited on the site to whoever their posts name.',

    overview: 'S1XTEEN is the Perth crew behind The S1XTEEN Show, and their cameras have been at the city’s big nights since 2022. They had no working website, so C4 built this unofficial concept to show them one. The notice at the top of every page says it isn’t made with or for S1XTEEN, and that nothing on it is for sale. The site is in their own black and white. Their name breaks up every second or two over a cut of their own sessions and concert reels, and colour shows only on a broken frame. The Show is one quiet list across both of their series. Any episode can be watched in a player on the page, and where there’s audio it can be played from their own podcast feed as a voice-memo waveform. Each of their nights gets its own page, with their photos credited to whoever their posts name. The booking form is styled like the rest of the site and sends nothing. Every fact traces to the crew’s own posts and channels, and anything unknown shows as a visible placeholder. The concept is hidden from search. Available to license or commission.',

    screenshots: [
      { url: '/captures/s1xteen-concept-vercel-app/desktop/01-hero.png', caption: 'The name breaks up every second or two, over a black-and-white cut of the crew’s own sessions and concert reels' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/02-show.png', caption: 'The Show. Both series in one quiet list, each episode with Watch, and Just listen where there’s audio' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/03-listen.png', caption: 'Just listen plays the episode from the podcast feed, drawn as a voice-memo waveform' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/04-nights.png', caption: 'Nights. Every night S1XTEEN hosted, powered, supported or was part of, newest first' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/05-room.png', caption: 'In the room since 2022: the crew’s own photos from Perth’s big nights, each with its credit' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/06-book.png', caption: 'Book the crew. As a concept, the form sends nothing, and says so' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/07-night.png', caption: 'A night’s own page. The name glitches in over smoke, with the date and venue set large' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/08-night-photo.png', caption: 'The lead photo runs full width and drifts as you scroll, with the crew’s own words as white caption boxes' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/09-not-on-the-list.png', caption: 'The 404: Not on the list' },
    ],

    desktopScreenshots: [
      { url: '/captures/s1xteen-concept-vercel-app/desktop/01-hero.png', caption: 'The name breaks up every second or two, over a black-and-white cut of the crew’s own sessions and concert reels' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/02-show.png', caption: 'The Show. Both series in one quiet list, each episode with Watch, and Just listen where there’s audio' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/03-listen.png', caption: 'Just listen plays the episode from the podcast feed, drawn as a voice-memo waveform' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/04-nights.png', caption: 'Nights. Every night S1XTEEN hosted, powered, supported or was part of, newest first' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/05-room.png', caption: 'In the room since 2022: the crew’s own photos from Perth’s big nights, each with its credit' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/06-book.png', caption: 'Book the crew. As a concept, the form sends nothing, and says so' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/07-night.png', caption: 'A night’s own page. The name glitches in over smoke, with the date and venue set large' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/08-night-photo.png', caption: 'The lead photo runs full width and drifts as you scroll, with the crew’s own words as white caption boxes' },
      { url: '/captures/s1xteen-concept-vercel-app/desktop/09-not-on-the-list.png', caption: 'The 404: Not on the list' },
    ],

    mobileScreenshots: [
      { url: '/captures/s1xteen-concept-vercel-app/mobile/01-hero.png', caption: 'The name breaks up over the crew’s own footage, with the concept notice above it' },
      { url: '/captures/s1xteen-concept-vercel-app/mobile/02-show.png', caption: 'The Show on a phone, with Watch and Just listen under each episode' },
      { url: '/captures/s1xteen-concept-vercel-app/mobile/04-nights.png', caption: 'Nights, newest first, each to its own page' },
      { url: '/captures/s1xteen-concept-vercel-app/mobile/06-book.png', caption: 'Book the crew. As a concept, the form sends nothing, and says so' },
      { url: '/captures/s1xteen-concept-vercel-app/mobile/07-night.png', caption: 'A night’s own page, with the date and venue set large over the lead photo' },
    ],

    delivered: [
      'A one-page home, and a page for each of eight nights',
      'A 21-second black-and-white hero film, cut from the crew’s own sessions and concert reels',
      'An episode list across both series, with a player on the page and a listen-only mode',
      'A booking form in the site’s own style that sends nothing',
      'A 404 page that reads Not on the list',
      'The concept notice at the top of every page, linking to the real S1XTEEN on Instagram',
    ],

    features: [
      'The name centred and breaking up every second or two, split into red, green and blue only while it’s broken',
      'A smoke haze, drawn live in WebGL',
      'Watch opens a player that grows out of the episode’s thumbnail and closes back into it',
      'Just listen streams the episode from the crew’s podcast feed and draws it as a voice-memo waveform while it plays',
      'Night pages where the title glitches in once over smoke, with the date and venue set large',
      'A full-width lead photo on each night that drifts as you scroll, with the crew’s own words in white caption boxes',
      'Escape closes the player even after a click inside the video, and focus goes back to where it was',
      'A Pause control, and reduced motion leaves the name still',
    ],

    stack: [
      'Next.js 16.4 (App Router)',
      'React 19.3',
      'TypeScript',
      'Mona Sans, self-hosted',
      'Canvas for the breaking name and WebGL for the smoke',
      'The Web Audio API for the waveform',
      'YouTube’s no-cookie player, driven over its IFrame API messages',
      'Vercel hosting',
    ],

    integrations: [
      'Episodes play in YouTube’s no-cookie player inside the page',
      'Audio from the crew’s public podcast feed',
      'Links out to their YouTube, Spotify, Instagram and TikTok',
      'No form service and no analytics: the booking form sends nothing',
    ],

    performance: [
      'A content security policy that allows frames only from YouTube’s no-cookie player and audio only from the podcast host',
      'Every page sends noindex in a header and in the page',
      'No sideways scroll at 375, 768 or 1280 px',
      'The hero film screened for flashing: at most two flashes a second',
    ],

    challenges: [
      'Making sure nobody could take it for the real thing: a notice on every page, and the site kept out of search',
      'Keeping every fact traceable to the crew’s own posts and channels, with anything unknown shown as a visible placeholder',
      'Building for a nightlife crowd while keeping the film’s flashing under the safe limit',
      'The YouTube player kept the Escape key after a click inside it. Focus is now handed back, so Escape closes it',
    ],

    improvements: [
      'Upcoming nights, which show as a placeholder until they’re known',
      'Episodes published since 26 October 2026',
    ],
  },

  /* Neu, added 4 Dec 2026 at Caleb's request ("neu can go up on the concepts
     page of c4 studios portfolio"). An unpaid concept to pitch to Neu. Facts
     come from the concept's PRODUCT.md, DESIGN.md and research/FACTS.md and
     the live site, read on 4 Dec 2026. Birchal and investment stay out, as
     they do on the concept itself. Neu's photos and can art are theirs, as
     the concept's footer says. */
  'neu-drink': {
    slug: 'neu-drink',
    name: 'Neu Drink',
    oneLiner: 'An unofficial concept site for Neu, a 4% vodka premix with no bubbles, led by Neu’s own campaign photos and a 10-second film of the can turning in mid-air.',
    client: 'Concept. Australian vodka premix brand',
    location: 'Australia',
    timeline: '',
    budget: '',
    role: 'Solo (concept, design, development, 3D film, deployment)',
    liveUrl: 'https://neu-drink-concept.vercel.app',
    year: '2026',
    /* Vercel project neu-drink-concept, oldest deployment
       dpl_4r7hQM3odX7cqi7jJQSH7KFjbTz2, 2026-10-09 11:47 UTC. The product
       film went in on 26 Oct 2026. */
    firstDeployed: '2026-10-09',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Beverage / RTD', 'Product Film', 'Next.js'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    cover: null,
    brandColor: '#F8DE08',
    backdropStyle: { backgroundColor: '#c4c7d0' },
    thumbnail: '/captures/neu-drink-concept-vercel-app/desktop/01-hero.png',
    /* Straight apostrophes in photoCredit, as for S1XTEEN (B612 Mono). */
    photoCredit: 'The photos and can artwork on the concept are Neu\'s own, from its store and its Instagram. They belong to Neu Drinks Pty Ltd and the people in them.',

    overview: 'Unofficial concept. Not affiliated with Neu Drinks. Neu is a 4% vodka premix with no bubbles, in two flavours: Lemon Crush & Vodka and Passionfruit & Vodka. C4 built this concept to show Neu’s team what their store could be, and the notice on every page says nothing on it is for sale. Neu’s own campaign photos lead the site. Their cheers shot is the hero, with their black-and-white campaign banner straight under it. Their product shots and Instagram photos carry the rest. Next comes a 10-second product film of one can hanging in mid-air, beaded with cold water and turning slowly. It was rendered in 3D in Blender from a model of the can, wearing label artwork redrawn by C4. The stockist finder works from Neu’s own list, which has 138 listings and 135 places once duplicates are merged. The trolley is a demo that sells nothing. The site asks 18+ first and is hidden from search. It was built in October 2026, and the film was added on 26 October 2026.',

    screenshots: [
      { url: '/captures/neu-drink-concept-vercel-app/desktop/01-hero.png', caption: 'NO BUBBLES. over Neu’s own cheers photo, with Find Neu near you as the first button' },
      { url: '/captures/neu-drink-concept-vercel-app/desktop/02-banner.png', caption: 'Neu’s black-and-white campaign banner runs full width under the hero' },
      { url: '/captures/neu-drink-concept-vercel-app/desktop/03-film.png', caption: 'The product film. The can turns slowly in mid-air, and the name of the flavour facing the lens turns white' },
      { url: '/captures/neu-drink-concept-vercel-app/desktop/04-neighbourhood.png', caption: 'The Neu Neighbourhood: photos from Neu’s own Instagram, each with its place and date' },
      { url: '/captures/neu-drink-concept-vercel-app/desktop/05-finder.png', caption: 'Neu near you. Type a postcode and the ten closest places come up, each with its distance and directions' },
    ],

    desktopScreenshots: [
      { url: '/captures/neu-drink-concept-vercel-app/desktop/01-hero.png', caption: 'NO BUBBLES. over Neu’s own cheers photo, with Find Neu near you as the first button' },
      { url: '/captures/neu-drink-concept-vercel-app/desktop/02-banner.png', caption: 'Neu’s black-and-white campaign banner runs full width under the hero' },
      { url: '/captures/neu-drink-concept-vercel-app/desktop/03-film.png', caption: 'The product film. The can turns slowly in mid-air, and the name of the flavour facing the lens turns white' },
      { url: '/captures/neu-drink-concept-vercel-app/desktop/04-neighbourhood.png', caption: 'The Neu Neighbourhood: photos from Neu’s own Instagram, each with its place and date' },
      { url: '/captures/neu-drink-concept-vercel-app/desktop/05-finder.png', caption: 'Neu near you. Type a postcode and the ten closest places come up, each with its distance and directions' },
    ],

    mobileScreenshots: [
      { url: '/captures/neu-drink-concept-vercel-app/mobile/01-hero.png', caption: 'The cheers photo on a phone, with the short concept notice above it' },
      { url: '/captures/neu-drink-concept-vercel-app/mobile/03-film.png', caption: 'On a phone the film gets its own tall cut, with the flavour names under it' },
      { url: '/captures/neu-drink-concept-vercel-app/mobile/04-neighbourhood.png', caption: 'The Neu Neighbourhood on a phone, one photo to a row' },
      { url: '/captures/neu-drink-concept-vercel-app/mobile/05-finder.png', caption: 'Neu near you on a phone. The ten closest places to a postcode, each with directions' },
    ],

    delivered: [
      'A home page, a finder page, a shop page and a contact page, in Neu’s own campaign look',
      'A 10-second product film of the can in mid-air, rendered in Blender, with a wide cut and a tall cut for phones',
      'A stockist finder over Neu’s own list, by postcode, suburb or your location',
      'A demo trolley that sells nothing, with checkout switched off',
      'An 18+ question before anything else',
      'The concept notice on every page, with noindex in both the page and its headers',
    ],

    features: [
      'NO BUBBLES. over Neu’s own cheers photo. Once the age question is answered, the line rises into place',
      'Neu’s black-and-white campaign banner, full width under the hero',
      'The film turns the can twice in each loop, Lemon Crush first and then Passionfruit. The label changes while the blank back faces the lens, so the swap can’t be seen',
      'The flavour names beside the film follow it, and the one facing the lens turns white',
      'A band of the can’s NO BUBBLES badge that moves only as the page scrolls',
      'The Neu Neighbourhood, a board of Neu’s own Instagram photos, each with its place and date',
      'Neu near you finds the closest places to a postcode, a suburb or your location, with the distance and directions to each, and maps every place on the NSW and Queensland coast',
      'A button pauses and plays the film',
    ],

    stack: [
      'Next.js 16.4 (App Router)',
      'React 19.3',
      'TypeScript',
      'Sofia Sans in three widths and Archivo Italic, self-hosted',
      'Blender 4.5 (Cycles) for the product film, encoded as H.264 and VP9',
      'Vercel hosting',
    ],

    integrations: [
      'Stockists from Neu’s own store locator, as listed on 9 October 2026',
      'Links out to Neu’s real store and its Instagram',
      'No form service and no checkout: the forms and the trolley send nothing',
      'C4 Studios footer credit',
    ],

    performance: [
      'Every page sends noindex in a header and in the page',
      'The film loads only as its section nears the screen, and stops when it’s off screen or the tab is hidden',
      'Each poster frame for the film is under 90 KB',
      'Yellow never carries text on white. Text on yellow is ink, at 14.5:1',
    ],

    challenges: [
      'Making sure nobody could take it for Neu’s real store: a notice on every page, and the site kept out of search',
      'Keeping a concept for an alcohol brand responsible. It asks 18+ first, and nothing on it is for sale',
      'Moving the can without an image model drawing it. The film is a 3D render of the can, wearing label artwork redrawn by C4',
      'Neu’s stockist list had some venues twice and untidy suburbs and postcodes. The finder merges the doubles and tidies the rest',
    ],

    improvements: [
      'Neu’s liquor licence number, which shows as a placeholder',
      'Stockists read live from Neu’s store locator, in place of the 9 October 2026 list',
    ],
  },

  /* The WA Police Force concept, added 4 Dec 2026 so the portfolio matches
     the /ServiceWeb drum, where it has been a face since 15 Oct 2026 (Caleb,
     4 Dec 2026: "the police one is on the web service page but not
     portfolio, so make sure they're consistent"). Self-initiated, never
     commissioned. Facts come from the concept's README, PRODUCT.md and
     CLAUDE.md and its live /concept and /credits pages, read on 4 Dec 2026.
     The crest shows in the screenshots (Caleb, 15 Oct 2026: "yes crest can
     appear and should"). Photos are credited as the concept credits them. */
  'wa-police-force': {
    slug: 'wa-police-force',
    name: 'WA Police Force',
    oneLiner: 'An unofficial concept for a WA Police Force website: one front door to the force’s public services, sorted by how urgent the task is.',
    client: 'Concept. A state police force’s public website',
    location: 'Western Australia',
    timeline: '',
    budget: '',
    role: 'Solo (concept, research, design, development, deployment)',
    liveUrl: 'https://wapf-concept.vercel.app',
    year: '2026',
    /* Vercel project wapf-concept, oldest deployment
       dpl_25qSSrAvy62uXXSpGJKiZDTWBKrt, 2026-08-24 12:24 UTC. The site as
       described here is the design pass of 3 Dec 2026. */
    firstDeployed: '2026-08-24',
    category: 'web_design',
    tags: ['Website', 'Concept', 'Public Service', 'Maps & Data', 'React'],
    featured: false,
    concept: true,
    budgetOrder: 0,

    cover: null,
    brandColor: '#004990',
    backdropStyle: { backgroundColor: '#004990' },
    thumbnail: '/captures/wapf-concept-vercel-app/desktop/01-hero.png',
    /* Straight apostrophes in photoCredit, as for S1XTEEN (B612 Mono). */
    photoCredit: 'The photos on the concept are from Wikimedia Commons, each credited on the site. In these screenshots: the motorcyclist by Michael_Spencer from Perth, WA, Australia (CC BY 2.0), and the Kimberley by Ben Cordia (CC BY-SA 4.0).',

    overview: 'Unofficial concept. Not affiliated with WA Police. When the concept was built, the WA Police Force had no website of its own, and police.wa.gov.au redirected into the whole-of-government site. C4 built this self-initiated concept to show what a dedicated site for the force could look like. It’s one front door that sorts every task by how urgent it is. The first screen gives the three numbers to call and says how many station counters are open right now. The search knows 1,699 suburbs and names the station that covers each one. The station map shows all 159 stations, and its time slider shows which counters are open at any hour of the week. Every phone number, address, opening hour and statistic comes from an official WA Government page, and every service link goes to the official page for that service. Station details were captured on 24 August 2026. The site collects nothing, and the search runs in the browser. The force’s crest sits in the masthead. Every page carries a banner saying it’s an unofficial design study by C4 Studios, and the site is hidden from search.',

    screenshots: [
      { url: '/captures/wapf-concept-vercel-app/desktop/01-hero.png', caption: 'The first screen. The three numbers to call sit under the crest, and the panel says how many station counters are open right now' },
      { url: '/captures/wapf-concept-vercel-app/desktop/02-triage.png', caption: 'What do you need? Three options sorted by how urgent it is: 000, 131 444 or Crime Stoppers' },
      { url: '/captures/wapf-concept-vercel-app/desktop/03-map.png', caption: 'The station map with its time moved to 2 am on a Friday, when 17 of the 159 counters are open' },
      { url: '/captures/wapf-concept-vercel-app/desktop/04-open-24-hours.png', caption: 'The stations furthest from a counter that never closes, by straight-line distance' },
      { url: '/captures/wapf-concept-vercel-app/desktop/05-statistics.png', caption: 'The force’s own published counts for six offence groups, each drawn with its 25-month trend' },
    ],

    desktopScreenshots: [
      { url: '/captures/wapf-concept-vercel-app/desktop/01-hero.png', caption: 'The first screen. The three numbers to call sit under the crest, and the panel says how many station counters are open right now' },
      { url: '/captures/wapf-concept-vercel-app/desktop/02-triage.png', caption: 'What do you need? Three options sorted by how urgent it is: 000, 131 444 or Crime Stoppers' },
      { url: '/captures/wapf-concept-vercel-app/desktop/03-map.png', caption: 'The station map with its time moved to 2 am on a Friday, when 17 of the 159 counters are open' },
      { url: '/captures/wapf-concept-vercel-app/desktop/04-open-24-hours.png', caption: 'The stations furthest from a counter that never closes, by straight-line distance' },
      { url: '/captures/wapf-concept-vercel-app/desktop/05-statistics.png', caption: 'The force’s own published counts for six offence groups, each drawn with its 25-month trend' },
    ],

    mobileScreenshots: [
      { url: '/captures/wapf-concept-vercel-app/mobile/01-hero.png', caption: 'The first screen on a phone, with the concept banner above the crest' },
      { url: '/captures/wapf-concept-vercel-app/mobile/02-triage.png', caption: 'What do you need? on a phone, with 000 first' },
      { url: '/captures/wapf-concept-vercel-app/mobile/03-map.png', caption: 'The time slider on a phone, set to 2 am, above the map' },
      { url: '/captures/wapf-concept-vercel-app/mobile/04-open-24-hours.png', caption: 'The stations furthest from an all-hours counter, on a phone' },
    ],

    delivered: [
      'A front page that sorts every task by how urgent it is, with 000, 131 444 and Crime Stoppers first',
      'A suburb search that names the station covering each suburb and whether its counter is open',
      'A station map of all 159 stations, with a time slider for any hour of the week',
      'A page for the 17 counters that never close, with how far every other station is from one',
      'Crime statistics for six offence groups as charts, from the force’s own published spreadsheet',
      'An app concept from the same design',
      'A page for reviewers that says what’s real on the site and what to try first',
    ],

    features: [
      'The first screen says how many of the 159 station counters are open right now, in Perth time',
      'The numbers to call sit in a bar under the masthead',
      'The search at the top of every page knows 1,699 suburbs',
      'The station map’s time slider. Set it to 2 am on any day and see how many counters are still open',
      'Straight-line distances from every station to the nearest 24-hour counter, from the official station list and OpenStreetMap coordinates',
      'A quick exit on the family violence page. Escape, or Shift pressed three times, swaps the page for a weather site',
      'Works offline through a service worker',
    ],

    stack: [
      'Vite 6 with React 18',
      'React Router 6',
      'Tailwind CSS 3.4',
      'Heebo, self-hosted',
      'A service worker and a web app manifest',
      'Vercel hosting',
    ],

    integrations: [
      'Every service link goes to the official page for that service',
      'Station details for all 159 stations, captured from the official pages on 24 August 2026',
      'Crime statistics from the force’s own published data, retrieved on 24 August 2026',
      'Photos from Wikimedia Commons, each credited with its author and licence',
      'Nothing is collected. The search runs in the browser and sends nothing',
    ],

    performance: [
      'Every page is noindexed two ways, in a header and in the page',
      'The build fails if a colour pairing fails its contrast check',
      'Automated accessibility checks run on the concept',
      'A skip link straight to the main content',
    ],

    challenges: [
      'Making sure nobody could take it for the force’s real site. Every page carries the concept banner, and the site is kept out of search',
      'Sorting every task by how urgent it is, so the first choice is between 000, 131 444 and Crime Stoppers',
      'Showing how far some stations are from a 24-hour counter without overstating it. The distances are straight-line, and the page says the drive is longer',
      'Station hours and news are a snapshot from August 2026, and the site says so',
    ],

    improvements: [
      'Live station hours and news from the force’s own systems',
      'The force’s own photography',
      'Testing with people who use screen readers',
      'Online crime reporting, as a systems project of its own',
    ],
  },
  /* Quotr, C4's own product, rewritten on 7 Dec 2026 for the product as it is
     now: a price guide a business makes on cards. Facts come from the Quotr
     repo at b008287 (CLAUDE.md, docs/business-plan.md, lib/plans.ts,
     lib/examples.ts, lib/embed.ts, vercel.json) and from quotr.us, read that
     day. The screens and the motion were retaken from the live site the same
     day, refusing every request that wasn't a GET or a HEAD, so nothing was
     signed up for, signed in to or sent. Nothing here says Quotr has paying
     customers, and nothing mentions AI: Quotr has no AI features. */
  'quotr': {
    slug: 'quotr',
    name: 'Quotr',
    oneLiner: 'C4’s own product: a price guide a business makes on its phone and puts on its website, so customers see what their job costs before they get in touch.',
    client: 'C4 Studios (own product)',
    location: 'Perth, WA',
    /* Relaunched as a price guide on 12 Nov 2026, the day migration 0017 went
       to quotr-prod. The card builder followed on 15 Nov, the finished product
       on 29 Nov, and the flat home page on 6 Dec (Quotr repo CLAUDE.md). */
    timeline: 'First deployed 25 May 2026, relaunched as a price guide 12 Nov 2026',
    budget: '',
    role: 'Solo (concept, design, full-stack development, billing, deployment)',
    liveUrl: 'https://quotr.us',
    /* Was '2025' until 15 Oct 2026. The repo starts on 23 May 2026 and the
       first deploy is below, so nothing on file supports 2025. */
    year: '2026',
    /* GitHub deployments API, c4studios/quotr: Vercel Production, created
       2026-05-25 13:37 UTC, status success (two attempts from 13:32
       failed). The repo's initial commit is 23 May 2026. */
    firstDeployed: '2026-05-25',
    category: 'saas',
    status: 'Live',
    tags: ['Software', 'Price guide', 'Next.js', 'Supabase', 'Stripe', 'Perth'],
    /* The only entry in the Software group, so it takes the full-width card. */
    featured: true,
    budgetOrder: 0,

    /* The cover is the live first screen at 1600 x 1000, shot by
       portfolio-capture/recapture.mjs with the captures. brandColor is Quotr
       blue, BLUE in the Quotr repo's components/site/logo/outlines.ts. */
    cover: '/covers/quotr.png',
    brandColor: '#074de8',
    thumbnail: '/captures/quotr-us/desktop/01-first-screen.png',

    overview: 'Quotr is C4’s own product, and C4 runs it. It’s a price guide a business puts on its website, so a customer can see what their job costs before they get in touch. The owner makes the guide on cards, tapping each one and typing on it. A guide starts blank, with no designs or styles to pick from, and uses the business’s own colour. It can carry their own pictures, GIFs, videos and files. Each answer can have a price, and the customer sees the price build as they tap. When they send it, the business gets an email with their answers and the price they saw. Every enquiry is also kept on one page of the owner’s account, with a spreadsheet download. A guide goes on a website with one line of code, or the owner sends the link. On a C4 client’s website a guide can also use that site’s own type and colours. C4 first deployed Quotr in May 2026 as a quote calculator. It relaunched as a price guide on 12 November 2026, and the finished product went live on 29 November. Since 6 December the home page opens on a drop that falls from the logo and lands as “How much?”. Quotr costs $79 a month or $790 a year, after 30 free days.',

    /* Where Quotr is live on a client's website. CaseStudy.jsx lists each one
       under the overview, with the live page and the client's own case study.
       The Software section on /ServiceWeb shows the same, with `shot`, a frame
       from the client's own capture set. Tidy's guide went live on 6 Dec 2026
       (brain work_log 2470). */
    inUse: [
      {
        text: 'Tidy Gardens Australia has a Quotr guide under the price list on its home page, live since 6 December 2026.',
        live: 'https://tidygardens.com.au/#prices',
        liveLabel: 'See the guide on tidygardens.com.au',
        caseStudy: 'tidy-gardens-australia',
        caseStudyLabel: 'Tidy Gardens Australia’s case study',
        shot: {
          src: '/captures/tidygardens-com-au/desktop/13-guide-question.webp',
          small: '/captures/tidygardens-com-au/desktop/13-guide-question-800.webp',
          width: 1440,
          height: 900,
          alt: 'Tidy Gardens Australia’s home page, with the Quotr price guide under the price list and a job picked.',
        },
      },
    ],

    /* Captions match portfolio-capture/recapture.config.mjs. The portfolio
       card shows the cover, which is the first screen, beside the first three
       of `screenshots`, so this list starts past it. The phone frames are shot
       from the same targets, so they share the captions. */
    screenshots: [
      { url: '/captures/quotr-us/desktop/02-example.png', caption: 'The home page plays an example guide for a made-up dog groomer. Each answer carries its own price, and the price so far shows as you tap' },
      { url: '/captures/quotr-us/desktop/03-enquiry.png', caption: 'Under it, the example enquiry fills in as the guide is played, with every answer and the price the customer saw' },
      { url: '/captures/quotr-us/desktop/04-builder.png', caption: 'The builder at quotr.us/try, which anyone can open without signing up. A new guide is one blank card, and the owner taps it and types' },
      { url: '/captures/quotr-us/desktop/05-install.png', caption: 'Putting it on a website takes one line of code. A business without a website can send the link instead' },
      { url: '/captures/quotr-us/desktop/06-pricing.png', caption: 'One price for everything: $79 a month or $790 a year, with the first 30 days free and no card needed to start' },
      { url: '/captures/quotr-us/desktop/01-first-screen.png', caption: 'On the first screen a drop falls from the logo and its splash lands as “How much?”. Scrolling melts the words into the Quotr wordmark' },
    ],

    desktopScreenshots: [
      { url: '/captures/quotr-us/desktop/01-first-screen.png', caption: 'On the first screen a drop falls from the logo and its splash lands as “How much?”. Scrolling melts the words into the Quotr wordmark' },
      { url: '/captures/quotr-us/desktop/02-example.png', caption: 'The home page plays an example guide for a made-up dog groomer. Each answer carries its own price, and the price so far shows as you tap' },
      { url: '/captures/quotr-us/desktop/03-enquiry.png', caption: 'Under it, the example enquiry fills in as the guide is played, with every answer and the price the customer saw' },
      { url: '/captures/quotr-us/desktop/04-builder.png', caption: 'The builder at quotr.us/try, which anyone can open without signing up. A new guide is one blank card, and the owner taps it and types' },
      { url: '/captures/quotr-us/desktop/05-install.png', caption: 'Putting it on a website takes one line of code. A business without a website can send the link instead' },
      { url: '/captures/quotr-us/desktop/06-pricing.png', caption: 'One price for everything: $79 a month or $790 a year, with the first 30 days free and no card needed to start' },
    ],

    mobileScreenshots: [
      { url: '/captures/quotr-us/mobile/01-first-screen.png', caption: 'On the first screen a drop falls from the logo and its splash lands as “How much?”. Scrolling melts the words into the Quotr wordmark' },
      { url: '/captures/quotr-us/mobile/02-example.png', caption: 'The home page plays an example guide for a made-up dog groomer. Each answer carries its own price, and the price so far shows as you tap' },
      { url: '/captures/quotr-us/mobile/03-enquiry.png', caption: 'Under it, the example enquiry fills in as the guide is played, with every answer and the price the customer saw' },
      { url: '/captures/quotr-us/mobile/04-builder.png', caption: 'The builder at quotr.us/try, which anyone can open without signing up. A new guide is one blank card, and the owner taps it and types' },
      { url: '/captures/quotr-us/mobile/05-install.png', caption: 'Putting it on a website takes one line of code. A business without a website can send the link instead' },
      { url: '/captures/quotr-us/mobile/06-pricing.png', caption: 'One price for everything: $79 a month or $790 a year, with the first 30 days free and no card needed to start' },
    ],

    delivered: [
      'The guide a customer taps through, with one question to a card and the price so far on each',
      'The builder, where the owner taps a card and types on it. Anyone can try it at quotr.us/try without signing up',
      'Pictures, GIFs, videos and PDFs on a guide, each kept in the owner’s own storage folder',
      'Prices on answers, by the job or by the unit, and a price page that shows each line of the total',
      'A line of code or a frame to put a guide on a website, and a link that works on its own',
      'An email to the business for every enquiry, with the answers and the price the customer saw',
      'One page in the owner’s account for every enquiry, with a spreadsheet download',
      'Billing through Stripe at $79 a month or $790 a year, after 30 free days with no card',
      'A site look C4 can give a guide on a client’s website, first used for Tidy Gardens Australia',
      'The website at quotr.us, with twelve example guides to play, each saying its prices are made up',
      'The drop on the home page’s first screen, drawn in SVG',
      'A page where anyone can report that Quotr isn’t working, which emails C4',
    ],

    features: [
      'A guide starts as one blank card, with no designs or styles to pick from',
      'Four kinds of answer: pick one, pick any, a number, or typed words',
      'The price so far on every card, and Change my answers on the price page, which goes back with every answer kept',
      'The business’s own colour on its guide, held at 4.5 to 1 wherever it colours words',
      'Totals that show their cents when they have them',
      'No cap on enquiries. The only limit is ten an hour from one sender to one guide, to stop a flood',
      'On the home page, scrolling melts “How much?” into the Quotr wordmark, and scrolling back runs it in reverse',
      'With reduced motion or scripts off, the first screen shows the question as a still picture',
    ],

    stack: [
      'Next.js 16 (App Router) and React 19',
      'TypeScript',
      'Supabase in Sydney, for the database and sign-in',
      'Supabase Storage for each business’s pictures and files',
      'Stripe Checkout and the Stripe customer portal, taking cards only',
      'Resend for every email',
      'Vercel, with the server code in Sydney',
      'Cloudflare for DNS',
      'The drop drawn in SVG, with no 3D library',
    ],

    integrations: [
      'Stripe, with each webhook event checked against the subscription Stripe holds at that moment',
      'Resend, for the enquiry emails and the account emails',
      'One line of code that puts a guide in a frame on a website, or a frame written by hand',
      'A separate link for each guide, and one link for all of a business’s guides',
    ],

    performance: [
      'Every guide page sends X-Robots-Tag: noindex, so guides stay out of search results while crawlers can still read them',
      'An address with no guide behind it answers 404 before anything is sent',
      'When a card changes, the keyboard moves to what replaced it, so a screen reader announces each new card',
      'The drop’s clock runs only while something on it moves',
    ],

    challenges: [
      'Keeping every older form guide working as it always had while the card builder took over from the form builder',
      'Saving a live guide so that a failure at any step still leaves a whole guide',
      'Asking Stripe for the subscription’s current state on every event, so a late or repeated event can’t undo a newer one',
      'Making a builder that an owner who knows nothing about tech can use on a phone',
    ],

    improvements: [
      'A save that is all or nothing inside the database itself',
      'More of the flat, liquid look from the first screen across the rest of quotr.us',
    ],
  },

  /* Logo Design, the fourth arm (9 Oct 2026). Caleb asked for this entry on
     28 Oct 2026. Every fact here comes from the brain (clients row
     genesis-realty-group; work_log 926, 943 and 998) or from the files in
     Projects/Clients/Genesis Realty Group, which is never committed:
     work/ref/measurements.json measures the Canva file (measure_canva_art.py)
     and work/masters/geometry.json the redraw (build_masters.py), both in px
     on the Canva file's 2000 px design space. The pack is finals/Genesis
     Realty Group logo files and its read-me, counted and checked on 28 Oct
     2026: 92 files and the read-me, and all 12 print PDFs use only the four
     CMYK values, with no fonts or pictures inside. No testimonial has been
     approved for publishing, so there isn't one, and no person is named.
     The pictures are made by scripts/genesis-case-study.mjs. */
  'genesis-realty-group': {
    slug: 'genesis-realty-group',
    name: 'Genesis Realty Group',
    oneLiner: 'A Perth real estate agency\'s Canva logo, measured and redrawn as true vector so it prints sharp at any size, in the agency\'s own colours.',
    client: 'Genesis Realty Group, a real estate agency',
    /* The office address in the agency's own 2026 profile booklet, sent with
       its booklet enquiry on 22 Oct 2026, is in Mount Hawthorn WA. */
    location: 'Perth, WA',
    timeline: 'Six days from go-ahead to final files (19 – 25 Oct 2026)',
    budget: '',
    role: 'Solo (measurement, redraw, lettering, print files)',
    liveUrl: '',
    year: '2026',
    /* A logo isn't deployed. This is the day the final files went to the
       client (brain, clients row: the final logo files were sent on 25 Oct),
       which the case study's markup gives as datePublished. */
    firstDeployed: '2026-10-25',
    category: 'logo_design',
    /* The published package the job was sold as (brain, 22 Oct 2026: the
       logo rebuild only). /logo-design links the study from that package. */
    logoPackage: 'logo-rebuild',
    tags: ['Logo Design', 'Vector Redraw', 'Print Files', 'Real Estate', 'Perth'],
    featured: false,
    budgetOrder: 0,

    /* The stacked logo in white and light blue on the agency's navy, the
       ground the pack's read-me gives the white versions. A transparent PNG
       can't be a share card, so the card is its own file. */
    cover: '/covers/genesis-realty-group.png',
    brandColor: '#031F4F',
    backdropStyle: { backgroundColor: '#031F4F' },
    shareImage: '/covers/genesis-realty-group-share.jpg',
    thumbnail: '/captures/genesis-realty-group/versions/01-stacked-full-colour.png',
    sectionTitles: { screenshots: 'Every version', features: 'What changed' },

    overview: 'Genesis Realty Group is a real estate agency in Perth. Its logo was a Canva design the agency was happy with, and the job was to keep that logo and make it ready for print and screens in the agency\'s own colour codes. In the Canva file the lettering was live Century Gothic text, but the G and the R were pictures about 1,250 pixels across, so they go soft when the logo is printed large. C4 measured the file on its 2,000-pixel canvas and redrew the mark as true geometry, with one ring weight all the way round. GENESIS and REALTY GROUP were re-set in Century Gothic at the Canva sizes and letter spacing, then turned into outlines so nobody needs the font to use the files. At a glance it\'s the same logo. Up close, the gaps around the R are even and the white outline that sat behind it is gone. The blues now match the agency\'s codes, where the Canva pictures were a shade off. The final pack is three layouts in four colourways, 92 files in all, with print PDFs in the agency\'s CMYK values. The fourth colourway, white with the light blue R and lines, was added when the agency asked for it.',

    /* The before and after (BeforeAfter.jsx): one close-up of the mark, the
       Canva file and then the redraw, on one grey so the white outline shows.
       It puts the client's own artwork on show, so it's on only while
       `approved` is true. Caleb asked for this entry on 28 Oct 2026, and the
       client saw the same comparison in the round-one proof (21 Oct). */
    compare: {
      approved: true,
      src: '/captures/genesis-realty-group/redraw/canva.webp',
      after: '/captures/genesis-realty-group/redraw/redrawn.webp',
      w: 2000,
      h: 1250,
      tagBefore: 'Canva file',
      tagAfter: 'Redrawn',
      altBefore: 'Close-up of the Canva logo on grey. A white outline shows round the R, and the gaps between the R and the G are uneven.',
      altAfter: 'The same close-up of the redrawn logo. There is no white outline, and the gaps are even.',
      rangeLabel: 'Drag between the Canva file and the redraw',
      valueBefore: 'Canva file',
      valueAfter: 'redraw',
      captionBefore: 'Before: the Canva file, its own pictures of the G and R',
      captionAfter: 'After: the redraw, on the same grey so the white outline shows',
    },

    screenshots: [
      { url: '/captures/genesis-realty-group/versions/01-stacked-full-colour.png', caption: 'The stacked logo in full colour, on white' },
      { url: '/captures/genesis-realty-group/versions/02-horizontal-full-colour.png', caption: 'The horizontal logo in full colour, on white' },
      { url: '/captures/genesis-realty-group/versions/03-icon-full-colour.png', caption: 'The GR icon in full colour, on white' },
      { url: '/captures/genesis-realty-group/versions/04-stacked-navy.png', caption: 'The stacked logo in navy, for one-colour printing' },
      { url: '/captures/genesis-realty-group/versions/05-horizontal-navy.png', caption: 'The horizontal logo in navy, for one-colour printing' },
      { url: '/captures/genesis-realty-group/versions/06-icon-navy.png', caption: 'The GR icon in navy, for one-colour printing' },
      { url: '/captures/genesis-realty-group/versions/07-stacked-white.png', caption: 'The stacked logo in white, on the agency\'s navy' },
      { url: '/captures/genesis-realty-group/versions/08-horizontal-white.png', caption: 'The horizontal logo in white, on the agency\'s navy' },
      { url: '/captures/genesis-realty-group/versions/09-icon-white.png', caption: 'The GR icon in white, on the agency\'s navy' },
      { url: '/captures/genesis-realty-group/versions/10-stacked-white-blue.png', caption: 'The stacked logo in white and light blue, on the agency\'s navy' },
      { url: '/captures/genesis-realty-group/versions/11-horizontal-white-blue.png', caption: 'The horizontal logo in white and light blue, on the agency\'s navy' },
      { url: '/captures/genesis-realty-group/versions/12-icon-white-blue.png', caption: 'The GR icon in white and light blue, on the agency\'s navy' },
    ],

    delivered: [
      'The agency\'s Canva logo redrawn as true vector, with the lettering converted to outlines',
      'Three layouts: stacked, horizontal, and the GR mark on its own as an icon',
      'Four colourways: full colour, navy, white, and white with the light blue R and lines',
      'Every version as an SVG, a PDF for screens, a print PDF in the agency\'s CMYK values and a JPEG',
      'See-through PNGs: three sizes of each lockup, up to 4,000 pixels wide, and five of the icon, from 32 to 2,000 pixels',
      '92 files in all, with a plain-English read-me that says which file to use where',
      'A round-one proof before anything was final: three A3 sheets with the Canva file and the redraw side by side, and the changes shown up close',
    ],

    features: [
      'The ring of the G ran from 68 px thick at the top to 85 px at the lower left, measured on the Canva file\'s 2,000 px canvas. It\'s 78 px all the way round now.',
      'The gaps between the R and the G were 63 px and 36 px either side of the R\'s leg, and 46 px at the end of the crossbar. All three are 48 px now.',
      'The gap round the R was a white copy of the R sitting behind it, so it showed as a white outline on anything darker than white. It\'s a real gap now.',
      'The G\'s crossbar and the curve under it were two pieces, with a patch between them that left a step on the inside edge. They\'re one shape now.',
      'The ends of the G are squared off. The top end finishes square to the curve, where the Canva cut sat about 6° off, and the bottom ends run parallel to the R\'s leg.',
      'The Canva pictures had the G at #002055 and the R at #6ABDED. The redraw uses the agency\'s own codes, #031F4F and #77C4ED.',
      'REALTY GROUP sat 15 px right of centre, with its blue lines 51 px and 43 px away. It\'s centred now, 47 px from each line, and the lines finish level with the ends of GENESIS.',
      'The horizontal version has the same spacing under GENESIS as the stacked one.',
    ],

    stack: [
      'Python, with NumPy, SciPy and scikit-image, to measure the Canva file: circle fits for the ring and line fits for the R\'s legs',
      'Python and fontTools to draw the mark as geometry and set the lettering from the Century Gothic font files',
      'Century Gothic Bold for GENESIS and Century Gothic for REALTY GROUP, converted to outlines',
      'Node and sharp: one script builds all 92 files and the read-me from the three SVG masters',
      'PDFs written as plain vector paths, with no fonts or pictures inside',
      'Every print PDF read back after the build to check it uses only the agency\'s CMYK values',
    ],

    integrations: [],
    performance: [],
    challenges: [],
    improvements: [],
  },

  /* The other four finished, paid logo jobs (Caleb, 10 Dec 2026: "Need the
     logo designs I've been apart of to show in the portfolio logo section").
     The same four sit on the ring on /logo-design (logoJobs.js), so the two
     agree. Every fact comes from the brain (each client's records, read
     10 Dec 2026) or from the job's final pack in
     Projects/Clients, which is never committed: its read-me gives the
     versions and the colour codes, and the files were counted on 10 Dec.
     The pictures are rendered from the pack's own SVG files by
     scripts/logo-case-studies.mjs. Each says what was handed over and
     nothing more: not what an owner's original logo was made with, no
     concept work, and no testimonial (none has been approved). No person is
     named. */

  /* Next Gen also has a website job that isn't live yet, so the logo study
     keeps a slug of its own and the website can take the plain name later.
     The final files went over in October 2026 (the brain's records, and the
     pack's README says "Version 1, October 2026"). The day isn't on record,
     so there's no firstDeployed and the markup carries no date. The README
     calls NEXT GEN custom lettering, and the job was a redraw, so the copy
     says the lettering is custom without claiming it was designed here. */
  'next-gen-water-systems-logo': {
    slug: 'next-gen-water-systems-logo',
    name: 'Next Gen Water Systems',
    oneLiner: 'The logo of a whole-house water filter business, redrawn as vector, with a compact version for small spaces and an embroidery version for shirts and caps.',
    client: 'Next Gen Water Systems, a water filter business',
    location: '',
    timeline: 'Final files in October 2026',
    budget: '',
    role: 'Solo (redraw, compact and embroidery cuts, files, guide)',
    liveUrl: '',
    year: '2026',
    category: 'logo_design',
    tags: ['Logo Design', 'Vector Redraw', 'Embroidery', 'Water Filters'],
    featured: false,
    budgetOrder: 0,

    cover: '/covers/next-gen-water-systems-logo.png',
    coverAlt: 'The Next Gen Water Systems logo in white',
    brandColor: '#17191C',
    backdropStyle: { backgroundColor: '#17191C' },
    shareImage: '/covers/next-gen-water-systems-logo-share.jpg',
    thumbnail: '/captures/next-gen-water-systems-logo/versions/01-full-charcoal.png',
    sectionTitles: { screenshots: 'The three main versions in each colour', features: 'The colours the files use' },

    overview: 'Next Gen Water Systems sells a whole-house water filter system. The business already had a logo, and the job was to redraw it as vector so it stays sharp at any size. NEXT GEN is custom lettering. WATER SYSTEMS and the tagline are set in Hanken Grotesk and turned into shapes, so nobody needs the font to use the files. There are three versions. The full logo has the rule and the tagline, for signs and anywhere with room. The compact logo keeps NEXT GEN and WATER SYSTEMS for small spaces like a website header. The embroidery version is the compact layout with a heavier second line, for shirts and caps. Each one comes in charcoal, black and white. The final files went over in October 2026 as SVG, PDF and PNG, with a two-page guide.',

    screenshots: [
      { url: '/captures/next-gen-water-systems-logo/versions/01-full-charcoal.png', caption: 'The full logo in charcoal, on white' },
      { url: '/captures/next-gen-water-systems-logo/versions/02-full-black.png', caption: 'The full logo in black, on white' },
      { url: '/captures/next-gen-water-systems-logo/versions/03-full-white.png', caption: 'The full logo in white, on the brand\'s charcoal' },
      { url: '/captures/next-gen-water-systems-logo/versions/04-compact-charcoal.png', caption: 'The compact logo in charcoal, on white' },
      { url: '/captures/next-gen-water-systems-logo/versions/05-compact-black.png', caption: 'The compact logo in black, on white' },
      { url: '/captures/next-gen-water-systems-logo/versions/06-compact-white.png', caption: 'The compact logo in white, on the brand\'s charcoal' },
      { url: '/captures/next-gen-water-systems-logo/versions/07-embroidery-charcoal.png', caption: 'The embroidery version in charcoal, on white' },
      { url: '/captures/next-gen-water-systems-logo/versions/08-embroidery-black.png', caption: 'The embroidery version in black, on white' },
      { url: '/captures/next-gen-water-systems-logo/versions/09-embroidery-white.png', caption: 'The embroidery version in white, on the brand\'s charcoal' },
    ],

    delivered: [
      'The logo redrawn as vector, custom NEXT GEN lettering included',
      'WATER SYSTEMS and the tagline set in Hanken Grotesk and turned into shapes, so no font needs installing',
      'Three versions: the full logo, the compact logo, and the embroidery version for shirts and caps',
      'Each version in charcoal, black and white',
      'A two-tone full logo as well, with its second line in deep blue',
      'SVG masters for a designer or the web, and vector PDFs for printers and sign writers',
      'See-through PNGs 3,000 and 1,200 pixels wide, and 1,080-pixel squares for profile pictures',
      'A two-page guide that shows the versions and how to use them',
    ],

    features: [
      'Charcoal #17191C, RGB 23 25 28, for the main versions',
      'Deep blue #094A8A, for the second line of the two-tone full logo',
    ],

    stack: [],
    integrations: [],
    performance: [],
    challenges: [],
    improvements: [],
  },

  /* Refine Auto: the Logo Rebuild, agreed 4 Nov 2026 (brain, clients row
     refine-auto). Its read-me is dated 7 Nov 2026, the pack holds 147 files
     and the read-me, and the owners chose the dark grey R from the
     five-page round-one proof. /logo-design links the study from its
     package. */
  'refine-auto': {
    slug: 'refine-auto',
    name: 'Refine Auto',
    oneLiner: 'A mobile paint repair business\'s logo, redrawn as vector in 20 versions, from a metallic finish for screens to a simplified cut for embroidery.',
    client: 'Refine Auto, a mobile paint repair business',
    location: '',
    timeline: 'Three days from go-ahead to final files (4 – 7 Nov 2026)',
    budget: '',
    role: 'Solo (redraw, metallic finish, print files, read-me)',
    liveUrl: '',
    year: '2026',
    category: 'logo_design',
    logoPackage: 'logo-rebuild',
    tags: ['Logo Design', 'Vector Redraw', 'Print Files', 'Automotive'],
    featured: false,
    budgetOrder: 0,

    cover: '/covers/refine-auto.png',
    coverAlt: 'The Refine Auto logo in white',
    brandColor: '#00469D',
    backdropStyle: { backgroundColor: '#00469D' },
    shareImage: '/covers/refine-auto-share.jpg',
    thumbnail: '/captures/refine-auto/versions/01-full-metallic.png',
    sectionTitles: { screenshots: 'Every version we handed over', features: 'The colours the files use' },

    overview: 'Refine Auto is a mobile SMART repair business. It fixes paint damage at the customer\'s place. The business already had a logo, and C4 redrew it as vector in colours taken from the original. There are three versions. The full logo carries MOBILE SMART REPAIRS under the name, with a line either side. The simplified logo leaves the small lettering off and opens up the gaps, for embroidery and small sizes. The icon is the RA mark on its own, for profile pictures and website tabs. The full logo and the icon also have a metallic finish with smooth gradients. Every version comes in flat colour, in a flat version for dark backgrounds, and in four single colours: blue, charcoal, black and white. The owners picked the dark grey for the R from a five-page proof. The final files went over in November 2026, with a read-me that says which file to use where, down to the one for the sign writer doing the van.',

    screenshots: [
      { url: '/captures/refine-auto/versions/01-full-metallic.png', caption: 'The full logo with its metallic finish, on white' },
      { url: '/captures/refine-auto/versions/02-full-flat-colour.png', caption: 'The full logo in flat colour, on white' },
      { url: '/captures/refine-auto/versions/03-full-flat-colour-for-dark.png', caption: 'The full logo in flat colour for dark backgrounds, on the brand\'s charcoal' },
      { url: '/captures/refine-auto/versions/04-full-blue.png', caption: 'The full logo in one colour blue, on white' },
      { url: '/captures/refine-auto/versions/05-full-charcoal.png', caption: 'The full logo in one colour charcoal, on white' },
      { url: '/captures/refine-auto/versions/06-full-black.png', caption: 'The full logo in one colour black, on white' },
      { url: '/captures/refine-auto/versions/07-full-white.png', caption: 'The full logo in white, on the brand\'s charcoal' },
      { url: '/captures/refine-auto/versions/08-icon-metallic.png', caption: 'The RA icon with its metallic finish, on white' },
      { url: '/captures/refine-auto/versions/09-icon-flat-colour.png', caption: 'The RA icon in flat colour, on white' },
      { url: '/captures/refine-auto/versions/10-icon-flat-colour-for-dark.png', caption: 'The RA icon in flat colour for dark backgrounds, on the brand\'s charcoal' },
      { url: '/captures/refine-auto/versions/11-icon-blue.png', caption: 'The RA icon in one colour blue, on white' },
      { url: '/captures/refine-auto/versions/12-icon-charcoal.png', caption: 'The RA icon in one colour charcoal, on white' },
      { url: '/captures/refine-auto/versions/13-icon-black.png', caption: 'The RA icon in one colour black, on white' },
      { url: '/captures/refine-auto/versions/14-icon-white.png', caption: 'The RA icon in white, on the brand\'s charcoal' },
      { url: '/captures/refine-auto/versions/15-simplified-flat-colour.png', caption: 'The simplified logo in flat colour, on white' },
      { url: '/captures/refine-auto/versions/16-simplified-flat-colour-for-dark.png', caption: 'The simplified logo in flat colour for dark backgrounds, on the brand\'s charcoal' },
      { url: '/captures/refine-auto/versions/17-simplified-blue.png', caption: 'The simplified logo in one colour blue, on white' },
      { url: '/captures/refine-auto/versions/18-simplified-charcoal.png', caption: 'The simplified logo in one colour charcoal, on white' },
      { url: '/captures/refine-auto/versions/19-simplified-black.png', caption: 'The simplified logo in one colour black, on white' },
      { url: '/captures/refine-auto/versions/20-simplified-white.png', caption: 'The simplified logo in white, on the brand\'s charcoal' },
    ],

    delivered: [
      'The logo redrawn as vector, in colours taken from the original',
      'Three versions: the full logo, a simplified logo for embroidery and small sizes, and the RA icon',
      'A metallic finish with smooth gradients for the full logo and the icon',
      'Every version in flat colour, in flat colour for dark backgrounds, in one colour blue, charcoal or black, and in white',
      'A thin gap between the R and the A in the flat, one-colour and white versions, so both letters still read',
      'An SVG, a screen PDF, a print PDF in CMYK, see-through PNGs and a JPEG of every version',
      'Smallest sizes for the simplified logo: 90 mm wide for embroidery, 40 mm in print and 140 pixels on screen',
      '147 files in all, with a read-me that says which file to use where',
      'A five-page proof before anything was final, from which the owners picked the dark grey for the R',
    ],

    features: [
      'Blue #00469D, RGB 0 70 157, CMYK 99 76 1 0',
      'Grey #5A5E60, RGB 90 94 96, CMYK 60 48 46 36, for the R',
      'Charcoal #323637, RGB 50 54 55, CMYK 71 59 56 63',
      'Light silver #B8BBBE and light blue #01A3F5, for the versions made for dark backgrounds',
      'Black #000000, printed in black ink alone',
      'Every colour apart from black was taken from the original logo. The CMYK values are for standard coated printing (FOGRA39).',
    ],

    stack: [],
    integrations: [],
    performance: [],
    challenges: [],
    improvements: [],
  },

  /* TDazzzle Collective: the go-ahead was 21 Oct 2026 and the final files
     went over in November 2026 (the read-me: "Final artwork, November
     2026"). The pack holds 122 files and the read-me. The gift box and
     pouch files hadn't been made when it went, so they aren't claimed.
     Neither this study nor the ring on /logo-design says who drew the marks. */
  'tdazzzle-collective': {
    slug: 'tdazzzle-collective',
    name: 'TDazzzle Collective',
    oneLiner: 'TDazzzle Collective\'s logo and TDC monogram as final vector artwork, with a print plate for each finish and a 45 mm round label.',
    client: 'TDazzzle Collective',
    location: '',
    timeline: 'Go-ahead 21 Oct 2026, final files in November 2026',
    budget: '',
    role: 'Final artwork and print plates for both marks',
    liveUrl: '',
    year: '2026',
    category: 'logo_design',
    tags: ['Logo Design', 'Monogram', 'Foil Plates', 'Label'],
    featured: false,
    budgetOrder: 0,

    cover: '/covers/tdazzzle-collective.png',
    coverAlt: 'The TDazzzle Collective logo in rose gold',
    brandColor: '#1B1918',
    backdropStyle: { backgroundColor: '#1B1918' },
    shareImage: '/covers/tdazzzle-collective-share.jpg',
    thumbnail: '/captures/tdazzzle-collective/versions/01-logo-rose-gold.png',
    sectionTitles: { screenshots: 'Every version we handed over', features: 'The colours the files use' },

    overview: 'TDazzzle Collective needed its logo and a TDC monogram as final artwork for its packaging and a 45 mm round label. The word collective is set in Bellefair and turned into outlines, so no font is needed. The logo is the full lock-up, for larger jobs like the gift box and signs. The monogram is for small spaces like the label or a social media avatar. Each mark comes in rose gold, blush, nude, black and white, plus a one-colour version that prints as a single named foil colour. Foil printers generally ask for lines of at least 0.3 mm. So the print plates use a slightly heavier copy of each mark, with every edge moved out by 0.07 mm on the logo at 90 mm wide. The label comes on blush and on black, with the foil and the cut line on their own layers. The final files went over in November 2026, with a brand guide that sets the clear space and the smallest sizes.',

    screenshots: [
      { url: '/captures/tdazzzle-collective/versions/01-logo-rose-gold.png', caption: 'The logo in rose gold, on white' },
      { url: '/captures/tdazzzle-collective/versions/02-logo-blush.png', caption: 'The logo in blush, on the brand\'s black' },
      { url: '/captures/tdazzzle-collective/versions/03-logo-nude.png', caption: 'The logo in nude, on white' },
      { url: '/captures/tdazzzle-collective/versions/04-logo-black.png', caption: 'The logo in black, on white' },
      { url: '/captures/tdazzzle-collective/versions/05-logo-white.png', caption: 'The logo in white, on the brand\'s black' },
      { url: '/captures/tdazzzle-collective/versions/06-logo-one-colour.png', caption: 'The one-colour logo, as the screen preview of its single foil colour' },
      { url: '/captures/tdazzzle-collective/versions/07-monogram-rose-gold.png', caption: 'The TDC monogram in rose gold, on white' },
      { url: '/captures/tdazzzle-collective/versions/08-monogram-blush.png', caption: 'The TDC monogram in blush, on the brand\'s black' },
      { url: '/captures/tdazzzle-collective/versions/09-monogram-nude.png', caption: 'The TDC monogram in nude, on white' },
      { url: '/captures/tdazzzle-collective/versions/10-monogram-black.png', caption: 'The TDC monogram in black, on white' },
      { url: '/captures/tdazzzle-collective/versions/11-monogram-white.png', caption: 'The TDC monogram in white, on the brand\'s black' },
      { url: '/captures/tdazzzle-collective/versions/12-monogram-one-colour.png', caption: 'The one-colour monogram, as the screen preview of its single foil colour' },
    ],

    delivered: [
      'The TDazzzle Collective logo and the TDC monogram as final vector artwork',
      'Each mark in rose gold, blush, nude, black and white, and in one colour for a single ink or foil',
      'RGB files for screens and CMYK files for print, as SVG, PDF, EPS and PNG',
      'A foil plate for each mark, with plates for embossing and engraving, as PDF and EPS',
      'The 45 mm round label on blush and on black, with the foil and the cut line on their own layers',
      'A brand guide that sets the clear space and the smallest sizes',
      '122 files in all, with a read-me that says which file to use where',
    ],

    features: [
      'Rose gold #B87562, RGB 184 117 98, CMYK 22 58 56 12',
      'Blush #E4B4A7, RGB 228 180 167, CMYK 9 35 32 1',
      'Nude #BD876D, RGB 189 135 109, CMYK 22 49 54 11',
      'Black #1B1918, RGB 27 25 24, CMYK 72 68 63 84',
      'White, for the reversed files on dark backgrounds',
      'The black CMYK files of each mark use black ink alone, so fine lines can\'t fall out of register',
      'Rose gold on a screen is a flat stand-in. The real rose gold comes from the printer\'s foil.',
    ],

    stack: [],
    integrations: [],
    performance: [],
    challenges: [],
    improvements: [],
  },

  /* Black Market Games: the go-ahead was 17 Nov 2026 (brain, clients row
     black-market-games). The final files were sent on 3 Dec 2026 and an
     updated set followed on 4 Dec (the read-me says so). The pack holds 104
     files and the read-me. The colours are the read-me's own. Its
     firstDeployed is the day the final files were sent. */
  'black-market-games': {
    slug: 'black-market-games',
    name: 'Black Market Games',
    oneLiner: 'A trading card store\'s logo, redrawn as vector, with a brushed-metal finish for screens and a flat finish for print.',
    client: 'Black Market Games, a trading card and games store',
    location: '',
    timeline: '16 days from go-ahead to final files (17 Nov – 3 Dec 2026)',
    budget: '',
    role: 'Solo (redraw, two finishes, print files, read-me)',
    liveUrl: '',
    year: '2026',
    firstDeployed: '2026-12-03',
    category: 'logo_design',
    tags: ['Logo Design', 'Vector Redraw', 'Print Files', 'Trading Cards'],
    featured: false,
    budgetOrder: 0,

    cover: '/covers/black-market-games.png',
    coverAlt: 'The Black Market Games logo in brushed silver and purple',
    brandColor: '#000000',
    backdropStyle: { backgroundColor: '#000000' },
    shareImage: '/covers/black-market-games-share.jpg',
    thumbnail: '/captures/black-market-games/versions/01-full-screen.png',
    sectionTitles: { screenshots: 'Every version we handed over', features: 'The colours the files use' },

    overview: 'Black Market Games sells trading cards and tabletop games online. The owner asked for the logo the business already had to be redrawn as vector, with the irregularities taken out and the banner text centred. Every part of the redraw is its own named shape, so any piece can be edited on its own in Affinity Designer. There are three layouts. The full logo carries the TRADING CARDS • COLLECTIBLES banner. The mid-size logo leaves the banner off so it can sit smaller. The favicon is just the three cards and the gem, for profile pictures and website tabs. Each layout has a screen finish in brushed silver and purple with its shading, and a print finish in the same colours as solid areas. One-colour versions in black and in white cover packing slips and stamps, and a simple mark in thick lines covers sizes too small for the detail. The purple and the silver were measured from the owner\'s original files. The final files went over on 3 December 2026, and an updated set followed the next day.',

    screenshots: [
      { url: '/captures/black-market-games/versions/01-full-screen.png', caption: 'The full logo with its screen finish, on black' },
      { url: '/captures/black-market-games/versions/02-full-print.png', caption: 'The full logo with its print finish, on black' },
      { url: '/captures/black-market-games/versions/03-full-black.png', caption: 'The full logo in one colour black, on white' },
      { url: '/captures/black-market-games/versions/04-full-white.png', caption: 'The full logo in one colour white, on black' },
      { url: '/captures/black-market-games/versions/05-mid-size-screen.png', caption: 'The mid-size logo with its screen finish, on black' },
      { url: '/captures/black-market-games/versions/06-mid-size-print.png', caption: 'The mid-size logo with its print finish, on black' },
      { url: '/captures/black-market-games/versions/07-mid-size-black.png', caption: 'The mid-size logo in one colour black, on white' },
      { url: '/captures/black-market-games/versions/08-mid-size-white.png', caption: 'The mid-size logo in one colour white, on black' },
      { url: '/captures/black-market-games/versions/09-favicon-screen.png', caption: 'The favicon with its screen finish, on black' },
      { url: '/captures/black-market-games/versions/10-favicon-print.png', caption: 'The favicon with its print finish, on black' },
      { url: '/captures/black-market-games/versions/11-favicon-black.png', caption: 'The favicon in one colour black, on white' },
      { url: '/captures/black-market-games/versions/12-favicon-white.png', caption: 'The favicon in one colour white, on black' },
      { url: '/captures/black-market-games/versions/13-simple-mark-black.png', caption: 'The simple mark in black, on white' },
      { url: '/captures/black-market-games/versions/14-simple-mark-white.png', caption: 'The simple mark in white, on black' },
    ],

    delivered: [
      'The logo redrawn as vector, with the TRADING CARDS • COLLECTIBLES banner centred',
      'Three layouts: the full logo, a mid-size logo without the banner, and a favicon of the three cards and the gem',
      'A screen finish in brushed silver and purple, and a flat print finish, for each layout',
      'One-colour versions in black and in white, and a simple mark for the smallest sizes',
      'SVG files that open in Affinity Designer with every part as its own named shape',
      'See-through PNGs in several sizes, and website tab icons at 32, 180 and 512 pixels',
      'EPS and vector PDF files in CMYK for signs, printing and packaging',
      '104 files in all, with a read-me that says which file to use where',
      'Proofs before anything was final, with the versions approved on 2 December 2026',
    ],

    features: [
      'Purple #810AF4, RGB 129 10 244, CMYK 88 98 0 0',
      'Silver #C1BDBA, RGB 193 189 186, CMYK 16 15 15 5',
      'The gem in four purples, from #A42DFA at its lightest to #3800A4 at its darkest',
      'Card faces #161616, and black #000000 printed in black ink alone',
      'The purple and the silver were measured from the owner\'s original files. The CMYK values are for standard coated printing (US SWOP).',
      'The purple is brighter on screen than printing inks can go, so the read-me suggests matching a Pantone ink for signs and shirts.',
    ],

    stack: [],
    integrations: [],
    performance: [],
    challenges: [],
    improvements: [],
  },

  /* C4Site's website (Caleb, 30 Oct 2026: "and the c4 site website"). C4Site
     is the sister business, and its HQ is the source of truth for its offers,
     prices and team, so none of them is stated here: this describes the
     website C4 built. Facts come from the c4site-website repo (README,
     DESIGN.md, PRODUCT.md, docs/PRE-LAUNCH-REPORT.md), the brain's work_log
     (443, 614, 628, 643) and the live site, read on 30 Oct 2026. No person
     is named, and the About page (it shows the co-founder) isn't shown.
     Retaken 5 Dec 2026 from the live site, which runs release fd5eb4a, put
     live that evening. The new sentences come from that release, read
     through git, and from the live pages. Sentences that were still true
     were left as they were.
     Checked against the live site again on 10 Dec 2026, sentence by
     sentence, and every one still holds: the tools hub says 19 guides and
     links 19, How industries use AI covers 12 industries, It sounded right
     asked three models fourteen questions, there's a training page for each
     of the six tools, the templates come as Word or Markdown, the enhancer
     names Claude Sonnet 5.5, and Turnstile guards both forms and the
     enhancer. This entry names nobody.
     Featured since 10 Dec 2026 (Caleb: "C4site needs to go up in the
     portfolio and web design page as well"), which puts it in the shop
     window at the top of /Portfolio. */
  'c4site': {
    slug: 'c4site',
    name: 'C4Site',
    oneLiner: 'A website for C4Site, our sister business teaching Perth schools and workplaces to use AI, set on a green chalkboard with real sheets of paper pinned to it.',
    client: 'C4Site, our sister business, which runs AI training',
    location: 'Perth, WA',
    timeline: 'First preview 30 Sep 2026, live on its domain 9 Oct 2026',
    budget: '',
    role: 'Solo (design, development, forms, deployment)',
    liveUrl: 'https://c4site.com.au',
    year: '2026',
    /* No Vercel or GitHub deployment record: the site is a Cloudflare Worker
       on C4Site's own account, which this repo's credentials don't reach.
       The date is the brain's record of the first deploy, work_log 443: the
       Worker "website" went up as a preview on 2026-09-30 at 09:19 UTC. It
       went live on c4site.com.au at 19:41 UTC on 8 Oct, 9 Oct in Perth
       (work_log 643). */
    firstDeployed: '2026-09-30',
    category: 'web_design',
    tags: ['Website', 'Training', 'Astro', 'Cloudflare Workers', 'Perth'],
    featured: true,
    budgetOrder: 0,

    cover: null,
    brandColor: '#16352C',
    thumbnail: '/captures/c4site-com-au/desktop/01-home.png',

    overview: 'C4Site is our sister business. It teaches Perth schools and workplaces to use AI tools on their real work, and C4 designed and built its website. The pages move between white paper, which carries the detail, and a green chalkboard for the statements and the rules. Real documents sit on the board as sheets of paper held by green magnets. The home page opens on a chalk word-search film. On the schools page, three picture cards are pinned up beside the answer a machine gave in a test run, chalked on the board with the wrong word struck through in red. The sheets a team takes home sit in a glass folder that opens and fans them out, and each pack on the packs page opens to two of its real pages in place. Colour is kept for meaning: yellow marks a claim that was checked and held, and red marks one that failed. Since launch the site has gained 19 guides to the AI built into the software a team already uses, and a prompt enhancer that rewrites a prompt and gives the reason for each change. On the enhancer, yellow also marks the buttons and the blanks to fill in. Two pages, Where your data goes and What the rules say, list every source with the date it was checked. The site is static pages served by a Cloudflare Worker on C4Site’s own account, and the Worker runs the forms and the prompt enhancer. It went live on c4site.com.au on 9 October 2026.',

    screenshots: [
      { url: '/captures/c4site-com-au/desktop/01-home.png', caption: 'The home page’s chalk word-search film ends on C4Site’s logo and a dictionary entry for the name, above the heading and the two actions' },
      { url: '/captures/c4site-com-au/desktop/02-schools.png', caption: 'The schools page pins three picture cards to the board, with the machine’s wrong answer chalked beside them' },
      { url: '/captures/c4site-com-au/desktop/03-rules.png', caption: 'The schools page sets out the rules C4Site follows in a chalk frame on the board' },
      { url: '/captures/c4site-com-au/desktop/04-library.png', caption: 'The library’s activities sit on paper held to the board by a magnet' },
      { url: '/captures/c4site-com-au/desktop/05-folder.png', caption: 'The sheets a team takes home sit in a glass folder, and each one is listed beside it' },
      { url: '/captures/c4site-com-au/desktop/06-folder-open.png', caption: 'The glass folder opens and fans out the three sheets a team takes home' },
      { url: '/captures/c4site-com-au/desktop/07-packs.png', caption: 'The free packs page shows the first pack and its cover in its first screen' },
      { url: '/captures/c4site-com-au/desktop/08-look-inside.png', caption: 'Look inside opens two real pages of a pack in place' },
      { url: '/captures/c4site-com-au/desktop/09-tools-hub.png', caption: 'AI in your tools opens on a search for the guides and a diagram that joins the AI assistants to the tools a team already uses' },
      { url: '/captures/c4site-com-au/desktop/10-guide.png', caption: 'The Microsoft 365 guide opens on a diagram of which assistants can read it and which can make changes' },
      { url: '/captures/c4site-com-au/desktop/11-guide-connect.png', caption: 'Further down the guide, Connect another AI has a tab for each assistant, with what it can see and do' },
      { url: '/captures/c4site-com-au/desktop/12-enhancer.png', caption: 'The prompt enhancer opens on an empty box, with a puppy and the heading above it' },
      { url: '/captures/c4site-com-au/desktop/13-prompt-guide.png', caption: 'Further down, the prompt engineering guide sets out one job the way each maker’s guide suggests, with a button to rewrite a prompt for that assistant' },
      { url: '/captures/c4site-com-au/desktop/14-industries.png', caption: 'How industries use AI deals out one documented case at a time, with a chip for each of the 12 industries' },
      { url: '/captures/c4site-com-au/desktop/15-data.png', caption: 'Where your data goes gives the short answer first, then a table of which plans train on what you type' },
      { url: '/captures/c4site-com-au/desktop/16-rules-say.png', caption: 'What the rules say lets a reader pick what matters to them, and lists each document under its date' },
      { url: '/captures/c4site-com-au/desktop/17-sounded-right.png', caption: 'It sounded right puts each question’s source first, then marks every model’s answer Right or Wrong' },
      { url: '/captures/c4site-com-au/desktop/18-templates.png', caption: 'The templates page pins the one-page AI policy to the paper as a sheet, beside the steps for filling it in' },
      { url: '/captures/c4site-com-au/desktop/19-agent.png', caption: 'The library joins an agent to six apps, and a reader picks one of three jobs and watches it work' },
      { url: '/captures/c4site-com-au/desktop/20-chart.png', caption: 'A tool training page charts the monthly users Google has published for the Gemini app' },
    ],

    desktopScreenshots: [
      { url: '/captures/c4site-com-au/desktop/01-home.png', caption: 'The home page’s chalk word-search film ends on C4Site’s logo and a dictionary entry for the name, above the heading and the two actions' },
      { url: '/captures/c4site-com-au/desktop/02-schools.png', caption: 'The schools page pins three picture cards to the board, with the machine’s wrong answer chalked beside them' },
      { url: '/captures/c4site-com-au/desktop/03-rules.png', caption: 'The schools page sets out the rules C4Site follows in a chalk frame on the board' },
      { url: '/captures/c4site-com-au/desktop/04-library.png', caption: 'The library’s activities sit on paper held to the board by a magnet' },
      { url: '/captures/c4site-com-au/desktop/05-folder.png', caption: 'The sheets a team takes home sit in a glass folder, and each one is listed beside it' },
      { url: '/captures/c4site-com-au/desktop/06-folder-open.png', caption: 'The glass folder opens and fans out the three sheets a team takes home' },
      { url: '/captures/c4site-com-au/desktop/07-packs.png', caption: 'The free packs page shows the first pack and its cover in its first screen' },
      { url: '/captures/c4site-com-au/desktop/08-look-inside.png', caption: 'Look inside opens two real pages of a pack in place' },
      { url: '/captures/c4site-com-au/desktop/09-tools-hub.png', caption: 'AI in your tools opens on a search for the guides and a diagram that joins the AI assistants to the tools a team already uses' },
      { url: '/captures/c4site-com-au/desktop/10-guide.png', caption: 'The Microsoft 365 guide opens on a diagram of which assistants can read it and which can make changes' },
      { url: '/captures/c4site-com-au/desktop/11-guide-connect.png', caption: 'Further down the guide, Connect another AI has a tab for each assistant, with what it can see and do' },
      { url: '/captures/c4site-com-au/desktop/12-enhancer.png', caption: 'The prompt enhancer opens on an empty box, with a puppy and the heading above it' },
      { url: '/captures/c4site-com-au/desktop/13-prompt-guide.png', caption: 'Further down, the prompt engineering guide sets out one job the way each maker’s guide suggests, with a button to rewrite a prompt for that assistant' },
      { url: '/captures/c4site-com-au/desktop/14-industries.png', caption: 'How industries use AI deals out one documented case at a time, with a chip for each of the 12 industries' },
      { url: '/captures/c4site-com-au/desktop/15-data.png', caption: 'Where your data goes gives the short answer first, then a table of which plans train on what you type' },
      { url: '/captures/c4site-com-au/desktop/16-rules-say.png', caption: 'What the rules say lets a reader pick what matters to them, and lists each document under its date' },
      { url: '/captures/c4site-com-au/desktop/17-sounded-right.png', caption: 'It sounded right puts each question’s source first, then marks every model’s answer Right or Wrong' },
      { url: '/captures/c4site-com-au/desktop/18-templates.png', caption: 'The templates page pins the one-page AI policy to the paper as a sheet, beside the steps for filling it in' },
      { url: '/captures/c4site-com-au/desktop/19-agent.png', caption: 'The library joins an agent to six apps, and a reader picks one of three jobs and watches it work' },
      { url: '/captures/c4site-com-au/desktop/20-chart.png', caption: 'A tool training page charts the monthly users Google has published for the Gemini app' },
    ],

    mobileScreenshots: [
      { url: '/captures/c4site-com-au/mobile/01-home.png', caption: 'The home page’s chalk word-search film ends on C4Site’s logo and a dictionary entry for the name, above the heading and the two actions' },
      { url: '/captures/c4site-com-au/mobile/02-schools.png', caption: 'The schools page pins three picture cards to the board, with the machine’s wrong answer chalked beside them' },
      { url: '/captures/c4site-com-au/mobile/04-library.png', caption: 'The library’s activities sit on paper held to the board by a magnet' },
      { url: '/captures/c4site-com-au/mobile/06-folder-open.png', caption: 'The glass folder opens and fans out the three sheets a team takes home' },
      { url: '/captures/c4site-com-au/mobile/07-packs.png', caption: 'The free packs page shows the first pack and its cover in its first screen' },
      { url: '/captures/c4site-com-au/mobile/09-tools-hub.png', caption: 'AI in your tools opens on a search for the guides and a diagram that joins the AI assistants to the tools a team already uses' },
      { url: '/captures/c4site-com-au/mobile/10-guide.png', caption: 'The Microsoft 365 guide opens on a diagram of which assistants can read it and which can make changes' },
      { url: '/captures/c4site-com-au/mobile/12-enhancer.png', caption: 'The prompt enhancer opens on an empty box, with a puppy and the heading above it' },
      { url: '/captures/c4site-com-au/mobile/15-data.png', caption: 'Where your data goes gives the short answer first, then a table of which plans train on what you type' },
      { url: '/captures/c4site-com-au/mobile/17-sounded-right.png', caption: 'It sounded right puts each question’s source first, then marks every model’s answer Right or Wrong' },
    ],

    delivered: [
      'The website, designed and built: white paper chapters and a green chalkboard, with real sheets pinned to the board',
      'The chalk word-search film on the home page',
      'A page for each kind of team the training is for',
      'A library of articles and activities, and the free packs page',
      'AI in your tools, with 19 guides to the AI built into the software a team already uses and what else can connect to it',
      'The prompt enhancer, which rewrites a prompt through Claude Sonnet 5.5, and the prompt engineering guide under it',
      'Where your data goes and What the rules say, each with every source listed and the date it was checked',
      'How industries use AI, a deck of documented cases from 12 industries',
      'It sounded right, where three models answer 14 questions and each answer is marked against its source',
      'Templates a team can download in Word or Markdown, starting with a one-page AI policy',
      'A page for each of six AI tools: Claude, ChatGPT, Copilot, Gemini, Canva and ElevenLabs',
      'A glass folder for the take-home sheets, and Look inside for every pack',
      'An enquiry form and a packs form behind Cloudflare Turnstile, with the records kept in Cloudflare D1',
      'A record of consent kept with every pack download, in the words the visitor saw',
      'Build checks that stop a release if a placeholder is left in, or if wording the business has ruled out comes back',
      'The move from c4studios.com.au, with a permanent redirect from every old address',
    ],

    features: [
      'Two actions, named the same way on every page, with the first one always in reach',
      'Sheets of paper held to the board by green magnets, lit from the top left and turned a little',
      'A chalk word-search film on the home page, with a pause control',
      'Three picture cards pinned in the schools hero, with the machine’s answer chalked beside them',
      'A glass folder that leans under the pointer and opens to fan the sheets out, each one opening full size',
      'Look inside: two real pages of each pack, opened in place',
      'A diagram at the top of every tool guide showing which assistants can read the tool and which can make changes',
      'A deck on How industries use AI that deals out one case at a time, with a chip for each industry',
      'Yellow for a claim that was checked and held, and red only for one that failed. The prompt enhancer also uses yellow for its buttons and its blanks',
      'Scroll reveals at the same strength as c4studios.com.au, with chalk marks drawing on as each block lands',
    ],

    stack: [
      'Astro 7, built to static HTML',
      'A Cloudflare Worker that serves the pages and runs the forms',
      'Cloudflare D1 for enquiries and pack downloads',
      'Cloudflare Turnstile on the forms and on the prompt enhancer',
      'The Workers AI binding and Cloudflare AI Gateway, for the prompt enhancer',
      'Bricolage Grotesque, self-hosted',
      'GSAP only for the film and one interactive lesson',
      'Vitest, running the Worker’s tests in the Workers runtime against a local D1',
      'GitHub Actions running the type checks, the build, the build checks and the tests on every push',
    ],

    integrations: [
      'Cloudflare Turnstile, checked on the server for success, action and hostname, and failing closed',
      'Cloudflare D1, reached only through the Worker, with no public database API',
      'A limit of five posts a minute per IP address on each form',
      'A limit of six rewrites a minute per IP address on the prompt enhancer, kept apart from the forms’ limit',
      'Claude Sonnet 5.5 behind the prompt enhancer, with the prompt and the rewrite never logged',
      'A health check that passes only when the forms can do their whole job',
    ],

    performance: [
      'Lighthouse mobile on the final design before launch (8 Oct 2026, seven pages): performance 98 to 100, largest paint 1.4 to 2.2 s, no layout shift',
      'A content security policy that allows no inline script or style, enforced by a build check',
      'One self-canonical address per page, and a robots file that never blocks a crawler, both checked at build',
      'Security headers on every page, HSTS included',
    ],

    challenges: [
      'Moving a business’s pages off c4studios.com.au to its own domain without breaking the old addresses',
      'Keeping a training site simple to use, with two actions named the same way everywhere',
      'Saying only what can be checked: build checks stop a release that still holds a placeholder or wording the business has ruled out',
    ],

    improvements: [],
  },

  /* ZaZa Silks (Caleb, 30 Oct 2026: "can we get the zaza silks site up on the
     web design page and portfolio entry"). Launched on zazasilks.site on
     30 Oct 2026 (brain work_log 1023). Facts come from the brain's clients
     row zazasilks and its work_log (108, 254, 610, 669, 901, 903, 909, 917,
     920, 922, 923, 1022, 1023), the site repo's PRODUCT.md and code, and the
     live store, read on 30 Oct 2026. The photos and film are the brand's own,
     so the gallery carries a credit line. The owner isn't named, and there's
     no testimonial: none has been approved. */
  'zaza-silks': {
    slug: 'zaza-silks',
    name: 'ZaZa Silks',
    oneLiner: 'An online store for a Perth bonnet brand, dressed in its own photos and film, where every bonnet turns over on a lit switch to show its other side.',
    client: 'ZaZa Silks, a hair bonnet brand',
    location: 'Perth, WA',
    timeline: 'First demo 17 Sep 2026, launched 30 Oct 2026',
    budget: '',
    role: 'Solo (design, development, payments, order emails, deployment)',
    liveUrl: 'https://zazasilks.site',
    year: '2026',
    /* Vercel project zazasilks, oldest deployment
       dpl_FZ6cSEhDjEb6GgRcBcCQXfavtjAV, 2026-09-17 14:35 UTC: the first
       demo, on zazasilks.vercel.app. The store went live on zazasilks.site on
       30 Oct 2026. */
    firstDeployed: '2026-09-17',
    category: 'ecommerce',
    tags: ['E-Commerce', 'Hair & Beauty', 'Stripe', 'Supabase', 'Next.js', 'Perth'],
    featured: true,
    budgetOrder: 0,

    cover: null,
    brandColor: '#462E2C',
    thumbnail: '/captures/zazasilks-site/desktop/01-hero.png',
    photoCredit: 'The photos and the film in these screenshots are ZaZa Silks\' own.',

    overview: 'ZaZa Silks is a Perth brand of hair bonnets, sold online, and C4 built its store. There are three bonnets. Each one is reversible, with a print on one side and a solid colour on the other. The site is dressed in the brand’s own shoot, and its film fills the first screen, with ZAZA across it in the colour of whichever bonnet is on screen. Each bonnet gets a screen to itself, and a lit Print and Solid switch turns its photo over. The words are the brand’s own, from the product facts to the care and returns lines. Checkout is Stripe’s hosted page, on the owner’s own Stripe account, so card details never touch the site and payouts go to the business. Orders and stock live in a Supabase database in Sydney. Every order is checked to the cent against the shelf price, and a job matches Stripe’s payments to saved orders every 15 minutes. The order emails match the store, set out like a hotel’s turndown card. Shipping is free Australia-wide. The store went live on its own domain on 30 October 2026.',

    screenshots: [
      { url: '/captures/zazasilks-site/desktop/01-hero.png', caption: 'The home page opens on ZaZa’s own film, with ZAZA across it in the colour of whichever bonnet is on screen' },
      { url: '/captures/zazasilks-site/desktop/02-bonnets.png', caption: 'Three bonnets, two sides each, with a swatch card of all six sides beside the heading' },
      { url: '/captures/zazasilks-site/desktop/03-cherry-on-top.png', caption: 'One bonnet to a screen. A lit Print and Solid switch turns the photo over' },
      { url: '/captures/zazasilks-site/desktop/04-turned.png', caption: 'The switch on Solid: Cherry on top turned over to its wine red side' },
      { url: '/captures/zazasilks-site/desktop/05-crew.png', caption: 'The crew photo, with a tag on every bonnet that goes straight to it' },
      { url: '/captures/zazasilks-site/desktop/06-question.png', caption: 'Do I need a bonnet? The brand’s own answer, row by row' },
      { url: '/captures/zazasilks-site/desktop/07-wake-up.png', caption: 'The brand’s line, “wake up. Slay. Repeat.”, in the handwriting from its cards' },
      { url: '/captures/zazasilks-site/desktop/08-wear-it.png', caption: 'For sleeping, lounging or out and about, with a photo for each' },
      { url: '/captures/zazasilks-site/desktop/09-fine-print.png', caption: 'The fine print, in big letters, set as woven labels' },
      { url: '/captures/zazasilks-site/desktop/10-shop.png', caption: 'The shop: all three bonnets, each with its own switch' },
      { url: '/captures/zazasilks-site/desktop/11-up-close.png', caption: 'Up close: a gallery of the bonnet’s photos, with the facts folded under Description' },
      { url: '/captures/zazasilks-site/desktop/12-bag.png', caption: 'The bag, with one bonnet in it. Shipping is free, and checkout goes to Stripe’s own page' },
    ],

    desktopScreenshots: [
      { url: '/captures/zazasilks-site/desktop/01-hero.png', caption: 'The home page opens on ZaZa’s own film, with ZAZA across it in the colour of whichever bonnet is on screen' },
      { url: '/captures/zazasilks-site/desktop/02-bonnets.png', caption: 'Three bonnets, two sides each, with a swatch card of all six sides beside the heading' },
      { url: '/captures/zazasilks-site/desktop/03-cherry-on-top.png', caption: 'One bonnet to a screen. A lit Print and Solid switch turns the photo over' },
      { url: '/captures/zazasilks-site/desktop/04-turned.png', caption: 'The switch on Solid: Cherry on top turned over to its wine red side' },
      { url: '/captures/zazasilks-site/desktop/05-crew.png', caption: 'The crew photo, with a tag on every bonnet that goes straight to it' },
      { url: '/captures/zazasilks-site/desktop/06-question.png', caption: 'Do I need a bonnet? The brand’s own answer, row by row' },
      { url: '/captures/zazasilks-site/desktop/07-wake-up.png', caption: 'The brand’s line, “wake up. Slay. Repeat.”, in the handwriting from its cards' },
      { url: '/captures/zazasilks-site/desktop/08-wear-it.png', caption: 'For sleeping, lounging or out and about, with a photo for each' },
      { url: '/captures/zazasilks-site/desktop/09-fine-print.png', caption: 'The fine print, in big letters, set as woven labels' },
      { url: '/captures/zazasilks-site/desktop/10-shop.png', caption: 'The shop: all three bonnets, each with its own switch' },
      { url: '/captures/zazasilks-site/desktop/11-up-close.png', caption: 'Up close: a gallery of the bonnet’s photos, with the facts folded under Description' },
      { url: '/captures/zazasilks-site/desktop/12-bag.png', caption: 'The bag, with one bonnet in it. Shipping is free, and checkout goes to Stripe’s own page' },
    ],

    mobileScreenshots: [
      { url: '/captures/zazasilks-site/mobile/01-hero.png', caption: 'On a phone the film gets its own tall cut, with ZAZA at the foot of the screen' },
      { url: '/captures/zazasilks-site/mobile/02-bonnets.png', caption: 'Three bonnets, two sides each, and the swatch card under the heading' },
      { url: '/captures/zazasilks-site/mobile/03-cherry-on-top.png', caption: 'One bonnet to a screen, with the Print and Solid switch under its name' },
      { url: '/captures/zazasilks-site/mobile/05-crew.png', caption: 'The crew photo, with a tag on every bonnet' },
      { url: '/captures/zazasilks-site/mobile/11-up-close.png', caption: 'Up close on a phone: the photos, then the name and the switch' },
      { url: '/captures/zazasilks-site/mobile/12-bag.png', caption: 'The bag on a phone. Shipping is free, and checkout goes to Stripe’s own page' },
    ],

    delivered: [
      'The store: a home page, a shop page, a page for each bonnet, the bag, and pages for shipping, returns and care, and privacy',
      'Checkout on Stripe’s hosted page, on the owner’s own Stripe account',
      'Orders and stock in a Supabase database in Sydney, with stock taken as each order is saved',
      'Order emails for the customer, the owner and C4, set out like a hotel’s turndown card in the store’s own look',
      'A job every 15 minutes that matches Stripe’s payments to saved orders',
      'Free shipping Australia-wide, shown on the site and at Stripe’s checkout',
      'A privacy page written from what the site actually does, approved by the owner',
      'Product data for Google on each bonnet’s page, with live stock',
      'Link previews for the store and for each bonnet',
    ],

    features: [
      'The brand’s own film on the first screen, with ZAZA across it in the colour of the bonnet on screen, changing on every cut',
      'A lit Print and Solid switch on every bonnet that turns its photo over',
      'Print side first, everywhere a bonnet appears',
      'A swatch card of all six sides beside the range',
      'Each bonnet’s photo flicks through a burst of frames as it scrolls into place',
      'A crew photo with a tag on every bonnet, each one linking to it',
      'Live satin under every page, drawn in WebGL once the page is idle and lit low so the type keeps its contrast',
      'Up close pages with a photo gallery, and the facts folded under Description',
      'A bonnet that sells out is marked in the bag, and checkout waits until it’s taken out',
      'Names in Prata and controls in Oswald, the two faces of the brand’s logo, with Sofia Sans for reading',
      'When a phone won’t autoplay the film, the first tap starts it',
    ],

    stack: [
      'Next.js 16 (App Router)',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4 and shadcn/ui',
      'Stripe Checkout and the Stripe Node SDK',
      'Supabase (Postgres) in Sydney',
      'Resend for the order emails',
      'GSAP only in the C4 footer credit',
      'Vercel hosting, with the server functions pinned to Sydney',
    ],

    integrations: [
      'Stripe Checkout, created on the server from the store’s own catalogue prices',
      'A signed Stripe webhook that saves each order and takes its stock in one database function, and has Stripe retry if anything fails',
      'Refunds and disputes recorded against the order',
      'Supabase with row level security on every table, written to only through server-side functions',
      'Resend, sending from the store’s own domain',
      'A health check that covers the whole path an order takes',
      'Vercel Web Analytics',
      'C4 Studios footer credit',
    ],

    performance: [
      'Lighthouse mobile on the live home page, 30 Oct 2026: 87 performance, 100 accessibility, 100 best practices, largest paint 3.3 s, no layout shift',
      'axe found no accessibility violations on eight pages at 375 and 1280 px in the launch rehearsal',
      'Security headers on every response, HSTS and a frame ban included',
      '13 store tests, run against the database migration with Stripe-signed events',
      'A real order on a real card before launch, then a refund, with the total matched to the shelf price to the cent',
    ],

    challenges: [
      'Making sure payments and orders can’t drift apart: Stripe retries until each order is saved, and a job checks payments against orders every 15 minutes',
      'Keeping tax out of the code: prices are entered as the shelf price, and nothing is added on top',
      'Making the brand’s photos do more than sit on the page: bursts of frames flick by as each bonnet arrives, and the crew photo works as a shop window',
      'A store the owner never has to log into. C4 runs it, and the owner packs and posts each order',
      'Launching without reviews. None have been collected yet, so the store shows none',
    ],

    improvements: [
      'A journal section for the monthly articles',
      'Tracking emails when an order is posted',
      'Reviews, word for word and with each reviewer’s permission, once customers send them',
    ],
  },
};

/* A hidden entry (taken down for rework) is treated as if it did not exist. */
export function getCaseStudy(slug) {
  const study = CASE_STUDIES[slug];
  return study && !study.hidden ? study : null;
}

/* Build chronology, oldest → newest — the single source of truth for portfolio
   ordering. Every entry's `year` is 2026, so date sorts can't separate them;
   this does. Client sites first in the order they were built, then apps/SaaS,
   then the self-initiated concepts (which came after the client work). Work
   finished after the concepts is added at the end, in the order it was
   finished. The list also sets the social posting order
   (Downloads/C4-social-assets/SCHEDULE.md). */
export const BUILD_ORDER = [
  'transform-fremantle', 'jurassic-pt', 'gocc', 'transform-hakea', 'rocksstream',
  'groverz-tax', 'sharp-bricklaying', 'hvn-gym', 'ds-racing-karts',
  'tidy-gardens-australia', 'evidence-advisory', 'brady-electrical', 'aqua-safe-plumbing',
  'cia-solutions', 'as-he-leads',
  // apps
  'people-power',
  // concepts (self-initiated, built after the client work); the WA Police
  // concept's first deploy was 24 Aug 2026, and Neu's was 9 Oct 2026, 19
  // minutes before S1XTEEN's. Both were added here on 4 Dec 2026.
  'wooster-core', 'barrys-drink', 'jk-plumbing-solutions', 'iopa',
  'sgr-prestige', 'eurochem', 'cmc-lawns', 'wa-police-force', 'neu-drink', 's1xteen',
  'quotr',
  // C4Site's website, live on c4site.com.au 9 Oct 2026
  'c4site',
  // logo design (the fourth arm from 9 Oct 2026); Genesis's files went out 25 Oct 2026
  'genesis-realty-group',
  // ZaZa Silks' store, launched on zazasilks.site 30 Oct 2026
  'zaza-silks',
  // the other four logo jobs, added 10 Dec 2026 in the order their final
  // files went over: Next Gen in October, Refine Auto and TDazzzle in
  // November, Black Market Games on 3 Dec. Next Gen's went over before
  // Genesis's but joins the line here, so the posting order already set
  // doesn't move.
  'next-gen-water-systems-logo', 'refine-auto', 'tdazzzle-collective', 'black-market-games',
];

/* The concepts /Portfolio shows first, as featured cards and in this order,
   then the rest (Caleb, 31 Oct 2026: "wooster, barry, sixteen and iopa are
   probs the best so display them primarily, then the rest"). Kept apart from
   BUILD_ORDER, which is the build chronology and the posting order.
   ConceptCarousel on /ServiceWeb leads with the same four, read from here. */
export const CONCEPT_LEAD = ['wooster-core', 'barrys-drink', 's1xteen', 'iopa'];

/* Lower `seq` = built earlier. Unknown slugs sort to the end (treated newest). */
function buildSeq(slug) {
  const i = BUILD_ORDER.indexOf(slug);
  return i === -1 ? BUILD_ORDER.length : i;
}

export function getAllCaseStudies() {
  return Object.values(CASE_STUDIES)
    .filter((s) => !s.hidden)
    .map((s) => ({ ...s, seq: buildSeq(s.slug) }));
}