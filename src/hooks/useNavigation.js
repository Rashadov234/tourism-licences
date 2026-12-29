import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_VIEW, TAB_VIEW_KEYS } from '../constants/views';

/** The tab named by the URL hash, or null when the hash names something else. */
function getTabFromHash() {
  const view = window.location.hash.slice(1);
  return TAB_VIEW_KEYS.includes(view) ? view : null;
}

/**
 * Keeps the current view in sync with the URL hash.
 *
 * `navigation.id` goes up on every navigation, even to the same view,
 * so the stage knows when to play its transition.
 */
export function useNavigation() {
  const [navigation, setNavigation] = useState(() => ({ view: getTabFromHash() ?? DEFAULT_VIEW, id: 0 }));

  const showView = useCallback((view) => {
    setNavigation((current) => ({ view, id: current.id + 1 }));
  }, []);

  const goToView = useCallback(
    (view) => {
      // replaceState does not fire "hashchange", so this cannot loop.
      window.history.replaceState(null, '', `#${view}`);
      showView(view);
    },
    [showView],
  );

  useEffect(() => {
    // Hashes such as #map point at a section of their own: the browser scrolls there.
    const handleHashChange = () => {
      const view = getTabFromHash();
      if (view) showView(view);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [showView]);

  return { navigation, goToView };
}
