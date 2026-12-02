import { useState, useEffect, useRef } from 'react';
import { useMotion } from '../animations/AnimationProvider.jsx';

export function useAnimatedNumber(targetValue, { duration = 560 } = {}) {
  const { isReduced } = useMotion();
  const targetNum = Number(targetValue || 0);
  const [display, setDisplay] = useState(targetNum);
  const [delta, setDelta] = useState(0);
  const prevTargetRef = useRef(targetNum);
  const currentRef = useRef(targetNum);

  useEffect(() => {
    const prev = prevTargetRef.current;
    if (!Number.isFinite(targetNum) || targetNum === prev) {
      setDisplay(targetNum);
      currentRef.current = targetNum;
      return;
    }

    const diff = targetNum - prev;
    prevTargetRef.current = targetNum;
    setDelta(diff);

    const clearDeltaTimer = setTimeout(() => setDelta(0), 2200);

    if (isReduced || duration <= 0 || typeof requestAnimationFrame === 'undefined') {
      currentRef.current = targetNum;
      setDisplay(targetNum);
      return () => clearTimeout(clearDeltaTimer);
    }

    const startVal = currentRef.current;
    const startTs = performance.now();
    let rafId = 0;

    const tick = now => {
      const elapsed = now - startTs;
      const p = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - p, 3); // cubic ease-out
      const next = startVal + (targetNum - startVal) * eased;
      currentRef.current = next;
      setDisplay(next);
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentRef.current = targetNum;
        setDisplay(targetNum);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(clearDeltaTimer);
    };
  }, [targetNum, duration, isReduced]);

  return { value: display, delta };
}
