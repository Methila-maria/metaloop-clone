import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { EMAIL_PATTERN } from '../lib/validation.ts';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
    setFirstName('');
    setLastName('');
  };

  return (
    <section
      id="newsletter"
      className="bg-[#151124] pt-20 pb-0 sm:pt-24 lg:pt-28 text-white overflow-hidden"
    >
      <div className="mx-auto grid max-w-[1280px] items-end gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Dual Overlapping iPhones (ZINK / UPDATE) flush on bottom edge */}
        <div className="relative flex items-end justify-center pt-6 pb-0 lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-4 right-10 top-1/2 h-40 -translate-y-1/2 -skew-y-[18deg] bg-[#52F597] opacity-90"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative z-10 w-48 rounded-t-[2rem] border-[6px] border-b-0 border-[#22222B] bg-white p-3.5 text-[#151124] shadow-2xl sm:w-56"
          >
            <div className="mx-auto mb-3 h-2 w-16 rounded-full bg-[#151124]" />
            <div className="font-['Unbounded',sans-serif] text-2xl font-black tracking-tight">
              ZINK
            </div>
            <div className="mt-2 flex gap-1 text-[8px] font-bold uppercase text-[#5B5866]">
              <span className="border border-[#D1D5DB] px-1.5 py-0.5">VIEW ▾</span>
              <span className="border border-[#D1D5DB] px-1.5 py-0.5">PERIOD ▾</span>
            </div>
            <div className="mt-4 divide-y divide-[#E5E7EB] text-[9px] tabular-nums">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="flex justify-between py-1.5">
                  <span className="text-[#5B5866]">NOV {27 - n}, 2026</span>
                  <span className="font-bold">9,630.00</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative z-20 -ml-14 w-44 rounded-t-[2rem] border-[6px] border-b-0 border-[#1C1C24] bg-white p-3.5 text-[#151124] shadow-2xl sm:w-52"
          >
            <div className="mx-auto mb-3 h-2 w-14 rounded-full bg-[#151124]" />
            <div className="font-['Unbounded',sans-serif] text-xl font-black tracking-tight">
              UPDATE
            </div>
            <div className="mt-2 flex gap-1 text-[8px] font-bold uppercase text-[#5B5866]">
              <span className="border border-[#D1D5DB] px-1.5 py-0.5">VIEW ▾</span>
              <span className="border border-[#D1D5DB] px-1.5 py-0.5">PERIOD ▾</span>
            </div>
            <div className="mt-4 divide-y divide-[#E5E7EB] text-[9px] tabular-nums">
              {[
                ['COPPER', '9,630.00', '+1.8%', true],
                ['ALUMINUM', '2,410.00', '-0.4%', false],
                ['MESSING', '6,120.00', '+0.9%', true],
                ['ZINK', '2,890.00', '-1.1%', false],
              ].map(([name, val, delta, up]) => (
                <div key={String(name)} className="flex items-center justify-between py-2">
                  <span className="font-bold">{name}</span>
                  <span className="text-[#5B5866]">{val}</span>
                  <span className={up ? 'font-bold text-[#19A957]' : 'font-bold text-rose-600'}>
                    {delta}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Signup Form with crisp white rectangular inputs matching metaloop.com */}
        <div className="pb-16 lg:col-span-6 lg:pb-20">
          <h2 className="text-3xl font-medium tracking-[-0.015em] text-white sm:text-[40px]">
            Stay in the know
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75 sm:text-[18px]">
            Subscribe to the Metaloop Newsletter and stay up to date on market
            updates, buying &amp; selling tips and more.
          </p>

          {submitted ? (
            <div className="mt-8 flex items-start gap-3 border border-[#52F597] bg-[#52F597]/10 p-5 text-sm">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#52F597]" />
              <div>
                <div className="font-bold text-white">Thanks for subscribing</div>
                <div className="mt-1 text-white/80">
                  Demo signup confirmed — no external emails were sent.
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-lg space-y-4">
              <div>
                <label htmlFor="nl-email" className="mb-1.5 block text-xs font-medium text-white/80">
                  Email<span className="text-rose-400">*</span>
                </label>
                <input
                  id="nl-email"
                  type="email"
                  required
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'nl-email-error' : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full bg-white px-3.5 py-2.5 text-sm text-[#151124] focus:outline-none focus:ring-2 focus:ring-[#52F597]"
                />
              </div>

              <div>
                <label htmlFor="nl-first" className="mb-1.5 block text-xs font-medium text-white/80">
                  First name
                </label>
                <input
                  id="nl-first"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-white px-3.5 py-2.5 text-sm text-[#151124] focus:outline-none focus:ring-2 focus:ring-[#52F597]"
                />
              </div>

              <div>
                <label htmlFor="nl-last" className="mb-1.5 block text-xs font-medium text-white/80">
                  Last name
                </label>
                <input
                  id="nl-last"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full bg-white px-3.5 py-2.5 text-sm text-[#151124] focus:outline-none focus:ring-2 focus:ring-[#52F597]"
                />
              </div>

              {error && (
                <p id="nl-email-error" role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#52F597] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.06em] text-[#151124] transition-colors hover:bg-[#9EF9C5]"
                >
                  SUBSCRIBE
                </button>
              </div>

              <p className="pt-1 text-xs text-white/50">
                *We guarantee 100% privacy. Your information will not be shared.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
