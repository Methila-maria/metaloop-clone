import { Boxes, Cpu, Leaf, Recycle, Route } from 'lucide-react';
import {
  PixelIconBadge,
  SolutionDarkCta,
  SolutionHero,
} from '../../components/solutions/SolutionBlocks.tsx';
import { ABOUT_IMAGES, IMPACT_CATEGORIES } from '../../data/aboutData.ts';

interface ImpactPageProps {
  onOpenQuote: () => void;
  onNavigate: (href: string) => void;
}

const IMPACT_ICONS = {
  substitute: Leaf,
  transport: Route,
  availability: Boxes,
  os: Cpu,
} as const;

export function ImpactPage({ onOpenQuote, onNavigate }: ImpactPageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Impact Hero */}
      <SolutionHero
        eyebrow="SUSTAINABILITY & IMPACT"
        title="Be environmentally friendly & financially smart"
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        secondaryCtaLabel="LET'S CHAT"
        onSecondaryCta={() => onNavigate('/contact-us/')}
        image={ABOUT_IMAGES.impactHero}
        imageAlt="Deep emerald European pine forest canopy emerging from dark mist"
        imagePosition="center 40%"
      />

      {/* 2. Sustainability Introduction */}
      <section className="bg-[#F0F5FA] py-20 lg:py-24">
        <div className="mx-auto max-w-[900px] px-5 text-center sm:px-8">
          <h2 className="text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[42px]">
            Wake-up call: sustainability can no longer be ignored
          </h2>
          <p className="mt-6 text-[16.5px] leading-[1.72] text-[#4E4B5B] sm:text-[18px]">
            In today&apos;s world, success and sustainability go hand in hand,
            and it&apos;s up to every business to take the lead in combating
            climate change.
          </p>
          <p className="mt-4 text-[16.5px] leading-[1.72] text-[#4E4B5B] sm:text-[18px]">
            So sustainability is no longer a choice but a necessity for
            businesses to meet the expectations of consumers and employees, and
            comply with regulations while also driving growth.
          </p>
        </div>
      </section>

      {/* 3 & 4. Problem vs Solution Split with Verified EU / Global CO2 Figures */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
          {/* Problem */}
          <div className="border-t-4 border-[#151124] bg-[#F7FAFC] p-8 sm:p-10">
            <h3 className="text-[26px] font-medium leading-[1.25] text-[#151124] sm:text-[30px]">
              Metals are part of the problem if we are not closing the loop
            </h3>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#4E4B5B]">
              The metals industry is accountable for a significant proportion of
              carbon emissions. Just the steel industry alone is responsible for
              5% of EU and 7% of global CO₂ emissions and faces challenges in
              aligning with the EU&apos;s climate targets.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#151124]/10 pt-6">
              <div>
                <div className="font-['Unbounded',sans-serif] text-[32px] font-black text-[#151124] sm:text-[40px]">
                  5%
                </div>
                <div className="mt-1 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#555264]">
                  of EU CO₂ emissions (steel)
                </div>
              </div>
              <div>
                <div className="font-['Unbounded',sans-serif] text-[32px] font-black text-[#151124] sm:text-[40px]">
                  7%
                </div>
                <div className="mt-1 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#555264]">
                  of global CO₂ emissions (steel)
                </div>
              </div>
            </div>
          </div>

          {/* Solution */}
          <div className="border-t-4 border-[#52F597] bg-[#151124] p-8 text-white sm:p-10">
            <PixelIconBadge accentPosition="top-right">
              <div className="flex h-12 w-12 items-center justify-center bg-[#52F597]/15 text-[#52F597]">
                <Recycle className="h-9 w-9 stroke-[1.75]" />
              </div>
            </PixelIconBadge>
            <h3 className="mt-6 text-[26px] font-medium leading-[1.25] text-white sm:text-[30px]">
              Metals can also be part of the solution
            </h3>
            <p className="mt-5 text-[16px] leading-[1.7] text-white/85">
              Circular economy plays a crucial role in sustainability and metal
              recycling is an essential component of this process. But simply
              recycling metal is no longer sufficient in the face of our modern
              environmental challenges.
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#B9B8BD]">
              To truly make a difference, we know we need to rethink the current
              model. That&apos;s where innovation, efficiency, and transparency
              come into play.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Sustainability at Metaloop — 4 Impact Categories + Overhead Sorted Metals Visual */}
      <section className="bg-[#EBF1F8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className="text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[42px]">
              Sustainability at Metaloop
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#4E4B5B] sm:text-[17.5px]">
              With every optimized truckload, with every simplified in-house
              operation, with every ton of metal scrap made available, we work
              towards a more closed loop and a better future.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {IMPACT_CATEGORIES.map((cat, idx) => {
              const Icon = IMPACT_ICONS[cat.id];
              return (
                <div
                  key={cat.id}
                  className="flex flex-col border border-[#151124]/10 bg-white p-8"
                >
                  <PixelIconBadge
                    accentPosition={idx % 2 === 0 ? 'top-left' : 'top-right'}
                  >
                    <Icon className="h-11 w-11 stroke-[1.75]" />
                  </PixelIconBadge>
                  <h3 className="mt-6 text-[23px] font-medium text-[#151124]">
                    {cat.title}
                  </h3>
                  <p className="mt-3 text-[16px] font-medium text-[#151124]/85">
                    {cat.subtitle}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4E4B5B]">
                    {cat.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Environmental Benefits Visual Split */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-[#151124]">
              <img
                src={ABOUT_IMAGES.impactCircular}
                alt="Overhead view of sorted aluminum extrusions, copper coils, and steel scrap bins"
                className="h-[340px] w-full object-cover sm:h-[430px]"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-[1.75rem] font-medium leading-[1.28] tracking-[-0.015em] text-[#151124] sm:text-[32px] lg:text-[36px]">
              We are set to future-proof the metal recycling industry by making
              it more efficient and more sustainable — for the benefit of people
              &amp; our planet.
            </h2>
            <p className="mt-6 text-[16.5px] leading-[1.7] text-[#4E4B5B]">
              By giving a new life to scrap metal, together with our clients we
              help conserve energy, raw materials, and natural resources.
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#4E4B5B]">
              Thanks to our international network, we provide high-quality
              services and materials, while also prioritizing environmental
              responsibility.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Final Impact CTA */}
      <SolutionDarkCta
        title="Join us."
        subtitleOne="The clock is ticking, but we believe change is still possible."
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
        secondaryLabel="CONTACT US"
        onSecondary={() => onNavigate('/contact-us/')}
      />
    </div>
  );
}
