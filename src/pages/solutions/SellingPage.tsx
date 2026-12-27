import { Leaf, Network, SlidersHorizontal, Truck } from 'lucide-react';
import {
  PixelIconBadge,
  SolutionCaseStudyBand,
  SolutionCrossLink,
  SolutionDarkCta,
  SolutionHero,
  SolutionPortalSection,
} from '../../components/solutions/SolutionBlocks.tsx';
import { SELLING_FIVE_STEPS, SOLUTION_IMAGES } from '../../data/solutionsData.ts';
import { SOLUTION_ROUTES } from '../../lib/router.ts';
import type { CaseStudy } from '../../data/siteData.ts';

interface SellingPageProps {
  onOpenQuote: () => void;
  onSelectCaseStudy: (study: CaseStudy) => void;
  onNavigate: (href: string) => void;
}

export function SellingPage({
  onOpenQuote,
  onSelectCaseStudy,
  onNavigate,
}: SellingPageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Selling Hero */}
      <SolutionHero
        title="Boost your bottom line with our all-in-one solution for metal scrap"
        paragraphs={[
          'Are you tired of dealing with the hassle of selling metal scrap? Do you want to streamline your operations and get the best price for your materials?',
          'Look no further than our All-In-One Solution.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        image={SOLUTION_IMAGES.sellingHero}
        imageAlt="Compressed dark aluminum and steel metal scrap bales"
      />

      {/* 2–3. Signature "WITH METALOOP" 5-Step Process matching ref-sell-steps.png */}
      <section className="bg-[#EBF1F8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <h2 className="mx-auto max-w-[780px] text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
              Save time and money with metaloop: Only 5 steps needed
            </h2>
            <p className="mt-4 text-[16px] text-[#555264] sm:text-[18px]">
              What usually takes up to 26 steps, takes 5 with Metaloop
            </p>
          </div>

          {/* Giant neon-green WITH METALOOP display banner */}
          <div className="mt-12 overflow-hidden text-center">
            <span
              aria-hidden="true"
              className="block select-none font-['Unbounded',sans-serif] text-[clamp(2rem,7.2vw,6.2rem)] font-black uppercase leading-none tracking-[-0.02em] text-[#52F597]"
            >
              WITH METALOOP
            </span>
          </div>

          {/* 5 Horizontal Numerals with #52F597 base bar & forward chevron arrows */}
          <ol className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {SELLING_FIVE_STEPS.map((step, idx) => {
              const isLast = idx === SELLING_FIVE_STEPS.length - 1;
              return (
                <li key={step.number} className="flex flex-col items-start">
                  <div className="flex items-center gap-3">
                    <div className="relative inline-flex items-baseline">
                      <span className="font-['Unbounded',sans-serif] text-[68px] font-black leading-none tracking-[-0.04em] text-[#151124] lg:text-[78px]">
                        {step.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 -right-2 h-2.5 w-7 bg-[#52F597]"
                      />
                    </div>

                    {isLast ? (
                      <span
                        aria-hidden="true"
                        className="ml-2 mt-8 inline-block h-4 w-4 border-b-[5px] border-r-[5px] border-[#52F597]"
                      />
                    ) : (
                      <svg
                        viewBox="0 0 28 46"
                        fill="none"
                        aria-hidden="true"
                        className="ml-1 h-10 w-6 shrink-0 text-[#52F597]"
                      >
                        <path
                          d="M4 5L22 23L4 41"
                          stroke="currentColor"
                          strokeWidth="7"
                          strokeLinecap="square"
                        />
                      </svg>
                    )}
                  </div>

                  <p className="mt-6 text-[16px] leading-[1.6] text-[#4E4B5B]">
                    {step.text}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4–5. Matchmaking Technology & Logistics Support */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-5 sm:px-8 md:grid-cols-2 lg:gap-20 lg:px-12">
          <div>
            <PixelIconBadge accentPosition="top-right">
              <Network className="h-12 w-12 stroke-[1.75]" />
            </PixelIconBadge>
            <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
              Increase your returns with our matchmaking technology
            </h3>
            <ul className="mt-5 space-y-3 pl-5 text-[16px] leading-[1.65] text-[#4E4B5B] list-disc marker:text-[#151124]/60">
              <li>
                Our advanced technology matches you with the best buyers for
                your metal scrap, ensuring you get the highest price possible.
              </li>
              <li>
                You don&apos;t need to worry about searching for buyers,
                negotiating prices, or coordinating logistics. We take care of
                everything for you.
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
                We handle everything from pick-up to delivery, refinement to
                quality control, and payment. With us as your long-term partner,
                you can simplify your operations and streamline your
                communication. We organize everything, so you can focus on
                running your business.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Dark Case Study Strip */}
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
        variant="selling"
        title="Manage your business with ease & confidence using the Metaloop Portal"
        description="The Metaloop Portal offers complete transparency, giving you full access to transactions, notes, and quality certificates. You can stay connected with your dedicated contacts and stay in control by scheduling pickups and monitoring transport status. International teams can manage and tender their materials seamlessly for a centralized, bird's-eye view."
        bgClass="bg-[#F7FAFC]"
      />

      {/* 7–8. Tailored Solutions & Environmental Impact */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-5 sm:px-8 md:grid-cols-2 lg:gap-20 lg:px-12">
          <div>
            <PixelIconBadge accentPosition="top-left">
              <SlidersHorizontal className="h-12 w-12 stroke-[1.75]" />
            </PixelIconBadge>
            <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-[#151124] lg:text-[32px]">
              Enjoy Tailored Solutions that Meet Your Specific Needs
            </h3>
            <p className="mt-5 text-[16px] leading-[1.65] text-[#4E4B5B]">
              Every business is unique, and we understand that. Our tailored
              solutions ensure you get the support you need when you need it.
              Whether you need help with logistics, quality control, or
              payments, our team of experts has got you covered.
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
              choosing our approach, you can reduce your costs and environmental
              impact.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Seller-Specific Final CTA */}
      <SolutionDarkCta
        title="We are dedicated to maximizing your profits and simplifying your operations as a seller"
        subtitleOne="Focus on your core business, while we take care of your metal scrap, from start to finish."
        subtitleTwo="Looking to get the most out of your metal scrap? Our team is here to help."
        primaryLabel="START NOW"
        onPrimary={onOpenQuote}
        secondaryLabel="LET'S CHAT"
        onSecondary={() => onNavigate('/contact-us/')}
      />

      {/* Cross-link to Buying */}
      <SolutionCrossLink
        heading="Are you a buyer looking for a more streamlined purchasing and logistics process?"
        ctaLabel="EXPLORE OUR BUYING SOLUTIONS"
        onAction={() => onNavigate(SOLUTION_ROUTES.buying)}
      />
    </div>
  );
}
