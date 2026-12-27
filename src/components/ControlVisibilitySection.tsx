import { useState } from 'react';
import { MoreVertical, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import { MetaloopLogo } from './BrandMark.tsx';
import { IMAGES } from '../data/siteData.ts';

export function ControlVisibilitySection() {
  const [activeTab, setActiveTab] = useState<'pickups' | 'materials' | 'docs'>('pickups');

  return (
    <section
      id="portal-visibility"
      className="bg-[#151124] py-20 sm:py-28 lg:py-32 text-white overflow-hidden"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:pl-0">
        {/* Left macOS-framed Metaloop Portal Preview flush left matching reference */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="overflow-hidden border border-white/10 bg-[#D7D8DB] text-[#151124] shadow-[0_30px_70px_rgba(0,0,0,0.45)] lg:border-l-0">
            {/* macOS window bar */}
            <div className="flex items-center gap-1.5 bg-[#A3A5AA] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#64666B]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#64666B]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#64666B]" />
            </div>

            {/* Dark portal sub-header */}
            <div className="flex items-center justify-between gap-4 bg-[#151124] px-6 py-3 text-white">
              <div className="flex items-center gap-6">
                <MetaloopLogo className="scale-90 origin-left" />
                <div className="hidden items-center gap-4 sm:flex">
                  {(
                    [
                      ['materials', ''],
                      ['pickups', ''],
                      ['docs', ''],
                    ] as const
                  ).map(([key]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTab(key)}
                      aria-label={`Show ${key}`}
                      className={`h-2 w-12 transition-colors ${
                        activeTab === key ? 'bg-[#52F597]' : 'bg-white/30 hover:bg-white/55'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="h-5 w-5 rounded-full bg-white/80 shrink-0" />
            </div>

            {/* Muted Portal Content Backdrop with Popped-Forward White Card */}
            <div className="relative bg-gradient-to-b from-[#E7E8EA] to-[#B7B9BD] p-5 sm:p-8">
              <div className="mb-5 flex items-center gap-6 text-[13px] font-bold uppercase tracking-wide">
                <button
                  type="button"
                  onClick={() => setActiveTab('materials')}
                  className={activeTab === 'materials' ? 'text-[#151124]' : 'text-[#5B5866]/70 hover:text-[#151124]'}
                >
                  All Materials
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('pickups')}
                  className={activeTab === 'pickups' ? 'text-[#151124]' : 'text-[#5B5866]/70 hover:text-[#151124]'}
                >
                  Request Pick Up
                </button>
              </div>

              <div className="relative space-y-5">
                {/* Popped-forward foreground row */}
                <div className="relative z-10 flex flex-col gap-4 border border-[#D1D5DB] bg-white p-4 shadow-[0_14px_34px_rgba(0,0,0,0.16)] sm:flex-row sm:items-center sm:ml-14">
                  <img
                    src={activeTab === 'materials' ? IMAGES.copperBales : IMAGES.aluminumScrap}
                    alt={activeTab === 'materials' ? 'Copper scrap bale' : 'Aluminum scrap'}
                    className="h-20 w-full shrink-0 object-cover grayscale sm:w-20"
                  />
                  <div className="flex-1 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="h-3.5 w-3.5 text-[#5B5866]" />
                        <span className="h-2 w-24 bg-[#CBD0D6]" />
                        <span className="h-2 w-12 bg-[#52F597]/60" />
                      </div>
                      <MoreVertical className="h-4 w-4 text-[#9CA3AF]" />
                    </div>
                    <div className="h-3.5 w-full bg-[#ECEEF0]" />
                    <div className="h-2.5 w-3/4 bg-[#E2E4E7]" />
                  </div>
                  <span className="bg-[#52F597]/55 px-3 py-2 text-center text-[10px] font-bold uppercase tracking-wider text-[#151124]/80 whitespace-nowrap shrink-0">
                    REQUEST PICKUP
                  </span>
                </div>

                {/* Faded background row */}
                <div className="flex flex-col gap-4 border border-black/8 bg-white/45 p-4 opacity-65 sm:flex-row sm:items-center">
                  <img
                    src={IMAGES.copperBales}
                    alt="Archived shipment lot"
                    className="h-24 w-full shrink-0 object-cover grayscale sm:w-20"
                  />
                  <div className="flex-1 space-y-2.5">
                    <div className="grid grid-cols-2 gap-3">
                      <span className="h-4 bg-[#C4C7CC]" />
                      <span className="h-4 bg-[#C4C7CC]" />
                    </div>
                    <div className="h-3 w-full bg-[#D1D4D8]" />
                    <div className="h-3 w-2/3 bg-[#D1D4D8]" />
                  </div>
                  <span className="bg-[#52F597]/40 px-3 py-2 text-center text-[10px] font-bold uppercase tracking-wider text-[#151124]/70 whitespace-nowrap shrink-0">
                    REQUEST PICKUP
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('docs')}
                  className="border border-[#151124]/45 bg-transparent px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#151124] hover:bg-white/50"
                >
                  + DOCUMENTS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('pickups')}
                  className="bg-[#52F597]/80 px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#151124] hover:bg-[#52F597]"
                >
                  REQUEST
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Copy Block */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 lg:pr-12"
        >
          <h2 className="text-balance text-3xl font-medium leading-[1.18] tracking-[-0.015em] text-white sm:text-[40px]">
            Unprecedented control &amp; visibility
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75 sm:text-[21px]">
            All your local and international data - connected in one place
          </p>
          <p className="mt-5 text-base leading-[1.7] text-white/72">
            Manage your metal scrap with ease and empower your entire team. The
            Metaloop Portal offers complete transparency, giving you full access
            to transactions, notes, and quality certificates.
          </p>
          <p className="mt-4 text-base leading-[1.7] text-white/72">
            International and local teams can manage and tender their materials
            seamlessly while precisely planning and monitoring pickups and
            deliveries for a centralized, bird&apos;s-eye view.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
