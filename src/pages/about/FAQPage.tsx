import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import {
  SolutionDarkCta,
  SolutionHero,
} from '../../components/solutions/SolutionBlocks.tsx';
import { ABOUT_IMAGES, FAQ_CATEGORIES } from '../../data/aboutData.ts';

interface FAQPageProps {
  onOpenQuote: () => void;
  onNavigate: (href: string) => void;
}

export function FAQPage({ onOpenQuote, onNavigate }: FAQPageProps) {
  const [activeCategory, setActiveCategory] = useState<'solutions' | 'about'>(
    'solutions',
  );
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentCategory =
    FAQ_CATEGORIES.find((cat) => cat.id === activeCategory) ??
    FAQ_CATEGORIES[0];

  return (
    <div className="bg-white text-[#151124]">
      {/* 1. FAQ Hero matching brushed metallic hexagon reference */}
      <SolutionHero
        eyebrow="HELP & INFORMATION"
        title="Frequently asked questions"
        image={ABOUT_IMAGES.faqHero}
        imageAlt="Macro brushed stainless steel hexagonal industrial nuts on dark background"
        heightClass="min-h-[340px] sm:min-h-[420px] lg:h-[460px]"
      />

      {/* 2–5. Category Tabs + Interactive Accessible Accordion */}
      <section className="bg-[#F0F5FA] py-20 lg:py-24">
        <div className="mx-auto max-w-[980px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#151124]/12 pb-6 sm:flex-row sm:items-center">
            <div className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#555264]">
              Categories
            </div>
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="flex flex-wrap items-center gap-3"
            >
              {FAQ_CATEGORIES.map((category) => {
                const isActive = category.id === activeCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    id={`faq-tab-${category.id}`}
                    aria-selected={isActive}
                    aria-controls={`faq-panel-${category.id}`}
                    onClick={() => setActiveCategory(category.id)}
                    className={`h-[44px] px-6 text-[13.5px] font-bold uppercase tracking-[0.05em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151124] ${
                      isActive
                        ? 'bg-[#151124] text-[#52F597]'
                        : 'border border-[#151124]/20 bg-white text-[#151124] hover:border-[#151124]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`faq-panel-${currentCategory.id}`}
            aria-labelledby={`faq-tab-${currentCategory.id}`}
            className="mt-10"
          >
            <h2 className="text-[26px] font-medium text-[#151124] sm:text-[32px]">
              {currentCategory.heading}
            </h2>

            <div className="mt-6 divide-y divide-[#151124]/12 border-y border-[#151124]/12 bg-white">
              {currentCategory.items.map((item) => {
                const isOpen = Boolean(openIds[item.id]);
                const answerId = `faq-answer-${item.id}`;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left transition-colors duration-150 hover:bg-[#F7FAFC] focus-visible:bg-[#F7FAFC] focus-visible:outline-none sm:px-8"
                    >
                      <span className="text-[16.5px] font-semibold leading-[1.45] text-[#151124] sm:text-[18px]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center transition-colors duration-150 ${
                          isOpen
                            ? 'bg-[#52F597] text-[#151124]'
                            : 'bg-[#F0F5FA] text-[#151124]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 stroke-[2.5]" />
                        ) : (
                          <Plus className="h-4 w-4 stroke-[2.5]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={answerId}
                          role="region"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-4 px-6 pb-7 pr-12 text-[15.5px] leading-[1.72] text-[#4E4B5B] sm:px-8 sm:pr-20">
                            {item.answer.map((paragraph, idx) => (
                              <p key={idx}>{paragraph}</p>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inline Specific Question Prompt */}
          <div className="mt-14 flex flex-col items-center justify-between gap-6 border border-[#151124]/10 bg-white px-8 py-9 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="text-[22px] font-medium text-[#151124]">
                Do you have a specific question?
              </h3>
              <p className="mt-1.5 text-[15px] text-[#4E4B5B]">
                Our team is happy to help with quotes, documents, and onboarding.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact-us/')}
              className="inline-flex h-[46px] shrink-0 items-center justify-center bg-[#52F597] px-8 text-[14px] font-bold uppercase tracking-[0.05em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
            >
              LET&apos;S TALK
            </button>
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <SolutionDarkCta
        title="Sell and buy metal scrap the smart way"
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
      />
    </div>
  );
}
