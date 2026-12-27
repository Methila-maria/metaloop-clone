import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  SolutionDarkCta,
  SolutionHero,
} from '../../components/solutions/SolutionBlocks.tsx';
import {
  CONTACT_HERO_IMAGE,
  COUNTRY_OPTIONS,
  OFFICIAL_CONTACT,
  ROLE_OPTIONS,
  type InquiryRole,
} from '../../data/contactData.ts';

interface ContactUsPageProps {
  onOpenQuote: () => void;
}

interface ContactFormValues {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  role: InquiryRole;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  company: '',
  phone: '',
  country: '',
  role: 'Manufacturer',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d\s().-]{6,25}$/;

function validateContactForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your work email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.company.trim()) {
    errors.company = 'Please enter your company name.';
  }

  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.country.trim()) {
    errors.country = 'Please select your country.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject for your inquiry.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

function buildMailtoHref(values: ContactFormValues): string {
  const subject = encodeURIComponent(
    `[Website Inquiry] ${values.subject.trim()} — ${values.company.trim()}`,
  );
  const bodyLines = [
    `Name: ${values.fullName.trim()}`,
    `Work Email: ${values.email.trim()}`,
    `Company: ${values.company.trim()}`,
    `Role: ${values.role}`,
    `Country: ${values.country}`,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : '',
    '',
    values.message.trim(),
  ].filter(Boolean);
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${OFFICIAL_CONTACT.email}?subject=${subject}&body=${body}`;
}

export function ContactUsPage({ onOpenQuote }: ContactUsPageProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    'idle' | 'validation_error' | 'integration_required'
  >('idle');
  const [mapLoaded, setMapLoaded] = useState(false);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitState === 'validation_error') {
      setSubmitState('idle');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('validation_error');
      const firstKey = Object.keys(validationErrors)[0];
      const firstEl = document.getElementById(`contact-${firstKey}`);
      firstEl?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);
    setSubmitState('idle');

    // Prepared for backend/email API endpoint integration; no message is transmitted here.
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitState('integration_required');
    }, 450);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitState('idle');
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full border bg-[#F4F6FA] px-3.5 py-2.5 text-[15px] text-[#151124] placeholder:text-[#7B7888] transition-colors focus:bg-white focus:outline-none ${
      hasError
        ? 'border-[#C82333] focus:border-[#C82333]'
        : 'border-[#CFD6E0] focus:border-[#151124]'
    }`;

  return (
    <div className="bg-white text-[#151124]">
      {/* SECTION 1 — Contact Hero */}
      <SolutionHero
        eyebrow="Get in touch"
        title="Contact us"
        paragraphs={[
          `You can call us at ${OFFICIAL_CONTACT.phoneDisplay} or fill out the contact form below.`,
        ]}
        image={CONTACT_HERO_IMAGE}
        imageAlt="Modern glass and steel corporate headquarters in Graz at twilight"
        imagePosition="center 40%"
        heightClass="min-h-[360px] sm:min-h-[410px] lg:h-[440px]"
      />

      {/* SECTIONS 2 & 3 — Contact Information + Inquiry Form */}
      <section className="bg-[#F3F5F9] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Contact Information Column */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="relative bg-[#151124] p-7 text-white sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-4 w-4 bg-[#52F597]"
                />
                <h2 className="text-[22px] font-medium leading-[1.3] text-white">
                  {OFFICIAL_CONTACT.company}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/70">
                  Industrial metal scrap buying, selling, logistics, and
                  financing across Europe and international markets.
                </p>

                <dl className="mt-8 space-y-6 border-t border-white/10 pt-6">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-[#52F597]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/55">
                        Address
                      </dt>
                      <dd className="mt-1 text-[15px] leading-[1.55] text-white">
                        {OFFICIAL_CONTACT.company}
                        <br />
                        {OFFICIAL_CONTACT.street}
                        <br />
                        {OFFICIAL_CONTACT.postalCity}
                        <br />
                        {OFFICIAL_CONTACT.country}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-[#52F597]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/55">
                        Phone
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={OFFICIAL_CONTACT.phoneHref}
                          className="text-[15px] font-medium text-white underline-offset-4 transition-colors hover:text-[#52F597] hover:underline tabular-nums"
                        >
                          {OFFICIAL_CONTACT.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-[#52F597]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/55">
                        Email
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={OFFICIAL_CONTACT.emailHref}
                          className="text-[15px] font-medium text-white underline-offset-4 transition-colors hover:text-[#52F597] hover:underline"
                        >
                          {OFFICIAL_CONTACT.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <a
                    href={OFFICIAL_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#52F597] transition-colors hover:text-[#9EF9C5]"
                  >
                    <span>View in Google Maps</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="border border-[#DCE2EA] bg-white p-6">
                <h3 className="text-[15px] font-semibold text-[#151124]">
                  Existing portal user?
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#525060]">
                  Manage active shipments, weighbridge certificates, and pickup
                  schedules directly in the Metaloop Portal.
                </p>
                <a
                  href={OFFICIAL_CONTACT.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.05em] text-[#3759F0] transition-colors hover:text-[#151124]"
                >
                  <span>Go to app.metaloop.com</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </aside>

            {/* Contact Form Column */}
            <div className="lg:col-span-8">
              <div className="border border-[#DCE2EA] bg-white p-6 sm:p-9 lg:p-10">
                <div className="border-b border-[#E6EAF0] pb-6">
                  <h2 className="text-[24px] font-medium leading-[1.25] tracking-[-0.01em] text-[#151124] sm:text-[28px]">
                    Send us a message
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#525060]">
                    Fields marked with an asterisk (*) are required.
                  </p>
                </div>

                {submitState === 'validation_error' && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 border border-[#C82333]/35 bg-[#FFF5F5] px-4 py-3.5 text-[14px] text-[#8E1C28]"
                  >
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C82333]"
                      aria-hidden="true"
                    />
                    <span>
                      Please review the highlighted fields below and correct any
                      missing or invalid details before submitting.
                    </span>
                  </div>
                )}

                {submitState === 'integration_required' ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-8 space-y-6"
                  >
                    <div className="border border-[#151124]/15 bg-[#F3F5F9] p-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#1A9E57]"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="text-[18px] font-semibold text-[#151124]">
                            Inquiry validated — backend integration required
                          </h3>
                          <p className="mt-2 text-[14px] leading-[1.65] text-[#4A4857]">
                            Your message passed validation, but this frontend
                            preview is not connected to an email or CRM backend
                            yet. Nothing has been delivered automatically.
                          </p>
                        </div>
                      </div>

                      <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[#D8DFE8] pt-5 text-[14px] sm:grid-cols-2">
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#666473]">
                            Full Name
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#151124]">
                            {values.fullName}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#666473]">
                            Work Email
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#151124]">
                            {values.email}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#666473]">
                            Company &amp; Role
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#151124]">
                            {values.company} · {values.role}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#666473]">
                            Country
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#151124]">
                            {values.country}
                          </dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#666473]">
                            Subject
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#151124]">
                            {values.subject}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref(values)}
                        className="inline-flex h-[46px] items-center justify-center gap-2 bg-[#52F597] px-6 text-[14px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <a
                        href={OFFICIAL_CONTACT.phoneHref}
                        className="inline-flex h-[46px] items-center justify-center gap-2 border border-[#151124] px-6 text-[14px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#151124] hover:text-white"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call {OFFICIAL_CONTACT.phoneDisplay}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex h-[46px] items-center justify-center gap-2 px-4 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#525060] transition-colors hover:text-[#151124]"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>Edit / New Inquiry</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-7 space-y-6"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="mb-1.5 block text-[13px] font-semibold text-[#151124]"
                        >
                          Full Name <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          value={values.fullName}
                          onChange={(e) =>
                            updateField('fullName', e.target.value)
                          }
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName
                              ? 'contact-fullName-error'
                              : undefined
                          }
                          placeholder="Jane Doe"
                          className={inputBaseClass(Boolean(errors.fullName))}
                        />
                        {errors.fullName && (
                          <p
                            id="contact-fullName-error"
                            className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                          >
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-[13px] font-semibold text-[#151124]"
                        >
                          Work Email <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={values.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? 'contact-email-error' : undefined
                          }
                          placeholder="name@company.com"
                          className={inputBaseClass(Boolean(errors.email))}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-1.5 block text-[13px] font-semibold text-[#151124]"
                        >
                          Company Name <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          required
                          value={values.company}
                          onChange={(e) =>
                            updateField('company', e.target.value)
                          }
                          aria-invalid={Boolean(errors.company)}
                          aria-describedby={
                            errors.company
                              ? 'contact-company-error'
                              : undefined
                          }
                          placeholder="Company GmbH"
                          className={inputBaseClass(Boolean(errors.company))}
                        />
                        {errors.company && (
                          <p
                            id="contact-company-error"
                            className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                          >
                            {errors.company}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-[13px] font-semibold text-[#151124]"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={values.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? 'contact-phone-error' : undefined
                          }
                          placeholder="+43 ..."
                          className={inputBaseClass(Boolean(errors.phone))}
                        />
                        {errors.phone && (
                          <p
                            id="contact-phone-error"
                            className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-country"
                          className="mb-1.5 block text-[13px] font-semibold text-[#151124]"
                        >
                          Country <span className="text-[#C82333]">*</span>
                        </label>
                        <select
                          id="contact-country"
                          name="country"
                          required
                          value={values.country}
                          onChange={(e) =>
                            updateField('country', e.target.value)
                          }
                          aria-invalid={Boolean(errors.country)}
                          aria-describedby={
                            errors.country
                              ? 'contact-country-error'
                              : undefined
                          }
                          className={inputBaseClass(Boolean(errors.country))}
                        >
                          <option value="">Please select</option>
                          {COUNTRY_OPTIONS.map((country) => (
                            <option key={country} value={country}>
                              {country}
                            </option>
                          ))}
                        </select>
                        {errors.country && (
                          <p
                            id="contact-country-error"
                            className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                          >
                            {errors.country}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="mb-1.5 block text-[13px] font-semibold text-[#151124]"
                        >
                          Subject <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          required
                          value={values.subject}
                          onChange={(e) =>
                            updateField('subject', e.target.value)
                          }
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={
                            errors.subject
                              ? 'contact-subject-error'
                              : undefined
                          }
                          placeholder="How can we help?"
                          className={inputBaseClass(Boolean(errors.subject))}
                        />
                        {errors.subject && (
                          <p
                            id="contact-subject-error"
                            className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                          >
                            {errors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <fieldset>
                      <legend className="mb-2 text-[13px] font-semibold text-[#151124]">
                        I am a <span className="text-[#C82333]">*</span>
                      </legend>
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {ROLE_OPTIONS.map((roleOption) => {
                          const selected = values.role === roleOption;
                          return (
                            <button
                              key={roleOption}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => updateField('role', roleOption)}
                              className={`min-h-[42px] border px-3 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151124] ${
                                selected
                                  ? 'border-[#151124] bg-[#151124] text-[#52F597]'
                                  : 'border-[#CFD6E0] bg-[#F4F6FA] text-[#151124] hover:border-[#151124]'
                              }`}
                            >
                              {roleOption}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-[13px] font-semibold text-[#151124]"
                      >
                        Message <span className="text-[#C82333]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        value={values.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? 'contact-message-error' : undefined
                        }
                        placeholder="Tell us about your material grade, monthly tonnage, or operational question..."
                        className={`${inputBaseClass(Boolean(errors.message))} resize-y`}
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 border-t border-[#E6EAF0] pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[12px] leading-[1.55] text-[#666473]">
                        Form submission is validated locally and ready to be
                        connected to a backend or email service.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2 bg-[#52F597] px-8 text-[14px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Checking...</span>
                          </>
                        ) : (
                          <span>Submit Inquiry</span>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Prominent Request Quote CTA */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 border border-[#DCE2EA] bg-[#F0F5FA] p-8 lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-[640px]">
              <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1A9E57]">
                Fast pricing
              </div>
              <h2 className="mt-2 text-[26px] font-medium leading-[1.22] tracking-[-0.01em] text-[#151124] sm:text-[32px]">
                Looking to buy or sell metal scrap?
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#4E4B5B]">
                Share your material grade and volume to request a tailored
                offer, or continue directly to Metaloop Pro.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex h-[48px] items-center justify-center bg-[#52F597] px-7 text-[14px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
              >
                Request Quote
              </button>
              <a
                href={OFFICIAL_CONTACT.quoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[48px] items-center justify-center gap-1.5 border-2 border-[#151124] px-6 text-[14px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#151124] hover:text-white"
              >
                <span>Metaloop Pro</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — Office Location & Map */}
      <section className="bg-[#F3F5F9] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between bg-white p-8 border border-[#DCE2EA] lg:col-span-4">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1A9E57]">
                  Headquarters
                </div>
                <h2 className="mt-2 text-[26px] font-medium leading-[1.25] text-[#151124]">
                  Graz, Austria
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#4E4B5B]">
                  <strong className="font-semibold text-[#151124]">
                    {OFFICIAL_CONTACT.company}
                  </strong>
                  <br />
                  {OFFICIAL_CONTACT.street}
                  <br />
                  {OFFICIAL_CONTACT.postalCity}, {OFFICIAL_CONTACT.country}
                </p>
                <p className="mt-4 text-[13px] text-[#666473] tabular-nums">
                  {OFFICIAL_CONTACT.coordinates}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-[#E6EAF0] pt-6">
                <a
                  href={OFFICIAL_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[44px] items-center justify-center gap-2 bg-[#151124] px-5 text-[13px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#2A2442]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={OFFICIAL_CONTACT.osmLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[44px] items-center justify-center gap-2 border border-[#CFD6E0] px-5 text-[13px] font-semibold uppercase tracking-[0.05em] text-[#151124] transition-colors hover:border-[#151124]"
                >
                  <span>View on OpenStreetMap</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative min-h-[340px] border border-[#DCE2EA] bg-[#E8EDF3] lg:col-span-8 lg:min-h-[420px]">
              {!mapLoaded && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#E8EDF3] text-[#4E4B5B]">
                  <MapPin
                    className="h-7 w-7 text-[#151124]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium">
                    Puchstraße 17, 8020 Graz, Austria
                  </span>
                </div>
              )}
              <iframe
                title="Map showing Metaloop Europe GmbH at Puchstraße 17, 8020 Graz, Austria"
                src={OFFICIAL_CONTACT.osmEmbedUrl}
                onLoad={() => setMapLoaded(true)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className={`relative z-10 h-full min-h-[340px] w-full border-0 transition-opacity duration-200 lg:min-h-[420px] ${
                  mapLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — Final CTA */}
      <SolutionDarkCta
        title="Trade your scrap the smart way. Discover Metaloop."
        primaryLabel="Get a quote"
        onPrimary={onOpenQuote}
        secondaryLabel="Call +49 30 2192 5897"
        onSecondary={() => {
          window.location.href = OFFICIAL_CONTACT.phoneHref;
        }}
      />
    </div>
  );
}
