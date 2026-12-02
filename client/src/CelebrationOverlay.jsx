import React from 'react';
import { money } from '../../shared/format.js';
import { useMotion } from './animations/AnimationProvider.jsx';

export default function CelebrationOverlay({ event, onDismiss }) {
  const { skipCinematics, isMinimal } = useMotion();
  if (!event || (skipCinematics && !event.important) || isMinimal) return null;

  return (
    <div className="celebration-banner" role="status" aria-live="polite" onClick={onDismiss}>
      <div className="celebration-card">
        <div className="line" style={{ alignItems: 'flex-start' }}>
          <div>
            <span className="eyebrow">{event.eyebrow || 'MILESTONE UNLOCKED'}</span>
            <h3 style={{ margin: '3px 0' }}>{event.title}</h3>
            <p className="muted" style={{ margin: '2px 0 0' }}>{event.detail}</p>
            {event.value !== undefined && (
              <strong className="green" style={{ display: 'block', marginTop: 4 }}>{money(event.value)}</strong>
            )}
            {event.actionLabel && event.onAction && (
              <button
                type="button"
                className="small"
                style={{ marginTop: 8 }}
                onClick={e => {
                  e.stopPropagation();
                  event.onAction();
                  onDismiss();
                }}
              >
                {event.actionLabel}
              </button>
            )}
          </div>
          <button type="button" className="secondary small" onClick={e => { e.stopPropagation(); onDismiss(); }}>Continue</button>
        </div>
      </div>
    </div>
  );
}
