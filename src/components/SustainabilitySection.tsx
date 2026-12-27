import { motion } from 'framer-motion';
import { IMAGES } from '../data/siteData.ts';

export function SustainabilitySection() {
  return (
    <section
      id="sustainability"
      className="relative flex min-h-[460px] items-center overflow-hidden bg-[#151124] py-[100px] text-white sm:min-h-[600px] lg:min-h-[700px]"
    >
      <img
        src={IMAGES.sustainabilityGlobe}
        alt="Glass globe resting on lush green forest moss"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-95"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151124]/65 via-[#151124]/25 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <h2 className="text-balance text-3xl font-medium leading-[1.18] tracking-[-0.015em] text-white sm:text-[40px]">
            Reduce your costs and environmental impact with our metal scrap
          </h2>
          <p className="mt-6 max-w-xl text-base leading-[1.65] text-white/92 sm:text-[20px]">
            Our premium secondary raw materials offer a cost-effective and
            environmentally-friendly alternative to virgin materials. By choosing
            our approach, you can reduce your costs and environmental impact.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
