import React from 'react';
import { plannerMeta } from '../data/plannerData';

export default function WelcomeScreen({ onStart }) {
  return (
    <section className="v6-panel">
      <h1>{plannerMeta.title}</h1>
      <p>{plannerMeta.subtitle}</p>
      <p className="v6-muted">{plannerMeta.freshStartNote}</p>
      <div className="v6-actions">
        <button
          type="button"
          className="v6-btn v6-primary"
          onClick={onStart}
          id="v6-start-plan-btn"
        >
          {plannerMeta.ctaStart}
        </button>
      </div>
    </section>
  );
}
