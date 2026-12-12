import React, { useMemo } from 'react';
import useDocumentHead from '@/hooks/useDocumentHead';
import { breadcrumbSchema } from '@/lib/schema';
import LegalDocument from '@/components/legal/LegalDocument';

/* EFFECTIVE_DATE is the day this version goes live. This version waits on
   Caleb's yes: if it goes live after 12 Dec 2026, move EFFECTIVE_DATE to that day. */
const EFFECTIVE_DATE = '12 December 2026';
/* The day section 4 was last checked against the live site. After a release
   that changes section 4, move it and EFFECTIVE_DATE to the day of that check.
   Re-checked 12 Dec 2026 (C4-Internal/cookies/measure/live-2026-12-12): nothing
   new is stored or loaded since 9 Dec, and every page in the sitemap loads only
   Cloudflare's analytics script from another company. */
const CHECKED_ON = '12 December 2026';

/* Section 4 lists what the live site was measured to set and load on
   9 Dec 2026, in a fresh Chrome profile, plus three items read from the code
   because the runs didn't open them: the Lens eye, the Lens reel note and the
   welcome page's way back (C4-Internal/cookies/FINDINGS.md has the lists and
   the method). If the Site starts storing something new in the browser, or
   loads something from another company, this section changes in the same
   commit, and so does EFFECTIVE_DATE.

   12 Dec 2026: sections 2, 3, 5, 6 and 10 now describe the Lead Engine's
   web design outreach, read from its live source (C4-Internal/lead-engine/
   functions-live): engine-scraper reads Yellow Pages listings (and falls back to
   asking Claude for businesses), job-scanner reads job ads, engine-research
   sends each business's homepage text to Claude for its scores and searches its
   contact and about pages for addresses, engine-email-finder looks for a
   published address, engine-outreach sends replies to Claude to sort and draft,
   and makes drafts in caleb@c4studios.com.au that a person sends. Outreach
   drafts carry an unsubscribe link that opens a confirm page. Opt-outs go on one
   ledger shared with C4Site, and triggers can block the whole domain (DEPLOY.md).
   linkedin-note-drafter sends a person's name, role and company to Claude.
   A fresh review on 12 Dec 2026 tested every sentence against this source.
   The Lead Engine's Supabase project is in ap-southeast-2 (Sydney), read with
   get_project on 12 Dec 2026. Uploads are off in production (/api/config),
   so section 2 says "files you send us". C4-Internal/cookies/FINDINGS-2026-12-12.md
   has the rest. */
function SourceLink({ href, children }) {
  return (
    <a
      href={href}
      className="underline underline-offset-2 transition-colors duration-300"
      style={{ color: 'var(--c4-text)', textDecorationColor: 'var(--c4-border)' }}
    >
      {children}
    </a>
  );
}

/* A storage name stays on one line. At 375 px "c4-lens-eye" broke at its
   hyphen and read as two words. */
function Key({ children }) {
  return <span style={{ whiteSpace: 'nowrap' }}>{children}</span>;
}

const sections = [
  {
    title: '1. Who we are',
    content: [
      'C4 Studios ("C4 Studios", "we", "us", "our") is a design and development studio based in Perth, Western Australia, operated by its founder, Caleb Scott.',
      'This Privacy Policy explains how we collect, use, hold and disclose personal information when you visit c4studios.com.au (the "Site"), enquire about or engage our services, or otherwise deal with us. We handle personal information in line with the Australian Privacy Principles in the Privacy Act 1988 (Cth).',
    ],
  },
  {
    title: '2. Information we collect',
    intro: 'We only collect information we reasonably need to run the studio and deliver our services. This falls into three broad categories.',
    items: [
      {
        term: 'Information you give us',
        def: 'Your name, email address, business name, and the details you include when you submit an enquiry, project brief or support request; any files you send us; and the contents of emails and messages you send us.',
      },
      {
        term: 'Information collected automatically',
        def: 'Basic technical and usage information such as your device and browser type, approximate location (country), the pages you view, the website that sent you, and which of our business cards you scanned if you came from one. Section 4 lists exactly what is recorded. Payments are handled by our payment processor, which collects the details needed to process a transaction; we do not store your full card number.',
      },
      {
        term: 'Information about businesses we may contact',
        def: 'We look for businesses that might want our help. We find them in public listings such as the Yellow Pages, in job ads, on their own websites, and by asking Claude, an AI model made by Anthropic, to suggest businesses in a trade. We keep the business’s name, website, phone number and town, and a work email address for it, usually one published on its website. That address can be a person’s. Sometimes we also note the name and role of someone who works there, where they’re published. We keep our notes on each business too, such as how its website scores and whether we think it needs our help. Claude reads the text of a business’s home page to make those notes, and helps us find its contact details and write to it. If you reply, we keep your reply, and Claude reads it to sort it and to help us draft an answer. If we write to someone on LinkedIn, Claude gets their name, role and company to help write the note. A person reads every email before it goes, and sends it from our own mailbox. Section 10 says how to stop our emails.',
      },
    ],
  },
  {
    title: '3. How we use your information',
    intro: 'We use personal information to:',
    list: [
      'respond to your enquiries, quotes and support requests;',
      'scope, deliver, support and improve our services;',
      'process payments and manage subscriptions or care plans;',
      'find businesses that might want our services, and email them about it;',
      'operate, secure and improve the Site and understand how it is used;',
      'protect against spam, fraud and misuse; and',
      'meet our legal, accounting and record-keeping obligations.',
    ],
    outro: 'We do not sell your personal information.',
  },
  {
    title: '4. Cookies and what the Site keeps in your browser',
    intro: `We last checked this on ${CHECKED_ON}. The Site sets no cookies of its own, so there’s no cookie banner to accept. It shows no ads and uses no advertising or tracking cookies.`,
    items: [
      {
        term: 'Your light or dark setting',
        def: <>Your browser keeps the Site’s light or dark setting for your next visit. It starts by following your device, and changes when you switch it. It’s stored as <Key>c4-theme-pref</Key>.</>,
      },
      {
        term: 'Your look for the eye on the C4 Lens page',
        def: <>If you switch the eye at the top of the Lens page between its colour and engraved looks, your browser remembers which one you chose. It’s stored as <Key>c4-lens-eye</Key>.</>,
      },
      {
        term: 'Notes that clear when you close the tab',
        def: <>These notes record whether the opening animation has played, the pattern behind the home page’s first screen, whether to start the Lens reel after you reload to try it again, and the way back to our business card’s welcome page if you came from there. They’re stored as <Key>c4_boot_seen</Key>, <Key>c4_heatmap_seed</Key>, <Key>c4-lens-reel-again</Key> and <Key>c4:welcomeReturn</Key>.</>,
      },
      {
        term: 'Our own visit counter',
        def: <>When you open a page, our server records its address, the website that sent you (if your browser shares it), your country and your browser’s user-agent string, which is the line your browser sends to name itself and your operating system. Our host works out your country from your IP address. The counter also records a few clicks on the home page and in the menu. A random number, stored as <Key>c4_sid</Key>, links the pages you open in one tab. Your browser deletes it when you close the tab, and we keep it with the counts. We don’t keep your IP address with any of this. When someone opens our business card’s welcome page, usually by scanning a card, we record which card it was if the link says, the browser’s user-agent string, the country and the time. We use these counts to see which pages people read and how they found us.</>,
      },
      {
        term: 'Cloudflare Web Analytics',
        def: (
          <>
            Cloudflare, which hosts the Site, also counts visits to each page. It notes the website that sent you, your country and the kind of device, browser and operating system you use, and it measures how quickly each page loads for you. Cloudflare says it does this without cookies or anything stored in your browser, that it doesn’t fingerprint you, and that it doesn’t follow individual visitors from one website to another. Its{' '}
            <SourceLink href="https://www.cloudflare.com/web-analytics/">Web Analytics page</SourceLink>{' '}
            and its{' '}
            <SourceLink href="https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/">notes on what it collects</SourceLink>{' '}
            say more.
          </>
        ),
      },
      {
        term: 'Spam checks on our forms',
        def: (
          <>
            Our forms check for spam on our own server, from how the form was filled in and how many messages come from one IP address in ten minutes. Our host keeps that count for ten minutes and then drops it. They can also use Cloudflare Turnstile, which tells people from bots using your IP address and details about your browser. Turnstile loads only when a page or panel with one of our forms opens. When it runs, it keeps one item in your browser under Cloudflare’s own web address. Cloudflare’s{' '}
            <SourceLink href="https://www.cloudflare.com/turnstile-privacy-policy/">Turnstile Privacy Addendum</SourceLink>{' '}
            explains what it collects.
          </>
        ),
      },
      {
        term: 'Cloudflare’s security cookies',
        def: (
          <>
            If Cloudflare’s security checks ever need to test your browser, Cloudflare may set a cookie of its own, such as <Key>cf_clearance</Key>, to remember that you passed. None was set when we checked an ordinary visit. Cloudflare lists these cookies on its{' '}
            <SourceLink href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/">cookies page</SourceLink>.
          </>
        ),
      },
      {
        term: 'Booking a call',
        def: (
          <>
            Our business card’s page has a Book a call option. Choosing it loads Cal.com’s booking calendar inside the page, and what you type into it goes to Cal.com, which runs our bookings. When we opened the calendar without booking, it set one cookie under Cal.com’s web address: <Key>__cf_bm</Key>, a Cloudflare security cookie that expires after 30 minutes without use. It’s marked so that your browser keeps it apart from Cal.com calendars on other websites. Cal.com’s{' '}
            <SourceLink href="https://cal.com/privacy">privacy policy</SourceLink>{' '}
            covers what it collects.
          </>
        ),
      },
      {
        term: 'Try it live',
        def: 'Some of our case studies have a Try it live on the phone button, which shows a working website inside our page. It’s either the client’s own website or a concept site we made. The concept sites run on Vercel. Nothing loads from the website until you press the button, and none of them set a cookie when we checked. A client’s website is covered by the client’s own privacy policy.',
      },
    ],
    outro: 'Your browser’s settings let you clear anything the Site keeps there. The Site works the same without it, apart from forgetting your light or dark setting and your choice of eye on the Lens page.',
  },
  {
    title: '5. Who we share it with',
    intro: 'We do not sell or trade personal information. We share it only where needed to run the studio, with trusted providers who process it on our behalf, including:',
    list: [
      'our hosting and infrastructure provider (Cloudflare), which also counts visits and can check our forms for spam;',
      'our payment processor (Stripe), where you buy a product or service;',
      'our booking provider (Cal.com), when you book a call;',
      'the host of our concept sites (Vercel), when you open one with Try it live;',
      'our AI provider (Anthropic), which reads businesses’ public websites and helps us write emails, as section 2 describes;',
      'our database, file storage and email providers, used to receive and manage your enquiries and files;',
      'the database that holds our list of businesses, their replies and the do-not-email list (Supabase, in Sydney); and',
      'professional advisers or authorities where we are required or permitted by law.',
    ],
    outro: 'Each provider is engaged to handle information only for the purposes we specify.',
  },
  {
    title: '6. Overseas disclosure',
    content:
      'Some of our service providers store or process information on servers outside Australia, mainly in the United States. Our host Cloudflare and our AI provider Anthropic are US companies, and Cloudflare also runs servers in many other countries. Resend processes the emails our forms send us in the United States. Where that happens, we take reasonable steps to ensure the information is handled consistently with the Australian Privacy Principles and this policy.',
  },
  {
    title: '7. How we keep it safe',
    content:
      'We take reasonable steps to protect personal information from misuse, loss, and unauthorised access, modification or disclosure, including access controls, encryption in transit, and reputable infrastructure. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
  },
  {
    title: '8. How long we keep it',
    content:
      'We keep personal information only for as long as we reasonably need it for the purposes described in this policy, or as required by law (for example, tax and business records). When it is no longer needed, we take reasonable steps to delete or de-identify it.',
  },
  {
    title: '9. Accessing and correcting your information',
    content:
      'You can ask us for a copy of the personal information we hold about you, and ask us to correct it if it is inaccurate, out of date or incomplete. We will respond within a reasonable time. There is no charge to make a request, though we may need to verify your identity first.',
  },
  {
    title: '10. Direct marketing',
    content:
      'If we email you about our services, we found your work address the way section 2 describes. Each of those emails has a link to stop them. It opens a page where one press takes you off our list. You can also reply and ask, or email us at any time. Your address then goes on a do-not-email list that we share with C4Site, our AI training business, so neither business emails you again. We may also stop emailing everyone at your business. We keep your address, and sometimes your business’s web address, on that list so we never contact you by mistake.',
  },
  {
    title: '11. Software that helps us decide things',
    content:
      'Some of our software uses personal information to make, or help us make, decisions. Our forms’ spam checks decide on their own whether a message looks automated. They go by how the form was filled in and how many messages came from one IP address. If we switch on Cloudflare Turnstile (section 4), it can turn a message away too. A message that fails isn’t delivered to us, and some of these checks don’t tell you it failed, so email us if you don’t hear back. Our outreach software has Claude score each business’s public website and mark whether we might be able to help it. That mark decides whether we email a business at all, and the score sets the order. The software also stops emailing an address on its own when an email bounces or a reply says no. A person reads every email before it goes. Email us if you’d like a decision explained or looked at again.',
  },
  {
    title: '12. Complaints',
    content:
      'If you believe we have mishandled your personal information, please contact us first and we will work to resolve it. If you are not satisfied with our response, you can contact the Office of the Australian Information Commissioner (OAIC) at oaic.gov.au.',
  },
  {
    title: '13. Changes to this policy',
    content:
      'We may update this policy from time to time by publishing a revised version on the Site. The "Effective date" above will change when we do. Your continued use of the Site after an update takes effect means you accept the revised policy.',
  },
  {
    title: '14. Contact us',
    email: {
      before: 'Questions about this policy, or a request about your personal information? Email ',
      address: 'caleb@c4studios.com.au',
      after: ' and we will help.',
    },
  },
];

export default function PrivacyPolicy() {
  const jsonLd = useMemo(
    () =>
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ]),
    [],
  );

  useDocumentHead({
    title: 'Privacy Policy — C4 Studios',
    description:
      'How C4 Studios collects, uses, holds and discloses personal information, in line with the Australian Privacy Principles. Perth, Western Australia.',
    path: '/privacy-policy',
    jsonLd,
  });

  return (
    <LegalDocument
      label="Legal"
      title="Privacy Policy"
      intro="How we collect, use and protect your personal information when you use our website and services."
      effectiveDate={EFFECTIVE_DATE}
      sections={sections}
    />
  );
}
