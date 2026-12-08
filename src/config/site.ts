/**
 * Centralized configuration for EN Labs and its products.
 *
 * BEFORE PUBLISHING TO PRODUCTION:
 * Update the remaining pending fields marked with [PENDING] below:
 * 2. products[0].chromeWebStoreUrl -> Official Chrome Web Store listing URL once published.
 * 3. products[0].chromeWebStoreSupportUrl -> Official Chrome Web Store support tab URL once published.
 */

export type Locale = 'pt-BR' | 'en' | 'es';
export type ThemePreference = 'light' | 'dark' | 'system';

export interface ProductConfig {
  id: string;
  slug: string;
  name: string;
  version: string;
  status: 'early-access' | 'stable' | 'beta';
  interfaceLanguage: string;
  route: string;
  docsRoute: string;
  changelogRoute: string;
  privacyRoute: string;
  /** Leave empty ('') while extension is in draft on Chrome Web Store */
  chromeWebStoreUrl: string;
  /** Leave empty ('') while extension is in draft on Chrome Web Store */
  chromeWebStoreSupportUrl: string;
}

export const siteConfig = {
  brandName: 'EN Labs',
  /** Production GitHub Pages URL */
  domain: 'https://enlabs-dev.github.io',
  defaultLocale: 'pt-BR' as Locale,
  supportedLocales: ['pt-BR', 'en', 'es'] as Locale[],
  contact: {
    /** Official support email address for EN Labs and WebMemory */
    supportEmail: 'enlabs.support@gmail.com',
    /** Optional external support form URL (e.g. Formspree or Google Forms). Leave empty ('') if unused. */
    externalFormUrl: '',
  },
  legal: {
    /** Legal name of the person responsible for WebMemory & EN Labs */
    responsibleName: 'Emannuel Noleto',
    /** Official last updated date for the WebMemory Privacy Policy */
    privacyLastUpdated: '08/12/2026',
    /** Fallback placeholder if supportEmail is ever cleared */
    supportEmailPlaceholder: 'enlabs.support@gmail.com',
  },
};

/**
 * Product catalog.
 * Architecture is extensible: add future EN Labs products here without changing site structure.
 */
export const productsConfig: ProductConfig[] = [
  {
    id: 'webmemory',
    slug: 'webmemory',
    name: 'WebMemory',
    version: '0.3.4',
    status: 'early-access',
    interfaceLanguage: 'pt-BR',
    route: '/webmemory/',
    docsRoute: '/webmemory/ajuda/',
    changelogRoute: '/webmemory/changelog/',
    privacyRoute: '/webmemory/privacidade/',
    /** [PENDING] Add official Chrome Web Store URL after review approval */
    chromeWebStoreUrl: '',
    /** [PENDING] Add official Chrome Web Store support URL after review approval */
    chromeWebStoreSupportUrl: '',
  },
];

export const webMemoryProduct = productsConfig[0];

export function getDisplaySupportEmail(): string {
  return siteConfig.contact.supportEmail.trim() || siteConfig.legal.supportEmailPlaceholder;
}

export function hasSupportEmail(): boolean {
  return siteConfig.contact.supportEmail.trim().length > 0;
}

export function hasChromeWebStoreUrl(product: ProductConfig = webMemoryProduct): boolean {
  return product.chromeWebStoreUrl.trim().length > 0;
}

export function hasChromeWebStoreSupportUrl(product: ProductConfig = webMemoryProduct): boolean {
  return product.chromeWebStoreSupportUrl.trim().length > 0;
}
