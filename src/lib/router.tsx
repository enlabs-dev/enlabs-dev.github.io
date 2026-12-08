import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

export type AppRoute =
  | '/'
  | '/webmemory/'
  | '/webmemory/ajuda/'
  | '/webmemory/changelog/'
  | '/webmemory/privacidade/'
  | '/suporte/'
  | '/404';

const KNOWN_ROUTES: Exclude<AppRoute, '/404'>[] = [
  '/',
  '/webmemory/',
  '/webmemory/ajuda/',
  '/webmemory/changelog/',
  '/webmemory/privacidade/',
  '/suporte/',
];

export function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === './' || raw === '.') return '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function normalizeAppRoute(pathname: string): AppRoute {
  const base = getBasePath();
  let relative = pathname;

  if (base !== '/' && relative.startsWith(base)) {
    relative = '/' + relative.slice(base.length);
  } else if (base !== '/' && relative === base.slice(0, -1)) {
    relative = '/';
  }

  // Strip index.html if opened directly
  relative = relative.replace(/\/index\.html$/i, '/');
  if (!relative.startsWith('/')) relative = '/' + relative;
  if (relative !== '/' && !relative.endsWith('/')) relative += '/';

  if (KNOWN_ROUTES.includes(relative as Exclude<AppRoute, '/404'>)) {
    return relative as AppRoute;
  }
  return '/404';
}

export function resolveHref(routeWithHash: string): string {
  const base = getBasePath();
  const [pathPart, hashPart] = routeWithHash.split('#');
  const cleanPath = pathPart.startsWith('/') ? pathPart.slice(1) : pathPart;
  const fullPath = `${base}${cleanPath}`;
  return hashPart ? `${fullPath}#${hashPart}` : fullPath;
}

interface RouterContextValue {
  route: AppRoute;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  route: '/',
  hash: '',
  navigate: () => {},
});

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeAppRoute(window.location.pathname)
  );
  const [hash, setHash] = useState<string>(() => window.location.hash);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeAppRoute(window.location.pathname));
      setHash(window.location.hash);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [route, hash]);

  const navigate = useCallback((to: string) => {
    const [pathPart, hashPart] = to.split('#');
    const targetRoute = normalizeAppRoute(pathPart || '/');
    const fullUrl = resolveHref(to);

    window.history.pushState({}, '', fullUrl);
    setRoute(targetRoute);
    setHash(hashPart ? `#${hashPart}` : '');

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }, 60);
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, []);

  return (
    <RouterContext.Provider value={{route, hash, navigate}}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function AppLink({to, onClick, children, ...rest}: AppLinkProps) {
  const {navigate} = useRouter();
  const href = resolveHref(to);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
