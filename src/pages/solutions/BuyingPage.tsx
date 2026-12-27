import { Leaf, Network, SlidersHorizontal, Truck } from 'lucide-react';
import {
  PixelIconBadge,
  SolutionCaseStudyBand,
  SolutionCrossLink,
  SolutionDarkCta,
  SolutionHero,
  SolutionPortalSection,
} from '../../components/solutions/SolutionBlocks.tsx';
import { SOLUTION_IMAGES } from '../../data/solutionsData.ts';
import { SOLUTION_ROUTES } from '../../lib/router.ts';
import type { CaseStudy } from '../../data/siteData.ts';

interface BuyingPageProps {
  onOpenQuote: () => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onNavigate: (href: string) => void;
}

export function BuyingPage({
  onOpenQuote,
  onSelectCaseStudy,
  onNavigate,
}: BuyingPageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Buying Hero */}
      <SolutionHero
        title="Premium Metal Scrap for Your Business Needs"
        paragraphs={[
          'Are you searching for high-quality metal scrap to meet your business demands?',
          'Look no further than our All-In-One Solution that offers your business a reliable and efficient way to source secondary raw materials.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        image={SOLUTION_IMAGES.buyingHero}
        imageAlt="Molten metal foundry glowing brightly with sparks"
        imagePosition="center 40%"
      />

      {/* 2. Timely Material Supply Intro */}
      <section className="bg-[#F0F5FA] pt-20 pb-12 lg:pt-24 lg:pb-16">
        <div className="mx-auto max-w-[920px] px-5 text-center sm:px-8">
          <h2 className="text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
            Streamline Your Operations with our Timely Material Supply
          </h2>
        </div>
      </section>

      {/* 3–4. Matchmaking Technology & Logistics Support 2-column row */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-5 sm:px-8 md:grid-cols-2 lg:gap-20 lg:px-12">
          <div>
            <PixelIconBadge accentPosition="top-right">
              <Network className="h-12 w-12 stroke-[1.75]" />
            </PixelIconBadge>
            <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
              Get the best price with our matchmaking technology
            </h3>
            <ul className="mt-5 space-y-3 pl-5 text-[16px] leading-[1.65] text-[#4E4B5B] list-disc marker:text-[#151124]/60">
              <li>
                Why settle for less? Get the best deals for the materials you
                need with our assistance.
              </li>
              <li>
                Our matchmaking platform connects smelters and foundries with
                vetted industrial suppliers across Europe, extending sourcing
                beyond regional limits.
              </li>
            </ul>
          </div>

          <div>
            <PixelIconBadge accentPosition="bottom-right">
              <Truck className="h-12 w-12 stroke-[1.75]" />
            </PixelIconBadge>
            <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
              Simplify your operations with our logistics support
            </h3>
            <ul className="mt-5 space-y-3 pl-5 text-[16px] leading-[1.65] text-[#4E4B5B] list-disc marker:text-[#151124]/60">
              <li>
                We coordinate pickup, cross-border customs, intermodal freight,
                quality verification, and on-time delivery directly to your
                furnace or yard.
              </li>
              <li>
                One single partner and contract removes daily friction across
                procurement and transport teams.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Customer Case Studies dark band */}
      <SolutionCaseStudyBand
        heading="See how our customers transformed their business"
        ctaLabel="EXPLORE OUR CASE STUDIES"
        theme="dark"
        showCards={false}
        onSelectCaseStudy={onSelectCaseStudy}
        onExploreAll={() => onNavigate('/case-studies/')}
      />

      {/* 6. Metaloop Portal Split */}
      <SolutionPortalSection
        variant="buying"
        title="Manage your business with ease & confidence using the Metaloop Portal"
        description="Gain complete visibility over your incoming secondary raw materials, quality grades, notes, and certificates. Coordinate deliveries across local and international plants and stay connected with your dedicated Metaloop account team."
        bgClass="bg-[#F7FAFC]"
      />

      {/* 7–8. Tailored Solutions & Environmental Benefits */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-5 sm:px-8 md:grid-cols-2 lg:gap-20 lg:px-12">
          <div>
            <PixelIconBadge accentPosition="top-left">
              <SlidersHorizontal className="h-12 w-12 stroke-[1.75]" />
            </PixelIconBadge>
            <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
              Enjoy tailored solutions that meet your specific needs
            </h3>
            <p className="mt-5 text-[16px] leading-[1.65] text-[#4E4B5B]">
              Every business is unique, and we understand that. Our tailored
              solutions ensure you get the material you require on a schedule
              that suits you—whether you need a specific alloy chemistry or a
              personalized recurring delivery plan.
            </p>
          </div>

          <div>
            <PixelIconBadge accentPosition="top-right">
              <Leaf className="h-12 w-12 stroke-[1.75]" />
            </PixelIconBadge>
            <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
              Reduce your costs and environmental impact with our metal scrap
            </h3>
            <p className="mt-5 text-[16px] leading-[1.65] text-[#4E4B5B]">
              Our premium secondary raw materials offer a cost-effective and
              environmentally-friendly alternative to virgin materials. By
              choosing our approach, you lower Scope 3 emissions and unit costs
              simultaneously.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Buyer-Specific Final CTA */}
      <SolutionDarkCta
        title="We are dedicated to maximizing your profits and simplifying your operations as a buyer"
        subtitleOne="Focus on your core business, while we take care of your metal scrap, from start to finish."
        subtitleTwo="Looking to take your business to the next level? Our team is here to help."
        primaryLabel="START NOW"
        onPrimary={onOpenQuote}
        secondaryLabel="LET'S CHAT"
        onSecondary={() => onNavigate('/contact-us/')}
      />

      {/* Cross-link to Selling */}
      <SolutionCrossLink
        heading="Are you a seller looking for a more streamlined sales and logistics process?"
        ctaLabel="EXPLORE OUR SELLING SOLUTIONS"
        onAction={() => onNavigate(SOLUTION_ROUTES.selling)}
      />
    </div>
  );
}
