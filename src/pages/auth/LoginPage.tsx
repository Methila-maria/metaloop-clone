import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  Info,
  Loader2,
} from 'lucide-react';
import { MetaloopMark } from '../../components/BrandMark.tsx';
import { OFFICIAL_CONTACT } from '../../data/contactData.ts';
import { withBase } from '../../lib/router.ts';

interface LoginPageProps {
  onNavigate: (href: string) => void;
  onOpenLegal: (tab: 'cookies' | 'privacy' | 'imprint') => void;
}

const CURRENT_YEAR = new Date().getFullYear();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function LoginPage({ onNavigate, onOpenLegal }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [integrationNotice, setIntegrationNotice] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setIntegrationNotice(false);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setIntegrationNotice(false);

    // Clear password immediately from memory; no credentials are stored or verified locally.
    window.setTimeout(() => {
      setPassword('');
      setSubmitting(false);
      setIntegrationNotice(true);
    }, 350);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#151124]">
      {/* Minimal top return bar */}
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-end px-6 pt-6 sm:px-8">
        <a
          href={withBase('/')}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5B5866] transition-colors hover:text-[#151124]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to website</span>
        </a>
      </div>

      {/* Centered Portal Login Column matching app.metaloop.com/login */}
      <main className="flex flex-1 items-center justify-center px-5 py-12 sm:py-16">
        <div className="w-full max-w-[420px]">
          <div className="flex flex-col items-center text-center">
            <a
              href={withBase('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="Metaloop Home"
              className="inline-flex items-center gap-2.5 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151124]"
            >
              <MetaloopMark className="h-[18px] w-auto shrink-0" />
              <span className="font-['Unbounded',sans-serif] text-[18px] font-extrabold uppercase tracking-[0.06em] text-[#151124] leading-none">
                METALOOP
              </span>
            </a>

            <h1 className="mt-7 text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#151124] sm:text-[34px]">
              Log in to Metaloop
            </h1>

            {/* Official Magic Link Action */}
            <a
              href={OFFICIAL_CONTACT.magicLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-[46px] w-full max-w-[340px] items-center justify-center gap-3 border-[1.5px] border-[#151124] bg-white px-5 text-[13px] font-semibold text-[#151124] transition-colors hover:bg-[#151124] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151124]"
            >
              <span className="uppercase tracking-[0.04em]">Get Magic Link</span>
              <span
                aria-hidden="true"
                className="h-4 w-px bg-current opacity-40"
              />
              <span className="font-normal opacity-80">no password needed</span>
            </a>
          </div>

          {/* Divider */}
          <div className="my-7 flex items-center gap-4">
            <span className="h-px flex-1 bg-[#E1E5EC]" aria-hidden="true" />
            <span className="text-[13px] font-medium text-[#6B6878]">Or</span>
            <span className="h-px flex-1 bg-[#E1E5EC]" aria-hidden="true" />
          </div>

          {/* Integration / Security Notice after validation */}
          {integrationNotice && (
            <div
              role="status"
              aria-live="polite"
              className="mb-5 border border-[#151124]/20 bg-[#F3F5F9] p-4 text-[13px] leading-[1.55] text-[#151124]"
            >
              <div className="flex items-start gap-2.5">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#3759F0]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">
                    Authentication integration required
                  </p>
                  <p className="mt-1 text-[#4E4B5B]">
                    This page is a frontend interface preview only and does not
                    authenticate accounts or store passwords. To sign in to your
                    real account, continue to the official portal.
                  </p>
                  <a
                    href={OFFICIAL_CONTACT.portalLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 font-semibold text-[#3759F0] hover:underline"
                  >
                    <span>Open app.metaloop.com/login</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.04em] text-[#525060]"
              >
                E-Mail
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  if (integrationNotice) setIntegrationNotice(false);
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
                placeholder="name@company.com"
                className={`h-[46px] w-full border bg-white px-3.5 text-[15px] text-[#151124] placeholder:text-[#9694A2] transition-colors focus:outline-none ${
                  errors.email
                    ? 'border-[#C82333] focus:border-[#C82333]'
                    : 'border-[#C5CAD3] focus:border-[#151124]'
                }`}
              />
              {errors.email && (
                <p
                  id="login-email-error"
                  className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.04em] text-[#525060]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((p) => ({ ...p, password: undefined }));
                    }
                    if (integrationNotice) setIntegrationNotice(false);
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? 'login-password-error' : undefined
                  }
                  placeholder="Enter your password"
                  className={`h-[46px] w-full border bg-white pl-3.5 pr-11 text-[15px] text-[#151124] placeholder:text-[#9694A2] transition-colors focus:outline-none ${
                    errors.password
                      ? 'border-[#C82333] focus:border-[#C82333]'
                      : 'border-[#C5CAD3] focus:border-[#151124]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-0 top-0 flex h-[46px] w-[44px] items-center justify-center text-[#5B5866] transition-colors hover:text-[#151124] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#151124]"
                >
                  {showPassword ? (
                    <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
                  ) : (
                    <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p
                  id="login-password-error"
                  className="mt-1.5 text-[12px] font-medium text-[#C82333]"
                >
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex h-[46px] w-full items-center justify-center gap-2 bg-[#52F597] text-[14px] font-bold uppercase tracking-[0.06em] text-[#151124] transition-colors hover:bg-[#7CF8B2] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#151124]"
            >
              {submitting ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Checking...</span>
                </>
              ) : (
                <span>Login</span>
              )}
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-3 text-center">
            <a
              href={OFFICIAL_CONTACT.forgotPasswordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-medium text-[#3759F0] transition-colors hover:underline"
            >
              Forgot your password?
            </a>
            <p className="text-[12px] leading-[1.5] text-[#6B6878]">
              Official customer portal:{' '}
              <a
                href={OFFICIAL_CONTACT.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#151124] underline underline-offset-2 hover:text-[#3759F0]"
              >
                app.metaloop.com
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* Minimal Login Footer */}
      <footer className="border-t border-[#E5E7EB] bg-[#F9FAFB]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 px-6 py-6 text-[12px] text-[#5B5866] sm:flex-row sm:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 select-none">
              <MetaloopMark className="h-[13px] w-auto shrink-0" />
              <span className="font-['Unbounded',sans-serif] text-[12px] font-extrabold uppercase tracking-[0.06em] text-[#151124] leading-none">
                METALOOP
              </span>
            </span>
            <span className="hidden h-3.5 w-px bg-[#D4DAE3] sm:inline-block" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.04em]">
              © {CURRENT_YEAR} METALOOP EUROPE GMBH
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-[#151124]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('imprint')}
              className="transition-colors hover:text-[#151124]"
            >
              Terms and Conditions
            </button>
            <a
              href={withBase('/contact-us/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact-us/');
              }}
              className="transition-colors hover:text-[#151124]"
            >
              Contact Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
