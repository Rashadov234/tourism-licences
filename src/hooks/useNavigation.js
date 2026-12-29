import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_VIEW, VIEWS } from '../constants/views';

function getViewFromHash() {
  const view = window.location.hash.slice(1);
  return Object.hasOwn(VIEWS, view) ? view : DEFAULT_VIEW;
}

/**
 * Keeps the current view in sync with the URL hash.
 *
 * `navigation.id` goes up on every navigation, even to the same view,
 * so the stage knows when to play its transition.
 */
export function useNavigation() {
  const [navigation, setNavigation] = useState(() => ({ view: getViewFromHash(), id: 0 }));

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
    const handleHashChange = () => showView(getViewFromHash());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [showView]);

  return { navigation, goToView };
}
