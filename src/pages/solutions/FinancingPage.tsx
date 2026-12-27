import {
  BadgeDollarSign,
  Cog,
  Hourglass,
  ShieldCheck,
} from 'lucide-react';
import {
  PixelIconBadge,
  SolutionCaseStudyBand,
  SolutionDarkCta,
  SolutionHero,
} from '../../components/solutions/SolutionBlocks.tsx';
import { FINANCING_PILLARS, SOLUTION_IMAGES } from '../../data/solutionsData.ts';
import type { CaseStudy } from '../../data/siteData.ts';

interface FinancingPageProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
  onNavigate: (href: string) => void;
}

const ICONS = {
  cash: Cog,
  timing: Hourglass,
  capital: BadgeDollarSign,
  risk: ShieldCheck,
} as const;

const ACCENTS = {
  cash: 'top-right',
  timing: 'top-right',
  capital: 'bottom-right',
  risk: 'top-right',
} as const;

export function FinancingPage({
  onSelectCaseStudy,
  onNavigate,
}: FinancingPageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Financing Hero */}
      <SolutionHero
        title="Unlock opportunities and grow your business with our financing solutions"
        primaryCtaLabel="CONTACT US"
        onPrimaryCta={() => onNavigate('/contact-us/')}
        image={SOLUTION_IMAGES.financingHero}
        imageAlt="Stacked metallic coins overlaid with glowing green financial candlestick chart"
      />

      {/* 2–6. Centered 2x2 Financing Benefits Grid matching ref-fin-mid.png */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <h2 className="mx-auto max-w-[820px] text-center text-[1.9rem] font-medium leading-[1.22] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
            Our Financing Solutions are designed to help you gain a competitive
            advantage
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-16 sm:grid-cols-2">
            {FINANCING_PILLARS.map((item) => {
              const Icon = ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className="mx-auto flex max-w-[400px] flex-col items-center text-center"
                >
                  <PixelIconBadge accentPosition={ACCENTS[item.id]} size="lg">
                    <Icon className="h-14 w-14 stroke-[1.65]" />
                  </PixelIconBadge>
                  <h3 className="mt-6 text-[22px] font-medium text-[#151124] sm:text-[24px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4E4B5B]">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7–8. Split Fintech Visual + Customized Credit Terms */}
      <section className="bg-[#EBF1F8] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-[#151124] shadow-[0_20px_54px_rgba(21,17,36,0.16)]">
              <img
                src={SOLUTION_IMAGES.financingNetwork}
                alt="Institutional financial network with glowing emerald light streams"
                className="h-[340px] w-full object-cover sm:h-[420px]"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-[1.85rem] font-medium leading-[1.22] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
              Experience seamless financial services that empower your business
              to thrive
            </h2>
            <p className="mt-6 max-w-[540px] text-[16px] leading-[1.7] text-[#4E4B5B] sm:text-[18px]">
              Maximize your profits with customized credit terms, flexible
              payment options, and insurance possibilities, all tailored to meet
              your unique needs.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { label: 'Payout Option', value: 'Fast-Track' },
                { label: 'Credit Coverage', value: 'Insured' },
                { label: 'Settlement', value: 'Multi-Currency' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-4 border-[#52F597] bg-white px-4 py-3 shadow-sm"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5A5766]">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-[16px] font-bold text-[#151124]">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/contact-us/')}
              className="mt-9 inline-flex h-[46px] items-center justify-center bg-[#52F597] px-8 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
            >
              CONTACT US
            </button>
          </div>
        </div>
      </section>

      {/* 9. Customer Case Studies */}
      <SolutionCaseStudyBand
        heading="See how our customers transformed their business"
        ctaLabel="EXPLORE OUR CASE STUDIES"
        theme="light"
        showCards
        studyIds={['financial-flexibility', 'increasing-revenue', 'improving-production']}
        onSelectCaseStudy={onSelectCaseStudy}
        onExploreAll={() => onNavigate('/case-studies/')}
      />

      {/* 10. Final Financing CTA */}
      <SolutionDarkCta
        title="Turn flexible financing into a competitive advantage for your metal operations"
        subtitleOne="Speak with our finance specialists about tailored credit lines and settlement timing."
        primaryLabel="CONTACT US"
        onPrimary={() => onNavigate('/contact-us/')}
        secondaryLabel="LOG IN TO PORTAL"
        onSecondary={() => onNavigate('/login/')}
      />
    </div>
  );
}
