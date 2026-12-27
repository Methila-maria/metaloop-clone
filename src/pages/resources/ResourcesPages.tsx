import { ArrowRight, ArrowUpRight, CheckCircle2, FileText, LineChart, Truck } from 'lucide-react';
import {
  SolutionDarkCta,
  SolutionHero,
} from '../../components/solutions/SolutionBlocks.tsx';
import { IMAGES } from '../../data/siteData.ts';
import { OFFICIAL_CONTACT } from '../../data/contactData.ts';
import { withBase } from '../../lib/router.ts';

interface ResourcePageProps {
  onOpenQuote: () => void;
  onNavigate: (href: string) => void;
}

function ResourceBreadcrumb({
  label,
  onNavigate,
}: {
  label: string;
  onNavigate: (href: string) => void;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-[#E6EAF0] bg-[#F8FAFC] py-3.5 text-[12.5px] text-[#5B5866]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-2 px-5 sm:px-8 lg:px-12">
        <a
          href={withBase('/')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#151124]"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span>Resources</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-medium text-[#151124]">
          {label}
        </span>
      </div>
    </nav>
  );
}

export function ScrapPricesPage({ onOpenQuote, onNavigate }: ResourcePageProps) {
  return (
    <div className="bg-white text-[#151124]">
      <SolutionHero
        eyebrow="Resources · Scrap Prices"
        title="Scrap Metal Prices & Market Trends"
        paragraphs={[
          'Scrap pricing moves with alloy quality, volume, pickup location, and global benchmark indices. Request a tailored offer for live pricing on your material.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        image={IMAGES.copperBales}
        imageAlt="Recycled industrial copper wire bales in a sorting yard"
        heightClass="min-h-[400px] sm:min-h-[460px] lg:h-[490px]"
      />

      <ResourceBreadcrumb label="Scrap Prices" onNavigate={onNavigate} />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#1A9E57]">
                <LineChart className="h-4 w-4" aria-hidden="true" />
                <span>Market Pricing Overview</span>
              </div>
              <h2 className="text-[28px] font-medium leading-[1.22] text-[#151124] sm:text-[34px]">
                No fabricated spot prices — request an actual quote
              </h2>
              <p className="text-[16px] leading-[1.68] text-[#4E4B5B]">
                Live scrap metal pricing requires a connected market feed
                (such as exchange indices and current smelter bids). To keep
                this site accurate, placeholder prices are intentionally not
                displayed.
              </p>
              <p className="text-[16px] leading-[1.68] text-[#4E4B5B]">
                Metaloop&apos;s official pricing reference tracks platform
                transaction trends alongside London Metal Exchange (LME) updates
                for high-volume scrap grades.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href="https://www.metaloop.com/scrap-metal-price/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[46px] items-center justify-center gap-2 bg-[#151124] px-6 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#2A2442]"
                >
                  <span>View Official Scrap Prices</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex h-[46px] items-center justify-center bg-[#52F597] px-6 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
                >
                  Request Tailored Quote
                </button>
              </div>
            </div>

            <aside className="border border-[#DCE2EA] bg-[#F3F5F9] p-7 lg:col-span-5">
              <h3 className="text-[18px] font-semibold text-[#151124]">
                What affects your quote?
              </h3>
              <ul className="mt-5 space-y-3.5 text-[14.5px] leading-[1.55] text-[#4E4B5B]">
                {[
                  'Metal family, alloy specification, and purity',
                  'Estimated load quantity and recurring frequency',
                  'Packaging, contamination, and sizing readiness',
                  'Pickup or delivery distance and transport mode',
                ].map((factor) => (
                  <li key={factor} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1A9E57]"
                      aria-hidden="true"
                    />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <SolutionDarkCta
        title="Need an indicative offer for your next load?"
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
        secondaryLabel="CONTACT US"
        onSecondary={() => onNavigate('/contact-us/')}
      />
    </div>
  );
}

export function DatahubPage({ onOpenQuote, onNavigate }: ResourcePageProps) {
  return (
    <div className="bg-white text-[#151124]">
      <SolutionHero
        eyebrow="Resources · Datahub"
        title="Centralized Visibility with the Metaloop Portal"
        paragraphs={[
          'Keep pickups, weight notes, quality confirmations, contracts, and invoices organized in one digital workspace.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        secondaryCtaLabel="CONTACT US"
        onSecondaryCta={() => onNavigate('/contact-us/')}
        image={IMAGES.metalLogistics}
        imageAlt="Industrial metal logistics and transport operations"
        heightClass="min-h-[400px] sm:min-h-[460px] lg:h-[490px]"
      />

      <ResourceBreadcrumb label="Datahub" onNavigate={onNavigate} />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Truck,
                title: 'Logistics Tracking',
                text: 'Follow scheduled pickups, active shipments, and delivery status without scattered email threads.',
              },
              {
                icon: FileText,
                title: 'Documents & Certificates',
                text: 'Access invoices, contracts, weight notes, and quality confirmations in one centralized record.',
              },
              {
                icon: CheckCircle2,
                title: 'Direct Partner Access',
                text: 'Existing Metaloop partners sign in directly at app.metaloop.com to view live account records.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border border-[#DCE2EA] bg-[#F8FAFC] p-7"
                >
                  <Icon
                    className="h-6 w-6 text-[#151124]"
                    aria-hidden="true"
                  />
                  <h2 className="mt-4 text-[19px] font-semibold text-[#151124]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5B5866]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={OFFICIAL_CONTACT.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[46px] items-center justify-center gap-2 bg-[#151124] px-6 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#2A2442]"
            >
              <span>Open Metaloop Portal</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.metaloop.com/datahub/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[46px] items-center justify-center gap-1.5 border border-[#151124] px-6 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#151124] hover:text-white"
            >
              <span>Official Datahub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <SolutionDarkCta
        title="Want a walkthrough of how Metaloop works for your team?"
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
        secondaryLabel="CONTACT US"
        onSecondary={() => onNavigate('/contact-us/')}
      />
    </div>
  );
}

export function BlogResourcePage({ onOpenQuote, onNavigate }: ResourcePageProps) {
  return (
    <div className="bg-white text-[#151124]">
      <SolutionHero
        eyebrow="Resources · Blog"
        title="Metaloop Blog & Industry Insights"
        paragraphs={[
          'Market updates, buying and selling tips, and trends across secondary raw materials are published on the official Metaloop Blog.',
        ]}
        primaryCtaLabel="REQUEST QUOTE"
        onPrimaryCta={onOpenQuote}
        image={IMAGES.heroFoundry}
        imageAlt="Molten metal foundry industrial photography"
        heightClass="min-h-[380px] sm:min-h-[440px] lg:h-[470px]"
      />

      <ResourceBreadcrumb label="Blog" onNavigate={onNavigate} />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <div className="border border-[#DCE2EA] bg-[#F8FAFC] p-8 sm:p-10">
            <h2 className="text-[26px] font-medium leading-[1.25] text-[#151124]">
              Read published articles on blog.metaloop.com
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#4E4B5B]">
              To avoid duplicating or inventing editorial content, articles are
              hosted directly on the official Metaloop Blog. Open it below to
              browse the latest updates and recycling guides.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="https://blog.metaloop.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[46px] items-center justify-center gap-2 bg-[#52F597] px-7 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
              >
                <span>Visit Official Blog</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/case-studies/')}
                className="inline-flex h-[46px] items-center justify-center gap-1.5 border border-[#151124] px-6 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-[#151124] transition-colors hover:bg-[#151124] hover:text-white"
              >
                <span>Explore Case Studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <SolutionDarkCta
        title="Trade your scrap the smart way. Discover Metaloop."
        primaryLabel="REQUEST QUOTE"
        onPrimary={onOpenQuote}
        secondaryLabel="CONTACT US"
        onSecondary={() => onNavigate('/contact-us/')}
      />
    </div>
  );
}
