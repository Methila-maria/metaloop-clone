import { motion } from 'framer-motion';
import { IMAGES } from '../data/siteData.ts';

interface PortalSplitSectionProps {
  onOpenQuote: () => void;
}

export function PortalSplitSection({ onOpenQuote }: PortalSplitSectionProps) {
  return (
    <section className="bg-[#151124] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden bg-[#2C293A]"
        >
          <img
            src={IMAGES.copperBales}
            alt="Compressed recycled copper scrap bales inside an industrial warehouse"
            className="aspect-square w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <h2 className="text-balance text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-white sm:text-[40px]">
            Effortlessly manage your materials: predictable, consistent, and all
            in one place
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75 sm:text-[22px]">
            Secure your production flow and cover all your metal scrap needs
          </p>
          <p className="mt-5 text-base leading-[1.7] text-white/72">
            Gain enhanced visibility over your material at a local and global
            level through the Metaloop Portal and experience the convenience of
            having a single partner who fulfills all your requirements.
          </p>

          <button
            type="button"
            onClick={onOpenQuote}
            className="mt-8 inline-flex h-[46px] items-center justify-center bg-[#52F597] px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#9EF9C5]"
          >
            REQUEST QUOTE
          </button>
        </motion.div>
      </div>
    </section>
  );
}
