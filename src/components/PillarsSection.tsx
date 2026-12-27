import { useEffect, useRef, useState } from 'react';
import { Filter, MoreVertical, MousePointerClick, Printer } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMAGES, LEDGER_ROWS, PILLARS, type PillarItem } from '../data/siteData.ts';

interface PillarsSectionProps {
  onOpenQuote: () => void;
}

export function PillarsSection({ onOpenQuote }: PillarsSectionProps) {
  const [activeId, setActiveId] = useState<PillarItem['id']>('selling');
  const [ledgerTab, setLedgerTab] = useState<'In progress' | 'Completed'>('In progress');
  const [searchFilter, setSearchFilter] = useState(false);

  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-pillar-id') as PillarItem['id'] | null;
            if (id) setActiveId(id);
          }
        });
      },
      { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 },
    );

    PILLARS.forEach((p) => {
      const el = refs.current[p.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const visibleRows = LEDGER_ROWS.filter((r) => {
    if (r.status !== ledgerTab) return false;
    if (searchFilter) {
      const numeric = Number(r.price.replace(/[^\d]/g, ''));
      return numeric >= 50000;
    }
    return true;
  });

  return (
    <section id="pillars" className="bg-[#151124] py-20 sm:py-28 lg:py-32 text-white">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-white sm:text-[40px]">
            Buy &amp; sell all your metal scrap, hassle-free
          </h2>
          <p className="mt-4 text-lg text-white/68 sm:text-[20px]">
            Simplify your process and unlimit your potential
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Left Vertical Pillar Narrative Stack */}
          <div className="space-y-20 lg:col-span-5 lg:py-8 lg:space-y-44">
            {PILLARS.map((pillar) => {
              const isCurrent = pillar.id === activeId;
              return (
                <div
                  key={pillar.id}
                  id={`pillar-${pillar.id}`}
                  data-pillar-id={pillar.id}
                  ref={(el) => {
                    refs.current[pillar.id] = el;
                  }}
                  onMouseEnter={() => setActiveId(pillar.id)}
                  onClick={() => setActiveId(pillar.id)}
                  className={`cursor-pointer scroll-mt-32 transition-opacity duration-300 ${
                    isCurrent ? 'opacity-100' : 'opacity-65 hover:opacity-95'
                  }`}
                >
                  <h3 className="text-3xl font-medium tracking-[-0.015em] text-white sm:text-[34px]">
                    {pillar.title}
                  </h3>
                  <p className="mt-5 text-base leading-[1.7] text-white/75 sm:text-[17px]">
                    {pillar.description}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenQuote();
                    }}
                    className="mt-7 inline-flex h-[46px] items-center justify-center bg-[#52F597] px-7 text-[15px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#9EF9C5]"
                  >
                    {pillar.ctaLabel}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Interactive Graphic Stage over Slanted #52F597 Ribbon */}
          <div className="lg:col-span-7 lg:sticky lg:top-32">
            <div className="relative flex min-h-[440px] items-center justify-center p-4 sm:min-h-[520px] sm:p-8">
              {/* Signature diagonal #52F597 ribbon matching metaloop.com */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-1/2 h-48 -translate-y-1/2 -skew-y-[22deg] bg-[#52F597] sm:inset-x-10 sm:h-60"
              />

              <AnimatePresence mode="wait">
                {activeId === 'selling' && (
                  <motion.div
                    key="selling"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="relative z-10 flex w-full max-w-[560px] flex-col gap-4 sm:block sm:h-[460px]"
                  >
                    {/* Card 1 (foreground, matches metaloop.com overlap) */}
                    <div className="relative z-20 w-full max-w-[290px] bg-white p-4 text-[#151124] shadow-2xl sm:absolute sm:left-0 sm:top-0">
                      <img
                        src={IMAGES.copperBales}
                        alt="Copper scrap material"
                        className="h-24 w-full object-cover"
                      />
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-bold uppercase tracking-wide">
                          Material
                        </span>
                        <MoreVertical className="h-4 w-4 text-[#5B5866]" />
                      </div>
                      <div className="mt-2.5 space-y-2">
                        <div className="h-2 w-2/3 bg-[#E5E7EB]" />
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div className="h-2 bg-[#D1D5DB]" />
                          <div className="h-2 bg-[#D1D5DB]" />
                          <div className="h-2 bg-[#E5E7EB]" />
                          <div className="h-2 bg-[#E5E7EB]" />
                        </div>
                      </div>
                      <div className="mt-5 flex justify-end relative">
                        <button
                          type="button"
                          onClick={onOpenQuote}
                          className="bg-[#52F597] px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider text-[#151124] whitespace-nowrap"
                        >
                          PICK UP REQUEST
                        </button>
                        <MousePointerClick className="h-5 w-5 text-[#151124] fill-white absolute -bottom-2.5 -right-2 drop-shadow" />
                      </div>
                    </div>

                    {/* Card 2 (background offset lower-right) */}
                    <div className="relative z-10 ml-auto w-full max-w-[290px] bg-white p-4 text-[#151124] shadow-2xl sm:absolute sm:bottom-0 sm:right-0">
                      <img
                        src={IMAGES.aluminumScrap}
                        alt="Aluminum scrap material"
                        className="h-24 w-full object-cover"
                      />
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-bold uppercase tracking-wide">
                          Material
                        </span>
                        <MoreVertical className="h-4 w-4 text-[#5B5866]" />
                      </div>
                      <div className="mt-2.5 space-y-2">
                        <div className="h-2 w-1/2 bg-[#E5E7EB]" />
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div className="h-2 bg-[#D1D5DB]" />
                          <div className="h-2 bg-[#D1D5DB]" />
                          <div className="h-2 bg-[#E5E7EB]" />
                          <div className="h-2 bg-[#E5E7EB]" />
                        </div>
                      </div>
                      <div className="mt-5 flex justify-end">
                        <button
                          type="button"
                          onClick={onOpenQuote}
                          className="bg-[#52F597] px-4 py-2 text-[10px] font-extrabold uppercase tracking-wider text-[#151124] whitespace-nowrap"
                        >
                          CONFIRM SALE
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeId === 'buying' && (
                  <motion.div
                    key="buying"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="relative z-10 w-full max-w-[490px]"
                  >
                    {/* Back white Material Prices bar matching reference */}
                    <div className="bg-white px-6 py-5 text-[#151124] shadow-xl">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm font-bold uppercase tracking-[0.06em] text-[#5B5866]">
                          Material Prices
                        </span>
                        <div className="flex gap-3">
                          <span className="h-3.5 w-14 bg-[#D1D5DB]" />
                          <span className="h-3.5 w-14 bg-[#D1D5DB]" />
                        </div>
                      </div>
                      <div className="mt-4 space-y-2.5">
                        <div className="h-2.5 w-full bg-[#E5E7EB]" />
                        <div className="h-2.5 w-4/5 bg-[#E5E7EB]" />
                      </div>
                    </div>

                    {/* Foreground Purchase mobile panel matching reference */}
                    <div className="relative z-20 mx-auto -mt-16 w-[88%] max-w-[350px] overflow-hidden bg-white text-[#151124] shadow-[0_28px_60px_rgba(0,0,0,0.45)] sm:ml-auto sm:mr-6">
                      <div className="bg-[#151124] px-4 pt-2 pb-0 text-white">
                        <div className="flex items-center justify-end gap-2 text-[10px] font-mono text-white/75 tabular-nums">
                          <span>12:30</span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between pb-3">
                          <span className="text-sm font-medium">← Purchase</span>
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#151124]">
                            M
                          </span>
                        </div>
                        <div className="grid grid-cols-2 text-center text-[11px] font-semibold uppercase tracking-wide">
                          {(['In progress', 'Completed'] as const).map((tab) => {
                            const count = LEDGER_ROWS.filter((r) => r.status === tab).length;
                            const active = ledgerTab === tab;
                            return (
                              <button
                                key={tab}
                                type="button"
                                onClick={() => setLedgerTab(tab)}
                                className={`border-b-[3px] py-2.5 transition-colors ${
                                  active
                                    ? 'border-[#52F597] text-white'
                                    : 'border-transparent text-white/60 hover:text-white'
                                }`}
                              >
                                {tab} ({count})
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="mb-3 flex items-center gap-2">
                          <div className="h-7 flex-1 bg-[#F1F2F4]" />
                          <button
                            type="button"
                            onClick={() => window.print()}
                            aria-label="Print ledger"
                            className="inline-flex h-7 w-7 items-center justify-center text-[#5B5866] hover:text-[#151124]"
                          >
                            <Printer className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-[1fr_1.15fr] gap-2 pb-2 text-[10px] font-semibold text-[#5B5866]">
                          <span>Transaction ID</span>
                          <span>Transaction source</span>
                        </div>

                        <div className="relative space-y-1">
                          {visibleRows.slice(0, 5).map((row, idx) => (
                            <div
                              key={row.id}
                              title={`${row.id} · ${row.material} · ${row.price}`}
                              className={`grid grid-cols-[16px_1fr_1.15fr] items-center gap-2 px-1.5 py-2 transition-colors ${
                                idx === 0 ? 'bg-[#52F597]/28' : 'hover:bg-[#F9FAFB]'
                              }`}
                            >
                              <span
                                className={`h-3.5 w-3.5 ${
                                  idx === 0 ? 'bg-[#52F597]/70' : 'bg-[#E5E7EB]'
                                }`}
                              />
                              <span
                                className={`h-2 w-full ${
                                  idx === 0 ? 'bg-[#52F597]' : 'bg-[#D1D5DB]'
                                }`}
                              />
                              <span
                                className={`h-2 w-full ${
                                  idx === 0 ? 'bg-[#52F597]' : 'bg-[#E5E7EB]'
                                }`}
                              />
                            </div>
                          ))}
                          <MousePointerClick className="pointer-events-none absolute right-6 top-6 h-6 w-6 fill-white text-[#151124] drop-shadow" />
                        </div>

                        <div className="mt-4 flex justify-center">
                          <button
                            type="button"
                            onClick={() => setSearchFilter((v) => !v)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                              searchFilter
                                ? 'bg-[#52F597] text-[#151124]'
                                : 'bg-[#151124] text-white hover:bg-[#2C293A]'
                            }`}
                          >
                            <Filter className="h-3 w-3" />
                            <span>{searchFilter ? 'FILTER: €50K+' : 'FILTER'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeId === 'logistics' && (
                  <motion.div
                    key="logistics"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="relative z-10 flex w-full max-w-[520px] flex-col gap-5 sm:flex-row sm:items-end"
                  >
                    <div className="flex-1 bg-white p-5 text-[#151124] shadow-2xl">
                      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#5B5866]">
                          Pick Up Address
                        </span>
                        <MoreVertical className="h-4 w-4 text-[#5B5866]" />
                      </div>
                      <ul className="mt-3 space-y-3 text-xs">
                        <li className="border-b border-[#F3F4F6] pb-2">
                          <div className="font-bold">Plant Graz East</div>
                          <div className="text-[#5B5866]">Slot: Tue 08:30 · CMR Ready</div>
                        </li>
                        <li className="border-b border-[#F3F4F6] pb-2">
                          <div className="font-bold">Intermodal Terminal Linz</div>
                          <div className="text-[#5B5866]">Container #MLU-4082</div>
                        </li>
                        <li>
                          <div className="font-bold">Smelter Receiving Bay 4</div>
                          <div className="text-[#5B5866]">Brescia, IT · Annex VII Signed</div>
                        </li>
                      </ul>
                    </div>

                    <div className="w-full sm:w-56 bg-white p-4 text-[#151124] shadow-2xl">
                      <img
                        src={IMAGES.metalLogistics}
                        alt="Metal scrap freight terminal"
                        className="h-28 w-full object-cover"
                      />
                      <div className="mt-3 flex items-center justify-between text-xs font-mono font-bold tabular-nums">
                        <span>28.03.26</span>
                        <span className="text-[#19A957]">ON TIME</span>
                      </div>
                      <div className="mt-1 text-xs text-[#5B5866]">
                        24.6 t · Aluminum 6063
                      </div>
                      <button
                        type="button"
                        onClick={onOpenQuote}
                        className="mt-4 w-full bg-[#52F597] py-2 text-[10px] font-extrabold uppercase tracking-wider text-[#151124]"
                      >
                        CONFIRM PICK UP
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeId === 'financing' && (
                  <motion.div
                    key="financing"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="relative z-10 w-full max-w-[480px] bg-white p-6 text-[#151124] shadow-2xl"
                  >
                    <div className="flex items-start justify-between border-b border-[#E5E7EB] pb-4">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#5B5866]">
                          Working Capital Overview
                        </div>
                        <div className="mt-1 text-2xl font-bold tabular-nums">
                          €284,600.00
                        </div>
                      </div>
                      <span className="bg-[#151124] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#52F597]">
                        T+1 ACTIVE
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-4 text-xs">
                      <div className="border border-[#E5E7EB] p-3">
                        <div className="text-[#5B5866]">Advance Payout</div>
                        <div className="mt-1 text-base font-bold tabular-nums">85% on load</div>
                      </div>
                      <div className="border border-[#E5E7EB] p-3">
                        <div className="text-[#5B5866]">Buyer Terms</div>
                        <div className="mt-1 text-base font-bold tabular-nums">Up to 90 days</div>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2.5 text-xs tabular-nums">
                      <div className="flex items-center justify-between border-b border-[#F3F4F6] py-1.5">
                        <span className="font-medium">INV-4490 · Copper Berry</span>
                        <span className="font-bold text-[#19A957]">Paid · €181,220</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-[#F3F4F6] py-1.5">
                        <span className="font-medium">INV-4484 · Brass Solids</span>
                        <span className="font-bold">Scheduled · €103,380</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenQuote}
                      className="mt-6 w-full bg-[#52F597] py-3 text-[11px] font-extrabold uppercase tracking-wider text-[#151124]"
                    >
                      REQUEST FINANCING TERMS
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
