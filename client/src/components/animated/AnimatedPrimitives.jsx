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

export function AnimatedNetWorthChart({ series }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  if (!series?.ready || !series.points?.length) {
    return (
      <div className="nw-chart-box">
        <span className="eyebrow">NET WORTH HISTORY</span>
        <p className="muted" style={{ fontSize: 12, margin: '4px 0 0' }}>
          Complete a couple of transactions to plot your recorded net worth history.
        </p>
      </div>
    );
  }

  const pts = series.points;
  const vals = pts.map(p => p.estNetWorth);
  const rawMin = Math.min(...vals);
  const rawMax = Math.max(...vals);
  const rawSpan = rawMax - rawMin;
  // Pad flat or nearly flat curves so minor trades don't draw a false full-height cliff
  const minBand = Math.max(10, rawMax * 0.004);
  const pad = Math.max(rawSpan * 0.15, (minBand - rawSpan) * 0.5, 0);
  const lo = Math.max(0, rawMin - pad);
  const hi = Math.max(lo + 1, rawMax + pad);
  const span = hi - lo;

  const firstVal = vals[0];
  const lastVal = vals[vals.length - 1];
  const netDelta = lastVal - firstVal;
  const netPct = firstVal > 0 ? (netDelta / firstVal) * 100 : 0;
  const up = netDelta >= 0;
  const stroke = up ? '#059669' : '#dc2626';

  const W = 320;
  const padLeft = 6;
  const plotW = 236;
  const X = i => padLeft + (i / Math.max(1, pts.length - 1)) * plotW;
  const Y = v => 10 + ((hi - v) / span) * 66;

  const lineCoords = pts.map((p, idx) => `${X(idx).toFixed(1)},${Y(p.estNetWorth).toFixed(1)}`);
  const linePath = lineCoords.map((xy, i) => `${i === 0 ? 'M' : 'L'}${xy}`).join(' ');
  const areaPath = `${linePath} L${X(pts.length - 1).toFixed(1)},80 L${X(0).toFixed(1)},80 Z`;

  const activeIdx = hoverIdx !== null ? Math.min(pts.length - 1, Math.max(0, hoverIdx)) : pts.length - 1;
  const activePt = pts[activeIdx];
  const startDate = new Date(pts[0].at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const endDate = new Date(pts[pts.length - 1].at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="nw-chart-box">
      <div className="line" style={{ marginBottom: 4 }}>
        <span className="eyebrow">RECORDED TREND ({pts.length} PTS)</span>
        <span className={up ? 'green' : 'negative'} style={{ fontSize: 11 }}>
          {up ? '+' : '−'}{money(Math.abs(netDelta))} ({up ? '+' : ''}{netPct.toFixed(2)}%)
        </span>
      </div>
      <div className="muted" style={{ fontSize: 11, marginBottom: 4 }}>
        {new Date(activePt.at).toLocaleString()} · Est. <b>{money(activePt.estNetWorth)}</b>
      </div>
      <svg
        className="nw-spark"
        viewBox={`0 0 ${W} 96`}
        role="img"
        aria-label="Recorded net worth trend chart"
        onPointerMove={e => {
          const rect = e.currentTarget.getBoundingClientRect();
          const relX = ((e.clientX - rect.left) / rect.width) * W;
          const idx = Math.round(((relX - padLeft) / plotW) * (pts.length - 1));
          setHoverIdx(Math.max(0, Math.min(pts.length - 1, idx)));
        }}
        onPointerLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="nwAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.22" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0.01" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map((f, i) => {
          const v = hi - span * f;
          const y = Y(v);
          return (
            <g key={i}>
              <line x1={padLeft} x2={padLeft + plotW} y1={y} y2={y} stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="0.7" />
              <text x={padLeft + plotW + 6} y={y + 3} fontSize="9" fill="#64748b">{money(v)}</text>
            </g>
          );
        })}
        <path d={areaPath} fill="url(#nwAreaGrad)" />
        <path d={linePath} fill="none" stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <line x1={X(activeIdx)} x2={X(activeIdx)} y1="10" y2="80" stroke={stroke} strokeDasharray="2 2" strokeWidth="0.9" />
        <circle cx={X(activeIdx)} cy={Y(activePt.estNetWorth)} r="3.4" fill={stroke} stroke="#ffffff" strokeWidth="1.2" />
        <text x={padLeft} y="93" fontSize="9" fill="#64748b">{startDate}</text>
        <text x={padLeft + plotW} y="93" fontSize="9" textAnchor="end" fill="#64748b">{endDate}</text>
      </svg>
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
