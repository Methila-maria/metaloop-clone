import { ArrowLeft } from 'lucide-react';

interface PlaceholderPageProps {
  category: 'METALS' | 'RESOURCES';
  title: string;
  onNavigate: (href: string) => void;
  onOpenQuote: () => void;
}

/**
 * Minimal route-ready page shell for Metals and Resources routes
 * whose individual reference pages have not yet been inspected.
 * Intentionally avoids inventing page content, pricing, or articles.
 */
export function PlaceholderPage({
  category,
  title,
  onNavigate,
  onOpenQuote,
}: PlaceholderPageProps) {
  return (
    <section className="relative bg-[#151124] py-28 lg:py-36 text-white">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#52F597]">
          {category}
        </div>
        <h1 className="mt-4 text-[2.2rem] font-medium leading-[1.16] tracking-[-0.015em] text-white sm:text-[42px] lg:text-[52px]">
          {title}
        </h1>
        <p className="mt-6 max-w-[600px] text-[16px] leading-[1.7] text-[#B9B8BD] sm:text-[18px]">
          This route is connected and ready for full reference implementation.
          Return to the homepage or contact our team with your material request.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex h-[46px] items-center justify-center bg-[#52F597] px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors duration-150 hover:bg-[#7CF8B2]"
          >
            REQUEST QUOTE
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex h-[46px] items-center justify-center gap-2 border-2 border-[#52F597] bg-transparent px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#52F597] hover:text-[#151124]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>BACK TO HOME</span>
          </button>
        </div>
      </div>
    </section>
  );
}
