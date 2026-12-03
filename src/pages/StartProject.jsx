import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { submitProjectInquiry } from '@/api/submissions';
import {
  webDesignPackages,
  webDesignAddOns,
  brandingPackages,
  c4LensPackages,
  seoPackages,
  gbpPlan,
  socialMediaPackages,
  bundlePackages,
  supportPlans,
} from '@/data/pricing';
import FileUpload from '../components/c4/FileUpload';
import SubmissionSuccess from '@/components/c4/SubmissionSuccess';
import TurnstileWidget from '@/components/c4/TurnstileWidget';
import SubmitButton from '@/components/c4/SubmitButton';
import useDocumentHead from '@/hooks/useDocumentHead';
import { useHydrated, usePrerenderedState, useWasPrerendered } from '@/lib/hydration';
import { breadcrumbSchema } from '@/lib/schema';

const ease = [0.22, 1, 0.36, 1];

/* ── Package lookup: maps service + package key → full package data ── */
const PACKAGE_REGISTRY = {};
function register(serviceKey, serviceName, packages) {
  packages.forEach(pkg => {
    PACKAGE_REGISTRY[`${serviceKey}:${pkg.key}`] = { ...pkg, serviceName, serviceKey };
  });
}
register('web_design', 'Web & Applications', webDesignPackages);
// Logo Design, the fourth arm from 9 Oct 2026, sells the logo packages at
// their published prices. It replaced 'brand_platform' (Branding & Identity)
// on this form; see SERVICE_ALIASES below for links that still carry the
// old key.
register('logo_design', 'Logo Design', brandingPackages);
// The Google Business Profile plan sits beside the SEO plans in pricing.js
// (gbpPlan, 25 Nov 2026) and starts from the same form.
register('seo', 'SEO & Search', [...seoPackages, gbpPlan]);
register('social', 'Social Media & Content', socialMediaPackages);
// 'automation' (AI & Software) and its packages went to C4Site with C4i on
// 9 Oct 2026. Custom Software has no packages; it's scoped on the call.
register('lens', 'C4 Lens', c4LensPackages);
register('bundle', 'Bundle Deal', bundlePackages);
register('support', 'Support Plan', supportPlans);

/* ── Build rich prefilled description from a package ── */
function buildRichDescription(serviceKey, pkgKey, pricing) {
  const entry = PACKAGE_REGISTRY[`${serviceKey}:${pkgKey}`];
  if (!entry) return '';

  const lines = [];
  lines.push(`--- SELECTED PACKAGE ---`);
  lines.push(`Service: ${entry.serviceName}`);
  lines.push(`Package: ${entry.name} (${entry.priceLabel || 'price to be confirmed'}${entry.priceSuffix ? ' — ' + entry.priceSuffix : ''})`);
  if (pricing === 'subscription' && entry.monthlyLabel) {
    lines.push(`Pricing model: Monthly subscription at ${entry.monthlyLabel}`);
  }
  lines.push('');
  lines.push(entry.description);
  lines.push('');

  if (entry.features && entry.features.length) {
    lines.push('What\'s included:');
    entry.features.forEach(f => lines.push(`  • ${f}`));
    lines.push('');
  }

  if (entry.includes && entry.includes.length) {
    lines.push('Bundle includes:');
    entry.includes.forEach(i => lines.push(`  • ${i.service}: ${i.detail}`));
    lines.push('');
  }

  lines.push('--- YOUR DETAILS ---');
  lines.push('Please describe your project below — what you need, your audience, key goals, any reference sites or inspiration:');
  lines.push('');

  return lines.join('\n');
}

/* ── Add-ons shown per service category ── */
const SERVICE_ADDONS = {
  web_design: webDesignAddOns.map(a => a.name),
  // The brand items from the old Branding & Identity list. Its SEO and social
  // items stayed behind: SEO has its own list below.
  logo_design: [
    'Business card design',
    'Social media templates',
    'Presentation template',
    'Brand guidelines document',
    'Signage/merch mockups',
    'Email signature design',
  ],
  // The generic software add-ons from the old AI & Software list. The
  // AI-only one (Training session) and the two that only extended an
  // automation package (Additional workflow, Extra tool integration) went
  // with C4i on 9 Oct 2026.
  software: [
    'Monitoring & alerts setup',
    'Ongoing maintenance',
    'Custom software rebuild',
    'API integration',
    'Data migration',
  ],
  lens: [
    'Extra edited images (per 10)',
    'Additional short-form video',
    'Drone footage',
    'Same-day delivery',
    'Location scouting',
  ],
  seo: [
    // Was 'Local SEO / GBP management' until 25 Nov 2026, when managing a
    // profile became its own plan (Local, ?package=gbp). The one-off setup
    // is offered here instead, so it can be asked for without a build.
    'Google Business Profile setup',
    'Additional page optimisation',
    'Content writing (per page)',
    'Competitor analysis',
    'Backlink building',
  ],
};

const SERVICES = [
  { key: 'web_design', label: 'Web & Apps' },
  // Was 'automation' / 'AI & Software' until C4i went to C4Site (9 Oct 2026).
  // A new key, so enquiries say which form they came from. An old
  // ?service=automation link still submits as 'automation', which
  // functions/api/inquiries.js labels "AI & Software".
  { key: 'software', label: 'Custom Software' },
  { key: 'lens', label: 'C4 Lens' },
  // AI training went with C4Site (8 Oct 2026); SEO took its place.
  { key: 'seo', label: 'SEO & Copywriting' },
  // Was 'brand_platform' / 'Branding & Identity' until Logo Design became the
  // fourth arm on 9 Oct 2026. Moved after SEO to follow the arms' order.
  { key: 'logo_design', label: 'Logo Design' },
  { key: 'other', label: 'Something Else' },
];

/* A bundle priced in the home page's Quotr (16 Oct 2026) arrives as
   ?service=bundle&package=<key>. The registry above already fills the brief
   with the bundle and everything it includes; this pill shows it as the
   answer to "What do you need?". The form doesn't offer bundles from
   scratch, so the pill only appears for a brief that came with one, just
   before Something Else, and it stays there if they switch answers. */
const BUNDLE_SERVICE = { key: 'bundle', label: 'Bundle' };
const WITH_BUNDLE = [...SERVICES.slice(0, -1), BUNDLE_SERVICE, SERVICES[SERVICES.length - 1]];

/* Old links that still carry a retired key: a brand link means logos now,
   so it opens Logo Design with its package filled in. */
const SERVICE_ALIASES = { brand_platform: 'logo_design' };
const NO_PARAMS = new URLSearchParams();

const BUDGETS = [
  { key: 'under_1k', label: 'Under $1k' },
  { key: '1k_5k', label: '$1k – $5k' },
  { key: '5k_15k', label: '$5k – $15k' },
  { key: '15k_50k', label: '$15k – $50k' },
  { key: '50k_plus', label: '$50k +' },
  { key: 'not_sure', label: 'Not sure yet' },
];

const TIMELINES = [
  { key: 'asap', label: 'As soon as possible' },
  { key: '1_3_months', label: '1 – 3 months' },
  { key: '3_6_months', label: '3 – 6 months' },
  { key: 'flexible', label: 'Flexible' },
];

const fieldClass = "w-full rounded-sm px-4 py-3 text-base md:text-[14px] focus:outline-none transition-colors duration-300";
const labelClass = "block text-[11px] uppercase tracking-[0.15em] font-medium mb-2";

function PillSelect({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.key}
          type="button"
          aria-pressed={value === opt.key}
          onClick={() => onChange(value === opt.key ? '' : opt.key)}
          className="px-4 py-2 text-[12.5px] font-medium border rounded-sm transition-all duration-300"
          style={value === opt.key
            ? { backgroundColor: 'var(--c4-text)', color: 'var(--c4-bg)', borderColor: 'var(--c4-text)' }
            : { backgroundColor: 'var(--c4-card-bg)', color: 'var(--c4-text-muted)', borderColor: 'var(--c4-border)' }
          }
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default function StartProject() {
  /* A link in from a service page carries its choices (?service=,
     ?package=). The prerendered page is the empty brief, so a hydrating
     page renders that, and the choices fill in once the app has mounted. */
  const hydrated = useHydrated();
  const prerendered = useWasPrerendered();
  const [urlParams] = useSearchParams();
  const searchParams = hydrated ? urlParams : NO_PARAMS;
  const rawService = searchParams.get('service') || '';
  const preService = SERVICE_ALIASES[rawService] || rawService;
  const prePackage = searchParams.get('package') || '';
  const preBudget = searchParams.get('budget') || '';
  const prePricing = searchParams.get('pricing') || '';
  const loadedAt = useRef(Date.now());
  const turnstileToken = useRef(null);

  useDocumentHead({
    title: 'Start a Project — Brief C4 Studios',
    description:
      'Tell us about your project — website, custom software, brand, or photography. Send a brief and the studio replies directly.',
    path: '/start',
    jsonLd: breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Start a project', path: '/start' },
    ]),
  });

  // Build rich prefilled description from the selected package
  const preDescription = prePackage && preService
    ? buildRichDescription(preService, prePackage, prePricing)
    : '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: preService,
    budget: preBudget,
    timeline: '',
    description: preDescription,
    addOns: [],
    attachments: [],
    _gotcha: '', // honeypot
  });
  useEffect(() => {
    if (!prerendered || !hydrated) return;
    if (!preService && !preBudget && !preDescription) return;
    setForm((f) => ({
      ...f,
      service: f.service || preService,
      budget: f.budget || preBudget,
      description: f.description || preDescription,
    }));
    // Once: when the hydrated page switches to the address's own choices.
  }, [hydrated]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fileUploading, setFileUploading] = useState(false);
  const [formError, setFormError] = useState(null);
  // null while asking, then true or false. Anything but a clear yes means email.
  // A hydrating page starts from the prerendered answer (the email line), so
  // it doesn't blink out while /api/config answers again.
  const [uploadsEnabled, setUploadsEnabled] = usePrerenderedState('start-uploads', null);

  useEffect(() => {
    let live = true;
    fetch('/api/config')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (live) setUploadsEnabled(d?.uploadsEnabled === true); })
      .catch(() => { if (live) setUploadsEnabled(false); });
    return () => { live = false; };
  }, []);

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    try {
      await submitProjectInquiry({
        name: form.name,
        email: form.email,
        company: form.company,
        service_type: form.service || 'other',
        budget: form.budget || 'not_sure',
        description: [
          form.description,
          form.timeline && `Timeline: ${TIMELINES.find(t => t.key === form.timeline)?.label || form.timeline}`,
          form.addOns.length > 0 && `Interested add-ons: ${form.addOns.join(', ')}`,
        ].filter(Boolean).join('\n\n'),
        timeline: TIMELINES.find(t => t.key === form.timeline)?.label || '',
        attachments: form.attachments.map(f => f.url),
        _gotcha: form._gotcha,
        _loaded: loadedAt.current,
        turnstileToken: turnstileToken.current,
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Submission failed:', err);
      setFormError(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitting || submitted || formError) {
    return (
      <div className="min-h-screen pt-28 md:pt-36 pb-24" style={{ backgroundColor: 'var(--c4-bg)' }}>
        <SubmissionSuccess
          submitting={submitting}
          submitted={submitted}
          error={formError}
          onRetry={() => setFormError(null)}
          retryLabel="Back to form"
          accentLabel="Project Brief"
          headline="Brief received"
          message="We'll review it and reply within 24 hours."
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 md:pt-36 pb-24" style={{ backgroundColor: 'var(--c4-bg)' }}>
      <div className="max-w-[680px] mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <h1 className="text-[clamp(1.8rem,4.5vw,2.8rem)] font-semibold tracking-[-0.035em] leading-[1.08]" style={{ color: 'var(--c4-text)' }}>
            Send the brief.
          </h1>
          <p className="mt-4 text-[14px] md:text-[15px] leading-[1.7] max-w-[480px]" style={{ color: 'var(--c4-text-muted)' }}>
            Give us the outline, the context, and what good looks like. We&apos;ll take it from there.
          </p>
        </motion.div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 md:mt-14 space-y-7"
        >
          {/* Name + Email */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <div>
              <label htmlFor="sp-name" className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>Name *</label>
              <input
                id="sp-name"
                className={fieldClass}
                style={{ backgroundColor: 'var(--c4-card-bg)', border: '1px solid var(--c4-border)', color: 'var(--c4-text)' }}
                required
                autoComplete="name"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="sp-email" className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>Email *</label>
              <input
                id="sp-email"
                className={fieldClass}
                style={{ backgroundColor: 'var(--c4-card-bg)', border: '1px solid var(--c4-border)', color: 'var(--c4-text)' }}
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={e => update('email', e.target.value)}
                placeholder="you@company.com"
              />
            </div>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease }}
          >
            <label htmlFor="sp-company" className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>Company / Brand</label>
            <input
              id="sp-company"
              className={fieldClass}
              style={{ backgroundColor: 'var(--c4-card-bg)', border: '1px solid var(--c4-border)', color: 'var(--c4-text)' }}
              autoComplete="organization"
              value={form.company}
              onChange={e => update('company', e.target.value)}
              placeholder="Optional"
            />
          </motion.div>

          {/* Service */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease }}
          >
            <label className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>What do you need? *</label>
            <PillSelect options={preService === BUNDLE_SERVICE.key || form.service === BUNDLE_SERVICE.key ? WITH_BUNDLE : SERVICES} value={form.service} onChange={v => { update('service', v); update('addOns', []); }} />
          </motion.div>

          {/* Add-ons (contextual) */}
          <AnimatePresence>
            {form.service && SERVICE_ADDONS[form.service] && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease }}
                className="overflow-hidden"
              >
                <div className="pb-1">
                  <label className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>Interested in any add-ons?</label>
                  <p className="text-[12px] mb-3 leading-[1.5]" style={{ color: 'var(--c4-text-subtle)' }}>
                    Optional — helps us understand your scope.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_ADDONS[form.service].map((addon) => {
                      const selected = form.addOns.includes(addon);
                      return (
                        <button
                          key={addon}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            update('addOns', selected
                              ? form.addOns.filter(a => a !== addon)
                              : [...form.addOns, addon]
                            );
                          }}
                          className="px-3 py-1.5 text-[11.5px] font-medium border rounded-sm transition-all duration-300"
                          style={selected
                            ? { backgroundColor: 'var(--c4-text)', color: 'var(--c4-bg)', borderColor: 'var(--c4-text)' }
                            : { backgroundColor: 'var(--c4-card-bg)', color: 'var(--c4-text-muted)', borderColor: 'var(--c4-border)' }
                          }
                        >
                          {addon}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Budget */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.44, ease }}
          >
            <label className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>Budget range</label>
            <PillSelect options={BUDGETS} value={form.budget} onChange={v => update('budget', v)} />
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52, ease }}
          >
            <label className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>Timeline</label>
            <PillSelect options={TIMELINES} value={form.timeline} onChange={v => update('timeline', v)} />
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.60, ease }}
          >
            <label htmlFor="sp-details" className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>Project details *</label>
            <textarea
              id="sp-details"
              className={fieldClass + ' resize-none'}
              style={{
                backgroundColor: 'var(--c4-card-bg)',
                border: '1px solid var(--c4-border)',
                color: 'var(--c4-text)',
                minHeight: preDescription ? '280px' : '128px',
              }}
              required
              value={form.description}
              onChange={e => update('description', e.target.value)}
              placeholder="Describe your project — the problem, your audience, what success looks like. Include any reference sites or inspiration."
            />
          </motion.div>

          {/* Attachments */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.68, ease }}
          >
            <label className={labelClass} style={{ color: 'var(--c4-text-subtle)' }}>Attachments</label>
            {/* Uploads need an R2 bucket bound to the Pages project. Until one is,
                /api/config reports uploadsEnabled:false and the box would only
                ever answer "File storage is not configured" (site_issue 85,
                hit by a real enquiry on 22 Sep 2026). So ask first, and offer
                email instead of a box that cannot work. */}
            {uploadsEnabled ? (
              <FileUpload
                files={form.attachments}
                onChange={files => update('attachments', files)}
                onUploadingChange={setFileUploading}
              />
            ) : uploadsEnabled === false ? (
              <p className="text-[14px] leading-[1.6]" style={{ color: 'var(--c4-text-muted)' }}>
                Got a logo, sketches or reference files? Send this first, then email them to{' '}
                <a href="mailto:caleb@c4studios.com.au" className="underline underline-offset-2" style={{ color: 'var(--c4-text)' }}>
                  caleb@c4studios.com.au
                </a>{' '}
                and we&rsquo;ll match them to your enquiry.
              </p>
            ) : null}
          </motion.div>

          {/* Honeypot – hidden from real users */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              value={form._gotcha}
              onChange={(e) => update('_gotcha', e.target.value)}
              autoComplete="off"
            />
          </div>

          {/* Turnstile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.7, ease }}
            className="pt-2"
          >
            <TurnstileWidget
              onToken={(t) => { turnstileToken.current = t; }}
              onExpire={() => { turnstileToken.current = null; }}
            />
          </motion.div>

          {/* Submit */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.76, ease }}
            className="pt-2"
          >
            <SubmitButton
              submitting={submitting}
              disabled={fileUploading}
              label="Send brief"
              loadingLabel="Sending"
            />
          </motion.div>
        </form>
      </div>
    </div>
  );
}
