import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/siteData.ts';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export function CaseStudiesSection({
  onSelectCaseStudy,
}: CaseStudiesSectionProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (dir: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: dir * 480,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="case-studies"
      className="bg-[#151124] py-20 sm:py-28 lg:py-32 text-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-5 text-center sm:px-8">
        <h2 className="text-balance text-3xl font-medium leading-[1.3] tracking-[-0.015em] text-white sm:text-[40px]">
          See how our customers transformed their operations
        </h2>
        <p className="mt-3 text-lg text-white/65 sm:text-[20px]">
          Case studies that speak louder than words
        </p>

        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous case studies"
            className="flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#52F597] hover:text-[#52F597]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next case studies"
            className="flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#52F597] hover:text-[#52F597]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Peeking Horizontal Carousel with sharp white cards matching metaloop.com */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-10 overflow-x-auto px-5 pb-4 sm:px-10 lg:pl-[max(2.5rem,calc((100vw-82.5rem)/2+2rem))]"
      >
        {CASE_STUDIES.map((study) => (
          <article
            key={study.id}
            onClick={() => onSelectCaseStudy(study)}
            className="group flex w-[320px] shrink-0 snap-start cursor-pointer flex-col bg-white text-[#151124] transition-transform duration-300 hover:-translate-y-1 sm:w-[460px] lg:w-[480px]"
          >
            <div className="h-48 overflow-hidden bg-[#2C293A] sm:h-[210px]">
              <img
                src={study.image}
                alt={study.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <h3 className="text-lg font-medium leading-[1.45] text-[#151124] sm:text-[21px]">
                {study.title}
              </h3>

              <div className="mt-8 flex justify-end">
                <span className="text-sm font-semibold text-[#3759F0] underline underline-offset-4 group-hover:text-[#151124]">
                  Learn more
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
