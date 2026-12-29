import { useEffect, useState } from 'react';

/** Measures the stage and re-measures it whenever its width changes. */
export function useStageSize(stageRef) {
  const [size, setSize] = useState(null);

  useEffect(() => {
    const stage = stageRef.current;

    const measure = () => {
      const { clientWidth: width, clientHeight: height } = stage;
      // The stage has no width while its page or tab is hidden. Keep the last size.
      if (width === 0) return;
      setSize((current) => (current?.width === width ? current : { width, height }));
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [stageRef]);

  return size;
}
