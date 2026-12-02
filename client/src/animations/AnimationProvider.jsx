import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { readMotionPreferences, saveMotionPreferences } from './motionTokens.js';
import { useOsReducedMotion } from '../hooks/useReducedMotion.js';

const MotionContext = createContext({
  mode: 'full',
  effectiveMode: 'full',
  isReduced: false,
  isMinimal: false,
  skipCinematics: false,
  pauseAmbient: false,
  setMode: () => {},
  setSkipCinematics: () => {},
  setPauseAmbient: () => {}
});

export function AnimationProvider({ children }) {
  const osReduced = useOsReducedMotion();
  const [prefs, setPrefs] = useState(readMotionPreferences);

  const effectiveMode = useMemo(() => {
    if (osReduced && (prefs.mode === 'full' || prefs.mode === 'standard')) return 'reduced';
    return prefs.mode;
  }, [osReduced, prefs.mode]);

  const isReduced = effectiveMode === 'reduced' || effectiveMode === 'minimal';
  const isMinimal = effectiveMode === 'minimal';

  useEffect(() => {
    saveMotionPreferences(prefs);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.motion = effectiveMode;
      document.documentElement.dataset.ambientPaused = prefs.pauseAmbient || isReduced ? 'true' : 'false';
    }
  }, [prefs, effectiveMode, isReduced]);

  const value = useMemo(() => ({
    mode: prefs.mode,
    effectiveMode,
    osReduced,
    isReduced,
    isMinimal,
    skipCinematics: prefs.skipCinematics,
    pauseAmbient: prefs.pauseAmbient,
    setMode: mode => setPrefs(p => ({ ...p, mode })),
    setSkipCinematics: skipCinematics => setPrefs(p => ({ ...p, skipCinematics: Boolean(skipCinematics) })),
    setPauseAmbient: pauseAmbient => setPrefs(p => ({ ...p, pauseAmbient: Boolean(pauseAmbient) }))
  }), [prefs, effectiveMode, osReduced, isReduced, isMinimal]);

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion() {
  return useContext(MotionContext);
}
