import React, {useEffect, useRef, useState} from 'react';
import {Check, ChevronDown, Globe, Menu, Monitor, Moon, Sun, X} from 'lucide-react';
import type {Locale, ThemePreference} from '../config/site';
import {useI18n} from '../i18n/context';
import {AppLink, useRouter} from '../lib/router';
import {useTheme} from '../lib/theme';
import {BrandLogo} from './BrandLogo';
import {LinkButton} from './ui/Primitives';

const LOCALE_OPTIONS: {code: Locale; short: string; label: string}[] = [
  {code: 'pt-BR', short: 'PT', label: 'Português (BR)'},
  {code: 'en', short: 'EN', label: 'English'},
  {code: 'es', short: 'ES', label: 'Español'},
];

export function Header() {
  const {locale, t, setLocale} = useI18n();
  const {preference, setPreference} = useTheme();
  const {route} = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setThemeMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const themeOptions: {value: ThemePreference; label: string; icon: React.ReactNode}[] = [
    {value: 'light', label: t.common.themeLight, icon: <Sun className="h-3.5 w-3.5" aria-hidden="true" />},
    {value: 'dark', label: t.common.themeDark, icon: <Moon className="h-3.5 w-3.5" aria-hidden="true" />},
    {value: 'system', label: t.common.themeSystem, icon: <Monitor className="h-3.5 w-3.5" aria-hidden="true" />},
  ];

  const currentThemeIcon =
    preference === 'dark' ? (
      <Moon className="h-4 w-4" aria-hidden="true" />
    ) : preference === 'system' ? (
      <Monitor className="h-4 w-4" aria-hidden="true" />
    ) : (
      <Sun className="h-4 w-4" aria-hidden="true" />
    );

  const navItems = [
    {label: t.nav.home, to: '/', active: route === '/'},
    {label: t.nav.products, to: '/#produtos', active: route.startsWith('/webmemory')},
    {label: t.nav.about, to: '/#sobre', active: false},
    {label: t.nav.support, to: '/suporte/', active: route === '/suporte/'},
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg-surface)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <AppLink
          to="/"
          aria-label="EN Labs"
          className="rounded-md py-1 transition-opacity hover:opacity-90"
        >
          <BrandLogo />
        </AppLink>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <AppLink
              key={item.to}
              to={item.to}
              className={`whitespace-nowrap shrink-0 text-[14px] font-medium transition-colors duration-150 ${
                item.active
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        {/* Desktop Utility & CTA */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {/* Language switcher */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              aria-label={t.common.languageLabel}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              onClick={() => {
                setLangMenuOpen((v) => !v);
                setThemeMenuOpen(false);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-transparent px-2.5 text-[13px] font-medium text-[var(--text-secondary)] hover:border-[var(--border)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.localeShort}</span>
              <ChevronDown className="h-3 w-3 opacity-70" aria-hidden="true" />
            </button>
            {langMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-1.5 w-44 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-1 shadow-md"
              >
                {LOCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={locale === opt.code}
                    onClick={() => {
                      setLocale(opt.code);
                      setLangMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-[13px] transition-colors ${
                      locale === opt.code
                        ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {locale === opt.code && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme switcher */}
          <div className="relative" ref={themeRef}>
            <button
              type="button"
              aria-label={`${t.common.themeLabel}: ${
                preference === 'light'
                  ? t.common.themeLight
                  : preference === 'dark'
                    ? t.common.themeDark
                    : t.common.themeSystem
              }`}
              aria-expanded={themeMenuOpen}
              aria-haspopup="menu"
              onClick={() => {
                setThemeMenuOpen((v) => !v);
                setLangMenuOpen(false);
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-[var(--text-secondary)] hover:border-[var(--border)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors shrink-0"
            >
              {currentThemeIcon}
            </button>
            {themeMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-1.5 w-40 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-1 shadow-md"
              >
                {themeOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={preference === opt.value}
                    onClick={() => {
                      setPreference(opt.value);
                      setThemeMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-[13px] transition-colors ${
                      preference === opt.value
                        ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {opt.icon}
                      {opt.label}
                    </span>
                    {preference === opt.value && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <LinkButton to="/webmemory/" variant="primary" size="sm" className="ml-1">
            {t.nav.ctaWebMemory}
          </LinkButton>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-1 lg:hidden">
          <button
            type="button"
            aria-label={mobileOpen ? t.common.menuClose : t.common.menuOpen}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--bg-surface)] lg:hidden">
          <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <AppLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors ${
                    item.active
                      ? 'bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </AppLink>
              ))}
            </nav>

            <div className="grid gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[12px] font-medium text-[var(--text-secondary)]">
                  {t.common.languageLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {LOCALE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLocale(opt.code)}
                      className={`rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                        locale === opt.code
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.short}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[12px] font-medium text-[var(--text-secondary)]">
                  {t.common.themeLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {themeOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPreference(opt.value)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                        preference === opt.value
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.icon}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-1">
              <LinkButton
                to="/webmemory/"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                {t.nav.ctaWebMemory}
              </LinkButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const {t} = useI18n();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-3">
            <AppLink to="/" aria-label="EN Labs">
              <BrandLogo />
            </AppLink>
            <p className="max-w-xs text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {t.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
            <div>
              <h2 className="text-[13px] font-semibold text-[var(--text-primary)]">
                {t.footer.colEnLabs}
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[var(--text-secondary)]">
                <li>
                  <AppLink to="/#sobre" className="hover:text-[var(--text-primary)] transition-colors">
                    {t.footer.links.about}
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/#produtos" className="hover:text-[var(--text-primary)] transition-colors">
                    {t.footer.links.products}
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[13px] font-semibold text-[var(--text-primary)]">
                {t.footer.colWebMemory}
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[var(--text-secondary)]">
                <li>
                  <AppLink to="/webmemory/" className="hover:text-[var(--text-primary)] transition-colors">
                    {t.footer.links.overview}
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/webmemory/ajuda/" className="hover:text-[var(--text-primary)] transition-colors">
                    {t.footer.links.docs}
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/webmemory/changelog/" className="hover:text-[var(--text-primary)] transition-colors">
                    {t.footer.links.changelog}
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[13px] font-semibold text-[var(--text-primary)]">
                {t.footer.colSupport}
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[var(--text-secondary)]">
                <li>
                  <AppLink to="/webmemory/ajuda/" className="hover:text-[var(--text-primary)] transition-colors">
                    {t.footer.links.helpCenter}
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/suporte/#relato" className="hover:text-[var(--text-primary)] transition-colors">
                    {t.footer.links.reportIssue}
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/suporte/#sugestao" className="hover:text-[var(--text-primary)] transition-colors">
                    {t.footer.links.suggestImprovement}
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[13px] font-semibold text-[var(--text-primary)]">
                {t.footer.colLegal}
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-[14px] text-[var(--text-secondary)]">
                <li>
                  <AppLink
                    to="/webmemory/privacidade/"
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {t.footer.links.webMemoryPrivacy}
                  </AppLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 text-[13px] text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {currentYear} {t.footer.copyright}
          </p>
          <p className="text-[12px]">
            {t.localeLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({children}: {children: React.ReactNode}) {
  const {t} = useI18n();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
