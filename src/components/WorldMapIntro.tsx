import { motion } from 'framer-motion';
import { LOCALE_COPY, type LanguageCode } from '../data/siteData.ts';

interface WorldMapIntroProps {
  language: LanguageCode;
}

export function WorldMapIntro({ language }: WorldMapIntroProps) {
  const t = LOCALE_COPY[language];

  return (
    <section
      id="world-intro"
      className="relative overflow-hidden bg-[#151124] py-24 sm:py-32 lg:py-40"
    >
      {/* Subtle Europe-centered dark vector world map backdrop */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 1400 620"
          className="h-full w-full object-cover opacity-90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* North Atlantic / Americas silhouette edge */}
          <path
            d="M0 100 L180 70 L250 120 L215 215 L145 270 L95 245 L50 295 L0 260 Z"
            fill="#231E36"
          />
          {/* Greenland / Iceland */}
          <path d="M295 45 L425 25 L455 95 L350 125 Z" fill="#231E36" />
          <path d="M445 145 L495 140 L505 168 L452 172 Z" fill="#231E36" />
          {/* UK & Ireland */}
          <path d="M510 210 L558 195 L575 265 L520 288 Z" fill="#231E36" />
          <path d="M472 238 L504 235 L508 272 L470 278 Z" fill="#231E36" />
          {/* Scandinavia */}
          <path
            d="M625 90 L720 45 L805 68 L790 165 L725 190 L685 150 L645 195 L605 165 Z"
            fill="#26213C"
          />
          {/* Continental Europe detailed mass */}
          <path
            d="M470 305 L535 292 L620 265 L715 235 L830 220 L920 250 L960 330 L915 410 L835 395 L790 425 L750 450 L725 405 L665 445 L625 395 L555 435 L465 425 L455 365 Z"
            fill="#26213C"
          />
          {/* Subtle internal country border hairlines */}
          <path
            d="M575 280 L595 395 M665 250 L680 390 M750 232 L765 395 M520 350 L895 340 M625 305 L760 285 M830 220 L845 390"
            stroke="#151124"
            strokeWidth="2.5"
          />
          {/* North Africa & Mediterranean coast */}
          <path
            d="M430 475 L560 455 L685 485 L795 470 L895 510 L960 620 L380 620 Z"
            fill="#231E36"
          />
          {/* Eastern Europe / Asia west mass */}
          <path
            d="M935 120 L1400 70 L1400 620 L980 620 L955 430 L965 315 L920 235 Z"
            fill="#231E36"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <p className="text-lg leading-[1.65] text-white/90 sm:text-[1.45rem]">
            {t.introP1}
          </p>
          <p className="mx-auto max-w-3xl text-lg leading-[1.65] text-white/88 sm:text-[1.4rem]">
            {t.introP2}
          </p>
          <p className="mx-auto max-w-3xl text-2xl font-normal leading-[1.35] text-white sm:text-[2.1rem]">
            {t.introP3}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
