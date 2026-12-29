import { useCallback, useEffect, useState } from 'react';
import { HOME_PATH, PAGES } from '../constants/pages';
import { DEFAULT_LANG, LANGUAGES } from '../i18n';

/**
 * Reads the language and the page from a URL path: '/ar/years' → { lang: 'ar', path: '/years' }.
 * An address without a known language, such as '/' or '/years', is read as English;
 * an unknown page as the home page.
 */
function parsePath(pathname) {
  const [first = '', ...rest] = pathname.split('/').filter(Boolean);
  const hasLang = Object.hasOwn(LANGUAGES, first);
  const lang = hasLang ? first : DEFAULT_LANG;
  const pagePath = `/${(hasLang ? rest : [first, ...rest]).filter(Boolean).join('/')}`;
  return { lang, path: Object.hasOwn(PAGES, pagePath) ? pagePath : HOME_PATH };
}

/** The address of a page in a language: ('ar', '/years') → '/ar/years', ('en', '/') → '/en/'. */
export function buildUrl(lang, path, hash = '') {
  const url = path === HOME_PATH ? `/${lang}/` : `/${lang}${path}`;
  return hash ? `${url}#${hash}` : url;
}

let navigationCount = 0;

/** `id` changes on every navigation, but not on a language switch: only then does the page scroll. */
function readLocation() {
  const { lang, path } = parsePath(window.location.pathname);
  navigationCount += 1;
  return { lang, path, hash: window.location.hash.slice(1), id: navigationCount };
}

/**
 * Keeps the language and page in sync with the URL, using the History API.
 *
 * navigate(path, hash)  another page in the same language, and, if given, a section on it
 * switchLang(lang)      the same page and section in the other language
 */
export function useRoute() {
  const [route, setRoute] = useState(readLocation);

  // Bare, old or unknown addresses ('/', '/years', '/ar', '/en/nope') are rewritten to the
  // exact address of the page shown, without a new history entry.
  useEffect(() => {
    if (window.location.pathname !== buildUrl(route.lang, route.path)) {
      window.history.replaceState(null, '', buildUrl(route.lang, route.path, route.hash));
    }
  }, [route]);

  const go = useCallback((next) => {
    const url = buildUrl(next.lang, next.path, next.hash);
    if (url !== window.location.pathname + window.location.hash) {
      window.history.pushState(null, '', url);
    }
    setRoute(next);
  }, []);

  const navigate = useCallback(
    (path, hash = '') => {
      navigationCount += 1;
      go({ lang: route.lang, path, hash, id: navigationCount });
    },
    [go, route.lang],
  );

  const switchLang = useCallback((lang) => go({ ...route, lang }), [go, route]);

  useEffect(() => {
    const handlePopState = () => setRoute(readLocation());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return { route, navigate, switchLang };
}

/**
 * Click handler for a plain link: a normal click stays in the app, while a new tab
 * or window still follows the real address.
 */
export function followLink(event, action) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }
  event.preventDefault();
  action();
}
