import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { UnlimitedPotentialGraphic } from './BrandMark.tsx';
import { IMAGES, LOCALE_COPY, type LanguageCode } from '../data/siteData.ts';

interface HeroSectionProps {
  language: LanguageCode;
}

export function HeroSection({ language }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const t = LOCALE_COPY[language];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#151124]"
    >
      {/* Full-bleed Molten Foundry Hero matching exact live reference 800px height */}
      <div className="relative flex min-h-[500px] flex-col justify-between sm:min-h-[640px] lg:h-[800px]">
        <motion.div
          style={{ y: bgY }}
          className="pointer-events-none absolute inset-x-0 -top-[8%] -bottom-[8%]"
        >
          <img
            src={IMAGES.heroFoundry}
            alt="Molten metal foundry interior with glowing orange sparks"
            className="h-full w-full object-cover object-[center_42%] opacity-90"
          />
          <div className="absolute inset-0 bg-[#1B1F3A]/28 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#151124]/75 via-[#151124]/28 to-transparent" />
        </motion.div>

        {/* Left-aligned hero copy positioned at exact ~196px below contact strip and x:100px on 1440px */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pt-14 pb-8 sm:px-10 sm:pt-20 lg:justify-start lg:px-[100px] lg:pt-[196px] lg:pb-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-[780px]"
          >
            <h1 className="text-[1.95rem] font-medium leading-[1.18] tracking-[-0.01em] text-white sm:text-[2.65rem] lg:text-[48px] lg:leading-[1.2]">
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-[780px] text-[1rem] font-normal leading-[1.5] text-white/95 sm:text-[1.2rem] lg:mt-6 lg:text-[23px] lg:leading-[1.45]">
              {t.heroSubtitle}
            </p>
          </motion.div>
        </div>

        {/* Giant Solid #52F597 UNLIMITED POTENTIAL aligned at x:100px (1240px wide at 1440px) flush to hero bottom cut */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-0 sm:px-8 lg:px-[100px]">
          <UnlimitedPotentialGraphic className="block h-auto w-full align-bottom" />
        </div>
      </div>
    </section>
  );
}
