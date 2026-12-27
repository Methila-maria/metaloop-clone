import { ArrowRight } from 'lucide-react';
import {
  SolutionDarkCta,
  SolutionHero,
} from '../../components/solutions/SolutionBlocks.tsx';
import { ABOUT_IMAGES } from '../../data/aboutData.ts';
import { CASE_STUDIES, type CaseStudy } from '../../data/siteData.ts';

interface CaseStudiesPageProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
  onOpenQuote: () => void;
  onNavigate: (href: string) => void;
}

export function CaseStudiesPage({
  onSelectCaseStudy,
  onOpenQuote,
  onNavigate,
}: CaseStudiesPageProps) {
  return (
    <div className="bg-white text-[#151124]">
      {/* 1. Case Studies Hero */}
      <SolutionHero
        eyebrow="CASE STUDIES"
        title="Discover how customers like you are saving time, money, and energy"
        image={ABOUT_IMAGES.casesHero}
        imageAlt="Modern European metal manufacturing and recycling facility at twilight"
        heightClass="min-h-[380px] sm:min-h-[460px] lg:h-[520px]"
      />

      {/* 2–3. Editorial Case Study Grid matching live /case-studies/ */}
      <section className="bg-[#F0F5FA] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#151124]/12 pb-6 sm:flex-row sm:items-end">
            <h2 className="text-[2rem] font-medium leading-[1.2] tracking-[-0.015em] text-[#151124] sm:text-[36px]">
              All case studies
            </h2>
            <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#555264]">
              {CASE_STUDIES.length} Published Stories
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                onClick={() => onSelectCaseStudy(study)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCaseStudy(study);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group flex cursor-pointer flex-col border border-[#151124]/10 bg-white transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151124]"
              >
                <div className="h-[220px] overflow-hidden bg-[#151124]">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1A9E57]">
                      {study.sector}
                    </div>
                    <h3 className="mt-3 text-[18.5px] font-semibold leading-[1.4] text-[#151124]">
                      {study.title}
                    </h3>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[#151124]/10 pt-4">
                    <span className="text-[12px] font-semibold text-[#555264]">
                      {study.metric} · {study.metricLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#3759F0] underline underline-offset-4">
                      <span>Learn more</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing CTA matching live /case-studies/ */}
      <SolutionDarkCta
        title="Don't let inefficient metal scrap management hold your business back"
        subtitleOne="Switch to Metaloop for reliable solutions, and experience the convenience, transparency, and growth that your business deserves."
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
        secondaryLabel="TALK TO A SPECIALIST"
        onSecondary={() => onNavigate('/contact-us/')}
      />
    </div>
  );
}
