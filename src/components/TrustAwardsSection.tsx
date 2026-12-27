import { AwardLogoCell } from './AwardLogos.tsx';
import { PartnerWordmark } from './PartnerLogos.tsx';
import { AWARD_LOCKUPS, PARTNER_NAMES } from '../data/siteData.ts';

export function TrustAwardsSection() {
  const repeatedPartners = [...PARTNER_NAMES, ...PARTNER_NAMES];

  return (
    <section id="trust-awards" className="bg-[#151124] pt-20 sm:pt-28 text-white">
      <div className="mx-auto max-w-4xl px-5 pb-16 text-center sm:px-8">
        <h2 className="text-balance text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-white sm:text-[40px]">
          ONE trusted companion for ALL your operations
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/72 sm:text-[20px]">
          We understand the challenges faced by teams that work with metal scrap
          and we are here to help, from start to finish.
        </p>
      </div>

      {/* Full-width 4x2 hairline dark grid matching metaloop.com */}
      <div className="grid grid-cols-2 border-y border-white/25 md:grid-cols-4">
        {AWARD_LOCKUPS.map((award) => (
          <div
            key={award.id}
            className="border-b border-r border-white/25 last:border-r-0 md:[&:nth-child(4n)]:border-r-0 md:[&:nth-child(n+5)]:border-b-0"
          >
            <AwardLogoCell award={award} />
          </div>
        ))}
      </div>

      {/* #2C293A Infinite Partner Marquee with 50px gap matching reference */}
      <div className="mt-[50px] flex h-[128px] items-center overflow-hidden bg-[#2C293A] border-y border-white/8">
        <div className="animate-marquee items-center">
          {repeatedPartners.map((name, idx) => (
            <PartnerWordmark key={`${name}-${idx}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}
