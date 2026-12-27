import { useEffect, useState } from 'react';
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
  QuoteModal,
} from './components/Modals.tsx';
import { AutomotivePage } from './pages/solutions/AutomotivePage.tsx';
import { BuyingPage } from './pages/solutions/BuyingPage.tsx';
import { SellingPage } from './pages/solutions/SellingPage.tsx';
import { FinancingPage } from './pages/solutions/FinancingPage.tsx';
import { LogisticsPage } from './pages/solutions/LogisticsPage.tsx';
import { AboutMetaloopPage } from './pages/about/AboutMetaloopPage.tsx';
import { OurTeamPage } from './pages/about/OurTeamPage.tsx';
import { ImpactPage } from './pages/about/ImpactPage.tsx';
import { FAQPage } from './pages/about/FAQPage.tsx';
import { CaseStudiesPage } from './pages/about/CaseStudiesPage.tsx';
import { ContactUsPage } from './pages/contact/ContactUsPage.tsx';
import { LoginPage } from './pages/auth/LoginPage.tsx';
import { PlaceholderPage } from './pages/PlaceholderPage.tsx';
import { PAGE_META } from './data/solutionsData.ts';
import { ABOUT_PAGE_META } from './data/aboutData.ts';
import { CONTACT_PAGE_META } from './data/contactData.ts';
import {
  ABOUT_ROUTES,
  CONTACT_ROUTE,
  LOGIN_ROUTE,
  METAL_ROUTES,
  RESOURCE_ROUTES,
  SOLUTION_ROUTES,
  useAppRouter,
} from './lib/router.ts';
import type { CaseStudy, LanguageCode } from './data/siteData.ts';

const ALL_PAGE_META: Record<string, { title: string; description: string }> = {
  ...PAGE_META,
  ...ABOUT_PAGE_META,
  ...CONTACT_PAGE_META,
};

export default function App() {
  const { currentPath, navigate } = useAppRouter();
  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);
  const [legalTab, setLegalTab] = useState<'cookies' | 'privacy' | 'imprint' | null>(null);

  useEffect(() => {
    const meta = ALL_PAGE_META[currentPath] ?? ALL_PAGE_META['/'];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  const renderMainContent = () => {
    switch (currentPath) {
      case SOLUTION_ROUTES.automotive:
        return (
          <AutomotivePage
            onOpenQuote={() => setQuoteOpen(true)}
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onNavigate={navigate}
          />
        );
      case SOLUTION_ROUTES.buying:
        return (
          <BuyingPage
            onOpenQuote={() => setQuoteOpen(true)}
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onNavigate={navigate}
          />
        );
      case SOLUTION_ROUTES.selling:
        return (
          <SellingPage
            onOpenQuote={() => setQuoteOpen(true)}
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
            onOpenQuote={() => setQuoteOpen(true)}
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onNavigate={navigate}
          />
        );
      case METAL_ROUTES.copper:
        return (
          <PlaceholderPage
            category="METALS"
            title="Copper"
            onNavigate={navigate}
            onOpenQuote={() => setQuoteOpen(true)}
          />
        );
      case METAL_ROUTES.aluminum:
        return (
          <PlaceholderPage
            category="METALS"
            title="Aluminum"
            onNavigate={navigate}
            onOpenQuote={() => setQuoteOpen(true)}
          />
        );
      case METAL_ROUTES.stainlessSteel:
        return (
          <PlaceholderPage
            category="METALS"
            title="Stainless Steel"
            onNavigate={navigate}
            onOpenQuote={() => setQuoteOpen(true)}
          />
        );
      case METAL_ROUTES.ferrousMetals:
      case '/metals/ferrous-metals/':
        return (
          <PlaceholderPage
            category="METALS"
            title="Ferrous Metals"
            onNavigate={navigate}
            onOpenQuote={() => setQuoteOpen(true)}
          />
        );
      case RESOURCE_ROUTES.scrapPrices:
      case '/resources/scrap-prices/':
        return (
          <PlaceholderPage
            category="RESOURCES"
            title="Scrap Prices"
            onNavigate={navigate}
            onOpenQuote={() => setQuoteOpen(true)}
          />
        );
      case RESOURCE_ROUTES.datahub:
      case '/resources/datahub/':
        return (
          <PlaceholderPage
            category="RESOURCES"
            title="Datahub"
            onNavigate={navigate}
            onOpenQuote={() => setQuoteOpen(true)}
          />
        );
      case RESOURCE_ROUTES.blog:
        return (
          <PlaceholderPage
            category="RESOURCES"
            title="Blog"
            onNavigate={navigate}
            onOpenQuote={() => setQuoteOpen(true)}
          />
        );
      case ABOUT_ROUTES.about:
        return (
          <AboutMetaloopPage
            onOpenQuote={() => setQuoteOpen(true)}
            onNavigate={navigate}
          />
        );
      case ABOUT_ROUTES.team:
        return (
          <OurTeamPage
            onOpenQuote={() => setQuoteOpen(true)}
            onNavigate={navigate}
          />
        );
      case ABOUT_ROUTES.impact:
        return (
          <ImpactPage
            onOpenQuote={() => setQuoteOpen(true)}
            onNavigate={navigate}
          />
        );
      case ABOUT_ROUTES.faq:
        return (
          <FAQPage
            onOpenQuote={() => setQuoteOpen(true)}
            onNavigate={navigate}
          />
        );
      case ABOUT_ROUTES.caseStudies:
        return (
          <CaseStudiesPage
            onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            onOpenQuote={() => setQuoteOpen(true)}
            onNavigate={navigate}
          />
        );
      case CONTACT_ROUTE:
        return <ContactUsPage onOpenQuote={() => setQuoteOpen(true)} />;
      default:
        return (
          <>
            <HeroSection language={language} />
            <WorldMapIntro language={language} />
            <PortalSplitSection onOpenQuote={() => setQuoteOpen(true)} />
            <PillarsSection onOpenQuote={() => setQuoteOpen(true)} />
            <ControlVisibilitySection />
            <TrustAwardsSection />
            <CaseStudiesSection
              onSelectCaseStudy={(study) => setActiveCaseStudy(study)}
            />
            <NewsletterSection />
            <SustainabilitySection />
            <EcosystemSection />
            <BottomCtaSection
              onOpenQuote={() => setQuoteOpen(true)}
              onContact={() => navigate(CONTACT_ROUTE)}
            />
          </>
        );
    }
  };

  if (currentPath === LOGIN_ROUTE) {
    return (
      <>
        <LoginPage
          onNavigate={navigate}
          onOpenLegal={(tab) => setLegalTab(tab)}
        />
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
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onOpenQuote={() => setQuoteOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
        currentPath={currentPath}
        onNavigate={navigate}
      />

      <main>{renderMainContent()}</main>

      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onOpenLegal={(tab) => setLegalTab(tab)}
        onNavigate={navigate}
      />

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onOpenPreview={() => navigate(LOGIN_ROUTE)}
      />
      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onRequestQuote={() => setQuoteOpen(true)}
      />
      <LegalModal
        open={legalTab !== null}
        tab={legalTab ?? 'cookies'}
        onClose={() => setLegalTab(null)}
      />
    </div>
  );
}
