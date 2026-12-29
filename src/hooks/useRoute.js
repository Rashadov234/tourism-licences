import { useCallback, useEffect, useState } from 'react';
import { HOME_PATH, PAGES } from '../constants/pages';

/** The known page for a URL path, ignoring a trailing slash; the home page otherwise. */
function getPagePath(pathname) {
  const path = pathname.replace(/\/+$/, '') || HOME_PATH;
  return Object.hasOwn(PAGES, path) ? path : HOME_PATH;
}

/**
 * Keeps the current page in sync with the URL path, using the History API.
 * `navigate(path, hash)` goes to a page and, if given, to the section with that id.
 */
export function useRoute() {
  const [route, setRoute] = useState(() => ({
    path: getPagePath(window.location.pathname),
    hash: window.location.hash.slice(1),
  }));

  const navigate = useCallback((path, hash = '') => {
    const url = hash ? `${path}#${hash}` : path;
    if (url !== window.location.pathname + window.location.hash) {
      window.history.pushState(null, '', url);
    }
    setRoute({ path, hash });
  }, []);

  useEffect(() => {
    const handlePopState = () =>
      setRoute({
        path: getPagePath(window.location.pathname),
        hash: window.location.hash.slice(1),
      });
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return { route, navigate };
}

/**
 * Click handler for a plain link to a page: a normal click stays in the app,
 * while a new tab or window still follows the real address.
 */
export function followLink(event, navigate, path) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }
  event.preventDefault();
  navigate(path);
}
