import { useState, type FormEvent } from 'react';
import { EuFlagEmblem, FooterWordmark } from './BrandMark.tsx';
import {
  FOOTER_GENERAL_LEFT,
  FOOTER_GENERAL_RIGHT,
  type LanguageCode,
} from '../data/siteData.ts';
import { withBase } from '../lib/router.ts';
import { CURRENT_YEAR } from '../lib/validation.ts';

interface FooterProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onOpenLegal: (tab: 'cookies' | 'privacy' | 'imprint') => void;
  onNavigate?: (href: string) => void;
}

const LANGS: LanguageCode[] = ['EN', 'DE', 'ES'];

export function Footer({
  language,
  onLanguageChange,
  onOpenLegal,
  onNavigate,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [sent, setSent] = useState(false);

  const cycleLang = () => {
    const idx = LANGS.indexOf(language);
    onLanguageChange(LANGS[(idx + 1) % LANGS.length]);
  };

  const handleFooterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail('');
    setFirstName('');
    setLastName('');
  };

  return (
    <footer>
      {/* Giant edge-to-edge METALOOP green wordmark band */}
      <div className="bg-[#151124] px-3 pt-10 pb-2 sm:px-6 lg:px-10 overflow-hidden">
        <div className="mx-auto max-w-[1440px]">
          <FooterWordmark className="w-full h-auto block" />
        </div>
      </div>

      {/* Crisp White Footer Body matching metaloop.com */}
      <div className="bg-white text-[#151124]">
        <div className="mx-auto max-w-[1360px] px-5 pt-16 pb-12 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Meta Column */}
            <div className="lg:col-span-3 space-y-5">
              <a
                href="https://www.linkedin.com/company/metaloop"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#151124] hover:text-[#3759F0]"
                aria-label="Metaloop on LinkedIn"
              >
                <span className="text-lg tracking-tight">Linked</span>
                <span className="bg-[#151124] px-1.5 py-0.5 text-sm font-black text-white leading-none">
                  in
                </span>
              </a>

              <div>
                <button
                  type="button"
                  onClick={cycleLang}
                  className="inline-flex items-center gap-2 border border-[#151124]/25 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#151124] hover:border-[#151124]"
                >
                  <span>{language}</span>
                  <span className="text-[9px]">▼</span>
                </button>
              </div>

              <div className="pt-2 space-y-3">
                <EuFlagEmblem className="h-9 w-14 block" />
                <p className="text-[11px] leading-relaxed text-[#5B5866]">
                  This project has received funding from the European
                  Union&apos;s Research and Innovation Program Horizon 2020
                  under grant agreements nos 816314 and 873076.
                </p>
              </div>
            </div>

            {/* Middle Directory Columns */}
            <div className="grid grid-cols-2 gap-10 lg:col-span-5 sm:grid-cols-2">
              <div>
                <h3 className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#151124]">
                  General info
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  <ul className="space-y-2.5">
                    {FOOTER_GENERAL_LEFT.map((item) => (
                      <li key={item.label}>
                        <a
                          href={withBase(item.href)}
                          onClick={(e) => {
                            if (onNavigate) {
                              e.preventDefault();
                              onNavigate(item.href);
                            }
                          }}
                          className="text-sm text-[#5B5866] transition-colors hover:text-[#151124]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2.5">
                    {FOOTER_GENERAL_RIGHT.map((item) => (
                      <li key={item.label}>
                        <a
                          href={withBase(item.href)}
                          onClick={(e) => {
                            if (onNavigate) {
                              e.preventDefault();
                              onNavigate(item.href);
                            }
                          }}
                          className="text-sm text-[#5B5866] transition-colors hover:text-[#151124]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#151124]">
                  Terms &amp; Conditions
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#5B5866]">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacy')}
                      className="transition-colors hover:text-[#151124]"
                    >
                      Privacy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenLegal('imprint')}
                      className="transition-colors hover:text-[#151124]"
                    >
                      Terms of service
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenLegal('cookies')}
                      className="transition-colors hover:text-[#151124]"
                    >
                      Cookies Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenLegal('imprint')}
                      className="transition-colors hover:text-[#151124]"
                    >
                      Disclaimer
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Newsletter Signup Form */}
            <div className="lg:col-span-4">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#151124]">
                Newsletter signup
              </h3>
              {sent ? (
                <p className="mt-4 text-sm font-medium text-[#19A957]">
                  Subscribed (demo mode). Thank you!
                </p>
              ) : (
                <form onSubmit={handleFooterSubmit} className="mt-4 space-y-3.5">
                  <div>
                    <label htmlFor="footer-nl-email" className="mb-1 block text-[11px] text-[#5B5866]">
                      Email<span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="footer-nl-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[#D4DAE3] bg-[#F3F5F9] px-3 py-2.5 text-sm text-[#151124] focus:border-[#151124] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="footer-nl-first" className="mb-1 block text-[11px] text-[#5B5866]">
                      First name
                    </label>
                    <input
                      id="footer-nl-first"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full border border-[#D4DAE3] bg-[#F3F5F9] px-3 py-2.5 text-sm text-[#151124] focus:border-[#151124] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="footer-nl-last" className="mb-1 block text-[11px] text-[#5B5866]">
                      Last name
                    </label>
                    <input
                      id="footer-nl-last"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full border border-[#D4DAE3] bg-[#F3F5F9] px-3 py-2.5 text-sm text-[#151124] focus:border-[#151124] focus:outline-none"
                    />
                  </div>
                  <div className="pt-1">
                    <button
                      type="submit"
                      className="bg-[#52F597] px-6 py-2.5 text-xs font-bold tracking-wider text-[#151124] transition-colors hover:bg-[#9EF9C5]"
                    >
                      Send
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-[#E5E7EB] text-xs font-medium uppercase tracking-[0.04em] text-[#5B5866]">
            © {CURRENT_YEAR} METALOOP EUROPE GMBH
          </div>
        </div>
      </div>
    </footer>
  );
}
