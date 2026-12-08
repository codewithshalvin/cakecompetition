import { useCallback, useEffect, useState } from 'react';

export const ROUTES = {
  HOME: '/',
  CAKE_COMPETITION: '/',
  WOMEN_MEETUP: '/women-entrepreneurship',
  WOMEN_MEETUP_ALT: '/womens-meetup',
};

const WOMEN_ROUTES = new Set([
  ROUTES.WOMEN_MEETUP,
  ROUTES.WOMEN_MEETUP_ALT,
  '/womenentrepreneurship',
  '/women-entrepreneurs-meetup',
]);

function normalizePath(path) {
  if (!path) return '/';
  const cleaned = path.toLowerCase().replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function isWomenRoute(pathname) {
  return WOMEN_ROUTES.has(normalizePath(pathname));
}

/**
 * Lightweight SPA pathname router with popstate support and automatic scroll-to-top.
 */
export function useAppRoute() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { pathname, navigate, isWomenPage: isWomenRoute(pathname) };
}
