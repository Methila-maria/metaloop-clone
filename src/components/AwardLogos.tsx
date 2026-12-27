import type { AwardLockup } from '../data/siteData.ts';

export function AwardLogoCell({ award }: { award: AwardLockup }) {
  return (
    <div className="flex min-h-[168px] flex-col items-center justify-center px-6 py-8 text-center transition-colors hover:bg-white/[0.03]">
      {award.id === 'vdm' ? (
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/85">
          <span className="font-['Unbounded',sans-serif] text-sm font-black tracking-tight text-white">
            VDM
          </span>
        </div>
      ) : award.id === 'ft-eu' || award.id === 'ft-1000' ? (
        <div className="flex items-center gap-2">
          <span className="bg-white/85 px-2 py-1 font-serif text-xl font-bold leading-none text-[#151124]">
            FT
          </span>
          <span className="text-left text-[10px] font-bold uppercase leading-tight tracking-wider text-white/90 whitespace-pre-line">
            {award.submark}
          </span>
        </div>
      ) : award.id === 'ey' ? (
        <div className="flex flex-col items-center">
          <div className="font-['Unbounded',sans-serif] text-2xl font-black tracking-tight text-white">
            EY
          </div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
            Scale-Up
          </div>
        </div>
      ) : award.id === 'born' ? (
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 36 24" className="h-6 w-9 fill-white" aria-hidden="true">
            <polygon points="0,24 10,0 16,0 6,24" />
            <polygon points="10,24 20,0 26,0 16,24" />
            <polygon points="20,24 30,0 36,0 26,24" />
          </svg>
          <span className="text-left text-[10px] font-bold uppercase leading-tight tracking-wider text-white whitespace-pre-line">
            {award.submark}
          </span>
        </div>
      ) : award.id === 'erma' ? (
        <div className="flex items-center gap-2 border border-white/25 px-3 py-1.5">
          <span className="text-left text-[9px] font-semibold uppercase leading-tight tracking-wide text-white/75">
            EUROPEAN RAW<br />MATERIALS ALLIANCE
          </span>
          <span className="font-['Unbounded',sans-serif] text-xs font-extrabold text-white">
            ERMA
          </span>
        </div>
      ) : award.id === 'greentech' ? (
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full border-[5px] border-dashed border-white/85" />
          <span className="text-left text-[11px] font-extrabold uppercase leading-tight tracking-wider text-white">
            GREEN<br />TECH<br />CLUSTER
          </span>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <div className="flex items-end gap-1 mb-1.5" aria-hidden="true">
            <span className="block h-5 w-10 border-t-2 border-r-2 border-white/80" />
            <span className="block h-7 w-7 border-t-2 border-l-2 border-white/60" />
          </div>
          <span className="text-[11px] font-semibold tracking-wide text-white/85">
            European Commission
          </span>
        </div>
      )}

      {award.caption && (
        <p className="mt-4 max-w-[240px] text-[10px] font-semibold uppercase leading-snug tracking-[0.08em] text-white/55">
          {award.caption}
        </p>
      )}
    </div>
  );
}
