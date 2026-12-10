/**
 * Suburb — SEO in Joondalup.
 * Local grounding: "near me" residential search behaviour, the health
 * precinct competition, multi-suburb corridor strategy.
 *
 * 16 Oct 2026: added the local proof that exists (SEO audit M1): CIA
 * Solutions in Joondalup and Brady Electrical in Neerabup, both real case
 * studies. Every fact in the two cards is from
 * src/components/portfolio/caseStudyData.jsx. Don't add a traffic, ranking
 * or enquiry figure for either; none is on file.
 */
export default {
  hero: {
    label: 'SEO — Joondalup',
    title: ['SEO in Joondalup'],
    intro: [
      'Joondalup is “near me” country: a residential corridor where households search for services — physio, dentist, electrician, swim school — and pick from the map pack. Winning here is less about beating the whole of Perth and more about being the obvious answer across the dozen suburbs you actually serve. C4 Studios builds exactly that, from $400 one-off to $500-a-month growth plans.',
    ],
  },
  sections: [
    {
      kind: 'list',
      label: 'The local game',
      heading: 'What decides who wins a “near me” search?',
      items: [
        { title: 'Proximity', text: 'Where the searcher stands matters — which is why corridor businesses need presence across their suburbs, not just their street address.' },
        { title: 'Profile completeness', text: 'Categories, services, photos, hours — Google fills the pack with profiles that answer everything first.' },
        { title: 'Review velocity', text: 'Steady recent reviews beat a big stale total. The practice collecting weekly outranks the one that stopped in 2024.' },
        { title: 'Matching pages', text: 'A website page that names the service and the area confirms what the profile claims. Most local competitors skip this — which is the opening.' },
      ],
    },
    {
      kind: 'prose',
      label: 'The corridor strategy',
      heading: 'How do you rank across the northern suburbs, not just Joondalup?',
      body: [
        'With genuine service-area structure: pages for the suburbs you truly serve, each saying something real about that work — not a find-and-replace template Google learned to ignore years ago. Paired with a tuned profile and steady reviews, a corridor business can be the map-pack answer from Edgewater to Iluka within a couple of seasons.',
        'The health precinct deserves its own word: competition around the campus is the corridor’s sharpest, and for registered practitioners the advertising rules constrain the usual tricks. That’s actually good news — compliant, useful content is the strategy AHPRA leaves open, and it happens to be the one Google rewards anyway.',
      ],
    },
    {
      kind: 'proof',
      label: 'Local work',
      heading: 'Search work on two sites in Joondalup and Neerabup',
      cases: [
        { name: 'CIA Solutions', tag: 'Joondalup', summary: 'Its old site and its sister firm’s were chasing the same searches. We rebuilt it and sent the old service pages to the sister firm’s matching pages with permanent redirects, so the search history CIA had built up now points at the firm that does that work.', href: '/CaseStudy/cia-solutions' },
        { name: 'Brady Electrical', tag: 'Neerabup', summary: 'The new site replaced an old WordPress one on the same domain, so the old addresses were mapped to permanent redirects before the switch. It carries Electrician and FAQ structured data, and the map on its home page shows each suburb the business covers.', href: '/CaseStudy/brady-electrical' },
      ],
    },
    {
      kind: 'prose',
      label: 'Pricing',
      heading: 'What does SEO cost up here?',
      body: [
        'The same published ladder as everywhere: $400 tune-up, $800 foundation, then monthly work from $249 on a three-month minimum. Most Joondalup businesses start with the foundation plus profile overhaul; the monthly tier earns its place once the audit shows which corridor suburbs are winnable and worth it. If the website is the weak link, business sites start at $1,500 with the SEO floor built in.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How long until a Joondalup business ranks?',
      a: 'Map-pack movement: often six to twelve weeks once the profile and reviews are working. Corridor-wide coverage: a couple of seasons of consistent work. Residential service terms here are honest fights — competitive but rarely agency-saturated like the CBD.',
    },
    {
      q: 'Can we rank in suburbs where we have no address?',
      a: 'In organic results, yes — service-area pages with real content do exactly that. The map pack leans toward physical proximity, so coverage there comes from your profile’s defined service area and review strength. The combination is the realistic play, and it works.',
    },
    {
      q: 'We’re a practice near the health campus — anything different?',
      a: 'Two things: competition is denser, and AHPRA limits how you can advertise — no clinical testimonials, careful claims. Strategy shifts to condition pages, practitioner credibility and review handling done compliantly. It’s a narrower path, and we know where it runs.',
    },
    {
      q: 'Is $500 a month justified for a local business here?',
      a: 'Only when the audit says so. If two or three winnable suburbs would each add a few jobs a month, the maths clears easily; if you’re at capacity from referrals already, take the $400 tune-up and keep your money. We sell the second answer as readily as the first.',
    },
  ],
  cta: {
    heading: 'Own your corner of the corridor.',
    text: 'Send your web address and the suburbs you actually service. The audit maps which ones are winnable this quarter.',
  },
};
