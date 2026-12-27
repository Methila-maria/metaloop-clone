import {
  CarFront,
  Cog,
  Globe2,
  Handshake,
} from 'lucide-react';
import {
  PixelIconBadge,
  SolutionCaseStudyBand,
  SolutionDarkCta,
  SolutionHero,
  SolutionPortalSection,
} from '../../components/solutions/SolutionBlocks.tsx';
import { SOLUTION_IMAGES } from '../../data/solutionsData.ts';
import type { CaseStudy } from '../../data/siteData.ts';

interface AutomotivePageProps {
  onOpenQuote: () => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onNavigate: (href: string) => void;
}

export function AutomotivePage({
  onOpenQuote,
  onSelectCaseStudy,
  onNavigate,
}: AutomotivePageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Automotive Hero */}
      <SolutionHero
        title="Reliable Automotive Scrap Metal Solutions"
        paragraphs={[
          'Streamlining Your Scrap Management to Keep Production on Track.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        image={SOLUTION_IMAGES.autoHero}
        imageAlt="Modern automotive assembly line with car chassis suspended overhead"
      />

      {/* 2–5. 2x2 Feature Grid on #F0F5FA matching live Automotive page */}
      <section className="bg-[#F0F5FA] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-x-16 gap-y-16 md:grid-cols-2">
            {/* Not just traders */}
            <div>
              <PixelIconBadge accentPosition="top-right">
                <Handshake className="h-12 w-12 stroke-[1.75]" />
              </PixelIconBadge>
              <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
                Not just traders - we are true scrap metal partners
              </h3>
              <ul className="mt-5 space-y-3 pl-5 text-[16px] leading-[1.65] text-[#4E4B5B] list-disc marker:text-[#151124]/60">
                <li>
                  Handling immense operations and large quantities for top-tier
                  industry leaders is our specialty. We cover everything, from
                  pick-up to payment.
                </li>
                <li>
                  Our dedicated personnel offers on- and off-site assistance,
                  optimizing your logistics for maximum efficiency.
                </li>
                <li>
                  Efficiently sort and transport different material qualities
                  with our support, saving time and resources.
                </li>
              </ul>
            </div>

            {/* Reliability for uninterrupted production */}
            <div>
              <PixelIconBadge accentPosition="bottom-right">
                <Cog className="h-12 w-12 stroke-[1.75]" />
              </PixelIconBadge>
              <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
                Reliability for uninterrupted production
              </h3>
              <ul className="mt-5 space-y-3 pl-5 text-[16px] leading-[1.65] text-[#4E4B5B] list-disc marker:text-[#151124]/60">
                <li>
                  Enjoy operations that run seamlessly, from start to end.
                </li>
                <li>
                  Our pick-up and delivery services adhere to your precise
                  schedule.
                </li>
                <li>
                  We leave no room for surprises that could disrupt your
                  production or cause unnecessary delays.
                </li>
              </ul>
            </div>

            {/* Best price at no effort */}
            <div>
              <PixelIconBadge accentPosition="top-left">
                <Globe2 className="h-12 w-12 stroke-[1.75]" />
              </PixelIconBadge>
              <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
                Best price at no effort
              </h3>
              <p className="mt-5 text-[16px] leading-[1.65] text-[#4E4B5B]">
                You will always have the best price thanks to Metaloop&apos;s
                network of hundreds of buyers and sellers across Europe. Our
                digital tendering matches your specific alloy grades to the
                optimal smelter without extra administrative workload.
              </p>
            </div>

            {/* Experience */}
            <div>
              <PixelIconBadge accentPosition="bottom-right">
                <CarFront className="h-12 w-12 stroke-[1.75]" />
              </PixelIconBadge>
              <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
                Experience
              </h3>
              <p className="mt-5 text-[16px] leading-[1.65] text-[#4E4B5B]">
                We&apos;ve partnered with leading companies in the automotive
                sector, expertly managing complex scrap streams from stamping,
                body-in-white, and powertrain plants with strict audit and
                compliance standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Metaloop Portal */}
      <SolutionPortalSection
        variant="automotive"
        title="Sell Your Scrap with Confidence Using the Metaloop Portal"
        description="Get full transparency over every aluminum and steel shipment leaving your plant. Track live container pickups, access signed Annex VII documents, review weighbridge tickets, and coordinate multi-site schedules from one centralized hub."
        bgClass="bg-white"
      />

      {/* 7. Manufacturer Benefits & Final CTA */}
      <SolutionDarkCta
        title="We are dedicated to maximizing your profits and simplifying your operations as a manufacturer."
        subtitleOne="Focus on your core business, while we take care of your metal scrap, from start to finish."
        subtitleTwo="Looking to take your business to the next level? Our team is here to help."
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
      />

      {/* 8. Customer Case Studies */}
      <SolutionCaseStudyBand
        heading="See how our solutions have worked for other businesses"
        ctaLabel="EXPLORE CASE STUDIES"
        theme="light"
        showCards
        studyIds={['driving-efficiency', 'securing-supply', 'overcoming-global-challenges']}
        onSelectCaseStudy={onSelectCaseStudy}
        onExploreAll={() => onNavigate('/case-studies/')}
      />

      {/* 9. Aluminum Specialist Contact Section */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-10 px-5 sm:flex-row sm:px-8 lg:gap-14">
          <div className="relative h-44 w-44 shrink-0 overflow-hidden bg-[#E8EDF3] shadow-[0_14px_34px_rgba(21,17,36,0.12)] sm:h-52 sm:w-52">
            <img
              src={SOLUTION_IMAGES.specialistPaul}
              alt="Paul — Aluminum Specialist at Metaloop"
              className="h-full w-full object-cover object-top"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 right-0 h-5 w-5 bg-[#52F597]"
            />
          </div>

          <div className="text-center sm:text-left">
            <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1A9E57]">
              Automotive &amp; Aluminum Specialist
            </div>
            <h2 className="mt-2 text-[28px] font-medium leading-[1.25] text-[#151124] sm:text-[34px]">
              Speak directly with our aluminum expert
            </h2>
            <p className="mt-3 max-w-[520px] text-[16px] leading-[1.65] text-[#4E4B5B]">
              Have recurring stamping offcuts, cast aluminum, or multi-plant
              tender volumes? Arrange a focused call with Paul to design a
              reliable scrap off-take program for your production lines.
            </p>
            <button
              type="button"
              onClick={onOpenQuote}
              className="mt-7 inline-flex h-[48px] items-center justify-center bg-[#52F597] px-8 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
            >
              ARRANGE A CALL WITH PAUL
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
