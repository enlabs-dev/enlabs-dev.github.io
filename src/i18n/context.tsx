import React, {createContext, useContext, useEffect, useState} from 'react';
import type {Locale} from '../config/site';
import type {AppRoute} from '../lib/router';
import {en} from './en';
import {es} from './es';
import {ptBR} from './pt-BR';
import type {Dictionary} from './types';

const STORAGE_KEY = 'enlabs-locale';

const DICTIONARIES: Record<Locale, Dictionary> = {
  'pt-BR': ptBR,
  en,
  es,
};

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'pt-BR';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'pt-BR' || urlLang === 'en' || urlLang === 'es') {
    return urlLang;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt-BR' || saved === 'en' || saved === 'es') {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'pt-BR';
}

interface I18nContextValue {
  locale: Locale;
  t: Dictionary;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'pt-BR',
  t: ptBR,
  setLocale: () => {},
});

export function I18nProvider({children}: {children: React.ReactNode}) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <I18nContext.Provider value={{locale, t: DICTIONARIES[locale], setLocale}}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function usePageSeo(route: AppRoute) {
  const {t} = useI18n();

  useEffect(() => {
    const metaMap = {
      '/': t.seo.home,
      '/webmemory/': t.seo.webmemory,
      '/webmemory/ajuda/': t.seo.docs,
      '/webmemory/changelog/': t.seo.changelog,
      '/webmemory/privacidade/': t.seo.privacy,
      '/suporte/': t.seo.support,
      '/404': t.seo.notFound,
    };

    const meta = metaMap[route] || t.seo.home;
    document.title = meta.title;
    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[property="og:title"]', meta.title);
    setMetaTag('meta[property="og:description"]', meta.description);
    setMetaTag('meta[name="twitter:title"]', meta.title);
    setMetaTag('meta[name="twitter:description"]', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      canonical.setAttribute('href', window.location.origin + window.location.pathname);
    }
  }, [route, t]);
}
