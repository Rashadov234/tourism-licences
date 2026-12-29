import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../utils/motion';

const FADE_OUT_MS = 300;

/**
 * The windows start moving straight away, but the scenery behind them
 * fades out first and is swapped once it is hidden.
 */
export function useSceneryTransition(navigation) {
  const [shown, setShown] = useState(navigation);
  const isFading = shown.id !== navigation.id;

  useEffect(() => {
    if (!isFading) return undefined;
    const timer = setTimeout(() => setShown(navigation), prefersReducedMotion() ? 0 : FADE_OUT_MS);
    return () => clearTimeout(timer);
  }, [isFading, navigation]);

  return { sceneryView: shown.view, isFading };
}
