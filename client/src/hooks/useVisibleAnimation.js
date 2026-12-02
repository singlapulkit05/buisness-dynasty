import { useState, useEffect, useRef } from 'react';

export function useVisibleAnimation(disabled = false) {
  const ref = useRef(null);
  const [inView, setInView] = useState(true);
  const [tabActive, setTabActive] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState !== 'hidden'
  );

  useEffect(() => {
    const onVis = () => setTabActive(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (disabled || typeof IntersectionObserver === 'undefined' || !ref.current) return;
    const obs = new IntersectionObserver(
      entries => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [disabled]);

  return { ref, active: !disabled && inView && tabActive };
}
