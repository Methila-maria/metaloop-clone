import {
  CalendarClock,
  ClipboardCheck,
  Clock,
  MousePointerClick,
  SlidersHorizontal,
  Truck,
} from 'lucide-react';
import {
  PixelIconBadge,
  SolutionCaseStudyBand,
  SolutionDarkCta,
  SolutionHero,
  SolutionPortalSection,
} from '../../components/solutions/SolutionBlocks.tsx';
import { LOGISTICS_CAPABILITIES, SOLUTION_IMAGES } from '../../data/solutionsData.ts';
import type { CaseStudy } from '../../data/siteData.ts';

interface LogisticsPageProps {
  onOpenQuote: () => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onNavigate: (href: string) => void;
}

const LOGISTICS_ICONS = {
  pickup: CalendarClock,
  delivery: Truck,
  refinement: ClipboardCheck,
  qc: SlidersHorizontal,
  overview: Clock,
  modify: MousePointerClick,
} as const;

export function LogisticsPage({
  onOpenQuote,
  onSelectCaseStudy,
  onNavigate,
}: LogisticsPageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Logistics Hero */}
      <SolutionHero
        title="Seamless logistics for a competitive edge"
        paragraphs={[
          'Our optimized logistics solution is a game-changer, designed specifically to meet the needs of enterprise clients - small, medium, and large.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        image={SOLUTION_IMAGES.logisticsHero}
        imageAlt="Intermodal shipping container yard with parked white freight trucks at sunset"
        imagePosition="center 55%"
      />

      {/* 2–8. Save Time, Money & Energy + 3x2 Centered Icon Grid matching ref-log-mid.png */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className="text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
              Save time, money, and energy
            </h2>
            <p className="mt-5 text-[16px] leading-[1.68] text-[#4E4B5B] sm:text-[17px]">
              Our optimized logistics solution is a game-changer, designed
              specifically to meet the needs of enterprise clients - small,
              medium, and large. We understand that time is money, which is why
              our logistics process is streamlined to save you both.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {LOGISTICS_CAPABILITIES.map((cap, idx) => {
              const Icon = LOGISTICS_ICONS[cap.id];
              const accentPos =
                idx % 3 === 0 ? 'top-left' : idx % 3 === 1 ? 'top-right' : 'bottom-right';
              return (
                <div
                  key={cap.id}
                  className="mx-auto flex max-w-[300px] flex-col items-center text-center"
                >
                  <PixelIconBadge accentPosition={accentPos} size="lg">
                    <Icon className="h-14 w-14 stroke-[1.65]" />
                  </PixelIconBadge>
                  <h3 className="mt-6 text-[20px] font-medium leading-[1.35] text-[#151124]">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#555264]">
                    {cap.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8–9. "We make it work" split section with aerial highway trucks */}
      <section className="bg-[#EBF1F8] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-[#151124] shadow-[0_20px_54px_rgba(21,17,36,0.16)]">
              <img
                src={SOLUTION_IMAGES.logisticsAerial}
                alt="Aerial view of freight container trucks traveling along a twilight highway"
                className="h-[340px] w-full object-cover sm:h-[430px]"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
              We make it work
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#4E4B5B] sm:text-[17px]">
              From start to finish, we take care of everything. Our team of
              experts coordinates everything from the pick-up to delivery,
              refinement to quality control, and payment. Our goal is to ensure
              that you can focus on your core business while we handle the rest.
            </p>
            <p className="mt-5 text-[16px] font-semibold text-[#151124]">
              While we take care of everything, you:
            </p>
            <ul className="mt-3 space-y-3 pl-5 text-[15.5px] leading-[1.65] text-[#4E4B5B] list-disc marker:text-[#1A9E57]">
              <li>
                <strong className="text-[#151124]">
                  Have a clear overview of all your transactions:
                </strong>{' '}
                This level of transparency gives you complete control over your
                logistics and ensures that you&apos;re always in the know.
              </li>
              <li>
                <strong className="text-[#151124]">
                  Stay connected and get the support you need:
                </strong>{' '}
                Your dedicated contact is just a call or email away.
              </li>
              <li>
                <strong className="text-[#151124]">
                  Take control of your business:
                </strong>{' '}
                Schedule pickups, monitor transport status, receive pick-up
                reminders, and more.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Full Operational Visibility through Metaloop Portal */}
      <SolutionPortalSection
        variant="logistics"
        title="We handle the logistics but you have the control"
        description="Coordinate cross-border carriers, intermodal rail connections, customs documents, and container swaps from one single platform. Monitor live arrivals, adjust schedules as plant output changes, and keep every team aligned."
        ctaLabel="REQUEST QUOTE"
        onCtaClick={onOpenQuote}
        bgClass="bg-white"
      />

      {/* Logistics Case Studies Band */}
      <SolutionCaseStudyBand
        heading="See how our logistics keeps supply chains moving"
        ctaLabel="EXPLORE OUR CASE STUDIES"
        theme="dark"
        showCards={false}
        onSelectCaseStudy={onSelectCaseStudy}
        onExploreAll={() => onNavigate('/case-studies/')}
      />

      {/* 11. Final Logistics CTA */}
      <SolutionDarkCta
        title="Don't let logistics be a barrier to your growth - leave the heavy lifting to us"
        subtitleOne="Our dedicated success managers coordinate every pickup, customs clearance, and delivery on schedule."
        primaryLabel="CONSULT WITH OUR TEAM"
        onPrimary={onOpenQuote}
      />
    </div>
  );
}
