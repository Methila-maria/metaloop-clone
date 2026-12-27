import { useState } from 'react';
import {
  BarChart3,
  ClipboardCheck,
  Cog,
  Factory,
  Gauge,
  Hammer,
  MessagesSquare,
  PiggyBank,
  Settings2,
  Warehouse,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ECOSYSTEM_DETAILS } from '../data/siteData.ts';
import { MetaloopMark } from './BrandMark.tsx';

const LEFT_ACTORS = [
  { id: 'producers', label: 'Producers', Icon: Factory, top: '18%', left: '6%' },
  { id: 'oems', label: 'Large OEMs', Icon: Settings2, top: '50%', left: '-3%' },
  { id: 'smbs', label: 'SMBs', Icon: Hammer, top: '82%', left: '6%' },
] as const;

const RIGHT_ACTORS = [
  { id: 'smelters', label: 'Smelters', Icon: Factory, top: '18%', right: '6%' },
  { id: 'foundries', label: 'Foundries', Icon: Warehouse, top: '50%', right: '-3%' },
  { id: 'steel', label: 'Steel Plants', Icon: Factory, top: '82%', right: '6%' },
] as const;

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<string>('producers');
  const active = ECOSYSTEM_DETAILS[selectedId] ?? ECOSYSTEM_DETAILS.producers;

  return (
    <section
      id="ecosystem"
      className="bg-[#151124] pt-20 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 text-white overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 className="mx-auto max-w-3xl text-center text-balance text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-white sm:text-[40px]">
          Full-service approach: we take care of every aspect for you
        </h2>

        {/* Concentric Orbital Ecosystem Diagram matching metaloop.com */}
        <div className="relative mx-auto mt-14 aspect-square w-full max-w-[700px] hidden sm:block">
          {/* Outer dashed ring & quadrants */}
          <svg
            viewBox="0 0 700 700"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <path
                id="hubTextPath"
                d="M 350,350 m -84,0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"
              />
            </defs>

            {/* Outer ring fill */}
            <circle cx="350" cy="350" r="290" fill="#1E1932" fillOpacity="0.6" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            {/* Diagonal quadrant dividers */}
            <line x1="145" y1="145" x2="555" y2="555" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="555" y1="145" x2="145" y2="555" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="4 4" />

            {/* Middle ring */}
            <circle cx="350" cy="350" r="196" fill="#231D38" stroke="rgba(82,245,151,0.32)" strokeWidth="1" />

            {/* Inner dark core */}
            <circle cx="350" cy="350" r="108" fill="#2C293A" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

            {/* Curved text ring */}
            <text
              fill="#FFFFFF"
              fillOpacity="0.88"
              fontSize="13.5"
              fontWeight="500"
              letterSpacing="0.21em"
              fontFamily="'Inter', sans-serif"
            >
              <textPath href="#hubTextPath" startOffset="50%" textAnchor="middle">
                DIGITAL B2B MANAGED MARKETPLACE ·
              </textPath>
            </text>

            {/* Quadrant outer labels */}
            <text x="350" y="96" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="22" fontWeight="400" letterSpacing="0.16em">
              FINANCING
            </text>
            <text x="350" y="622" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="22" fontWeight="400" letterSpacing="0.16em">
              LOGISTICS
            </text>
            <text
              x="98"
              y="350"
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="22"
              fontWeight="400"
              letterSpacing="0.16em"
              transform="rotate(-90 98 350)"
            >
              BUYING
            </text>
            <text
              x="602"
              y="350"
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontSize="22"
              fontWeight="400"
              letterSpacing="0.16em"
              transform="rotate(90 602 350)"
            >
              SELLING
            </text>
          </svg>

          {/* Center Metaloop Mark */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <MetaloopMark className="h-9 w-auto" />
          </div>

          {/* 6 Inner Green Capability Icons */}
          {[
            { label: 'Data & Analytics', Icon: BarChart3, style: 'left-1/2 top-[22%] -translate-x-1/2 -translate-y-1/2' },
            { label: 'Automation', Icon: Cog, style: 'left-[72%] top-[36%] -translate-x-1/2 -translate-y-1/2' },
            { label: 'Live Negotiation', Icon: MessagesSquare, style: 'left-[72%] top-[64%] -translate-x-1/2 -translate-y-1/2' },
            { label: 'Checked & Verified', Icon: ClipboardCheck, style: 'left-1/2 top-[78%] -translate-x-1/2 -translate-y-1/2' },
            { label: 'Savings', Icon: PiggyBank, style: 'left-[28%] top-[64%] -translate-x-1/2 -translate-y-1/2' },
            { label: 'Productivity Automation', Icon: Gauge, style: 'left-[28%] top-[36%] -translate-x-1/2 -translate-y-1/2' },
          ].map(({ label, Icon, style }) => (
            <div
              key={label}
              className={`absolute flex flex-col items-center text-center ${style}`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#52F597]/40 bg-[#151124]/90 text-[#52F597]">
                <Icon className="h-5 w-5" />
              </div>
              <span className="mt-1.5 max-w-[100px] text-[11px] font-medium leading-tight text-[#52F597]">
                {label}
              </span>
            </div>
          ))}

          {/* Left Clickable Supply Actors */}
          {LEFT_ACTORS.map(({ id, label, Icon, top, left }) => {
            const isSelected = selectedId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                style={{ top, left }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? 'border-[#52F597] bg-[#151124] text-[#52F597] shadow-[0_0_24px_rgba(82,245,151,0.22)]'
                      : 'border-white/35 bg-[#151124] text-white group-hover:border-[#52F597]'
                  }`}
                >
                  <Icon className="h-7 w-7 stroke-[1.5]" />
                </span>
                <span className="mt-2 whitespace-nowrap text-xs font-medium text-white/85">
                  {label}
                </span>
              </button>
            );
          })}

          {/* Right Clickable Demand Actors */}
          {RIGHT_ACTORS.map(({ id, label, Icon, top, right }) => {
            const isSelected = selectedId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                style={{ top, right }}
                className="absolute translate-x-1/2 -translate-y-1/2 flex flex-col items-center group"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full border transition-all ${
                    isSelected
                      ? 'border-[#52F597] bg-[#151124] text-[#52F597] shadow-[0_0_24px_rgba(82,245,151,0.22)]'
                      : 'border-white/35 bg-[#151124] text-white group-hover:border-[#52F597]'
                  }`}
                >
                  <Icon className="h-7 w-7 stroke-[1.5]" />
                </span>
                <span className="mt-2 whitespace-nowrap text-xs font-medium text-white/85">
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile compact actor grid */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:hidden">
          {Object.entries(ECOSYSTEM_DETAILS).map(([id, item]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedId(id)}
              className={`border p-3 text-left text-xs font-bold transition-colors ${
                selectedId === id
                  ? 'border-[#52F597] bg-[#52F597] text-[#151124]'
                  : 'border-white/20 text-white'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Interactive selected participant summary */}
        <motion.div
          key={selectedId}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mx-auto mt-10 max-w-xl px-6 py-2 text-center"
        >
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52F597]">
            {active.group}
          </div>
          <div className="mt-1 text-base font-semibold text-white">
            {active.title}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-white/75">
            {active.summary}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
