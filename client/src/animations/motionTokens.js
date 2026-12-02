export const MOTION_DURATIONS = {
  press: 100,
  hover: 160,
  select: 200,
  tooltip: 150,
  dropdown: 200,
  modal: 250,
  tab: 250,
  page: 300,
  dashboard: 400,
  vehicleSlide: 540,
  upgradeReveal: 950,
  purchaseReveal: 1200,
  milestoneCinematic: 1900
};

export const MOTION_EASINGS = {
  standard: 'cubic-bezier(.22, 1, .36, 1)',
  expressive: 'cubic-bezier(.16, 1, .3, 1)',
  spring: 'cubic-bezier(.34, 1.56, .64, 1)',
  exit: 'cubic-bezier(.4, 0, 1, 1)'
};

export const MOTION_MODES = ['full', 'standard', 'reduced', 'minimal'];

const STORAGE_KEY = 'bd_motion_prefs_v1';

export function readMotionPreferences() {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    if (!raw) return { mode: 'full', skipCinematics: false, pauseAmbient: false };
    const parsed = JSON.parse(raw);
    return {
      mode: MOTION_MODES.includes(parsed.mode) ? parsed.mode : 'full',
      skipCinematics: Boolean(parsed.skipCinematics),
      pauseAmbient: Boolean(parsed.pauseAmbient)
    };
  } catch {
    return { mode: 'full', skipCinematics: false, pauseAmbient: false };
  }
}

export function saveMotionPreferences(prefs) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    }
  } catch {
    // Ignore private/disabled storage errors
  }
}
