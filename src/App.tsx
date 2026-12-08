import React from 'react';
import {PageShell} from './components/Layout';
import {I18nProvider, usePageSeo} from './i18n/context';
import {RouterProvider, useRouter} from './lib/router';
import {ThemeProvider} from './lib/theme';
import {ChangelogPage} from './pages/ChangelogPage';
import {DocsPage} from './pages/DocsPage';
import {HomePage} from './pages/HomePage';
import {NotFoundPage} from './pages/NotFoundPage';
import {PrivacyPolicyPage} from './pages/PrivacyPolicyPage';
import {SupportPage} from './pages/SupportPage';
import {WebMemoryPage} from './pages/WebMemoryPage';

function RouteView() {
  const {route} = useRouter();
  usePageSeo(route);

  switch (route) {
    case '/':
      return <HomePage />;
    case '/webmemory/':
      return <WebMemoryPage />;
    case '/webmemory/ajuda/':
      return <DocsPage />;
    case '/webmemory/changelog/':
      return <ChangelogPage />;
    case '/webmemory/privacidade/':
      return <PrivacyPolicyPage />;
    case '/suporte/':
      return <SupportPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <RouterProvider>
          <PageShell>
            <RouteView />
          </PageShell>
        </RouterProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}
