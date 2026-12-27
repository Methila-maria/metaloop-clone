import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { SolutionHero } from '../../components/solutions/SolutionBlocks.tsx';
import { COUNTRY_OPTIONS, OFFICIAL_CONTACT } from '../../data/contactData.ts';
import {
  BUSINESS_TYPE_OPTIONS,
  METAL_TYPE_OPTIONS,
  QUANTITY_UNIT_OPTIONS,
  QUOTE_FILE_CONSTRAINTS,
  QUOTE_HERO_IMAGE,
  TRANSACTION_TYPE_OPTIONS,
  WHY_CHOOSE_METALOOP_POINTS,
  type BusinessType,
  type MetalType,
  type QuantityUnit,
} from '../../data/quoteData.ts';
import {
  buildQuoteMailtoHref,
  buildQuoteSummaryText,
  formatFileSize,
  INITIAL_QUOTE_VALUES,
  validateAttachmentFiles,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
} from '../../lib/quoteValidation.ts';
import { CONTACT_ROUTE } from '../../lib/router.ts';

interface RequestQuotePageProps {
  onNavigate: (href: string) => void;
}

type SubmitState = 'idle' | 'validation_error' | 'integration_required';

export function RequestQuotePage({ onNavigate }: RequestQuotePageProps) {
  const [values, setValues] = useState<QuoteFormValues>(INITIAL_QUOTE_VALUES);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [attachmentNotices, setAttachmentNotices] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof QuoteFormValues>(
    field: K,
    value: QuoteFormValues[K],
  ) => {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'businessType' && value !== 'Other') {
        next.otherBusinessType = '';
      }
      if (field === 'metalType' && value !== 'Other') {
        next.otherMetalType = '';
      }
      return next;
    });

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (field === 'transactionType') {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.pickupLocation;
        delete next.deliveryLocation;
        return next;
      });
    }
    if (submitState === 'validation_error') {
      setSubmitState('idle');
    }
  };

  const addFiles = (incomingList: FileList | null) => {
    if (!incomingList || incomingList.length === 0) return;
    const incoming = Array.from(incomingList);
    const { accepted, errors: fileErrors } = validateAttachmentFiles(attachments, incoming);

    if (accepted.length > 0) {
      setAttachments((prev) => [...prev, ...(accepted as File[])]);
    }
    setAttachmentNotices(fileErrors);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    addFiles(e.target.files);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const removeAttachment = (indexToRemove: number) => {
    setAttachments((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    setAttachmentNotices([]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateQuoteForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('validation_error');
      const firstKey = Object.keys(validationErrors)[0];
      const firstEl = document.getElementById(`quote-${firstKey}`);
      firstEl?.focus();
      firstEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setErrors({});
    setSubmitting(true);
    setSubmitState('idle');

    // Prepared for backend/email API endpoint integration; no data is transmitted or persisted locally.
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitState('integration_required');
      window.setTimeout(() => {
        document
          .getElementById('quote-status-panel')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }, 450);
  };

  const handleReset = () => {
    setValues(INITIAL_QUOTE_VALUES);
    setAttachments([]);
    setErrors({});
    setAttachmentNotices([]);
    setSubmitState('idle');
    setCopiedSummary(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCopySummary = async () => {
    const summary = buildQuoteSummaryText(values, attachments);
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full border bg-[#F4F6FA] px-3.5 py-2.5 text-[15px] text-[#151124] placeholder:text-[#767384] transition-colors focus:bg-white focus:outline-none ${
      hasError
        ? 'border-[#C82333] focus:border-[#C82333]'
        : 'border-[#CFD6E0] focus:border-[#151124]'
    }`;

  const labelClass = 'mb-1.5 block text-[13px] font-semibold text-[#151124]';
  const errorClass = 'mt-1.5 text-[12.5px] font-medium text-[#C82333]';

  const errorCount = Object.keys(errors).length;
  const isSelling = values.transactionType === 'sell';

  return (
    <div className="bg-white text-[#151124]">
      {/* SECTION 1 — Hero inspired by Metaloop's industrial visual language */}
      <SolutionHero
        eyebrow="Metaloop Pro"
        title="Request a Quote"
        paragraphs={[
          'Tell us about your metal scrap requirements and let our team find the right solution for your business.',
        ]}
        image={QUOTE_HERO_IMAGE}
        imageAlt="Modern European metal recycling bay with stacked copper wire coils, aluminum billets, and steel scrap"
        imagePosition="center 55%"
        heightClass="min-h-[340px] sm:min-h-[390px] lg:h-[430px]"
      />

      {/* SECTION 2 — Sidebar (from metaloop.com/pro/) + Multi-Section Quotation Form */}
      <section className="bg-[#F3F5F9] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Dark Navy Sidebar inspired directly by https://www.metaloop.com/pro/ */}
            <aside className="order-2 space-y-6 lg:sticky lg:top-[160px] lg:order-1 lg:col-span-4">
              <div className="relative bg-[#151124] p-7 text-white sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-4 w-4 bg-[#52F597]"
                />
                <h2 className="text-[22px] font-medium leading-[1.3] text-white">
                  Why choose Metaloop?
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-white/70">
                  Discover what sets Metaloop apart:
                </p>

                <ul className="mt-6 space-y-4">
                  {WHY_CHOOSE_METALOOP_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[14.5px] leading-[1.55] text-white/90">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#52F597]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-7 border-t border-white/10 pt-5 text-[14px] italic leading-[1.6] text-white/75">
                  Take the first step toward a seamless partnership.
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-[14px]">
                  <a
                    href={OFFICIAL_CONTACT.phoneHref}
                    className="flex items-center gap-3 text-white transition-colors hover:text-[#52F597] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#52F597]" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={OFFICIAL_CONTACT.emailHref}
                    className="flex items-center gap-3 text-white transition-colors hover:text-[#52F597]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#52F597]" aria-hidden="true" />
                    <span>{OFFICIAL_CONTACT.email}</span>
                  </a>
                  <div className="flex items-start gap-3 text-white/75">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#52F597]" aria-hidden="true" />
                    <span>
                      {OFFICIAL_CONTACT.company}
                      <br />
                      {OFFICIAL_CONTACT.fullAddress}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border border-[#DCE2EA] bg-white p-6">
                <h3 className="text-[14px] font-semibold text-[#151124]">
                  Official Metaloop Pro
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B5866]">
                  Prefer the live external Metaloop Pro intake portal? You can
                  also submit your inquiry directly there.
                </p>
                <a
                  href={OFFICIAL_CONTACT.quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.04em] text-[#151124] underline decoration-[#52F597] decoration-2 underline-offset-4 transition-colors hover:text-[#1A9E57]"
                >
                  <span>Open metaloop.com/pro</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </aside>

            {/* Right Column — Structured Quotation Form */}
            <div className="order-1 border border-[#DCE2EA] bg-white p-6 sm:p-9 lg:order-2 lg:col-span-8 lg:p-11">
              {submitState === 'integration_required' ? (
                <div
                  id="quote-status-panel"
                  role="status"
                  aria-live="polite"
                  className="scroll-mt-[120px] space-y-6"
                >
                  <div className="flex items-start gap-3.5 border border-[#B8D8C6] bg-[#F1FAF5] p-5">
                    <Info
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1A7F4A]"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-[20px] font-semibold text-[#151124]">
                        Quote request validated — backend integration required
                      </h2>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#353242]">
                        All required fields passed client-side validation. Because
                        no backend or email submission endpoint is connected in
                        this project yet, your quote request was{' '}
                        <strong className="font-semibold text-[#151124]">
                          not sent to a server
                        </strong>{' '}
                        and is not saved to browser storage.
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#DCE2EA] bg-[#F8FAFC] p-5">
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#5B5866]">
                      Request summary
                    </h3>
                    <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-[14px] leading-[1.6] text-[#151124]">
                      {buildQuoteSummaryText(values, attachments)}
                    </pre>
                  </div>

                  {attachments.length > 0 && (
                    <p className="text-[13px] leading-[1.55] text-[#5B5866]">
                      Note: Email draft links cannot carry file attachments
                      automatically. Please attach your {attachments.length}{' '}
                      selected file{attachments.length === 1 ? '' : 's'} manually
                      in your email client before sending.
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#E6EAF0] pt-6">
                    <a
                      href={buildQuoteMailtoHref(
                        OFFICIAL_CONTACT.email,
                        values,
                        attachments,
                      )}
                      className="inline-flex h-[46px] items-center justify-center gap-2 bg-[#52F597] px-6 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Draft in Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex h-[46px] items-center justify-center gap-2 border border-[#151124] px-5 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#151124] hover:text-white"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitState('idle')}
                      className="inline-flex h-[46px] items-center justify-center px-4 text-[13.5px] font-semibold text-[#5B5866] transition-colors hover:text-[#151124]"
                    >
                      Edit Request
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-[46px] items-center justify-center gap-1.5 px-4 text-[13.5px] font-semibold text-[#5B5866] transition-colors hover:text-[#151124]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Start New</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-10">
                  <div>
                    <h2 className="text-[24px] font-medium leading-[1.25] tracking-[-0.01em] text-[#151124] sm:text-[28px]">
                      Quotation Details
                    </h2>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[#5B5866]">
                      Fields marked with <span className="text-[#C82333]">*</span>{' '}
                      are required. Your entries remain in memory and are never
                      stored in browser storage.
                    </p>
                  </div>

                  {submitState === 'validation_error' && errorCount > 0 && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 border border-[#E5B3B8] bg-[#FDF3F4] px-4 py-3.5 text-[14px] text-[#8F1D28]"
                    >
                      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Please review and fix the{' '}
                        <strong className="font-semibold">
                          {errorCount} highlighted field{errorCount === 1 ? '' : 's'}
                        </strong>{' '}
                        below before submitting.
                      </span>
                    </div>
                  )}

                  {/* 01. Personal Information */}
                  <div className="space-y-5 border-t border-[#E6EAF0] pt-8">
                    <h3 className="text-[16px] font-semibold text-[#151124]">
                      01. Personal Information
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="quote-fullName" className={labelClass}>
                          Full Name <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="quote-fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'quote-fullName-err' : undefined}
                          value={values.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Enter your full name"
                          className={inputClass(Boolean(errors.fullName))}
                        />
                        {errors.fullName && (
                          <p id="quote-fullName-err" className={errorClass}>
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="quote-email" className={labelClass}>
                          Business Email <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="quote-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'quote-email-err' : undefined}
                          value={values.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="name@company.com"
                          className={inputClass(Boolean(errors.email))}
                        />
                        {errors.email && (
                          <p id="quote-email-err" className={errorClass}>
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="quote-companyName" className={labelClass}>
                          Company Name <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="quote-companyName"
                          name="companyName"
                          type="text"
                          autoComplete="organization"
                          required
                          aria-invalid={Boolean(errors.companyName)}
                          aria-describedby={
                            errors.companyName ? 'quote-companyName-err' : undefined
                          }
                          value={values.companyName}
                          onChange={(e) => updateField('companyName', e.target.value)}
                          placeholder="Your company legal name"
                          className={inputClass(Boolean(errors.companyName))}
                        />
                        {errors.companyName && (
                          <p id="quote-companyName-err" className={errorClass}>
                            {errors.companyName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="quote-phone" className={labelClass}>
                          Phone Number <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="quote-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'quote-phone-err' : undefined}
                          value={values.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder="+43 316 000 000"
                          className={`${inputClass(Boolean(errors.phone))} tabular-nums`}
                        />
                        {errors.phone && (
                          <p id="quote-phone-err" className={errorClass}>
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="quote-country" className={labelClass}>
                          Country <span className="text-[#C82333]">*</span>
                        </label>
                        <select
                          id="quote-country"
                          name="country"
                          autoComplete="country-name"
                          required
                          aria-invalid={Boolean(errors.country)}
                          aria-describedby={errors.country ? 'quote-country-err' : undefined}
                          value={values.country}
                          onChange={(e) => updateField('country', e.target.value)}
                          className={inputClass(Boolean(errors.country))}
                        >
                          <option value="">Select country</option>
                          {COUNTRY_OPTIONS.map((country) => (
                            <option key={country} value={country}>
                              {country}
                            </option>
                          ))}
                        </select>
                        {errors.country && (
                          <p id="quote-country-err" className={errorClass}>
                            {errors.country}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 02. Business & Transaction Type */}
                  <div className="space-y-5 border-t border-[#E6EAF0] pt-8">
                    <h3 className="text-[16px] font-semibold text-[#151124]">
                      02. Business &amp; Transaction Type
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="quote-businessType" className={labelClass}>
                          Business Type <span className="text-[#C82333]">*</span>
                        </label>
                        <select
                          id="quote-businessType"
                          name="businessType"
                          required
                          aria-invalid={Boolean(errors.businessType)}
                          aria-describedby={
                            errors.businessType ? 'quote-businessType-err' : undefined
                          }
                          value={values.businessType}
                          onChange={(e) =>
                            updateField('businessType', e.target.value as BusinessType | '')
                          }
                          className={inputClass(Boolean(errors.businessType))}
                        >
                          <option value="">Select business type</option>
                          {BUSINESS_TYPE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.businessType && (
                          <p id="quote-businessType-err" className={errorClass}>
                            {errors.businessType}
                          </p>
                        )}
                      </div>

                      <div>
                        <span className={labelClass} id="quote-transaction-label">
                          Transaction Type <span className="text-[#C82333]">*</span>
                        </span>
                        <div
                          role="group"
                          aria-labelledby="quote-transaction-label"
                          className="grid grid-cols-2 border border-[#CFD6E0] bg-[#F4F6FA]"
                        >
                          {TRANSACTION_TYPE_OPTIONS.map((option) => {
                            const active = values.transactionType === option.value;
                            return (
                              <button
                                key={option.value}
                                type="button"
                                aria-pressed={active}
                                onClick={() => updateField('transactionType', option.value)}
                                className={`h-[44px] px-3 text-[13.5px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#151124] ${
                                  active
                                    ? 'bg-[#151124] text-[#52F597]'
                                    : 'text-[#4E4B5B] hover:bg-white hover:text-[#151124]'
                                }`}
                              >
                                {option.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {values.businessType === 'Other' && (
                        <div className="sm:col-span-2">
                          <label htmlFor="quote-otherBusinessType" className={labelClass}>
                            Specify Business Type{' '}
                            <span className="text-[#C82333]">*</span>
                          </label>
                          <input
                            id="quote-otherBusinessType"
                            name="otherBusinessType"
                            type="text"
                            required
                            aria-invalid={Boolean(errors.otherBusinessType)}
                            aria-describedby={
                              errors.otherBusinessType
                                ? 'quote-otherBusinessType-err'
                                : undefined
                            }
                            value={values.otherBusinessType}
                            onChange={(e) =>
                              updateField('otherBusinessType', e.target.value)
                            }
                            placeholder="e.g., Demolition contractor, foundry, or utility"
                            className={inputClass(Boolean(errors.otherBusinessType))}
                          />
                          {errors.otherBusinessType && (
                            <p id="quote-otherBusinessType-err" className={errorClass}>
                              {errors.otherBusinessType}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 03. Material Information */}
                  <div className="space-y-5 border-t border-[#E6EAF0] pt-8">
                    <h3 className="text-[16px] font-semibold text-[#151124]">
                      03. Material Information
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="quote-metalType" className={labelClass}>
                          Metal Type <span className="text-[#C82333]">*</span>
                        </label>
                        <select
                          id="quote-metalType"
                          name="metalType"
                          required
                          aria-invalid={Boolean(errors.metalType)}
                          aria-describedby={
                            errors.metalType ? 'quote-metalType-err' : undefined
                          }
                          value={values.metalType}
                          onChange={(e) =>
                            updateField('metalType', e.target.value as MetalType | '')
                          }
                          className={inputClass(Boolean(errors.metalType))}
                        >
                          <option value="">Select metal type</option>
                          {METAL_TYPE_OPTIONS.map((metal) => (
                            <option key={metal} value={metal}>
                              {metal}
                            </option>
                          ))}
                        </select>
                        {errors.metalType && (
                          <p id="quote-metalType-err" className={errorClass}>
                            {errors.metalType}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="quote-materialQuality" className={labelClass}>
                          Material Quality
                        </label>
                        <input
                          id="quote-materialQuality"
                          name="materialQuality"
                          type="text"
                          value={values.materialQuality}
                          onChange={(e) => updateField('materialQuality', e.target.value)}
                          placeholder="e.g., Grade, alloy, purity, or contamination notes"
                          className={inputClass(false)}
                        />
                      </div>

                      {values.metalType === 'Other' && (
                        <div className="sm:col-span-2">
                          <label htmlFor="quote-otherMetalType" className={labelClass}>
                            Specify Metal Type <span className="text-[#C82333]">*</span>
                          </label>
                          <input
                            id="quote-otherMetalType"
                            name="otherMetalType"
                            type="text"
                            required
                            aria-invalid={Boolean(errors.otherMetalType)}
                            aria-describedby={
                              errors.otherMetalType ? 'quote-otherMetalType-err' : undefined
                            }
                            value={values.otherMetalType}
                            onChange={(e) => updateField('otherMetalType', e.target.value)}
                            placeholder="e.g., Brass, zinc, lead, or nickel alloy"
                            className={inputClass(Boolean(errors.otherMetalType))}
                          />
                          {errors.otherMetalType && (
                            <p id="quote-otherMetalType-err" className={errorClass}>
                              {errors.otherMetalType}
                            </p>
                          )}
                        </div>
                      )}

                      <div>
                        <label htmlFor="quote-estimatedQuantity" className={labelClass}>
                          Estimated Quantity <span className="text-[#C82333]">*</span>
                        </label>
                        <input
                          id="quote-estimatedQuantity"
                          name="estimatedQuantity"
                          type="number"
                          min="0"
                          step="any"
                          inputMode="decimal"
                          required
                          aria-invalid={Boolean(errors.estimatedQuantity)}
                          aria-describedby={
                            errors.estimatedQuantity
                              ? 'quote-estimatedQuantity-err'
                              : undefined
                          }
                          value={values.estimatedQuantity}
                          onChange={(e) =>
                            updateField('estimatedQuantity', e.target.value)
                          }
                          placeholder="e.g., 25"
                          className={`${inputClass(Boolean(errors.estimatedQuantity))} tabular-nums`}
                        />
                        {errors.estimatedQuantity && (
                          <p id="quote-estimatedQuantity-err" className={errorClass}>
                            {errors.estimatedQuantity}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="quote-quantityUnit" className={labelClass}>
                          Unit <span className="text-[#C82333]">*</span>
                        </label>
                        <select
                          id="quote-quantityUnit"
                          name="quantityUnit"
                          required
                          value={values.quantityUnit}
                          onChange={(e) =>
                            updateField('quantityUnit', e.target.value as QuantityUnit)
                          }
                          className={inputClass(false)}
                        >
                          {QUANTITY_UNIT_OPTIONS.map((unit) => (
                            <option key={unit} value={unit}>
                              {unit}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="quote-materialDescription" className={labelClass}>
                          Material Description{' '}
                          <span className="text-[#C82333]">*</span>
                        </label>
                        <textarea
                          id="quote-materialDescription"
                          name="materialDescription"
                          rows={4}
                          required
                          aria-invalid={Boolean(errors.materialDescription)}
                          aria-describedby={
                            errors.materialDescription
                              ? 'quote-materialDescription-err'
                              : undefined
                          }
                          value={values.materialDescription}
                          onChange={(e) =>
                            updateField('materialDescription', e.target.value)
                          }
                          placeholder="Describe form (bales, turnings, coils, shredded), packaging, storage condition, and frequency."
                          className={inputClass(Boolean(errors.materialDescription))}
                        />
                        {errors.materialDescription && (
                          <p id="quote-materialDescription-err" className={errorClass}>
                            {errors.materialDescription}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 04. Logistics Information */}
                  <div className="space-y-5 border-t border-[#E6EAF0] pt-8">
                    <h3 className="text-[16px] font-semibold text-[#151124]">
                      04. Logistics Information
                    </h3>
                    <p className="text-[13.5px] leading-[1.55] text-[#5B5866]">
                      {isSelling
                        ? 'Pickup location is required when selling scrap so we can plan transport.'
                        : 'Delivery location is required when buying material so we can calculate landed cost.'}
                    </p>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="quote-pickupLocation" className={labelClass}>
                          Pickup Location{' '}
                          {isSelling && <span className="text-[#C82333]">*</span>}
                        </label>
                        <input
                          id="quote-pickupLocation"
                          name="pickupLocation"
                          type="text"
                          required={isSelling}
                          aria-invalid={Boolean(errors.pickupLocation)}
                          aria-describedby={
                            errors.pickupLocation ? 'quote-pickupLocation-err' : undefined
                          }
                          value={values.pickupLocation}
                          onChange={(e) => updateField('pickupLocation', e.target.value)}
                          placeholder="City, postal code, country"
                          className={inputClass(Boolean(errors.pickupLocation))}
                        />
                        {errors.pickupLocation && (
                          <p id="quote-pickupLocation-err" className={errorClass}>
                            {errors.pickupLocation}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="quote-deliveryLocation" className={labelClass}>
                          Delivery Location{' '}
                          {!isSelling && <span className="text-[#C82333]">*</span>}
                        </label>
                        <input
                          id="quote-deliveryLocation"
                          name="deliveryLocation"
                          type="text"
                          required={!isSelling}
                          aria-invalid={Boolean(errors.deliveryLocation)}
                          aria-describedby={
                            errors.deliveryLocation
                              ? 'quote-deliveryLocation-err'
                              : undefined
                          }
                          value={values.deliveryLocation}
                          onChange={(e) =>
                            updateField('deliveryLocation', e.target.value)
                          }
                          placeholder="City, postal code, country"
                          className={inputClass(Boolean(errors.deliveryLocation))}
                        />
                        {errors.deliveryLocation && (
                          <p id="quote-deliveryLocation-err" className={errorClass}>
                            {errors.deliveryLocation}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="quote-preferredSchedule" className={labelClass}>
                          Preferred Schedule
                        </label>
                        <input
                          id="quote-preferredSchedule"
                          name="preferredSchedule"
                          type="text"
                          value={values.preferredSchedule}
                          onChange={(e) =>
                            updateField('preferredSchedule', e.target.value)
                          }
                          placeholder="e.g., Immediate pickup, next month, or recurring monthly loads"
                          className={inputClass(false)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* 05. Additional Information */}
                  <div className="space-y-5 border-t border-[#E6EAF0] pt-8">
                    <h3 className="text-[16px] font-semibold text-[#151124]">
                      05. Additional Information
                    </h3>

                    <div>
                      <label htmlFor="quote-message" className={labelClass}>
                        Message / Special Requirements
                      </label>
                      <textarea
                        id="quote-message"
                        name="message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        placeholder="Include loading constraints, container needs, documentation requirements, or pricing notes."
                        className={inputClass(false)}
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-attachments" className={labelClass}>
                        Material Photos or Documents (Optional)
                      </label>
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        className={`flex flex-col items-center justify-center border border-dashed px-5 py-7 text-center transition-colors ${
                          isDragging
                            ? 'border-[#151124] bg-[#EEF9F3]'
                            : 'border-[#B8C2D1] bg-[#F8FAFC]'
                        }`}
                      >
                        <Upload
                          className="h-5 w-5 text-[#151124]"
                          aria-hidden="true"
                        />
                        <p className="mt-2.5 text-[14px] text-[#353242]">
                          Drag and drop files here, or{' '}
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="font-semibold text-[#151124] underline decoration-[#52F597] decoration-2 underline-offset-4 hover:text-[#1A9E57]"
                          >
                            browse files
                          </button>
                        </p>
                        <p className="mt-1.5 text-[12.5px] text-[#666473]">
                          PDF, JPG, PNG, WEBP, CSV, XLS/XLSX, DOC/DOCX · Max{' '}
                          {QUOTE_FILE_CONSTRAINTS.maxFiles} files · 10 MB each
                        </p>
                        <input
                          ref={fileInputRef}
                          id="quote-attachments"
                          type="file"
                          multiple
                          accept={QUOTE_FILE_CONSTRAINTS.acceptAttr}
                          onChange={handleFileInputChange}
                          className="sr-only"
                        />
                      </div>

                      {attachmentNotices.length > 0 && (
                        <ul
                          role="alert"
                          className="mt-2.5 space-y-1 text-[12.5px] font-medium text-[#C82333]"
                        >
                          {attachmentNotices.map((notice) => (
                            <li key={notice}>{notice}</li>
                          ))}
                        </ul>
                      )}

                      {attachments.length > 0 && (
                        <ul className="mt-3 divide-y divide-[#E6EAF0] border border-[#DCE2EA] bg-white">
                          {attachments.map((file, idx) => (
                            <li
                              key={`${file.name}-${file.size}-${idx}`}
                              className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-[13.5px]"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <FileText
                                  className="h-4 w-4 shrink-0 text-[#5B5866]"
                                  aria-hidden="true"
                                />
                                <span className="truncate font-medium text-[#151124]">
                                  {file.name}
                                </span>
                                <span className="shrink-0 text-[12px] text-[#666473] tabular-nums">
                                  {formatFileSize(file.size)}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeAttachment(idx)}
                                aria-label={`Remove ${file.name}`}
                                className="flex h-7 w-7 shrink-0 items-center justify-center text-[#5B5866] transition-colors hover:text-[#C82333]"
                              >
                                <X className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Submit Actions */}
                  <div className="flex flex-col gap-4 border-t border-[#E6EAF0] pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-[48px] items-center justify-center gap-2 bg-[#52F597] px-8 text-[14px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151124]"
                      >
                        {submitting ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Validating Request...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Quote Request</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex h-[48px] items-center justify-center border border-[#CFD6E0] px-5 text-[13.5px] font-semibold text-[#4E4B5B] transition-colors hover:border-[#151124] hover:text-[#151124]"
                      >
                        Clear Form
                      </button>
                    </div>

                    <p className="text-[12.5px] text-[#666473]">
                      No backend connected · Drafts stay local
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Specialist Contact Assistance */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 border border-[#DCE2EA] bg-[#151124] p-8 text-white sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#52F597]">
                Direct assistance
              </div>
              <h2 className="mt-2.5 text-[26px] font-medium leading-[1.22] tracking-[-0.01em] text-white sm:text-[32px]">
                Need to speak with a specialist directly?
              </h2>
              <p className="mt-3 max-w-[540px] text-[15.5px] leading-[1.6] text-white/78">
                Reach {OFFICIAL_CONTACT.company} in Graz for recurring
                industrial contracts, logistics scheduling, or material grade
                questions.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-6 lg:justify-end">
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={OFFICIAL_CONTACT.phoneHref}
                  className="inline-flex h-[46px] items-center justify-center gap-2 bg-[#52F597] px-6 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Arrange a Call</span>
                </a>
                <a
                  href={OFFICIAL_CONTACT.emailHref}
                  className="inline-flex h-[46px] items-center justify-center gap-2 border-2 border-[#52F597] px-6 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#52F597] hover:text-[#151124] whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact a Specialist</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(CONTACT_ROUTE)}
                className="inline-flex h-[46px] items-center justify-center gap-1.5 px-3 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-white/85 underline underline-offset-4 transition-colors hover:text-[#52F597] whitespace-nowrap"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
