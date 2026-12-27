import { Compass, Globe2, Users } from 'lucide-react';
import {
  PixelIconBadge,
  SolutionDarkCta,
  SolutionHero,
} from '../../components/solutions/SolutionBlocks.tsx';
import {
  ABOUT_IMAGES,
  LEADERSHIP_TEAM,
  TEAM_PILLARS,
  TEAM_STATS,
} from '../../data/aboutData.ts';

interface OurTeamPageProps {
  onOpenQuote: () => void;
  onNavigate: (href: string) => void;
}

const PILLAR_ICONS = {
  values: Compass,
  collaboration: Users,
  mission: Globe2,
} as const;

export function OurTeamPage({ onOpenQuote, onNavigate }: OurTeamPageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Team Hero */}
      <SolutionHero
        eyebrow="OUR TEAM"
        title="Global DNA for global impact"
        paragraphs={[
          'Metaloop Team — uniting diverse skills, backgrounds, and industry expertise under one mission.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        secondaryCtaLabel="ABOUT METALOOP"
        onSecondaryCta={() => onNavigate('/about-us/')}
        image={ABOUT_IMAGES.teamHero}
        imageAlt="International European team collaborating around a modern office conference table at dusk"
        imagePosition="center 35%"
      />

      {/* 2. Global Team Statistics */}
      <section className="bg-[#151124] py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {TEAM_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border-l-4 border-[#52F597] pl-5"
              >
                <div className="font-['Unbounded',sans-serif] text-[32px] font-black leading-none text-white sm:text-[42px]">
                  {stat.value}
                </div>
                <div className="mt-2.5 text-[14px] font-medium uppercase tracking-[0.06em] text-[#B9B8BD]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 max-w-[820px] space-y-4 text-[17px] leading-[1.7] text-white/85">
            <p>
              We work from 3 continents, 10 different countries, and come from
              18 national backgrounds. We have different skills and passions but
              ONE mission: to future-proof the metal recycling industry by
              making it more efficient and more sustainable — for the benefit of
              people &amp; planet Earth.
            </p>
            <p className="text-[#B9B8BD]">
              Our team includes people aged 21 to 56, offering a unique mix of
              youthful energy and seasoned experience that fosters collaboration
              and knowledge sharing.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Leadership Team — Verified live names & roles with clean monogram frames (no invented headshots) */}
      <section className="bg-[#F0F5FA] py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[760px]">
            <h2 className="text-[2rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px] lg:text-[42px]">
              Our leadership team
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.7] text-[#4E4B5B]">
              Metaloopers bring a wealth of experience from engineering and
              metal recycling to finance. We continuously question the status
              quo in order to forge a more sustainable future for our customers,
              partners, people, and the planet.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_TEAM.map((leader) => (
              <article
                key={leader.name}
                className="flex flex-col border border-[#151124]/10 bg-white"
              >
                <div className="relative flex h-[220px] items-center justify-center bg-[#151124]">
                  <span className="font-['Unbounded',sans-serif] text-[52px] font-extrabold tracking-[0.06em] text-white/95">
                    {leader.initials}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-5 w-5 bg-[#52F597]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-[21px] font-semibold text-[#151124]">
                    {leader.name}
                  </h3>
                  <div className="mt-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-[#1A9E57]">
                    {leader.role}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Team Culture & Values */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {TEAM_PILLARS.map((item, idx) => {
              const Icon = PILLAR_ICONS[item.id];
              return (
                <div key={item.id} className="border-t-2 border-[#151124] pt-7">
                  <PixelIconBadge
                    accentPosition={idx === 1 ? 'bottom-right' : 'top-right'}
                  >
                    <Icon className="h-10 w-10 stroke-[1.75]" />
                  </PixelIconBadge>
                  <h3 className="mt-6 text-[18px] font-bold uppercase tracking-[0.05em] text-[#151124]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.68] text-[#4E4B5B]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <SolutionDarkCta
        title="Let's connect"
        subtitleOne="Have questions about working with Metaloop or joining our international team? Reach out to us directly."
        primaryLabel="CONTACT US"
        onPrimary={onOpenQuote}
        secondaryLabel="EXPLORE IMPACT"
        onSecondary={() => onNavigate('/about-us/impact/')}
      />
    </div>
  );
}
