/**
 * Suburb — Web Design in Joondalup.
 * Local grounding: the northern-corridor catchment reality, health and
 * education precinct, family-services economy.
 *
 * 16 Oct 2026: added the local proof that exists (SEO audit M1): Brady
 * Electrical in Neerabup and CIA Solutions in Joondalup, both real case
 * studies. Every fact in the two cards is from
 * src/components/portfolio/caseStudyData.jsx. Don't add a traffic, ranking
 * or enquiry figure for either; none is on file.
 */
export default {
  hero: {
    label: 'Web Design — Joondalup',
    title: ['Web design in Joondalup'],
    intro: [
      'Joondalup businesses don’t serve a suburb — they serve a corridor. The city centre anchors everything from the health campus to the university to Lakeside, and customers drive in from twenty kilometres of northern suburbs to reach it. C4 Studios builds websites around that catchment reality: sites from $1,500 that say what you do, and just as importantly, everywhere you do it.',
    ],
  },
  sections: [
    {
      kind: 'prose',
      label: 'The catchment',
      heading: 'Why does “areas served” matter more up north?',
      body: [
        'Because a Joondalup business’s customers search from Currambine, Kinross, Iluka, Edgewater and beyond — and Google matches searches to pages that name the place. A site that only says “Joondalup” is invisible to the family in Burns Beach searching “physio near me”. The fix is structural: a service area built into the site properly, not a paragraph of suburb names crammed into the footer.',
        'It’s also a trust signal in person. Northern-corridor customers planning a drive want certainty you’re actually for them — areas, parking, hours answered before they commit the trip.',
      ],
    },
    {
      kind: 'list',
      label: 'Included',
      heading: 'What a Joondalup business site includes',
      items: [
        { title: 'Catchment structure', text: 'Service-area pages done properly, so the northern suburbs you serve can actually find you.' },
        { title: 'Booking-first design', text: 'Health, fitness and family services run on appointments — booking paths get top billing, not a buried form.' },
        { title: 'Practice-grade compliance', text: 'For the corridor’s many allied health businesses: AHPRA-aware wording as standard, surcharge published.' },
        { title: 'Mobile speed', text: 'Parents searching from school pickup are the customer — pages built to load on a phone in a carpark.' },
        { title: 'Fixed quote, fast launch', text: 'Most builds live in three to five weeks, scoped in writing before a dollar moves.' },
      ],
    },
    {
      kind: 'proof',
      label: 'Local work',
      heading: 'Sites we’ve built in Joondalup and Neerabup',
      cases: [
        { name: 'Brady Electrical', tag: 'Neerabup', summary: 'An electrician working out of Neerabup. The home page opens on its headline above photos from Brady’s own branding shoot. Further down, a diagram of the Perth metro runs feeders out from the depot to the eight areas Brady lists as its service area, so it doubles as the service-area map.', href: '/CaseStudy/brady-electrical' },
        { name: 'CIA Solutions', tag: 'Joondalup', summary: 'A Joondalup practice that has taught digital forensics since 1996 and builds forensic labs. We rebuilt the site as three doors, with investigation enquiries handed to its sister firm, and kept each page under 11 KB of hand-written HTML.', href: '/CaseStudy/cia-solutions' },
      ],
    },
    {
      kind: 'pricing',
      label: 'Pricing',
      heading: 'What does it cost?',
      mode: 'anchor',
      note: 'Allied health and medical practices around the campus may incur the published 15–20% professional-services surcharge. Gyms, trades and family services start at the standard $1,500 tier.',
    },
  ],
  faqs: [
    {
      q: 'Can the site target suburbs beyond Joondalup itself?',
      a: 'It should — that’s the point of the catchment structure. We build genuine service-area coverage for the corridor you actually work, which both Google and the customer planning a drive from Kinross need to see. One page pretending to be everywhere does neither.',
    },
    {
      q: 'We’re an allied health practice — do you know the rules?',
      a: 'Yes — AHPRA’s advertising restrictions (including the testimonial rules most designers have never heard of) are built into how we write health sites, and the compliance surcharge is published rather than discovered. Practitioner sign-off stays with you, made easy.',
    },
    {
      q: 'How much does a website cost for a Joondalup business?',
      a: 'The standard published tiers: $1,500 for most business sites, $800 where a brochure genuinely covers it, plus online booking at $400 for appointment-run operations. Health practices may incur the 15–20% surcharge, which we talk through on the discovery call.',
    },
    {
      q: 'Do you work with new businesses opening up here?',
      a: 'Often — the corridor keeps growing and new practices and services open with it. For pre-revenue launches the $99-a-month subscription path gets a professional site live without the upfront hit, converting to full ownership on a defined schedule.',
    },
  ],
  cta: {
    heading: 'Serve the whole corridor properly.',
    text: 'Tell us what you do and how far north and south you’ll travel for it. The scope comes back with the catchment built in.',
  },
};
