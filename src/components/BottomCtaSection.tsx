interface BottomCtaSectionProps {
  onOpenQuote: () => void;
  onContact: () => void;
}

export function BottomCtaSection({
  onOpenQuote,
  onContact,
}: BottomCtaSectionProps) {
  return (
    <section
      id="bottom-cta"
      className="flex min-h-[300px] items-center bg-[#151124] py-20 text-white lg:min-h-[352px]"
    >
      <div className="mx-auto max-w-[920px] px-5 text-center sm:px-8">
        <h2 className="text-[20px] font-normal leading-[34px] text-white sm:text-[24px] sm:leading-[36px]">
          Take charge of your material supply, fine-tune your operations, and
          gain a competitive advantage
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex h-[48px] items-center justify-center bg-[#52F597] px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#9EF9C5]"
          >
            GET YOUR CUSTOMIZED QUOTE
          </button>
          <button
            type="button"
            onClick={onContact}
            className="inline-flex h-[48px] items-center justify-center border-2 border-[#52F597] bg-transparent px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#52F597] hover:text-[#151124]"
          >
            GOT QUESTIONS? LET&apos;S TALK
          </button>
        </div>
      </div>
    </section>
  );
}
