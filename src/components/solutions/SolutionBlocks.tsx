import { type ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, FileText, Truck } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../../data/siteData.ts';
import { SOLUTION_IMAGES } from '../../data/solutionsData.ts';

interface SolutionHeroProps {
  title: string;
  paragraphs?: string[];
  primaryCtaLabel?: string;
  onPrimaryCta?: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCta?: () => void;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  heightClass?: string;
  eyebrow?: string;
}

/** Shared full-bleed hero matching live Metaloop Solutions and About pages */
export function SolutionHero({
  title,
  paragraphs = [],
  primaryCtaLabel,
  onPrimaryCta,
  secondaryCtaLabel,
  onSecondaryCta,
  image,
  imageAlt,
  imagePosition = 'center center',
  heightClass = 'min-h-[520px] sm:min-h-[600px] lg:h-[700px]',
  eyebrow,
}: SolutionHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#151124]">
      <div className={`relative flex items-center ${heightClass}`}>
        <img
          src={image}
          alt={imageAlt}
          style={{ objectPosition: imagePosition }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#151124]/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151124]/92 via-[#151124]/65 to-[#151124]/15" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-10 lg:px-[100px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="max-w-[780px]"
          >
            {eyebrow && (
              <div className="mb-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#52F597]">
                {eyebrow}
              </div>
            )}
            <h1 className="text-[2rem] font-medium leading-[1.18] tracking-[-0.015em] text-white sm:text-[2.65rem] lg:text-[48px] lg:leading-[1.18]">
              {title}
            </h1>

            {paragraphs.length > 0 && (
              <div className="mt-6 max-w-[680px] space-y-2.5 text-[1rem] leading-[1.55] text-white/88 sm:text-[1.125rem] lg:text-[20px]">
                {paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>
            )}

            {(primaryCtaLabel || secondaryCtaLabel) && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {primaryCtaLabel && onPrimaryCta && (
                  <button
                    type="button"
                    onClick={onPrimaryCta}
                    className="inline-flex h-[46px] items-center justify-center bg-[#52F597] px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors duration-150 hover:bg-[#7CF8B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {primaryCtaLabel}
                  </button>
                )}
                {secondaryCtaLabel && onSecondaryCta && (
                  <button
                    type="button"
                    onClick={onSecondaryCta}
                    className="inline-flex h-[46px] items-center justify-center border-2 border-[#52F597] bg-transparent px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#52F597] hover:text-[#151124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {secondaryCtaLabel}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface PixelIconBadgeProps {
  children: ReactNode;
  accentPosition?: 'top-right' | 'top-left' | 'bottom-right';
  size?: 'md' | 'lg';
}

/** Iconic Metaloop bold-stroke black icon framed with a crisp #52F597 pixel corner block */
export function PixelIconBadge({
  children,
  accentPosition = 'top-right',
  size = 'md',
}: PixelIconBadgeProps) {
  const box = size === 'lg' ? 'h-20 w-20' : 'h-16 w-16';
  const corner =
    accentPosition === 'top-left'
      ? '-top-1 -left-1'
      : accentPosition === 'bottom-right'
        ? '-bottom-1 -right-1'
        : '-top-1 -right-1';

  return (
    <div className={`relative inline-flex ${box} items-center justify-center text-[#151124]`}>
      <span
        aria-hidden="true"
        className={`absolute ${corner} h-3.5 w-3.5 bg-[#52F597]`}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface SolutionPortalSectionProps {
  title: string;
  description: string;
  variant?: 'automotive' | 'buying' | 'selling' | 'logistics';
  ctaLabel?: string;
  onCtaClick?: () => void;
  bgClass?: string;
}

/** Authentic Metaloop Portal mockup split section with interactive tab switcher */
export function SolutionPortalSection({
  title,
  description,
  variant = 'selling',
  ctaLabel,
  onCtaClick,
  bgClass = 'bg-white',
}: SolutionPortalSectionProps) {
  const [activeTab, setActiveTab] = useState<'materials' | 'pickups' | 'docs'>(
    variant === 'logistics' ? 'pickups' : 'materials',
  );

  const previewImg =
    variant === 'automotive'
      ? SOLUTION_IMAGES.portalPreviewAlu
      : variant === 'logistics'
        ? SOLUTION_IMAGES.portalPreviewLogistics
        : variant === 'buying'
          ? SOLUTION_IMAGES.portalPreviewCopper
          : SOLUTION_IMAGES.portalPreviewCoils;

  const cards = {
    materials: [
      { id: 'ML-9041', label: 'Aluminum 6063 Extrusions', qty: '24.8 t', status: 'Confirmed' },
      { id: 'ML-9038', label: 'Copper Millberry Wire', qty: '21.5 t', status: 'In Transit' },
    ],
    pickups: [
      { id: 'PK-442', label: 'Graz Plant → Bay 03', qty: '28 Mar · 08:30', status: 'Scheduled' },
      { id: 'PK-439', label: 'Stuttgart Yard → Rail Hub', qty: '30 Mar · 13:00', status: 'En Route' },
    ],
    docs: [
      { id: 'DOC-881', label: 'Annex VII Transfer Form', qty: 'PDF · Verified', status: 'Ready' },
      { id: 'DOC-879', label: 'Weighbridge Certificate', qty: 'PDF · 24.82 t', status: 'Signed' },
    ],
  }[activeTab];

  return (
    <section className={`${bgClass} py-20 lg:py-28 text-[#151124]`}>
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left Portal Browser Window */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-[580px] border border-[#151124]/12 bg-[#F4F7FA] shadow-[0_24px_64px_rgba(21,17,36,0.14)]">
            {/* macOS chrome bar */}
            <div className="flex h-9 items-center justify-between border-b border-[#151124]/10 bg-[#E8EDF3] px-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#151124]/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#151124]/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#151124]/25" />
              </div>
              <span className="text-[11px] font-semibold tracking-wider text-[#151124]/55">
                app.metaloop.com
              </span>
              <span className="h-2 w-2 bg-[#52F597]" />
            </div>

            {/* Navy sub-header + tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#151124] px-5 py-3 text-white">
              <span className="font-['Unbounded',sans-serif] text-[12px] font-extrabold tracking-[0.06em]">
                METALOOP <span className="text-[#52F597]">PORTAL</span>
              </span>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'materials', label: 'Materials' },
                    { id: 'pickups', label: 'Pickups' },
                    { id: 'docs', label: 'Docs' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1 text-[11px] font-semibold uppercase tracking-wide transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#52F597] text-[#151124]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Hero thumbnail + active list */}
            <div className="p-5">
              <div className="relative h-40 overflow-hidden bg-[#151124]">
                <img
                  src={previewImg}
                  alt="Metaloop Portal preview"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151124]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#52F597]">
                      {variant === 'logistics' ? 'Live Fleet Tracking' : 'Active Overview'}
                    </div>
                    <div className="text-sm font-semibold">
                      {activeTab === 'materials'
                        ? '42.3 t Scheduled This Week'
                        : activeTab === 'pickups'
                          ? '2 Active Transport Lanes'
                          : '100% Compliance Verified'}
                    </div>
                  </div>
                  <span className="bg-[#52F597] px-2.5 py-1 text-[10px] font-bold uppercase text-[#151124]">
                    Live
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {cards.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center justify-between gap-3 border border-[#151124]/10 bg-white px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center bg-[#F0F5FA] text-[#151124]">
                        {activeTab === 'docs' ? (
                          <FileText className="h-4 w-4" />
                        ) : activeTab === 'pickups' ? (
                          <Truck className="h-4 w-4" />
                        ) : (
                          <CheckCircle2 className="h-4 w-4" />
                        )}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[#151124]">
                          {row.label}
                        </div>
                        <div className="text-[11px] text-[#5A5766]">
                          {row.id} · {row.qty}
                        </div>
                      </div>
                    </div>
                    <span className="bg-[#52F597]/25 px-2.5 py-1 text-[10px] font-bold uppercase text-[#151124]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Copy Column */}
        <div className="lg:col-span-6">
          <h2 className="text-[1.85rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
            {title}
          </h2>
          <p className="mt-6 max-w-[540px] text-[1rem] leading-[1.7] text-[#4E4B5B] sm:text-[17px]">
            {description}
          </p>
          {ctaLabel && onCtaClick && (
            <button
              type="button"
              onClick={onCtaClick}
              className="mt-8 inline-flex h-[46px] items-center justify-center bg-[#52F597] px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
            >
              {ctaLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

interface SolutionDarkCtaProps {
  title: string;
  subtitleOne?: string;
  subtitleTwo?: string;
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
}

/** Dark navy centered CTA band used across Automotive, Buying, Selling */
export function SolutionDarkCta({
  title,
  subtitleOne,
  subtitleTwo,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
}: SolutionDarkCtaProps) {
  return (
    <section className="bg-[#151124] py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-[920px] px-5 text-center sm:px-8">
        <h2 className="text-[1.85rem] font-medium leading-[1.22] tracking-[-0.015em] text-white sm:text-[36px] lg:text-[40px]">
          {title}
        </h2>
        {subtitleOne && (
          <p className="mt-6 text-[1.05rem] font-normal leading-[1.55] text-[#B9B8BD] sm:text-[20px]">
            {subtitleOne}
          </p>
        )}
        {subtitleTwo && (
          <p className="mt-3 text-[1.05rem] font-medium leading-[1.55] text-[#B9B8BD] sm:text-[20px]">
            {subtitleTwo}
          </p>
        )}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onPrimary}
            className="inline-flex h-[48px] items-center justify-center bg-[#52F597] px-8 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
          >
            {primaryLabel}
          </button>
          {secondaryLabel && onSecondary && (
            <button
              type="button"
              onClick={onSecondary}
              className="inline-flex h-[48px] items-center justify-center border-2 border-[#52F597] bg-transparent px-8 text-[15px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#52F597] hover:text-[#151124]"
            >
              {secondaryLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

interface SolutionCaseStudyBandProps {
  heading: string;
  ctaLabel: string;
  theme?: 'dark' | 'light';
  showCards?: boolean;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onExploreAll: () => void;
  studyIds?: string[];
}

/** Case study banner strip (dark compact or light with featured case study cards) */
export function SolutionCaseStudyBand({
  heading,
  ctaLabel,
  theme = 'dark',
  showCards = false,
  onSelectCaseStudy,
  onExploreAll,
  studyIds,
}: SolutionCaseStudyBandProps) {
  const isDark = theme === 'dark';
  const featured = studyIds
    ? CASE_STUDIES.filter((s) => studyIds.includes(s.id))
    : CASE_STUDIES.slice(0, 3);

  return (
    <section
      className={`${
        isDark ? 'bg-[#151124] text-white' : 'bg-[#F0F5FA] text-[#151124]'
      } py-16 lg:py-20`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div
          className={`flex flex-col items-center gap-6 text-center ${
            !showCards ? 'lg:flex-row lg:justify-between lg:text-left' : ''
          }`}
        >
          <h2
            className={`text-[1.6rem] font-normal leading-[1.3] sm:text-[32px] ${
              isDark ? 'text-white' : 'text-[#151124]'
            }`}
          >
            {heading}
          </h2>
          <button
            type="button"
            onClick={onExploreAll}
            className="inline-flex h-[46px] shrink-0 items-center justify-center bg-[#52F597] px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
          >
            {ctaLabel}
          </button>
        </div>

        {showCards && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featured.map((study) => (
              <article
                key={study.id}
                onClick={() => onSelectCaseStudy(study)}
                className="group flex cursor-pointer flex-col bg-white shadow-[0_8px_28px_rgba(21,17,36,0.08)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="h-[195px] overflow-hidden bg-[#151124]">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <h3 className="text-[17px] font-semibold leading-[1.4] text-[#151124]">
                    {study.title}
                  </h3>
                  <div className="mt-6 flex items-center justify-end gap-1.5 text-[14px] font-semibold text-[#3759F0] underline underline-offset-4">
                    <span>Learn more</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface SolutionCrossLinkProps {
  heading: string;
  ctaLabel: string;
  onAction: () => void;
  bgClass?: string;
}

/** Light horizontal cross-link strip (e.g., Buyer <-> Seller) */
export function SolutionCrossLink({
  heading,
  ctaLabel,
  onAction,
  bgClass = 'bg-[#F0F5FA]',
}: SolutionCrossLinkProps) {
  return (
    <section className={`${bgClass} py-16 lg:py-20 text-[#151124]`}>
      <div className="mx-auto flex max-w-[1000px] flex-col items-center px-5 text-center sm:px-8">
        <h2 className="text-[1.5rem] font-normal leading-[1.35] text-[#151124] sm:text-[32px]">
          {heading}
        </h2>
        <button
          type="button"
          onClick={onAction}
          className="mt-7 inline-flex h-[48px] items-center justify-center bg-[#52F597] px-8 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
