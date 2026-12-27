import { lazy, Suspense, useEffect, useState } from 'react';
import { Header } from './components/Header.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { WorldMapIntro } from './components/WorldMapIntro.tsx';
import { PortalSplitSection } from './components/PortalSplitSection.tsx';
import { PillarsSection } from './components/PillarsSection.tsx';
import { ControlVisibilitySection } from './components/ControlVisibilitySection.tsx';
import { TrustAwardsSection } from './components/TrustAwardsSection.tsx';
import { CaseStudiesSection } from './components/CaseStudiesSection.tsx';
import { NewsletterSection } from './components/NewsletterSection.tsx';
import { SustainabilitySection } from './components/SustainabilitySection.tsx';
import { EcosystemSection } from './components/EcosystemSection.tsx';
import { BottomCtaSection } from './components/BottomCtaSection.tsx';
import { Footer } from './components/Footer.tsx';
import {
  CaseStudyModal,
  LegalModal,
  LoginModal,
} from './components/Modals.tsx';
import { ALL_PAGE_META, CANONICAL_PATH_ALIASES } from './data/pageMeta.ts';
import {
  ABOUT_ROUTES,
  CONTACT_ROUTE,
  LOGIN_ROUTE,
  METAL_ROUTES,
  REQUEST_QUOTE_ROUTE,
  RESOURCE_ROUTES,
  SOLUTION_ROUTES,
  useAppRouter,
  withBase,
} from './lib/router.ts';
import type { CaseStudy, LanguageCode } from './data/siteData.ts';

// Route-level code splitting: only the homepage renders eagerly on initial load.
const AutomotivePage = lazy(() =>
  import('./pages/solutions/AutomotivePage.tsx').then((m) => ({
    default: m.AutomotivePage,
  })),
);
const BuyingPage = lazy(() =>
  import('./pages/solutions/BuyingPage.tsx').then((m) => ({
    default: m.BuyingPage,
  })),
);
const SellingPage = lazy(() =>
  import('./pages/solutions/SellingPage.tsx').then((m) => ({
    default: m.SellingPage,
  })),
);
const FinancingPage = lazy(() =>
  import('./pages/solutions/FinancingPage.tsx').then((m) => ({
    default: m.FinancingPage,
  })),
);
const LogisticsPage = lazy(() =>
  import('./pages/solutions/LogisticsPage.tsx').then((m) => ({
    default: m.LogisticsPage,
  })),
);
const AboutMetaloopPage = lazy(() =>
  import('./pages/about/AboutMetaloopPage.tsx').then((m) => ({
    default: m.AboutMetaloopPage,
  })),
);
const OurTeamPage = lazy(() =>
  import('./pages/about/OurTeamPage.tsx').then((m) => ({
    default: m.OurTeamPage,
  })),
);
const ImpactPage = lazy(() =>
  import('./pages/about/ImpactPage.tsx').then((m) => ({
    default: m.ImpactPage,
  })),
);
const FAQPage = lazy(() =>
  import('./pages/about/FAQPage.tsx').then((m) => ({
    default: m.FAQPage,
  })),
);
const CaseStudiesPage = lazy(() =>
  import('./pages/about/CaseStudiesPage.tsx').then((m) => ({
    default: m.CaseStudiesPage,
  })),
);
const ContactUsPage = lazy(() =>
  import('./pages/contact/ContactUsPage.tsx').then((m) => ({
    default: m.ContactUsPage,
  })),
);
const RequestQuotePage = lazy(() =>
  import('./pages/quote/RequestQuotePage.tsx').then((m) => ({
    default: m.RequestQuotePage,
  })),
);
const LoginPage = lazy(() =>
  import('./pages/auth/LoginPage.tsx').then((m) => ({
    default: m.LoginPage,
  })),
);
const MetalDetailPage = lazy(() =>
  import('./pages/metals/MetalDetailPage.tsx').then((m) => ({
    default: m.MetalDetailPage,
  })),
);
const ScrapPricesPage = lazy(() =>
  import('./pages/resources/ResourcesPages.tsx').then((m) => ({
    default: m.ScrapPricesPage,
  })),
);
const DatahubPage = lazy(() =>
  import('./pages/resources/ResourcesPages.tsx').then((m) => ({
    default: m.DatahubPage,
  })),
);
const BlogResourcePage = lazy(() =>
  import('./pages/resources/ResourcesPages.tsx').then((m) => ({
    default: m.BlogResourcePage,
  })),
);

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center bg-[#151124] px-6 text-white"
    >
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 animate-pulse bg-[#52F597]" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
          Loading page…
        </span>
      </div>
    </div>
  );
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const { currentPath, navigate } = useAppRouter();
  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [loginOpen, setLoginOpen] = useState(false);
  const goToQuote = () => navigate(REQUEST_QUOTE_ROUTE);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [legalTab, setLegalTab] = useState<'cookies' | 'privacy' | 'imprint' | null>(null);

  useEffect(() => {
    const meta = ALL_PAGE_META[currentPath] ?? ALL_PAGE_META['/'];
    document.title = meta.title;
    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    const canonicalRoute = CANONICAL_PATH_ALIASES[currentPath] ?? currentPath;
    const canonicalHref = `${window.location.origin}${withBase(canonicalRoute)}`;
    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalHref);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      currentPath === LOGIN_ROUTE ? 'noindex, nofollow' : 'index, follow',
    );
  }, [currentPath]);

  const renderMainContent = () => {
    switch (currentPath) {
      case SOLUTION_ROUTES.automotive:
        return (
          <AutomotivePage
            onOpenQuote={goToQuote}
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onNavigate={navigate}
          />
        );
      case SOLUTION_ROUTES.buying:
        return (
          <BuyingPage
            onOpenQuote={goToQuote}
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onNavigate={navigate}
          />
        );
      case SOLUTION_ROUTES.selling:
        return (
          <SellingPage
            onOpenQuote={goToQuote}
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onNavigate={navigate}
          />
        );
      case SOLUTION_ROUTES.financing:
        return (
          <FinancingPage
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onNavigate={navigate}
          />
        );
      case SOLUTION_ROUTES.logistics:
        return (
          <LogisticsPage
            onOpenQuote={goToQuote}
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onNavigate={navigate}
          />
        );
      case METAL_ROUTES.copper:
        return (
          <MetalDetailPage
            slug="copper"
            onNavigate={navigate}
            onOpenQuote={goToQuote}
          />
        );
      case METAL_ROUTES.aluminum:
        return (
          <MetalDetailPage
            slug="aluminum"
            onNavigate={navigate}
            onOpenQuote={goToQuote}
          />
        );
      case METAL_ROUTES.stainlessSteel:
        return (
          <MetalDetailPage
            slug="stainless-steel"
            onNavigate={navigate}
            onOpenQuote={goToQuote}
          />
        );
      case METAL_ROUTES.ferrousMetals:
      case '/metals/ferrous/':
        return (
          <MetalDetailPage
            slug="ferrous-metals"
            onNavigate={navigate}
            onOpenQuote={goToQuote}
          />
        );
      case RESOURCE_ROUTES.scrapPrices:
      case '/scrap-metal-price/':
        return (
          <ScrapPricesPage
            onNavigate={navigate}
            onOpenQuote={goToQuote}
          />
        );
      case RESOURCE_ROUTES.datahub:
      case '/datahub/':
        return (
          <DatahubPage
            onNavigate={navigate}
            onOpenQuote={goToQuote}
          />
        );
      case RESOURCE_ROUTES.blog:
        return (
          <BlogResourcePage
            onNavigate={navigate}
            onOpenQuote={goToQuote}
          />
        );
      case ABOUT_ROUTES.about:
        return (
          <AboutMetaloopPage
            onOpenQuote={goToQuote}
            onNavigate={navigate}
          />
        );
      case ABOUT_ROUTES.team:
        return (
          <OurTeamPage
            onOpenQuote={goToQuote}
            onNavigate={navigate}
          />
        );
      case ABOUT_ROUTES.impact:
        return (
          <ImpactPage
            onOpenQuote={goToQuote}
            onNavigate={navigate}
          />
        );
      case ABOUT_ROUTES.faq:
        return (
          <FAQPage
            onOpenQuote={goToQuote}
            onNavigate={navigate}
          />
        );
      case ABOUT_ROUTES.caseStudies:
        return (
          <CaseStudiesPage
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onOpenQuote={goToQuote}
            onNavigate={navigate}
          />
        );
      case CONTACT_ROUTE:
        return <ContactUsPage onOpenQuote={goToQuote} />;
      case REQUEST_QUOTE_ROUTE:
        return <RequestQuotePage onNavigate={navigate} />;
      default:
        return (
          <>
            <HeroSection language={language} />
            <WorldMapIntro language={language} />
            <PortalSplitSection onOpenQuote={goToQuote} />
            <PillarsSection onOpenQuote={goToQuote} />
            <ControlVisibilitySection />
            <TrustAwardsSection />
            <CaseStudiesSection
              onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            />
            <NewsletterSection />
            <SustainabilitySection />
            <EcosystemSection />
            <BottomCtaSection
              onOpenQuote={goToQuote}
              onContact={() => navigate(CONTACT_ROUTE)}
            />
          </>
        );
    }
  };

  if (currentPath === LOGIN_ROUTE) {
    return (
      <>
        <Suspense fallback={<RouteFallback />}>
          <LoginPage
            onNavigate={navigate}
            onOpenLegal={(tab) => setLegalTab(tab)}
          />
        </Suspense>
        <LegalModal
          open={legalTab !== null}
          tab={legalTab ?? 'cookies'}
          onClose={() => setLegalTab(null)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#151124] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#52F597] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:text-[#151124]"
      >
        Skip to main content
      </a>
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onOpenQuote={goToQuote}
        onOpenLogin={() => setLoginOpen(true)}
        currentPath={currentPath}
        onNavigate={navigate}
      />

      <main id="main-content">
        <Suspense fallback={<RouteFallback />}>{renderMainContent()}</Suspense>
      </main>

      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onOpenLegal={(tab) => setLegalTab(tab)}
        onNavigate={navigate}
      />

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onOpenPreview={() => navigate(LOGIN_ROUTE)}
      />
      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onRequestQuote={goToQuote}
      />
      <LegalModal
        open={legalTab !== null}
        tab={legalTab ?? 'cookies'}
        onClose={() => setLegalTab(null)}
      />
    </div>
  );
}
