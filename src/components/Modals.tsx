import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, Lock, Quote, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CaseStudy } from '../data/siteData.ts';

function ModalFrame({
  open,
  onClose,
  title,
  subtitle,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${
              wide ? 'max-w-2xl' : 'max-w-lg'
            } border border-white/15 bg-[#1D1831] p-6 text-white shadow-2xl sm:p-8 max-h-[90vh] overflow-y-auto`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 id={titleId} className="text-lg font-semibold sm:text-xl">{title}</h3>
                {subtitle && (
                  <p className="mt-1 text-xs text-white/60">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/20 text-white/80 hover:border-[#52F597] hover:text-[#52F597]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function QuoteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [flow, setFlow] = useState<'sell' | 'buy'>('sell');
  const [material, setMaterial] = useState('Aluminum 6063');
  const [tons, setTons] = useState('25');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  const resetAndClose = () => {
    setSent(false);
    setEmail('');
    setCompany('');
    onClose();
  };

  return (
    <ModalFrame
      open={open}
      onClose={resetAndClose}
      title="Request a Quote"
      subtitle="Indicative response within 4 business hours (interactive demo)."
    >
      {sent ? (
        <div className="py-6 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#52F597]" />
          <h4 className="mt-4 text-lg font-semibold">Quote request received</h4>
          <p className="mt-2 text-sm text-white/75">
            Demo confirmation for <strong>{tons} t</strong> of{' '}
            <strong>{material}</strong> ({flow === 'sell' ? 'Selling' : 'Buying'}).
          </p>
          <button
            type="button"
            onClick={resetAndClose}
            className="mt-6 bg-[#52F597] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#151124]"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-1 bg-[#151124] p-1">
            {(['sell', 'buy'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFlow(type)}
                className={`py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  flow === type
                    ? 'bg-[#52F597] text-[#151124]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                {type === 'sell' ? 'Selling' : 'Buying'}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-white/75">
                Material Grade
              </label>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full border border-white/15 bg-[#151124] px-3 py-2.5 text-sm text-white focus:border-[#52F597] focus:outline-none"
              >
                <option>Aluminum 6063</option>
                <option>Copper Millberry</option>
                <option>Brass Honey</option>
                <option>Stainless 316L</option>
                <option>Zinc Die-Cast</option>
                <option>Ferrous HMS 1&amp;2</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-white/75">
                Volume (Metric Tons)
              </label>
              <input
                type="number"
                min="1"
                value={tons}
                onChange={(e) => setTons(e.target.value)}
                className="w-full border border-white/15 bg-[#151124] px-3 py-2.5 text-sm text-white focus:border-[#52F597] focus:outline-none tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-white/75">
              Company Name
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company GmbH"
              className="w-full border border-white/15 bg-[#151124] px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#52F597] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-white/75">
              Work Email *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="procurement@company.com"
              className="w-full border border-white/15 bg-[#151124] px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#52F597] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#52F597] py-3 text-xs font-extrabold uppercase tracking-[0.06em] text-[#151124] hover:bg-[#9EF9C5]"
          >
            Submit Quote Request
          </button>
        </form>
      )}
    </ModalFrame>
  );
}

export function LoginModal({
  open,
  onClose,
  onOpenPreview,
}: {
  open: boolean;
  onClose: () => void;
  onOpenPreview?: () => void;
}) {
  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      title="Metaloop Portal Login"
      subtitle="Customer accounts sign in securely at app.metaloop.com."
    >
      <div className="space-y-4">
        <div className="border border-white/10 bg-[#151124] p-4 text-sm leading-relaxed text-white/80">
          <div className="flex items-start gap-3">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[#52F597]" aria-hidden="true" />
            <p>
              This website does not authenticate credentials or store passwords.
              Continue to the official Metaloop Portal to sign in with your
              password or magic link.
            </p>
          </div>
        </div>
        <a
          href="https://app.metaloop.com/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="flex w-full items-center justify-center bg-[#52F597] py-3 text-xs font-extrabold uppercase tracking-[0.06em] text-[#151124] transition-colors hover:bg-[#9EF9C5]"
        >
          Open Official Portal
        </a>
        {onOpenPreview && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPreview();
            }}
            className="w-full border border-white/25 py-3 text-xs font-bold uppercase tracking-[0.06em] text-white/90 transition-colors hover:border-[#52F597] hover:text-[#52F597]"
          >
            View Login Interface Preview
          </button>
        )}
      </div>
    </ModalFrame>
  );
}

export function CaseStudyModal({
  study,
  onClose,
  onRequestQuote,
}: {
  study: CaseStudy | null;
  onClose: () => void;
  onRequestQuote: () => void;
}) {
  return (
    <ModalFrame
      open={Boolean(study)}
      onClose={onClose}
      title={study?.company ?? ''}
      subtitle={study?.sector}
      wide
    >
      {study && (
        <div className="space-y-5">
          <div className="relative h-52 overflow-hidden bg-[#151124]">
            <img src={study.image} alt={study.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151124]/90 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5">
              <div className="text-2xl font-bold text-[#52F597] tabular-nums">{study.metric}</div>
              <div className="text-xs text-white/80">{study.metricLabel}</div>
            </div>
          </div>

          <h4 className="text-lg font-semibold leading-snug text-white">{study.title}</h4>

          <div className="grid gap-4 sm:grid-cols-2 text-sm text-white/80">
            <div className="border border-white/10 bg-[#151124] p-4">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#52F597]">Challenge</div>
              <p className="mt-2 leading-relaxed">{study.challenge}</p>
            </div>
            <div className="border border-white/10 bg-[#151124] p-4">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#52F597]">Solution</div>
              <p className="mt-2 leading-relaxed">{study.solution}</p>
            </div>
          </div>

          <ul className="space-y-2 text-sm text-white/90">
            {study.impact.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#52F597]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <blockquote className="border border-[#52F597]/25 bg-[#151124] p-4">
            <Quote className="h-4 w-4 text-[#52F597]" />
            <p className="mt-2 text-sm italic text-white/90">&ldquo;{study.quote}&rdquo;</p>
            <footer className="mt-2 text-xs text-white/60">
              — {study.author}, {study.role}
            </footer>
          </blockquote>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-white/20 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white/85"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote();
              }}
              className="bg-[#52F597] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#151124]"
            >
              Request Quote
            </button>
          </div>
        </div>
      )}
    </ModalFrame>
  );
}

export function LegalModal({
  open,
  tab,
  onClose,
}: {
  open: boolean;
  tab: 'cookies' | 'privacy' | 'imprint';
  onClose: () => void;
}) {
  const [analytics, setAnalytics] = useState(true);
  const [preferences, setPreferences] = useState(true);
  const [saved, setSaved] = useState(false);

  const titleMap = {
    cookies: 'Cookies Policy',
    privacy: 'Privacy Policy',
    imprint: 'Terms & Disclaimer',
  } as const;

  return (
    <ModalFrame
      open={open}
      onClose={() => {
        setSaved(false);
        onClose();
      }}
      title={titleMap[tab]}
      subtitle="Client-side demo settings."
    >
      {tab === 'cookies' ? (
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4 border border-white/10 bg-[#151124] p-4">
            <div>
              <div className="text-sm font-semibold">Strictly Necessary</div>
              <div className="mt-0.5 text-xs text-white/60">
                Required for core navigation and language selection.
              </div>
            </div>
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#52F597]" />
          </div>

          <label className="flex cursor-pointer items-start justify-between gap-4 border border-white/10 bg-[#151124] p-4">
            <div>
              <div className="text-sm font-semibold">Analytics Cookies</div>
              <div className="mt-0.5 text-xs text-white/60">
                Helps improve site speed and usability.
              </div>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#52F597]"
            />
          </label>

          <label className="flex cursor-pointer items-start justify-between gap-4 border border-white/10 bg-[#151124] p-4">
            <div>
              <div className="text-sm font-semibold">Preference Cookies</div>
              <div className="mt-0.5 text-xs text-white/60">
                Remembers display preferences across visits.
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences}
              onChange={(e) => setPreferences(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#52F597]"
            />
          </label>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-[#9EF9C5]">
              {saved ? 'Preferences saved.' : ''}
            </span>
            <button
              type="button"
              onClick={() => setSaved(true)}
              className="bg-[#52F597] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#151124]"
            >
              Save Settings
            </button>
          </div>
        </div>
      ) : tab === 'privacy' ? (
        <div className="space-y-3 text-sm leading-relaxed text-white/80">
          <p>
            This application operates completely client-side as a demonstration.
            No form submissions or preferences are sent to any external server.
          </p>
        </div>
      ) : (
        <div className="space-y-2 text-sm text-white/80">
          <div className="font-semibold text-white">Metaloop Europe GmbH</div>
          <div>Puchstraße 17, 8020 Graz, Austria</div>
          <div>Phone: +49 30 2192 5897</div>
          <div>Email: office@metaloop.com</div>
        </div>
      )}
    </ModalFrame>
  );
}
