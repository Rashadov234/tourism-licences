import { useEffect, useRef, useState } from 'react';

/**
 * Measures the stage and re-measures it whenever its width changes.
 *
 * `navigationId` records which navigation was current when the size was taken.
 * While it still matches, the windows are moving because of a resize (or the first
 * paint) and not because the visitor picked a view.
 */
export function useStageSize(stageRef, navigationId) {
  const [size, setSize] = useState(null);
  const latestNavigationId = useRef(navigationId);

  useEffect(() => {
    latestNavigationId.current = navigationId;
  }, [navigationId]);

  useEffect(() => {
    const stage = stageRef.current;

    const measure = () => {
      const { clientWidth: width, clientHeight: height } = stage;
      // The stage has no width while its page or tab is hidden. Keep the last size.
      if (width === 0) return;
      setSize((current) =>
        current?.width === width
          ? current
          : { width, height, navigationId: latestNavigationId.current },
      );
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageRef]);

  return size;
}
