# Business Dynasty — Animation & Motion Design Guide (`v2.13.0`)

## 1. Motion Design Principles
- **Clarity & Hierarchy**: Motion guides attention to confirmed state transitions (cash updates, directional route navigation, showroom selection, milestone unlocks) without distracting continuous jitter.
- **GPU-First & Battery-Safe**: Animations rely on composited `transform` and `opacity` properties, CSS custom properties, and SVG stroke/rotation transforms. Background tabs (`visibilitychange`) and offscreen stages (`IntersectionObserver` via `useVisibleAnimation`) automatically pause ambient keyframes.
- **Financial & Multiplayer Integrity**: Animations are purely presentational. Authoritative balances, prices, auction settlement timing, upgrade completions, and ownership checks remain controlled exclusively by `shared/engine.js` and the Express/MongoDB backend. No animation generates cash or executes duplicate transactions.

## 2. Centralized Tokens & Durations
Defined in `client/src/animations/motionTokens.js` and `client/src/styles/motion.css`:

| Animation Type | Token | Duration | Easing |
|---|---|---:|---|
| Button press | `--dur-press` | `100ms` | Standard |
| Hover interaction | `--dur-hover` | `160ms` | Expressive |
| Card selection | `--dur-select` | `200ms` | Expressive |
| Modal entrance | `--dur-modal` | `250ms` | Expressive |
| Tab switch | `--dur-tab` | `250ms` | Standard |
| Directional page transition | `--dur-page` | `300ms` | Expressive |
| Dashboard stagger | `--dur-dash` | `400ms` | Expressive |
| Showroom vehicle slide | `--dur-vehicle` | `540ms` | Expressive |
| Business upgrade / job bar | `--dur-upgrade` | `950ms` | Expressive |
| Purchase / showroom reveal | `--dur-purchase` | `1200ms` | Spring |
| Major milestone celebration | `--dur-milestone` | `1900ms` | Expressive |

## 3. Architecture & Reusable Components

### Providers, Hooks & Styles
- `client/src/animations/motionTokens.js` — Timing constants, easing curves, and persistent motion preferences (`bd_motion_prefs_v1`).
- `client/src/animations/AnimationProvider.jsx` — React context syncing user mode (`full`, `standard`, `reduced`, `minimal`), OS `prefers-reduced-motion`, cinematic skip toggle, and ambient pause state to `document.documentElement.dataset`.
- `client/src/hooks/useAnimatedNumber.js` — `requestAnimationFrame` cubic-out interpolation with `delta` calculation (skips interpolation under `reduced`/`minimal` or OS reduced motion; never alters Decimal precision in game state).
- `client/src/hooks/useReducedMotion.js` — Reactive `window.matchMedia('(prefers-reduced-motion: reduce)')` listener.
- `client/src/hooks/useVisibleAnimation.js` — `IntersectionObserver` + `document.visibilityState` pause guard.
- `client/src/styles/motion.css` — Token variables, directional route keyframes, staggered dashboard entrances, hangar door reveal, marina bobbing, art gallery spotlight, vault sweep, and reduced/paused media/dataset rules.

### Animated UI Components
- `AnimatedNumber` (`client/src/components/animated/AnimatedPrimitives.jsx`) — Smooth balance interpolation with temporary green/red `.cash-delta-pill` feedback on 30-second settlement ticks, Desktop Topbar, Mobile Hero, Finance Dashboard, and Business Detail sliders.
- `AnimatedProgressBar` (`client/src/components/animated/AnimatedPrimitives.jsx`) — Accessible progress indicators across Rank Progression, HQ next visual tier, Business Analytics metrics, Achievements, and Showroom Collection progress.
- `AnimatedCreditGauge` (`client/src/components/animated/AnimatedPrimitives.jsx`) — Semicircular SVG Credit Score meter (`300–850`) with animated stroke arc and rating needle in `FinanceDashboard.jsx`.
- `AnimatedSplashOverlay` (`client/src/components/animated/AnimatedPrimitives.jsx`) — PS Studios & Business Dynasty opening sequence with lighting sweep, actual core art preloading progress bar, click/key skip, and `sessionStorage` once-per-session playback.
- `ShowroomView.jsx` + `showroom.css` — Dedicated architectural Car Garage, animated Hangar Bay Doors, calm floating Yacht Marina (paused when offscreen/tab-hidden), Spotlight Art Gallery, Dynasty Vault glint sweep, Coin/Stamp Museum glass displays, static-artwork Digital NFT frames, Property Exhibition, adjacent image preloading, swipe/keyboard navigation, and zoomable (`1.65×`) lightbox inspection.
- `BusinessHqScene.jsx` + `BusinessDetail.jsx` — 3-tier HQ scenes for all 17 businesses, animated operational/job progress bars, and real-time animated slider predictions using `predictBusiness`.
- `CelebrationOverlay.jsx` — Event-ID deduplicated, skippable milestone & purchase reveal banners (vehicles with Showroom shortcut, collectibles with Gallery shortcut, properties, businesses, mergers, storage upgrades, achievements, and empire rank promotions).

## 4. Accessibility & Offline Behavior
- Configurable in **Profile → Accessibility & Motion → Animation Preferences** (`Full`, `Standard`, `Reduced`, `Minimal`, skip celebrations toggle, pause continuous ambient animations toggle).
- Automatically honors system `prefers-reduced-motion: reduce`.
- All animation CSS, React primitives, and vector map data bundle locally into the PWA (`441` precached entries) and operate offline.

## 5. Verification & Known Limitations
- **Verified in build & automated checks (`v2.13.0`)**:
  - `npm run build` (`vite v6.4.6`) and `npm test` (`node --test shared/*.test.js` — 33/33 passing).
  - Server Express app load verified (`VERCEL=1 node -e "import('./server/index.js')..."`).
- **Manual Device Testing Note**: Multi-device browser profiling on physical Android Chrome, iOS Safari, and installed mobile PWA hardware was not automated in this headless Linux environment; GPU/paint-lightweight `transform`/`opacity` keyframes and `IntersectionObserver` pausing were verified via build & DOM logic inspection.
