import { useEffect, useState } from 'react';
import {
  Mail,
  MessageCircle,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Send,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';
import { buildWhatsAppUrl, studioConfig } from '../config/studioConfig';
import { useReveal } from '../hooks/useReveal';

const SERVICE_OPTIONS = [
  'One-page business website',
  '4–5 page business website',
  'Advanced business website',
  '5 Canva social media designs',
  '12 Canva social media designs',
  'Monthly website maintenance',
  'Website + Canva Combo',
  'Other / Not Sure Yet',
];

const BUSINESS_TYPES = [
  'Salon / Beauty Studio',
  'Coaching Institute / Tuition',
  'Gym / Fitness Center',
  'Local Shop / Clinic / Service',
  'Other',
];

const INITIAL_FORM = {
  name: '',
  businessName: '',
  businessType: 'Salon / Beauty Studio',
  phone: '',
  email: '',
  service: '4–5 page business website',
  details: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (!phoneDigits || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid 10-digit mobile or WhatsApp number.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.details.trim() || values.details.trim().length < 12) {
    errors.details =
      'Share a brief note about your business and what you need (at least 12 characters).';
  }

  return errors;
}

function buildEnquirySummary(values) {
  return [
    `Hello ${studioConfig.brand.name},`,
    '',
    `Name: ${values.name.trim()}`,
    values.businessName.trim() ? `Business: ${values.businessName.trim()}` : null,
    `Category: ${values.businessType}`,
    `Phone/WhatsApp: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Interested In: ${values.service}`,
    '',
    'Project Details:',
    values.details.trim(),
  ]
    .filter(Boolean)
    .join('\n');
}

export function Contact({ preselectedService }) {
  const [sectionRef, sectionVisible] = useReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  useEffect(() => {
    const nextService =
      typeof preselectedService === 'string'
        ? preselectedService
        : preselectedService?.service;
    if (nextService && SERVICE_OPTIONS.includes(nextService)) {
      setFormData((prev) => ({ ...prev, service: nextService }));
    }
  }, [preselectedService]);

  const hasEndpoint = Boolean(studioConfig.contactForm.endpoint?.trim());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'validation_error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    setErrors({});

    if (!hasEndpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'Your enquiry passed validation, but no backend email endpoint is configured yet in src/config/studioConfig.js. Use one of the direct handoff buttons below to send your enquiry immediately.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '' });

    try {
      const response = await fetch(studioConfig.contactForm.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'PixelCraft Studio Website',
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus({
        type: 'success',
        message:
          'Enquiry submitted successfully. We will review your details and reply via email or WhatsApp.',
      });
      setFormData(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not submit the form due to a connection or server error. Please try again or reach out directly via WhatsApp or email.',
      });
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setStatus({ type: 'idle', message: '' });
  };

  const formattedMessage = buildEnquirySummary(formData);
  const prefilledWhatsappUrl = buildWhatsAppUrl(formattedMessage);
  const prefilledMailtoUrl = `mailto:${studioConfig.contact.email}?subject=${encodeURIComponent(
    `Website / Design Enquiry — ${formData.businessName.trim() || formData.name.trim()}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const inputBase =
    'mt-1.5 w-full rounded-xl border bg-midnight-950/65 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2';

  return (
    <section id="contact" className="relative py-20 text-white sm:py-28">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        <div
          ref={sectionRef}
          className={`reveal grid gap-10 lg:grid-cols-12 lg:gap-12 ${
            sectionVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left column: Contact details & WhatsApp CTA */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-300">
              Contact &amp; Quote
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tell us about your business.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Share what your business does, what pages or Canva designs you need, and your
              preferred timeline. We will follow up with a clear scope and quote.
            </p>

            {/* Contact cards pulling from src/config/studioConfig.js */}
            <div className="mt-8 space-y-4">
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-white">WhatsApp Enquiry</p>
                      {studioConfig.contact.isWhatsappPlaceholder && (
                        <span className="rounded-md border border-amber-400/35 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-200">
                          Placeholder
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-mono text-sm text-slate-200">
                      {studioConfig.contact.whatsappDisplay}
                    </p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
                    >
                      <span>Start WhatsApp Chat</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/20 text-cyan-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-white">Email</p>
                      {studioConfig.contact.isEmailPlaceholder && (
                        <span className="rounded-md border border-amber-400/35 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-200">
                          Placeholder
                        </span>
                      )}
                    </div>
                    <a
                      href={`mailto:${studioConfig.contact.email}`}
                      className="mt-1 block break-all font-mono text-sm text-slate-200 hover:text-cyan-300"
                    >
                      {studioConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/20 text-violet-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">Service Area</p>
                    <p className="mt-1 text-sm text-slate-200">
                      {studioConfig.contact.serviceArea}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      {studioConfig.contact.responseWindow}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-5 font-mono text-[11px] text-slate-300">
              Update studio details or connect a form endpoint anytime in{' '}
              <code className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 text-cyan-200">
                src/config/studioConfig.js
              </code>
              .
            </p>
          </div>

          {/* Right column: Glassmorphic Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-9">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-100"
                    >
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="e.g. Rohan Mehta"
                      className={`${inputBase} ${
                        errors.name
                          ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-400/30'
                          : 'border-white/20 focus:border-cyan-400 focus:ring-cyan-400/25'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs text-rose-300">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Business Name */}
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-sm font-medium text-slate-100"
                    >
                      Business Name <span className="text-xs text-slate-400">(Optional)</span>
                    </label>
                    <input
                      id="contact-business"
                      name="businessName"
                      type="text"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="e.g. Aura Unisex Salon"
                      className={`${inputBase} border-white/20 focus:border-cyan-400 focus:ring-cyan-400/25`}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Phone / WhatsApp */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-100"
                    >
                      Phone / WhatsApp <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      placeholder="+91 98XXX XXXXX"
                      className={`${inputBase} ${
                        errors.phone
                          ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-400/30'
                          : 'border-white/20 focus:border-cyan-400 focus:ring-cyan-400/25'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-xs text-rose-300">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-100"
                    >
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@business.com"
                      className={`${inputBase} ${
                        errors.email
                          ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-400/30'
                          : 'border-white/20 focus:border-cyan-400 focus:ring-cyan-400/25'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-rose-300">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Business Category */}
                  <div>
                    <label
                      htmlFor="contact-business-type"
                      className="block text-sm font-medium text-slate-100"
                    >
                      Business Category
                    </label>
                    <select
                      id="contact-business-type"
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      className={`${inputBase} border-white/20 focus:border-cyan-400 focus:ring-cyan-400/25`}
                    >
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-midnight-950 text-white">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Service */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-slate-100"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`${inputBase} border-white/20 focus:border-cyan-400 focus:ring-cyan-400/25`}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-midnight-950 text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-sm font-medium text-slate-100"
                  >
                    Project Details <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    required
                    value={formData.details}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'error-details' : undefined}
                    placeholder="Tell us your city (Ahmedabad / Gandhinagar), what pages or Canva graphics you need, and your rough timeline."
                    className={`${inputBase} ${
                      errors.details
                        ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-400/30'
                        : 'border-white/20 focus:border-cyan-400 focus:ring-cyan-400/25'
                    }`}
                  />
                  {errors.details && (
                    <p id="error-details" className="mt-1.5 text-xs text-rose-300">
                      {errors.details}
                    </p>
                  )}
                </div>

                {/* Status Feedback Banners */}
                {status.type === 'validation_error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl border border-rose-400/40 bg-rose-500/15 p-4 text-sm text-rose-100"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                    <p>{status.message}</p>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-2xl border border-rose-400/40 bg-rose-500/15 p-4 text-sm text-rose-100"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                    <p>{status.message}</p>
                  </div>
                )}

                {status.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-4 text-sm text-emerald-100"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                      aria-hidden="true"
                    />
                    <p>{status.message}</p>
                  </div>
                )}

                {status.type === 'unconfigured' && (
                  <div
                    role="status"
                    className="rounded-2xl border border-cyan-400/40 bg-cyan-500/15 p-4 text-sm text-white"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">Backend Form Endpoint Not Configured Yet</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200">
                          {status.message}
                        </p>
                        <div className="mt-3.5 flex flex-wrap gap-2.5">
                          <a
                            href={prefilledWhatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-midnight-950 hover:bg-emerald-400"
                          >
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Send via WhatsApp
                          </a>
                          <a
                            href={prefilledMailtoUrl}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/25"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            Open in Email App
                          </a>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-slate-200 hover:text-white"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            Clear
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status.type === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {status.type === 'submitting' ? 'Sending Enquiry...' : 'Request a Quote'}
                    </span>
                  </button>

                  <span className="text-xs text-slate-300">
                    {hasEndpoint
                      ? 'Submits directly via configured form endpoint.'
                      : 'Preview mode — validates & prepares WhatsApp / Email handoff.'}
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
