import {
  ArrowRight,
  Award,
  BadgeDollarSign,
  Building2,
  Leaf,
  Layers,
  Network,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Timer,
  Truck,
} from 'lucide-react';
import {
  PixelIconBadge,
  SolutionDarkCta,
  SolutionHero,
  SolutionPortalSection,
} from '../../components/solutions/SolutionBlocks.tsx';
import {
  ABOUT_CORE_SERVICES,
  ABOUT_CREDIBILITY_ITEMS,
  ABOUT_IMAGES,
  ABOUT_WORKING_SMARTER,
} from '../../data/aboutData.ts';
import { SELLING_FIVE_STEPS } from '../../data/solutionsData.ts';

interface AboutMetaloopPageProps {
  onOpenQuote: () => void;
  onNavigate: (href: string) => void;
}

const SERVICE_ICONS = {
  selling: Tag,
  buying: ShoppingCart,
  logistics: Truck,
  financing: BadgeDollarSign,
} as const;

const SMARTER_ICONS = {
  save: Timer,
  silos: Layers,
  resources: Leaf,
} as const;

const CREDIBILITY_ICONS = {
  companies: Building2,
  iso: ShieldCheck,
  growth: Award,
} as const;

export function AboutMetaloopPage({
  onOpenQuote,
  onNavigate,
}: AboutMetaloopPageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Hero */}
      <SolutionHero
        eyebrow="ABOUT METALOOP"
        title="Your all-in-one solution for metal scrap"
        paragraphs={[
          'Focus on your core business, while we take care of everything.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        secondaryCtaLabel="LET'S CHAT"
        onSecondaryCta={() => onNavigate('/contact-us/')}
        image={ABOUT_IMAGES.aboutHero}
        imageAlt="Metallic spiral steel scrap turnings on dark background"
        imagePosition="center center"
      />

      {/* 2. About Metaloop — Market challenge & all-in-one mission */}
      <section className="bg-[#F0F5FA] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5">
            <h2 className="text-[2rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[42px]">
              About Metaloop
            </h2>
            <div className="mt-5 h-1.5 w-14 bg-[#52F597]" />
          </div>

          <div className="space-y-6 text-[16.5px] leading-[1.72] text-[#4E4B5B] lg:col-span-7">
            <p>
              The metal scrap market urgently needs a transformation. Secondary
              raw materials, unlike primary base metals, suffer from a lack of
              central exchange, non-standardized qualities, and too many
              intermediaries. This results in delays and frustration for both
              buyers and sellers.
            </p>
            <p>
              Together, we can change that. As an industrial manufacturer,
              whether you want to buy or sell, you&apos;ll receive our full
              support in managing your metal scrap. We work closely with top
              recyclers and smelters to ensure you make the most of your
              capacity, offering an All-in-One solution tailored to your needs.
            </p>
            <p>
              Our global service extends beyond just quality materials and
              competitive prices; we manage the entire process, allowing you to
              concentrate on your core business.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Save time, money, and energy — 4 core services + 5-step process */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className="text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[42px]">
              Save time, money, and energy
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#4E4B5B] sm:text-[17.5px]">
              In just a few years, we&apos;ve established ourselves as a trusted
              leader in the metal scrap marketplace. How? By digitizing and
              simplifying the entire process, ensuring seamless operations, and
              providing you with tailor-made, unbeatable offers in just 5 key
              steps.
            </p>
          </div>

          {/* 4 Core Services */}
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CORE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id];
              const accent =
                idx % 2 === 0 ? 'top-right' : 'bottom-right';
              return (
                <div
                  key={service.id}
                  className="flex flex-col justify-between border border-[#151124]/10 bg-[#F7FAFC] p-7"
                >
                  <div>
                    <PixelIconBadge accentPosition={accent}>
                      <Icon className="h-11 w-11 stroke-[1.75]" />
                    </PixelIconBadge>
                    <h3 className="mt-6 text-[22px] font-medium text-[#151124]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-[#4E4B5B]">
                      {service.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(service.href)}
                    className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#151124] transition-colors hover:text-[#1A9E57]"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3b. Signature 5-Step Process */}
      <section className="bg-[#EBF1F8] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <h2 className="text-[1.7rem] font-medium leading-[1.25] text-[#151124] sm:text-[32px] lg:text-[36px]">
              Let us handle your metal scrap.
            </h2>
            <p className="mx-auto mt-4 max-w-[740px] text-[15.5px] leading-[1.65] text-[#4E4B5B] sm:text-[17px]">
              We rely on human interaction where it matters most, while
              efficiently automating the rest of the process for your
              convenience.
            </p>
          </div>

          <ol className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {SELLING_FIVE_STEPS.map((step, idx) => {
              const isLast = idx === SELLING_FIVE_STEPS.length - 1;
              return (
                <li key={step.number} className="flex flex-col items-start">
                  <div className="flex items-center gap-3">
                    <div className="relative inline-flex items-baseline">
                      <span className="font-['Unbounded',sans-serif] text-[62px] font-black leading-none tracking-[-0.04em] text-[#151124] lg:text-[72px]">
                        {step.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 -right-2 h-2.5 w-6 bg-[#52F597]"
                      />
                    </div>
                    {!isLast && (
                      <svg
                        viewBox="0 0 28 46"
                        fill="none"
                        aria-hidden="true"
                        className="ml-1 h-9 w-5 shrink-0 text-[#52F597]"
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
                  <p className="mt-5 text-[15px] leading-[1.6] text-[#4E4B5B]">
                    {step.text}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4. How Metaloop Works — Filling the gaps between supply & demand */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <PixelIconBadge accentPosition="top-left" size="lg">
              <Network className="h-14 w-14 stroke-[1.65]" />
            </PixelIconBadge>
            <h2 className="mt-6 text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
              Filling the gaps between supply &amp; demand
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#4E4B5B]">
              In today&apos;s fast-paced business world, time is of the essence.
              That&apos;s why we&apos;ve developed an accelerated process that
              puts your needs first. With technology-enabled supply and demand
              matching, you can be sure that your materials will be handled
              efficiently and effectively.
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#4E4B5B]">
              But technology can never replace the importance of human
              interaction. That&apos;s why we provide you with a dedicated
              contact who is always ready to assist you.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-6">
            {[
              {
                label: 'Technology-Enabled Matchmaking',
                detail:
                  'A data-driven approach and rigorous partner qualification match supply and demand across borders.',
              },
              {
                label: 'Human Interaction Where It Matters',
                detail:
                  'Your dedicated Metaloop contact manages negotiations, schedules, and special requirements directly.',
              },
              {
                label: 'All-in-One Pricing & Logistics',
                detail:
                  'Transparent LME-linked pricing, transport coordination, and flexible financing in one agreement.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="border-l-4 border-[#52F597] bg-[#F0F5FA] p-6"
              >
                <h3 className="text-[18px] font-semibold text-[#151124]">
                  {item.label}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#4E4B5B]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Working smarter, not harder + Portal */}
      <section className="bg-[#F0F5FA] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-center text-[1.9rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[40px]">
            Working smarter, not harder
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {ABOUT_WORKING_SMARTER.map((pillar, idx) => {
              const Icon = SMARTER_ICONS[pillar.id];
              return (
                <div key={pillar.id} className="bg-white p-8">
                  <PixelIconBadge
                    accentPosition={idx === 1 ? 'top-left' : 'top-right'}
                  >
                    <Icon className="h-10 w-10 stroke-[1.75]" />
                  </PixelIconBadge>
                  <h3 className="mt-6 text-[21px] font-medium leading-[1.3] text-[#151124]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.65] text-[#4E4B5B]">
                    {pillar.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SolutionPortalSection
        variant="selling"
        title="One place of truth with the Metaloop Portal"
        description="With our All-In-One solution, you have access to the best pricing, logistics, financing, and a portal that provides you with a local and global overview—empowering purchasing, operations, and finance teams to work together seamlessly."
        bgClass="bg-white"
      />

      {/* 6. Trust and Credibility (verified live facts & Horizon 2020 footnote) */}
      <section className="bg-[#151124] py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <h2 className="mx-auto max-w-[820px] text-center text-[1.9rem] font-medium leading-[1.22] tracking-[-0.015em] text-white sm:text-[36px] lg:text-[40px]">
            Raising the bar: we are committed to future-proof the metal
            recycling industry
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ABOUT_CREDIBILITY_ITEMS.map((item) => {
              const Icon = CREDIBILITY_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className="border border-white/12 bg-[#1D1830] p-8"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-9 w-9 text-[#52F597] stroke-[1.65]" />
                    <span className="font-['Unbounded',sans-serif] text-[13px] font-bold tracking-[0.06em] text-[#52F597]">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[20px] font-semibold leading-[1.35] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#B9B8BD]">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mx-auto mt-12 max-w-[780px] text-center text-[13px] leading-[1.6] text-white/60">
            This project has received funding from the European Union&apos;s
            Research and Innovation Program Horizon 2020 under grant agreements
            nos 816314 and 873076.
          </p>
        </div>
      </section>

      {/* 7. Final CTA */}
      <SolutionDarkCta
        title="Ready to simplify and modernize your metal scrap operations?"
        subtitleOne="Connect with our team to request a quote or learn how our all-in-one solution works for your business."
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
        secondaryLabel="READ FAQ"
        onSecondary={() => onNavigate('/about-us/faq/')}
      />
    </div>
  );
}
