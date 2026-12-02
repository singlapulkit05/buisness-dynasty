import React, { useEffect, useRef, useState } from 'react';
import GameArt from '../../GameArt.jsx';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber.js';
import { money } from '../../../../shared/format.js';

export function AnimatedNumber({ value, formatter = money, showDelta = false, duration = 560, className = '' }) {
  const { value: display, delta } = useAnimatedNumber(value, { duration });
  const deltaUp = delta > 0.005;
  const deltaDown = delta < -0.005;

  return (
    <span className={`anim-num-wrap ${className}`}>
      <span className={deltaUp ? 'anim-val-up' : deltaDown ? 'anim-val-down' : ''}>
        {formatter(display)}
      </span>
      {showDelta && (deltaUp || deltaDown) && (
        <span className={`cash-delta-pill ${deltaUp ? 'up' : 'down'}`} aria-hidden="true">
          {deltaUp ? '+' : '−'}{formatter(Math.abs(delta))}
        </span>
      )}
    </span>
  );
}

export function AnimatedProgressBar({ value = 0, max = 100, barClass = 'bar-green', label = null }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (Number(value) / Number(max)) * 100)) : 0;
  return (
    <div className="dist-track" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label || 'Progress'}>
      <div className={`dist-fill ${barClass}`} style={{ width: `${pct.toFixed(1)}%` }} />
    </div>
  );
}

export function AnimatedCreditGauge({ score = 680 }) {
  const clamped = Math.min(850, Math.max(300, Number(score) || 680));
  const pct = (clamped - 300) / (850 - 300);
  const angle = -90 + pct * 180; // -90deg (left) to +90deg (right)
  const tier = clamped >= 780 ? { label: 'Excellent', color: '#059669' }
    : clamped >= 720 ? { label: 'Very Good', color: '#0d9488' }
    : clamped >= 660 ? { label: 'Good', color: '#2563eb' }
    : clamped >= 580 ? { label: 'Fair', color: '#d97706' }
    : { label: 'Rebuilding', color: '#dc2626' };

  const arcLen = 220;
  const dashOffset = arcLen * (1 - pct);

  return (
    <div className="credit-gauge-wrap">
      <svg className="credit-gauge-svg" viewBox="0 0 180 108" role="img" aria-label={`Credit score ${clamped} out of 850 (${tier.label})`}>
        <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" />
        <path
          d="M 20 90 A 70 70 0 0 1 160 90"
          fill="none"
          stroke={tier.color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={arcLen}
          strokeDashoffset={dashOffset.toFixed(1)}
          className="credit-gauge-arc"
        />
        <g transform={`translate(90,90) rotate(${angle.toFixed(1)})`} className="credit-gauge-needle">
          <line x1="0" y1="0" x2="0" y2="-56" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="5" fill="#0f172a" />
        </g>
        <text x="90" y="74" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">{clamped}</text>
        <text x="90" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill={tier.color}>{tier.label.toUpperCase()} (300–850)</text>
      </svg>
    </div>
  );
}

const BASE = import.meta.env.BASE_URL || '/';
const PRELOAD_ART = [
  `${BASE}game-art/logo.svg`,
  `${BASE}game-art/home.svg`,
  `${BASE}game-art/business.svg`,
  `${BASE}game-art/invest.svg`,
  `${BASE}game-art/property.svg`,
  `${BASE}game-art/assets.svg`
];

export function AnimatedSplashOverlay({ version, onComplete }) {
  const [skipping, setSkipping] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const doneRef = useRef(false);

  useEffect(() => {
    let alive = true;
    for (const src of PRELOAD_ART) {
      const img = new Image();
      img.onload = img.onerror = () => {
        if (alive) setLoadedCount(n => Math.min(PRELOAD_ART.length, n + 1));
      };
      img.src = src;
    }
    const timer = setTimeout(() => {
      if (alive && !doneRef.current) {
        doneRef.current = true;
        setSkipping(true);
        setTimeout(() => alive && onCompleteRef.current?.(), 380);
      }
    }, 4200);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  function skipNow() {
    if (doneRef.current) return;
    doneRef.current = true;
    setSkipping(true);
    setTimeout(() => onCompleteRef.current?.(), 260);
  }

  return (
    <div
      className={`ps-splash ${skipping ? 'ps-splash-exit' : ''}`}
      onClick={skipNow}
      role="button"
      tabIndex={0}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') && skipNow()}
      aria-label="Business Dynasty introduction, click or press key to continue"
    >
      <div className="ps-light-sweep" aria-hidden="true" />
      <div className="ps-stage1">
        <div className="ps-monogram">PS</div>
        <div className="ps-title">PS STUDIOS</div>
        <div className="ps-sub">PRESENTS</div>
      </div>
      <div className="ps-stage2">
        <div className="ps-game-badge"><GameArt id="logo" /></div>
        <div className="ps-game-title">BUSINESS DYNASTY</div>
        <div className="ps-sub">BUILD YOUR EMPIRE · v{version}</div>
        <div className="ps-asset-status">
          <div className="ps-bar">
            <span style={{ width: `${Math.round((loadedCount / PRELOAD_ART.length) * 100)}%` }} />
          </div>
          <small className="ps-skip-hint">Tap anywhere to continue</small>
        </div>
      </div>
    </div>
  );
}
