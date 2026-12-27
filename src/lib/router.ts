import { useCallback, useEffect, useState } from 'react';

export const SOLUTION_ROUTES = {
  automotive: '/solutions/automotive/',
  buying: '/solutions/buying/',
  selling: '/solutions/selling/',
  financing: '/solutions/financing/',
  logistics: '/solutions/logistics/',
} as const;

export const METAL_ROUTES = {
  copper: '/metals/copper/',
  aluminum: '/metals/aluminum/',
  stainlessSteel: '/metals/stainless-steel/',
  ferrousMetals: '/metals/ferrous-metals/',
} as const;

export const RESOURCE_ROUTES = {
  scrapPrices: '/resources/scrap-prices/',
  datahub: '/resources/datahub/',
  blog: '/resources/blog/',
} as const;

export const ABOUT_ROUTES = {
  about: '/about-us/',
  team: '/about-us/team/',
  impact: '/about-us/impact/',
  faq: '/about-us/faq/',
  caseStudies: '/case-studies/',
} as const;

export const CONTACT_ROUTE = '/contact-us/' as const;
export const REQUEST_QUOTE_ROUTE = '/request-quote/' as const;
export const LOGIN_ROUTE = '/login/' as const;

export type SolutionRoutePath =
  (typeof SOLUTION_ROUTES)[keyof typeof SOLUTION_ROUTES];

const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

/** Strips the deployed base path (e.g. /metaloop-clone) so route matching stays root-relative */
export function stripBase(pathname: string): string {
  if (!BASE_PREFIX) return pathname || '/';
  if (pathname === BASE_PREFIX || pathname === `${BASE_PREFIX}/`) return '/';
  if (pathname.startsWith(`${BASE_PREFIX}/`)) {
    return pathname.slice(BASE_PREFIX.length) || '/';
  }
  return pathname || '/';
}

/** Prefixes internal root-relative hrefs with the deployed base path */
export function withBase(href: string): string {
  if (
    !BASE_PREFIX ||
    !href.startsWith('/') ||
    href.startsWith('//')
  ) {
    return href;
  }
  return `${BASE_PREFIX}${href}`;
}

/** Normalizes paths so /solutions/buying and /solutions/buying/ resolve identically */
export function normalizePath(pathname: string): string {
  const clean = stripBase(pathname.split('?')[0].split('#')[0] || '/');
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function isSolutionRoute(path: string): boolean {
  const normalized = normalizePath(path);
  return Object.values(SOLUTION_ROUTES).includes(
    normalized as SolutionRoutePath,
  );
}

export function isMetalRoute(path: string): boolean {
  const normalized = normalizePath(path);
  return Object.values(METAL_ROUTES).includes(
    normalized as (typeof METAL_ROUTES)[keyof typeof METAL_ROUTES],
  );
}

export function isResourceRoute(path: string): boolean {
  const normalized = normalizePath(path);
  return Object.values(RESOURCE_ROUTES).includes(
    normalized as (typeof RESOURCE_ROUTES)[keyof typeof RESOURCE_ROUTES],
  );
}

export function isAboutRoute(path: string): boolean {
  const normalized = normalizePath(path);
  return Object.values(ABOUT_ROUTES).includes(
    normalized as (typeof ABOUT_ROUTES)[keyof typeof ABOUT_ROUTES],
  );
}

export function scrollToHashOrTop(hash: string) {
  if (hash) {
    const id = hash.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

export function useAppRouter() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      const next = normalizePath(window.location.pathname);
      setCurrentPath(next);
      window.setTimeout(() => {
        scrollToHashOrTop(window.location.hash);
      }, 40);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((href: string) => {
    // External links or tel/mailto are left to browser
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('tel:') ||
      href.startsWith('mailto:')
    ) {
      return;
    }

    const [rawPath, rawHash] = href.split('#');
    const hash = rawHash ? `#${rawHash}` : '';
    const nextPath = rawPath ? normalizePath(rawPath) : normalizePath(window.location.pathname);
    const activePath = normalizePath(window.location.pathname);

    if (nextPath !== activePath) {
      window.history.pushState({}, '', withBase(`${nextPath}${hash}`));
      setCurrentPath(nextPath);
      window.setTimeout(() => {
        scrollToHashOrTop(hash);
      }, 40);
    } else if (hash) {
      window.history.replaceState({}, '', withBase(`${nextPath}${hash}`));
      scrollToHashOrTop(hash);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { currentPath, navigate };
}
