export function PartnerWordmark({ name }: { name: string }) {
  return (
    <div className="flex shrink-0 items-center px-9 py-2">
      <span className="font-['Unbounded',sans-serif] text-sm font-bold tracking-[0.12em] text-white/55 transition-colors hover:text-white whitespace-nowrap sm:text-base">
        {name}
      </span>
    </div>
  );
}
