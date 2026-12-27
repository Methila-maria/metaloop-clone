import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  SolutionDarkCta,
  SolutionHero,
} from '../../components/solutions/SolutionBlocks.tsx';
import { METALS_DATA, type MetalSlug } from '../../data/catalogData.ts';
import { withBase } from '../../lib/router.ts';

interface MetalDetailPageProps {
  slug: MetalSlug;
  onOpenQuote: () => void;
  onNavigate: (href: string) => void;
}

const RELATED_SOLUTIONS = [
  { label: 'Buying Solutions', href: '/solutions/buying/' },
  { label: 'Selling Solutions', href: '/solutions/selling/' },
  { label: 'Logistics', href: '/solutions/logistics/' },
  { label: 'Financing', href: '/solutions/financing/' },
] as const;

export function MetalDetailPage({
  slug,
  onOpenQuote,
  onNavigate,
}: MetalDetailPageProps) {
  const data = METALS_DATA[slug];

  return (
    <div className="bg-white text-[#151124]">
      <SolutionHero
        eyebrow={data.eyebrow}
        title={data.title}
        paragraphs={[data.description]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        secondaryCtaLabel="CONTACT US"
        onSecondaryCta={() => onNavigate('/contact-us/')}
        image={data.image}
        imageAlt={data.imageAlt}
        heightClass="min-h-[420px] sm:min-h-[480px] lg:h-[520px]"
      />

      {/* Breadcrumb bar */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-[#E6EAF0] bg-[#F8FAFC] py-3.5 text-[12.5px] text-[#5B5866]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2 px-5 sm:px-8 lg:px-12">
          <a
            href={withBase('/')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#151124]"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span>Metals</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[#151124]">
            {data.eyebrow.replace('Metals · ', '')}
          </span>
        </div>
      </nav>

      {/* Overview & Common Grades */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-[28px] font-medium leading-[1.22] tracking-[-0.015em] text-[#151124] sm:text-[34px]">
              Streamlined management from pickup to settlement
            </h2>
            {data.overview.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[16px] leading-[1.68] text-[#4E4B5B]"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-4">
              {RELATED_SOLUTIONS.map((item) => (
                <a
                  key={item.href}
                  href={withBase(item.href)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href);
                  }}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#151124] underline decoration-[#52F597] decoration-2 underline-offset-4 transition-colors hover:text-[#1A9E57]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <aside className="bg-[#151124] p-7 text-white sm:p-8 lg:col-span-5">
            <h3 className="text-[18px] font-medium text-white">
              Typical material categories
            </h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-white/70">
              Availability and pricing depend on grade, volume, location, and
              current market conditions. Request a quote for exact offers.
            </p>
            <ul className="mt-6 space-y-3.5 border-t border-white/10 pt-5">
              {data.commonGrades.map((grade) => (
                <li
                  key={grade}
                  className="flex items-start gap-3 text-[15px] text-white/90"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#52F597]"
                    aria-hidden="true"
                  />
                  <span>{grade}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="bg-[#F3F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-[26px] font-medium leading-[1.25] tracking-[-0.01em] text-[#151124] sm:text-[32px]">
            How Metaloop supports your operations
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.serviceHighlights.map((item) => (
              <div
                key={item.title}
                className="border border-[#DCE2EA] bg-white p-6"
              >
                <h3 className="text-[17px] font-semibold text-[#151124]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5B5866]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SolutionDarkCta
        title="Ready to request an offer for your material?"
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
        secondaryLabel="CONTACT US"
        onSecondary={() => onNavigate('/contact-us/')}
      />
    </div>
  );
}
