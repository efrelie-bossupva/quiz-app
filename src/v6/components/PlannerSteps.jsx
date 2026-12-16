import React from 'react';
import {
  SCOPE_OPTIONS,
  IMPROVEMENT_ITEMS,
  FINISH_TIERS,
  HOME_YEAR_OPTIONS,
  HAZARD_CONCERN_OPTIONS,
  TEST_RESULT_OPTIONS,
  TIMELINE_OPTIONS,
  STCA_SERVICE_OPTIONS,
  formatCurrency,
} from '../data/plannerData';

const RESERVE_OPTIONS = [0, 5, 10, 12, 15, 20, 25, 30];

export default function PlannerSteps({
  stepId,
  state,
  evaluation,
  updateState,
  onNext,
  onBack,
  onRestart,
  onSubmitFinal,
  isSubmitting,
  submitError,
}) {
  const toggleImprovement = (id) => {
    const current = state.improvements || [];
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    updateState({ improvements: next });
  };

  const canContinue = () => {
    switch (stepId) {
      case 'scope':
        return Boolean(state.scope);
      case 'improvements':
        return (state.improvements || []).length > 0;
      case 'finishes':
        return Boolean(state.finishTier);
      case 'homeYear':
        return Boolean(state.homeYear);
      case 'hazardConcern':
        return Boolean(state.hazardConcern);
      case 'asbestosTest':
        return Boolean(state.asbestosTest);
      case 'leadTest':
        return Boolean(state.leadTest);
      case 'assessment':
        return true;
      case 'investment':
        return Boolean(state.timeline);
      case 'services':
        return Boolean(state.stcaService);
      case 'feedback':
        return (
          Boolean(state.experienceRating) &&
          Boolean(state.acknowledgedProvisional) &&
          Boolean(state.firstName?.trim()) &&
          Boolean(state.email?.trim() && state.email.includes('@'))
        );
      default:
        return true;
    }
  };

  const breakdownRows = evaluation.selectedEstimate
    ? [
        {
          id: 'demolition',
          label: 'Demolition & preparation',
          amount: evaluation.selectedEstimate.demolition,
          detail: 'Removal of existing fixtures, haul-away disposal, surface prep, and dust containment.',
        },
        {
          id: 'materials',
          label: 'Materials & fixtures',
          amount: evaluation.selectedEstimate.materials,
          detail: `Selected ${evaluation.selectedEstimate.label.toLowerCase()} tier fixtures, tile, vanity, and finish materials.`,
        },
        {
          id: 'labor',
          label: 'Installation labor',
          amount: evaluation.selectedEstimate.labor,
          detail: 'Carpentry, waterproofing, tile setting, fixture mounting, and general finish trade labor.',
        },
        {
          id: 'plumbingElectrical',
          label: 'Plumbing & electrical allowances',
          amount: evaluation.selectedEstimate.plumbingElectrical,
          detail: 'Rough-in and trim allowances for supply/drain lines, lighting, GFCI circuits, and ventilation.',
        },
        {
          id: 'finishing',
          label: 'Finishing & accessories',
          amount: evaluation.selectedEstimate.finishing,
          detail: 'Paint, trim, caulking, mirror, towel hardware, and final punch-list detailing.',
        },
      ]
    : [];

  return (
    <>
      <section className="v6-panel">
        {/* 1. SCOPE (single-column service-list layout like live demo) */}
        {stepId === 'scope' && (
          <div className="v6-service-list">
            <h2>What would you like to renovate?</h2>
            <div className="v6-options">
              {SCOPE_OPTIONS.map((opt) => {
                const selected = state.scope === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ scope: opt.id })}
                  >
                    <strong>{opt.title}</strong>
                    <span>{opt.description}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 1b. SPECIFIC IMPROVEMENTS */}
        {stepId === 'improvements' && (
          <div>
            <h2>Which improvements would you like to include?</h2>
            <p className="v6-muted">Select one or more areas to include in your estimate.</p>
            <div className="v6-options">
              {IMPROVEMENT_ITEMS.map((item) => {
                const selected = (state.improvements || []).includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => toggleImprovement(item.id)}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.description}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. FINISHES (GOOD / BETTER / BEST) */}
        {stepId === 'finishes' && (
          <div>
            <h2>Choose a starting finish level</h2>
            <p className="v6-muted">
              You will see Good, Better, and Best side-by-side in your renovation options.
            </p>
            <div className="v6-tiers">
              {FINISH_TIERS.map((tier) => {
                const selected = state.finishTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ finishTier: tier.id })}
                  >
                    <strong>{tier.label}</strong>
                    <span>{tier.tagline}</span>
                    <span>{tier.summary}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. HOME CONSTRUCTION YEAR */}
        {stepId === 'homeYear' && (
          <div>
            <h2>When was your home built?</h2>
            <div className="v6-options">
              {HOME_YEAR_OPTIONS.map((opt) => {
                const selected = state.homeYear === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ homeYear: opt.id })}
                  >
                    <strong>{opt.label}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. HAZARD CONCERN */}
        {stepId === 'hazardConcern' && (
          <div>
            <h2>Any known or suspected asbestos or lead-based paint in the work area?</h2>
            <div className="v6-options">
              {HAZARD_CONCERN_OPTIONS.map((opt) => {
                const selected = state.hazardConcern === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ hazardConcern: opt.id })}
                  >
                    <strong>{opt.label}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 4a. ASBESTOS TESTING RESULTS */}
        {stepId === 'asbestosTest' && (
          <div>
            <h2>What are the asbestos testing results?</h2>
            <div className="v6-options">
              {TEST_RESULT_OPTIONS.map((opt) => {
                const selected = state.asbestosTest === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ asbestosTest: opt.id })}
                  >
                    <strong>{opt.label}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 4b. LEAD-BASED PAINT TESTING RESULTS */}
        {stepId === 'leadTest' && (
          <div>
            <h2>What are the lead-based paint testing results?</h2>
            <div className="v6-options">
              {TEST_RESULT_OPTIONS.map((opt) => {
                const selected = state.leadTest === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ leadTest: opt.id })}
                  >
                    <strong>{opt.label}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. SCOPE ASSESSMENT / YOUR RENOVATION OPTIONS */}
        {stepId === 'assessment' && (
          <div>
            {!evaluation.canCalculatePricing ? (
              <div>
                <h2>Let&apos;s refine your plan</h2>
                <div className="v6-scope-summary">
                  <strong>
                    {!evaluation.scopeEstablished
                      ? 'Scope not yet established'
                      : evaluation.hasPositiveHazard
                      ? 'Confirmed hazardous-material findings'
                      : 'Hazard testing unresolved'}
                  </strong>
                  <p className="v6-muted">
                    This configuration needs separate project pricing. No numerical total has been calculated.
                  </p>
                </div>

                {evaluation.hasPositiveHazard && (
                  <div className="v6-warning">
                    <strong>Additional costs expected:</strong> confirmed findings in affected materials
                    require separate location-specific professional pricing for applicable regulated removal,
                    containment, handling, disposal and clearance.
                  </div>
                )}

                {evaluation.hasUnresolvedHazard && (
                  <div className="v6-warning">
                    <strong>Additional assessment required:</strong> positive, unknown, or pending
                    hazardous-material results must not be treated as ordinary renovation costs. Qualified
                    testing and location-specific professional pricing are needed first.
                  </div>
                )}

                {!evaluation.scopeEstablished &&
                  !evaluation.hasPositiveHazard &&
                  !evaluation.hasUnresolvedHazard && (
                    <div className="v6-warning">
                      Your renovation scope is still open. Continue to investment planning to share your
                      timeline and choose how STCA can help define your project.
                    </div>
                  )}
              </div>
            ) : (
              <div>
                <h2>Your renovation options</h2>
                <div className="v6-scope-summary">
                  <strong>{evaluation.scopeLabel}</strong>
                  <p className="v6-muted">
                    {evaluation.selectedImprovements.map((i) => i.label).join(' · ')}
                  </p>
                </div>

                <div className="v6-tiers">
                  {FINISH_TIERS.map((tier) => {
                    const est = evaluation.estimates[tier.id];
                    const selected = evaluation.preferredTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        className={`v6-option ${selected ? 'on' : ''}`}
                        aria-pressed={selected}
                        onClick={() => updateState({ finishTier: tier.id })}
                      >
                        <strong>{tier.label}</strong>
                        <span>{tier.tagline}</span>
                        <span className="v6-price">{formatCurrency(est.subtotal)}</span>
                      </button>
                    );
                  })}
                </div>

                {evaluation.selectedEstimate && (
                  <>
                    <hr className="v6-divider" />
                    <div className="v6-muted">YOUR MODELED CONSTRUCTION</div>
                    <div className="v6-big">
                      {formatCurrency(evaluation.selectedEstimate.subtotal)}
                    </div>

                    <h3>What&apos;s included</h3>
                    {breakdownRows.map((row) => (
                      <details key={row.id} className="v6-cost-row">
                        <summary>
                          <span>{row.label}</span>
                          <b>{formatCurrency(row.amount)}</b>
                        </summary>
                        <p className="v6-muted">{row.detail}</p>
                        <details className="v6-derive">
                          <summary>How calculated</summary>
                          <div className="v6-derive-item">
                            Sum of {row.label.toLowerCase()} allowances across{' '}
                            {evaluation.selectedImprovements.length} selected improvement{' '}
                            {evaluation.selectedImprovements.length === 1 ? 'category' : 'categories'}{' '}
                            at the <strong>{evaluation.selectedEstimate.label}</strong> finish level.
                          </div>
                        </details>
                      </details>
                    ))}

                    <hr className="v6-divider" />
                    <label htmlFor="v6-reserve-select">Planning reserve (%)</label>
                    <select
                      id="v6-reserve-select"
                      value={state.reservePct}
                      onChange={(e) => updateState({ reservePct: Number(e.target.value) })}
                    >
                      {RESERVE_OPTIONS.map((pct) => (
                        <option key={pct} value={pct}>
                          {pct}%
                        </option>
                      ))}
                    </select>

                    <div className="v6-line">
                      <span>Reserve ({evaluation.selectedEstimate.reservePct}%)</span>
                      <b>{formatCurrency(evaluation.selectedEstimate.contingency)}</b>
                    </div>

                    <div className="v6-muted" style={{ marginTop: 14 }}>
                      ILLUSTRATIVE PLANNING TOTAL
                    </div>
                    <div className="v6-big">{formatCurrency(evaluation.selectedEstimate.total)}</div>

                    <div className="v6-warning">
                      These are provisional planning figures to help you compare finish levels and
                      organize your budget — not a contractor quote or guaranteed price.
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* 6. INVESTMENT PLANNING */}
        {stepId === 'investment' && (
          <div>
            <h2>Let’s plan your investment</h2>
            {evaluation.canCalculatePricing && evaluation.selectedEstimate && (
              <p className="v6-muted">
                Your illustrative planning total:{' '}
                <strong>{formatCurrency(evaluation.selectedEstimate.total)}</strong>
              </p>
            )}

            <label htmlFor="v6-investment-target">Investment target — optional</label>
            <input
              id="v6-investment-target"
              type="text"
              placeholder="e.g. $25,000"
              value={state.investmentTarget}
              onChange={(e) => updateState({ investmentTarget: e.target.value })}
            />

            <h3>When would you like to begin?</h3>
            <div className="v6-options">
              {TIMELINE_OPTIONS.map((opt) => {
                const selected = state.timeline === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ timeline: opt.id })}
                  >
                    <strong>{opt.label}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 7. STCA SERVICES & ZIP CODE */}
        {stepId === 'services' && (
          <div className="v6-service-list">
            <h2>How can STCA help?</h2>
            <div className="v6-options">
              {STCA_SERVICE_OPTIONS.map((opt) => {
                const selected = state.stcaService === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ stcaService: opt.id })}
                  >
                    <strong>{opt.title}</strong>
                    <span>{opt.description}</span>
                  </button>
                );
              })}
            </div>

            <label htmlFor="v6-zip-code">Project ZIP code — optional</label>
            <input
              id="v6-zip-code"
              type="text"
              inputMode="numeric"
              maxLength={12}
              placeholder="e.g. 90210"
              value={state.zipCode}
              onChange={(e) => updateState({ zipCode: e.target.value })}
            />
          </div>
        )}

        {/* 8. EXPERIENCE FEEDBACK & CONTACT */}
        {stepId === 'feedback' && (
          <div>
            <h2>How was your experience?</h2>
            <p className="v6-muted">Rate ease of use, from 1 (difficult) to 10 (excellent).</p>

            <div className="v6-options" role="radiogroup" aria-label="Ease of use rating from 1 to 10">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                const selected = state.experienceRating === num;
                return (
                  <button
                    key={num}
                    type="button"
                    className={`v6-option ${selected ? 'on' : ''}`}
                    aria-pressed={selected}
                    onClick={() => updateState({ experienceRating: num })}
                  >
                    <strong>{num}</strong>
                  </button>
                );
              })}
            </div>

            <label htmlFor="v6-feedback-text">What was useful, unclear or missing?</label>
            <textarea
              id="v6-feedback-text"
              placeholder="Optional comments"
              value={state.feedbackText}
              onChange={(e) => updateState({ feedbackText: e.target.value })}
            />

            <hr className="v6-divider" />
            <h3>Your details for the renovation plan</h3>

            <div className="v6-grid">
              <div>
                <label htmlFor="v6-first-name">First name *</label>
                <input
                  id="v6-first-name"
                  type="text"
                  placeholder="First name"
                  value={state.firstName}
                  onChange={(e) => updateState({ firstName: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="v6-last-name">Last name — optional</label>
                <input
                  id="v6-last-name"
                  type="text"
                  placeholder="Last name"
                  value={state.lastName}
                  onChange={(e) => updateState({ lastName: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="v6-email">Email address *</label>
                <input
                  id="v6-email"
                  type="email"
                  placeholder="you@example.com"
                  value={state.email}
                  onChange={(e) => updateState({ email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="v6-phone">Phone — optional</label>
                <input
                  id="v6-phone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={state.phone}
                  onChange={(e) => updateState({ phone: e.target.value })}
                />
              </div>
            </div>

            <label className="v6-checkbox-row">
              <input
                type="checkbox"
                checked={Boolean(state.acknowledgedProvisional)}
                onChange={(e) => updateState({ acknowledgedProvisional: e.target.checked })}
              />
              <span>
                I understand these are provisional planning figures, not a contractor quote or
                guaranteed price.
              </span>
            </label>

            {submitError && (
              <div className="v6-warning" role="alert">
                {submitError}
              </div>
            )}
          </div>
        )}

        {/* Action Row: Back + flex-1 Continue */}
        <div className="v6-actions">
          <button type="button" className="v6-btn" onClick={onBack}>
            Back
          </button>

          {stepId === 'feedback' ? (
            <button
              type="button"
              className="v6-btn v6-primary"
              onClick={onSubmitFinal}
              disabled={!canContinue() || isSubmitting}
              id="v6-complete-plan-btn"
            >
              {isSubmitting ? 'Saving your plan...' : 'Finish my plan'}
            </button>
          ) : (
            <button
              type="button"
              className="v6-btn v6-primary"
              onClick={onNext}
              disabled={!canContinue()}
              id="v6-continue-btn"
            >
              {stepId === 'assessment' ? 'Continue to investment planning' : 'Continue'}
            </button>
          )}
        </div>
      </section>

      {/* Start over button sits outside & below the panel card, matching the live demo */}
      <button type="button" className="v6-btn v6-no-print" onClick={onRestart}>
        Start over
      </button>
    </>
  );
}
