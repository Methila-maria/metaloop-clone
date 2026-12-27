import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { MetaloopLogo } from './BrandMark.tsx';
import {
  LOCALE_COPY,
  NAV_DROPDOWNS,
  type LanguageCode,
} from '../data/siteData.ts';
import { withBase } from '../lib/router.ts';

interface HeaderProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onOpenQuote: () => void;
  onOpenLogin?: () => void;
  currentPath: string;
  onNavigate: (href: string) => void;
}

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'EN', label: 'English' },
  { code: 'DE', label: 'Deutsch' },
  { code: 'ES', label: 'Español' },
];

export function Header({
  language,
  onLanguageChange,
  onOpenQuote,
  currentPath,
  onNavigate,
}: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('solutions');

  const headerRef = useRef<HTMLElement | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const t = LOCALE_COPY[language];

  const activeDropdown = pinnedDropdown ?? openDropdown;

  const labelFor = (id: string, fallback: string) => {
    if (id === 'solutions') return t.navLabels.solutions;
    if (id === 'metals') return t.navLabels.metals;
    if (id === 'resources') return t.navLabels.resources;
    if (id === 'about') return t.navLabels.about;
    return fallback;
  };

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setLangOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const closingId = pinnedDropdown ?? openDropdown;
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setLangOpen(false);
        setMobileOpen(false);
        if (closingId) {
          triggerRefs.current[closingId]?.focus();
        }
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown, pinnedDropdown]);

  const closeAllMenus = () => {
    setOpenDropdown(null);
    setPinnedDropdown(null);
    setLangOpen(false);
  };

  const handleNavClick = (id: string) => {
    setLangOpen(false);
    if (pinnedDropdown === id) {
      setPinnedDropdown(null);
      setOpenDropdown(null);
    } else {
      setPinnedDropdown(id);
      setOpenDropdown(id);
    }
  };

  const focusMenuItem = (menuId: string, index: number) => {
    const menu = document.getElementById(menuId);
    if (!menu) return;
    const items = Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    if (items.length === 0) return;
    const targetIndex = (index + items.length) % items.length;
    items[targetIndex]?.focus();
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    groupId: string,
    menuId: string,
  ) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setLangOpen(false);
      setPinnedDropdown(groupId);
      setOpenDropdown(groupId);
      requestAnimationFrame(() => {
        focusMenuItem(menuId, event.key === 'ArrowUp' ? -1 : 0);
      });
    }
  };

  const handleMenuKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    menuId: string,
  ) => {
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    );
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusMenuItem(menuId, currentIndex + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusMenuItem(menuId, currentIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusMenuItem(menuId, 0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusMenuItem(menuId, items.length - 1);
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 h-[76px] bg-[#151124] border-b border-white/[0.06] overflow-visible lg:h-[100px]"
      >
        <div className="flex h-full w-full items-center justify-between px-5 sm:px-6 lg:px-6 xl:px-[50px]">
          {/* Brand Zone */}
          <a
            href={withBase('/')}
            onClick={(e) => {
              e.preventDefault();
              closeAllMenus();
              onNavigate('/');
            }}
            className="inline-flex h-[52px] items-center whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#52F597]"
          >
            <MetaloopLogo className="h-[22px] w-auto xl:h-[24px]" />
          </a>

          {/* Desktop Right Navigation + Buttons matching metaloop.com */}
          <div className="hidden h-full items-center gap-3 xl:gap-5 lg:flex">
            <nav
              className="flex h-full items-center gap-0.5 xl:gap-1"
              aria-label="Primary"
            >
              {NAV_DROPDOWNS.map((group) => {
                const isOpen = activeDropdown === group.id;
                const menuId = `nav-menu-${group.id}`;
                const isRouteActive =
                  (group.id === 'solutions' &&
                    currentPath.startsWith('/solutions/')) ||
                  (group.id === 'metals' && currentPath.startsWith('/metals/')) ||
                  (group.id === 'resources' &&
                    (currentPath.startsWith('/resources/') ||
                      currentPath === '/scrap-metal-price/' ||
                      currentPath === '/datahub/')) ||
                  (group.id === 'about' &&
                    (currentPath.startsWith('/about-us/') ||
                      currentPath === '/case-studies/'));

                return (
                  <div
                    key={group.id}
                    className="relative flex h-full items-center"
                    onMouseEnter={() => {
                      setLangOpen(false);
                      setOpenDropdown(group.id);
                    }}
                    onMouseLeave={() => {
                      setOpenDropdown(null);
                      if (pinnedDropdown === group.id) {
                        setPinnedDropdown(null);
                      }
                    }}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        if (openDropdown === group.id) setOpenDropdown(null);
                        if (pinnedDropdown === group.id) setPinnedDropdown(null);
                      }
                    }}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[group.id] = el;
                      }}
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      aria-controls={menuId}
                      onClick={() => handleNavClick(group.id)}
                      onKeyDown={(e) => handleTriggerKeyDown(e, group.id, menuId)}
                      className={`inline-flex h-[58px] items-center whitespace-nowrap shrink-0 px-2 xl:px-[14px] text-[12.5px] xl:text-[16px] font-semibold uppercase tracking-[0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52F597] ${
                        isOpen || isRouteActive
                          ? 'text-[#52F597]'
                          : 'text-white hover:text-[#52F597]'
                      }`}
                    >
                      {labelFor(group.id, group.label)}
                    </button>

                    {/* Unified dark navy (#151225) dropdown menu across SOLUTIONS, METALS, RESOURCES & ABOUT US */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.16, ease: 'easeOut' }}
                          className="absolute left-1/2 top-full z-[60] -translate-x-1/2 pt-2"
                        >
                          {/* Centered top triangular pointer */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-1/2 top-2 z-[61] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#151225]"
                          />

                          <div
                            id={menuId}
                            role="menu"
                            aria-label={`${labelFor(group.id, group.label)} submenu`}
                            onKeyDown={(e) => handleMenuKeyDown(e, menuId)}
                            className="relative w-[232px] rounded-none bg-[#151225] py-5"
                          >
                            {group.items.map((item) => {
                              const isExternal = item.href.startsWith('https://') || item.href.startsWith('http://');
                              const isActiveItem =
                                !isExternal &&
                                (item.href.startsWith('/solutions/') ||
                                  item.href.startsWith('/metals/') ||
                                  item.href.startsWith('/resources/') ||
                                  item.href === '/scrap-metal-price/' ||
                                  item.href === '/datahub/' ||
                                  item.href.startsWith('/about-us/') ||
                                  item.href === '/case-studies/') &&
                                currentPath === item.href;
                              return (
                                <a
                                  key={item.label}
                                  href={isExternal ? item.href : withBase(item.href)}
                                  role="menuitem"
                                  target={isExternal ? '_blank' : undefined}
                                  rel={isExternal ? 'noopener noreferrer' : undefined}
                                  aria-current={isActiveItem ? 'page' : undefined}
                                  onClick={(e) => {
                                    closeAllMenus();
                                    if (!isExternal) {
                                      e.preventDefault();
                                      onNavigate(item.href);
                                    }
                                  }}
                                  className={`block whitespace-nowrap px-8 py-2.5 text-[15px] font-bold uppercase leading-[24px] tracking-[0.02em] transition-colors duration-150 focus-visible:bg-white/[0.06] focus-visible:text-[#52F597] focus-visible:outline-none ${
                                    isActiveItem
                                      ? 'text-[#52F597]'
                                      : 'text-white hover:bg-white/[0.04] hover:text-[#52F597]'
                                  }`}
                                >
                                  {item.label}
                                </a>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <a
                href={withBase('/contact-us/')}
                aria-current={currentPath === '/contact-us/' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  closeAllMenus();
                  onNavigate('/contact-us/');
                }}
                className={`inline-flex h-[58px] items-center whitespace-nowrap shrink-0 px-2 xl:px-[14px] text-[12.5px] xl:text-[16px] font-semibold uppercase tracking-[0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52F597] ${
                  currentPath === '/contact-us/'
                    ? 'text-[#52F597]'
                    : 'text-white hover:text-[#52F597]'
                }`}
              >
                {t.navLabels.contact}
              </a>

              {/* Language Switcher */}
              <div
                className="relative flex h-full items-center"
                onMouseEnter={() => {
                  setOpenDropdown(null);
                  setPinnedDropdown(null);
                  setLangOpen(true);
                }}
                onMouseLeave={() => setLangOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={langOpen}
                  aria-haspopup="menu"
                  aria-controls="nav-menu-language"
                  onClick={() => setLangOpen((v) => !v)}
                  className={`inline-flex h-[58px] items-center gap-1 whitespace-nowrap shrink-0 px-2 xl:px-[14px] text-[12.5px] xl:text-[16px] font-semibold uppercase tracking-[0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52F597] ${
                    langOpen
                      ? 'text-[#52F597]'
                      : 'text-white hover:text-[#52F597]'
                  }`}
                >
                  <span>{language}</span>
                  <span
                    aria-hidden="true"
                    className={`text-[9px] leading-none transition-transform duration-150 ${
                      langOpen ? 'rotate-180 text-[#52F597]' : 'opacity-85'
                    }`}
                  >
                    ▼
                  </span>
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <>
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 2 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className="pointer-events-none absolute left-1/2 top-full z-[61] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white"
                      />
                      <motion.div
                        id="nav-menu-language"
                        role="menu"
                        aria-label="Language selector"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className="absolute right-0 top-full z-[60] min-w-[168px] bg-white py-3 shadow-[0_18px_48px_rgba(10,8,20,0.42)]"
                      >
                        {LANGUAGES.map((lang) => (
                          <button
                            key={lang.code}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              onLanguageChange(lang.code);
                              setLangOpen(false);
                            }}
                            className={`flex w-full items-center justify-between px-6 py-2 text-left text-[14px] font-bold uppercase tracking-[0.02em] transition-colors duration-150 focus-visible:outline-none ${
                              lang.code === language
                                ? 'bg-[#52F597]/25 text-[#151124]'
                                : 'text-[#151124] hover:bg-[#F3F5F9] hover:text-[#1A9E57] focus-visible:bg-[#F3F5F9]'
                            }`}
                          >
                            <span>{lang.label}</span>
                            <span className="text-[11px] font-semibold opacity-60">
                              {lang.code}
                            </span>
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            <div className="flex items-center gap-2 xl:gap-[13px] shrink-0">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex h-[40px] xl:h-[44px] items-center justify-center whitespace-nowrap shrink-0 bg-[#52F597] px-3.5 xl:px-6 text-[12px] xl:text-[16px] font-semibold uppercase tracking-[0.025em] text-[#151124] transition-colors duration-150 hover:bg-[#7CF8B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t.quoteCta}
              </button>
              <a
                href="https://app.metaloop.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[40px] xl:h-[44px] items-center justify-center whitespace-nowrap shrink-0 border-2 border-[#52F597] bg-transparent px-3.5 xl:px-[22px] text-[12px] xl:text-[16px] font-semibold uppercase tracking-[0.025em] text-white transition-colors duration-150 hover:bg-[#52F597] hover:text-[#151124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {t.loginCta}
              </a>
            </div>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#52F597] hover:text-[#52F597] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Slim right-aligned contact bar under fixed header */}
      <div className="pt-[76px] lg:pt-[100px] bg-[#151124]">
        <div className="bg-[#2C293A] border-b border-white/[0.06]">
          <div className="flex h-[44px] w-full items-center justify-end gap-2.5 px-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-white/95 sm:px-6 lg:h-[56px] lg:px-6 xl:px-[50px] lg:text-[13px]">
            <span className="hidden sm:inline">{t.contactLabel}</span>
            <a
              href="tel:+493021925897"
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#52F597] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 fill-white text-white" />
              <span>+49 30 2192 5897</span>
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-[#151124] border-l border-white/12 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <MetaloopLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#52F597] hover:text-[#52F597]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex items-center gap-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                      lang.code === language
                        ? 'bg-[#52F597] text-[#151124]'
                        : 'border border-white/20 text-white/80 hover:border-[#52F597]'
                    }`}
                  >
                    {lang.code}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex-1 divide-y divide-white/10">
                {NAV_DROPDOWNS.map((group) => {
                  const isOpen = mobileExpanded === group.id;
                  const isRouteActive =
                    (group.id === 'solutions' &&
                      currentPath.startsWith('/solutions/')) ||
                    (group.id === 'metals' &&
                      currentPath.startsWith('/metals/')) ||
                    (group.id === 'resources' &&
                      (currentPath.startsWith('/resources/') ||
                        currentPath === '/scrap-metal-price/' ||
                        currentPath === '/datahub/')) ||
                    (group.id === 'about' &&
                      (currentPath.startsWith('/about-us/') ||
                        currentPath === '/case-studies/'));
                  return (
                    <div key={group.id} className="py-2.5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setMobileExpanded(isOpen ? null : group.id)
                        }
                        className={`flex w-full items-center justify-between py-2 text-[14px] font-semibold uppercase tracking-[0.04em] transition-colors ${
                          isOpen || isRouteActive ? 'text-[#52F597]' : 'text-white'
                        }`}
                      >
                        <span>{labelFor(group.id, group.label)}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#52F597]' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-0.5 pb-2 pl-2">
                              {group.items.map((item) => {
                                const isExternal = item.href.startsWith('https://') || item.href.startsWith('http://');
                                const isActiveItem =
                                  !isExternal &&
                                  (item.href.startsWith('/solutions/') ||
                                    item.href.startsWith('/metals/') ||
                                    item.href.startsWith('/resources/') ||
                                    item.href === '/scrap-metal-price/' ||
                                    item.href === '/datahub/' ||
                                    item.href.startsWith('/about-us/') ||
                                    item.href === '/case-studies/') &&
                                  currentPath === item.href;
                                return (
                                  <a
                                    key={item.label}
                                    href={isExternal ? item.href : withBase(item.href)}
                                    target={isExternal ? '_blank' : undefined}
                                    rel={isExternal ? 'noopener noreferrer' : undefined}
                                    aria-current={isActiveItem ? 'page' : undefined}
                                    onClick={(e) => {
                                      setMobileOpen(false);
                                      if (!isExternal) {
                                        e.preventDefault();
                                        onNavigate(item.href);
                                      }
                                    }}
                                    className={`block px-3 py-2 text-[13px] font-bold uppercase tracking-[0.02em] transition-colors ${
                                      isActiveItem
                                        ? 'text-[#52F597]'
                                        : 'text-white/85 hover:text-[#52F597]'
                                    }`}
                                  >
                                    {item.label}
                                  </a>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
                <a
                  href={withBase('/contact-us/')}
                  aria-current={currentPath === '/contact-us/' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigate('/contact-us/');
                  }}
                  className={`block py-4 text-[14px] font-semibold uppercase tracking-[0.04em] transition-colors ${
                    currentPath === '/contact-us/'
                      ? 'text-[#52F597]'
                      : 'text-white hover:text-[#52F597]'
                  }`}
                >
                  {t.navLabels.contact}
                </a>
              </div>

              <div className="mt-6 flex flex-col gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="h-[44px] w-full bg-[#52F597] px-4 text-[14px] font-semibold uppercase tracking-[0.03em] text-[#151124] transition-colors hover:bg-[#7CF8B2]"
                >
                  {t.quoteCta}
                </button>
                <a
                  href="https://app.metaloop.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-[44px] w-full items-center justify-center border-2 border-[#52F597] px-4 text-[14px] font-semibold uppercase tracking-[0.03em] text-white transition-colors hover:bg-[#52F597] hover:text-[#151124]"
                >
                  {t.loginCta}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Phone FAB */}
      <a
        href="tel:+493021925897"
        aria-label="Call Metaloop"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#52F597] text-[#151124] shadow-[0_8px_24px_rgba(82,245,151,0.35)] transition-transform hover:scale-105 lg:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>
    </>
  );
}
