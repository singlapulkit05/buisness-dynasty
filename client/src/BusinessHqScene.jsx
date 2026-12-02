import React from 'react';
import GameArt from './GameArt.jsx';
import { getBusinessHqTier, BUSINESS_HQ_TIERS } from '../../shared/business-hq.js';
import { getBusinessModel } from '../../shared/business-models.js';
import { WORLD_REGIONS } from '../../shared/engagement.js';
import { useVisibleAnimation } from './hooks/useVisibleAnimation.js';
import { AnimatedProgressBar } from './components/animated/AnimatedPrimitives.jsx';

function hqArchetype(type) {
  if (type === 'space' || type === 'aerospace_titan') return 'aerospace';
  if (type === 'bank') return 'bank';
  if (type === 'sports') return 'sports';
  if (type === 'oil') return 'oil';
  if (type === 'factory') return 'factory';
  if (type === 'it' || type === 'tech_conglomerate') return 'tech';
  if (type === 'construction') return 'construction';
  if (['taxi', 'transport', 'shipping', 'logistics_empire'].includes(type)) return 'fleet';
  return 'retail';
}

function WindowGrid({ x, y, cols, rows, gapX = 9, gapY = 9, w = 5, h = 5, fill = '#e0f2fe' }) {
  const rects = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      rects.push(
        <rect
          key={`${r}-${c}`}
          x={x + c * gapX}
          y={y + r * gapY}
          width={w}
          height={h}
          rx={1}
          fill={fill}
        />
      );
    }
  }
  return <>{rects}</>;
}

function HqIllustration({ type, tier, color }) {
  const family = hqArchetype(type);
  const accent = color || '#2563eb';

  return (
    <svg viewBox="0 0 240 108" className="hq-illustration" aria-hidden="true">
      <defs>
        <linearGradient id={`sky-${type}-${tier}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.12" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="92" rx="10" fill={`url(#sky-${type}-${tier})`} />
      {/* Subtle skyline horizon */}
      <line x1="10" y1="92" x2="230" y2="92" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />

      {family === 'aerospace' && (
        <g>
          {/* Research / Mission control wing */}
          <rect x="20" y={tier === 1 ? 62 : 54} width={tier === 1 ? 66 : 74} height={tier === 1 ? 30 : 38} rx="3" fill="#ffffff" stroke={accent} strokeWidth="1.8" />
          <path d={tier === 1 ? 'M32 62 A18 14 0 0 1 74 62 Z' : 'M30 54 A22 15 0 0 1 82 54 Z'} fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.5" />
          <WindowGrid x={28} y={tier === 1 ? 69 : 62} cols={tier === 1 ? 5 : 6} rows={2} fill={accent} />
          {/* Radar / telemetry dish */}
          {tier >= 2 && (
            <g>
              <line x1="56" y1="39" x2="56" y2="30" stroke={accent} strokeWidth="2" />
              <path d="M48 28 Q56 36 64 28" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            </g>
          )}
          {/* Launch Gantry & Rocket */}
          <rect x="132" y={tier === 1 ? 48 : tier === 2 ? 32 : 20} width="6" height={tier === 1 ? 44 : tier === 2 ? 60 : 72} fill="#64748b" />
          <line x1="138" y1={tier === 1 ? 56 : tier === 2 ? 40 : 28} x2="152" y2={tier === 1 ? 56 : tier === 2 ? 40 : 28} stroke="#64748b" strokeWidth="2" />
          {/* Rocket body */}
          <rect x="150" y={tier === 1 ? 52 : tier === 2 ? 36 : 24} width="12" height={tier === 1 ? 36 : tier === 2 ? 52 : 64} rx="2" fill="#ffffff" stroke={accent} strokeWidth="1.8" />
          <polygon
            points={
              tier === 1
                ? '150,52 156,40 162,52'
                : tier === 2
                  ? '150,36 156,22 162,36'
                  : '150,24 156,9 162,24'
            }
            fill={accent}
          />
          <polygon points="150,80 144,92 150,92" fill={accent} fillOpacity="0.85" />
          <polygon points="162,80 168,92 162,92" fill={accent} fillOpacity="0.85" />
          {/* Tier 3 second heavy pad / command hangar */}
          {tier === 3 && (
            <g>
              <rect x="178" y="42" width="42" height="50" rx="3" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.6" />
              <WindowGrid x={185} y={50} cols={3} rows={4} fill={accent} />
              <rect x="194" y="28" width="10" height="14" rx="1.5" fill={accent} />
              <line x1="199" y1="16" x2="199" y2="28" stroke={accent} strokeWidth="2" />
              <circle cx="199" cy="14" r="2.5" fill="#10b981" />
            </g>
          )}
        </g>
      )}

      {family === 'bank' && (
        <g>
          {tier === 1 && (
            <g>
              <polygon points="62,42 120,24 178,42" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.8" />
              <rect x="68" y="42" width="104" height="50" fill="#ffffff" stroke={accent} strokeWidth="1.8" />
              {[78, 96, 117, 138, 156].map(px => (
                <rect key={px} x={px} y="48" width="6" height="44" rx="1" fill={accent} fillOpacity="0.3" />
              ))}
              <rect x="112" y="68" width="16" height="24" rx="2" fill={accent} />
            </g>
          )}
          {tier >= 2 && (
            <g>
              <rect x="40" y={tier === 3 ? 44 : 52} width="42" height={tier === 3 ? 48 : 40} rx="2" fill="#ffffff" stroke={accent} strokeWidth="1.6" />
              <WindowGrid x={47} y={tier === 3 ? 52 : 60} cols={3} rows={tier === 3 ? 4 : 3} fill={accent} />
              <rect x="158" y={tier === 3 ? 44 : 52} width="42" height={tier === 3 ? 48 : 40} rx="2" fill="#ffffff" stroke={accent} strokeWidth="1.6" />
              <WindowGrid x={165} y={tier === 3 ? 52 : 60} cols={3} rows={tier === 3 ? 4 : 3} fill={accent} />
              {/* Center Banking Tower */}
              <rect x="86" y={tier === 3 ? 18 : 30} width="68" height={tier === 3 ? 74 : 62} rx="3" fill="#ffffff" stroke={accent} strokeWidth="2" />
              <rect x="96" y={tier === 3 ? 12 : 24} width="48" height="6" rx="2" fill={accent} />
              {tier === 3 && <line x1="120" y1="4" x2="120" y2="12" stroke={accent} strokeWidth="2.2" />}
              <WindowGrid x={94} y={tier === 3 ? 25 : 37} cols={6} rows={tier === 3 ? 5 : 4} fill={accent} />
              {/* Security Vault Arch */}
              <rect x="110" y="72" width="20" height="20" rx="10" fill={accent} />
            </g>
          )}
        </g>
      )}

      {family === 'sports' && (
        <g>
          {/* Floodlights */}
          {tier >= 2 && (
            <>
              <line x1="34" y1="30" x2="34" y2="62" stroke="#475569" strokeWidth="2.5" />
              <rect x="26" y="24" width="16" height="7" rx="2" fill="#f59e0b" />
              <line x1="206" y1="30" x2="206" y2="62" stroke="#475569" strokeWidth="2.5" />
              <rect x="198" y="24" width="16" height="7" rx="2" fill="#f59e0b" />
            </>
          )}
          {/* Pitch / Stadium Bowl */}
          <rect x="44" y={tier === 1 ? 62 : tier === 2 ? 48 : 40} width="152" height={tier === 1 ? 30 : tier === 2 ? 44 : 52} rx="6" fill="#ffffff" stroke={accent} strokeWidth="2" />
          <path
            d={tier === 3 ? 'M38 44 Q120 14 202 44' : tier === 2 ? 'M44 50 Q120 34 196 50' : 'M54 62 L186 62'}
            fill="none"
            stroke={accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="60" y="74" width="120" height="18" rx="2" fill="#10b981" fillOpacity="0.28" stroke="#059669" strokeWidth="1.2" />
          <line x1="120" y1="74" x2="120" y2="92" stroke="#059669" strokeWidth="1.2" />
          <circle cx="120" cy="83" r="5" fill="none" stroke="#059669" strokeWidth="1.2" />
          <WindowGrid x={56} y={tier === 1 ? 66 : tier === 2 ? 54 : 48} cols={14} rows={tier === 1 ? 1 : 2} fill={accent} />
        </g>
      )}

      {family === 'fleet' && (
        <g>
          {/* Main Hub / Port Building */}
          <rect x="26" y={tier === 1 ? 52 : tier === 2 ? 42 : 32} width={tier === 1 ? 94 : 112} height={tier === 1 ? 40 : tier === 2 ? 50 : 60} rx="3" fill="#ffffff" stroke={accent} strokeWidth="1.8" />
          <rect x="26" y={tier === 1 ? 46 : tier === 2 ? 36 : 26} width={tier === 1 ? 94 : 112} height="6" rx="2" fill={accent} />
          {/* Loading / Garage Bays */}
          {[36, 62, 88, ...(tier >= 2 ? [114] : [])].map(bx => (
            <rect key={bx} x={bx} y="68" width="18" height="24" rx="2" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.3" />
          ))}
          <WindowGrid x={36} y={tier === 1 ? 55 : tier === 2 ? 45 : 37} cols={tier === 1 ? 7 : 9} rows={tier === 3 ? 3 : 2} fill={accent} />
          {/* Dispatch Tower / Port Cranes */}
          {tier >= 2 && (
            <g>
              <rect x="150" y="34" width="22" height="58" rx="2" fill="#ffffff" stroke={accent} strokeWidth="1.8" />
              <rect x="145" y="24" width="32" height="12" rx="3" fill={accent} />
              <line x1="161" y1="12" x2="161" y2="24" stroke={accent} strokeWidth="2" />
            </g>
          )}
          {tier === 3 && (
            <g>
              <line x1="192" y1="92" x2="192" y2="30" stroke="#475569" strokeWidth="2.5" />
              <line x1="178" y1="36" x2="220" y2="36" stroke={accent} strokeWidth="2.5" />
              <line x1="214" y1="36" x2="214" y2="62" stroke="#64748b" strokeWidth="1.5" />
              <rect x="205" y="62" width="18" height="12" rx="1.5" fill={accent} fillOpacity="0.7" />
              <rect x="180" y="76" width="36" height="16" rx="2" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.4" />
            </g>
          )}
        </g>
      )}

      {(family === 'factory' || family === 'oil') && (
        <g>
          {family === 'oil' ? (
            <g>
              {/* Oil Derrick Towers */}
              <polygon points="48,92 60,34 68,34 80,92" fill="none" stroke={accent} strokeWidth="2.2" />
              <line x1="53" y1="68" x2="75" y2="68" stroke={accent} strokeWidth="1.6" />
              <line x1="56" y1="52" x2="72" y2="52" stroke={accent} strokeWidth="1.6" />
              {tier >= 2 && (
                <g>
                  <polygon points="94,92 106,24 114,24 126,92" fill="none" stroke={accent} strokeWidth="2.2" />
                  <line x1="99" y1="64" x2="121" y2="64" stroke={accent} strokeWidth="1.6" />
                  <line x1="102" y1="44" x2="118" y2="44" stroke={accent} strokeWidth="1.6" />
                </g>
              )}
              {/* Storage Tanks & Refinery */}
              <rect x="138" y={tier === 1 ? 64 : 54} width="32" height={tier === 1 ? 28 : 38} rx="6" fill="#ffffff" stroke={accent} strokeWidth="1.8" />
              <line x1="138" y1="74" x2="170" y2="74" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
              {tier === 3 && (
                <g>
                  <rect x="180" y="40" width="38" height="52" rx="3" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.8" />
                  <rect x="188" y="20" width="8" height="20" rx="1" fill="#64748b" />
                  <rect x="202" y="24" width="8" height="16" rx="1" fill="#64748b" />
                  <WindowGrid x={187} y={50} cols={3} rows={3} fill={accent} />
                </g>
              )}
            </g>
          ) : (
            <g>
              {/* Factory Sawtooth Roof & Smokestacks */}
              <polygon points="36,56 64,40 64,56 92,40 92,56 120,40 120,56" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.8" />
              <rect x="36" y="56" width="112" height="36" rx="2" fill="#ffffff" stroke={accent} strokeWidth="1.8" />
              <WindowGrid x={46} y={64} cols={9} rows={2} fill={accent} />
              <rect x="132" y="26" width="9" height="30" rx="1.5" fill="#64748b" />
              {tier >= 2 && <rect x="148" y="20" width="9" height="72" rx="1.5" fill="#64748b" />}
              {tier === 3 && (
                <g>
                  <rect x="166" y="40" width="48" height="52" rx="3" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="1.8" />
                  <WindowGrid x={174} y={48} cols={4} rows={4} fill={accent} />
                </g>
              )}
            </g>
          )}
        </g>
      )}

      {(family === 'tech' || family === 'construction') && (
        <g>
          {family === 'construction' && (
            <g>
              <line x1="176" y1="92" x2="176" y2="20" stroke="#f59e0b" strokeWidth="3.5" />
              <line x1="126" y1="26" x2="210" y2="26" stroke="#f59e0b" strokeWidth="3" />
              <line x1="142" y1="26" x2="142" y2="48" stroke="#64748b" strokeWidth="1.6" />
            </g>
          )}
          {/* Main Campus Tower */}
          <rect x="34" y={tier === 1 ? 56 : 48} width="44" height={tier === 1 ? 36 : 44} rx="3" fill="#ffffff" stroke={accent} strokeWidth="1.7" />
          <WindowGrid x={42} y={tier === 1 ? 64 : 56} cols={3} rows={tier === 1 ? 3 : 4} fill={accent} />
          <rect x="84" y={tier === 1 ? 42 : tier === 2 ? 26 : 16} width="64" height={tier === 1 ? 50 : tier === 2 ? 66 : 76} rx="3" fill="#ffffff" stroke={accent} strokeWidth="2" />
          <rect x="92" y={tier === 1 ? 37 : tier === 2 ? 20 : 10} width="48" height="6" rx="2" fill={accent} />
          <WindowGrid x={94} y={tier === 1 ? 48 : tier === 2 ? 32 : 22} cols={5} rows={tier === 1 ? 4 : tier === 2 ? 6 : 7} fill={accent} />
          {tier >= 2 && (
            <g>
              <rect x="154" y={tier === 3 ? 36 : 52} width="44" height={tier === 3 ? 56 : 40} rx="3" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.7" />
              <WindowGrid x={162} y={tier === 3 ? 44 : 60} cols={3} rows={tier === 3 ? 5 : 3} fill={accent} />
            </g>
          )}
        </g>
      )}

      {family === 'retail' && (
        <g>
          {tier === 1 && (
            <g>
              <rect x="64" y="46" width="112" height="46" rx="3" fill="#ffffff" stroke={accent} strokeWidth="1.8" />
              <polygon points="58,46 66,34 174,34 182,46" fill={accent} fillOpacity="0.75" />
              <rect x="76" y="58" width="44" height="22" rx="2" fill="#e0f2fe" stroke={accent} strokeWidth="1.3" />
              <rect x="134" y="58" width="26" height="34" rx="2" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.4" />
            </g>
          )}
          {tier >= 2 && (
            <g>
              <rect x="34" y="50" width="48" height="42" rx="3" fill="#ffffff" stroke={accent} strokeWidth="1.6" />
              <WindowGrid x={42} y={58} cols={4} rows={3} fill={accent} />
              <rect x="86" y={tier === 3 ? 22 : 34} width="68" height={tier === 3 ? 70 : 58} rx="3" fill="#ffffff" stroke={accent} strokeWidth="2" />
              <rect x="94" y={tier === 3 ? 16 : 28} width="52" height="6" rx="2" fill={accent} />
              <WindowGrid x={95} y={tier === 3 ? 30 : 42} cols={5} rows={tier === 3 ? 5 : 4} fill={accent} />
              <rect x="158" y="50" width="48" height="42" rx="3" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.6" />
              <WindowGrid x={166} y={58} cols={4} rows={3} fill={accent} />
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

export default function BusinessHqScene({
  type,
  name,
  catalogueName,
  color = '#2563eb',
  level = 1,
  infra = 1,
  efficiency = 1,
  branches = 0,
  busy = false,
  isPreview = false
}) {
  const hq = getBusinessHqTier(type, level);
  const stageNames = BUSINESS_HQ_TIERS[type] || ['Small Facility', 'Regional Campus', 'Global Headquarters'];
  const model = getBusinessModel(type);
  const upgLevel = model.upgrades.find(u => u.key === 'level') || { name: 'Main Level', max: 50 };
  const upgInfra = model.upgrades.find(u => u.key === 'infra') || { name: 'Infrastructure', max: 25 };
  const upgEff = model.upgrades.find(u => u.key === 'efficiency') || { name: 'Efficiency', max: 20 };
  const totalCities = WORLD_REGIONS.length;
  const { ref, active } = useVisibleAnimation();

  return (
    <section
      ref={ref}
      className={`hq-scene hq-tier-${hq.tier} ${active ? '' : 'scene-offscreen'}`}
      style={{ '--hq-color': color }}
    >
      <div className="hq-header">
        <div className="hq-title-group">
          <div className={`hq-logo-badge ${busy ? 'hq-ambient-active' : ''}`} style={{ background: color }}>
            <GameArt id={type} />
          </div>
          <div>
            <span className="eyebrow">
              {isPreview ? 'VISUAL TIER PREVIEW · ' : ''}HQ TIER {hq.tier}/3 · {hq.tierLabel.toUpperCase()}
            </span>
            <h2 className="hq-title">{name || catalogueName}</h2>
            <p className="muted hq-subtitle">
              {catalogueName} · Stage: <strong>{hq.stageTitle}</strong>
            </p>
          </div>
        </div>
        <span className={busy ? 'badge-pending hq-ambient-active' : 'lv-badge'}>
          {busy ? 'ACTIVE JOB' : 'OPERATIONAL'}
        </span>
      </div>

      <div className="hq-body">
        <div className="hq-visual-stage">
          <HqIllustration type={type} tier={hq.tier} color={color} />
          <div className="hq-tier-steps" aria-label="HQ visual progression stages">
            {[
              { tier: 1, minLv: 1, label: stageNames[0] },
              { tier: 2, minLv: 10, label: stageNames[1] },
              { tier: 3, minLv: 25, label: stageNames[2] }
            ].map(st => {
              const unlocked = hq.tier >= st.tier;
              const current = hq.tier === st.tier;
              return (
                <div
                  key={st.tier}
                  className={`hq-tier-pill ${unlocked ? 'unlocked' : ''} ${current ? 'current' : ''}`}
                  title={`Tier ${st.tier} (${st.label}) unlocks at Lv ${st.minLv}`}
                >
                  <span className="hq-tier-lv">Lv {st.minLv}+</span>
                  <span className="hq-tier-name">{st.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hq-specs-grid">
          <div className="hq-spec-card">
            <div className="hq-spec-top">
              <span className="hq-spec-label">{upgLevel.name}</span>
              <strong className="hq-spec-val">Lv {level} / {upgLevel.max}</strong>
            </div>
            <AnimatedProgressBar value={Math.min(level, upgLevel.max)} max={upgLevel.max} barClass="bar-blue" label={upgLevel.name} />
          </div>

          <div className="hq-spec-card">
            <div className="hq-spec-top">
              <span className="hq-spec-label">{upgInfra.name}</span>
              <strong className="hq-spec-val">Lv {infra} / {upgInfra.max}</strong>
            </div>
            <AnimatedProgressBar value={Math.min(infra, upgInfra.max)} max={upgInfra.max} barClass="bar-green" label={upgInfra.name} />
          </div>

          <div className="hq-spec-card">
            <div className="hq-spec-top">
              <span className="hq-spec-label">{upgEff.name}</span>
              <strong className="hq-spec-val">Lv {efficiency} / {upgEff.max}</strong>
            </div>
            <AnimatedProgressBar value={Math.min(efficiency, upgEff.max)} max={upgEff.max} barClass="bar-blue" label={upgEff.name} />
          </div>

          <div className="hq-spec-card">
            <div className="hq-spec-top">
              <span className="hq-spec-label">Global Branches</span>
              <strong className="hq-spec-val">{branches} / {totalCities} cities</strong>
            </div>
            <AnimatedProgressBar value={branches} max={totalCities} barClass="bar-green" label="Global branches" />
          </div>
        </div>
      </div>

      {hq.nextTierAt && !isPreview ? (
        <div className="hq-next-tier">
          <div className="line muted" style={{ fontSize: 11, marginBottom: 4 }}>
            <span>
              Next HQ upgrade: <b>{hq.nextStageTitle}</b> at Lv {hq.nextTierAt} ({hq.nextTierAt - level} lv left)
            </span>
            <span>{Math.min(100, Math.round((level / hq.nextTierAt) * 100))}%</span>
          </div>
          <AnimatedProgressBar value={level} max={hq.nextTierAt} barClass="bar-blue" label="Next visual HQ tier progress" />
        </div>
      ) : !isPreview && (
        <div className="hq-max-banner">
          Max HQ Visual Stage Reached · {hq.stageTitle} (Tier 3/3)
        </div>
      )}
    </section>
  );
}
