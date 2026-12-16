import React, { useState, useMemo } from 'react';
import {
  FINISH_TIERS,
  formatCurrency,
  getHazardConcernLabel,
  getTestLabel,
} from '../data/plannerData';
import { downloadPlanHtmlFile } from '../utils/downloadPlan';

function buildPlainTextPlan(state, evaluation) {
  const fullName = [state.firstName, state.lastName].filter(Boolean).join(' ') || 'Homeowner';
  const generatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const lines = [
    'SMART TOOLS CONSTRUCTION ACADEMY — BATHROOM RENOVATION PLAN',
    `Prepared for: ${fullName}`,
    `Date: ${generatedDate}`,
    state.zipCode ? `Project ZIP: ${state.zipCode}` : null,
    '',
    'PROJECT SCOPE',
    `Scope: ${evaluation.scopeLabel}`,
    evaluation.selectedImprovements.length > 0
      ? `Improvements: ${evaluation.selectedImprovements.map((i) => i.label).join(', ')}`
      : 'Improvements: Not yet established',
    `Home built: ${evaluation.homeYearLabel}`,
    '',
    'HAZARD SCREENING',
    `Known/suspected concerns: ${
      evaluation.hazardScreeningTriggered
        ? getHazardConcernLabel(state.hazardConcern)
        : 'Not applicable (1991 or later)'
    }`,
    `Asbestos testing: ${
      evaluation.testingTriggered ? getTestLabel(state.asbestosTest) : 'Not applicable'
    }`,
    `Lead-based paint testing: ${
      evaluation.testingTriggered ? getTestLabel(state.leadTest) : 'Not applicable'
    }`,
    `Summary: ${evaluation.hazardSummary}`,
    '',
  ].filter((l) => l !== null);

  if (evaluation.canCalculatePricing && evaluation.estimates && evaluation.selectedEstimate) {
    lines.push('GOOD / BETTER / BEST COMPARISON');
    for (const tier of FINISH_TIERS) {
      const est = evaluation.estimates[tier.id];
      lines.push(
        `- ${tier.label} (${tier.tagline}): ${formatCurrency(est.total)} (Modeled construction ${formatCurrency(est.subtotal)} + ${est.reservePct}% reserve ${formatCurrency(est.contingency)})`
      );
    }
    lines.push('');
    lines.push(`SELECTED BREAKDOWN (${evaluation.selectedEstimate.label.toUpperCase()})`);
    lines.push(`- Demolition & preparation: ${formatCurrency(evaluation.selectedEstimate.demolition)}`);
    lines.push(`- Materials & fixtures: ${formatCurrency(evaluation.selectedEstimate.materials)}`);
    lines.push(`- Installation labor: ${formatCurrency(evaluation.selectedEstimate.labor)}`);
    lines.push(
      `- Plumbing & electrical allowances: ${formatCurrency(evaluation.selectedEstimate.plumbingElectrical)}`
    );
    lines.push(`- Finishing & accessories: ${formatCurrency(evaluation.selectedEstimate.finishing)}`);
    lines.push(
      `- Planning reserve (${evaluation.selectedEstimate.reservePct}%): ${formatCurrency(evaluation.selectedEstimate.contingency)}`
    );
    lines.push(`- Illustrative planning total: ${formatCurrency(evaluation.selectedEstimate.total)}`);
    lines.push('');
  } else {
    lines.push('PRICING ASSESSMENT');
    lines.push('Separate project pricing required. No numerical total has been calculated.');
    lines.push('');
  }

  lines.push('INVESTMENT & NEXT STEPS');
  lines.push(`Investment target: ${state.investmentTarget?.trim() || 'Not specified'}`);
  lines.push(`Desired start: ${evaluation.timelineLabel}`);
  lines.push(`STCA assistance: ${evaluation.serviceObj?.title || 'Just exploring'}`);
  if (evaluation.serviceObj?.nextSteps?.length) {
    lines.push('Recommended next steps:');
    evaluation.serviceObj.nextSteps.forEach((step, idx) => {
      lines.push(`  ${idx + 1}. ${step}`);
    });
  }
  lines.push('');
  lines.push(
    'Note: These are provisional planning figures, not a contractor quote or guaranteed price.'
  );

  return lines.join('\n');
}

export default function PlanResultScreen({
  state,
  evaluation,
  onSelectTier,
  onRestart,
}) {
  const [copied, setCopied] = useState(false);

  const plainTextPlan = useMemo(
    () => buildPlainTextPlan(state, evaluation),
    [state, evaluation]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainTextPlan);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  };

  const handleSaveFile = () => {
    downloadPlanHtmlFile(state, evaluation);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <section className="v6-panel">
      <h2>Your renovation plan is complete.</h2>
      <p className="v6-muted">
        Review your summary below, copy your plan, or save a copy for your records.
      </p>

      {/* Scope, Selections & Quick Summary */}
      <div className="v6-scope-summary">
        <strong>{evaluation.scopeLabel}</strong>
        <p className="v6-muted">
          Home built: {evaluation.homeYearLabel} · Start: {evaluation.timelineLabel}
          {state.investmentTarget?.trim() ? ` · Target: ${state.investmentTarget.trim()}` : ''}
          {state.zipCode ? ` · ZIP: ${state.zipCode}` : ''}
        </p>
        {evaluation.selectedImprovements.length > 0 && (
          <p className="v6-muted">
            Selected improvements:{' '}
            {evaluation.selectedImprovements.map((i) => i.label).join(', ')}
          </p>
        )}
      </div>

      {/* Pricing or Separate Pricing Callout */}
      {evaluation.canCalculatePricing && evaluation.estimates && evaluation.selectedEstimate ? (
        <>
          <h3>Good, Better &amp; Best comparison</h3>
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
                  onClick={() => onSelectTier(tier.id)}
                >
                  <strong>{tier.label}</strong>
                  <span>{tier.tagline}</span>
                  <span className="v6-price">{formatCurrency(est.total)}</span>
                </button>
              );
            })}
          </div>

          <div className="v6-line">
            <span>Demolition &amp; preparation</span>
            <b>{formatCurrency(evaluation.selectedEstimate.demolition)}</b>
          </div>
          <div className="v6-line">
            <span>Materials &amp; fixtures</span>
            <b>{formatCurrency(evaluation.selectedEstimate.materials)}</b>
          </div>
          <div className="v6-line">
            <span>Installation labor</span>
            <b>{formatCurrency(evaluation.selectedEstimate.labor)}</b>
          </div>
          <div className="v6-line">
            <span>Plumbing &amp; electrical allowances</span>
            <b>{formatCurrency(evaluation.selectedEstimate.plumbingElectrical)}</b>
          </div>
          <div className="v6-line">
            <span>Finishing &amp; accessories</span>
            <b>{formatCurrency(evaluation.selectedEstimate.finishing)}</b>
          </div>
          <div className="v6-line">
            <span>Planning reserve ({evaluation.selectedEstimate.reservePct}%)</span>
            <b>{formatCurrency(evaluation.selectedEstimate.contingency)}</b>
          </div>

          <div className="v6-muted" style={{ marginTop: 14 }}>
            ILLUSTRATIVE PLANNING TOTAL ({evaluation.selectedEstimate.label.toUpperCase()})
          </div>
          <div className="v6-big">{formatCurrency(evaluation.selectedEstimate.total)}</div>
        </>
      ) : (
        <div className="v6-warning">
          <strong>Separate project pricing required:</strong> No numerical total has been calculated.{' '}
          {evaluation.hazardSummary}
        </div>
      )}

      <hr className="v6-divider" />

      <h3>Hazard screening results</h3>
      <div className="v6-line">
        <span>Known or suspected concerns</span>
        <b>
          {evaluation.hazardScreeningTriggered
            ? getHazardConcernLabel(state.hazardConcern)
            : 'Not applicable (1991 or later)'}
        </b>
      </div>
      <div className="v6-line">
        <span>Asbestos testing</span>
        <b>{evaluation.testingTriggered ? getTestLabel(state.asbestosTest) : 'Not applicable'}</b>
      </div>
      <div className="v6-line">
        <span>Lead-based paint testing</span>
        <b>{evaluation.testingTriggered ? getTestLabel(state.leadTest) : 'Not applicable'}</b>
      </div>
      <p className="v6-muted">{evaluation.hazardSummary}</p>

      <hr className="v6-divider" />

      <h3>STCA Assistance &amp; recommended next steps</h3>
      <div className="v6-scope-summary">
        <strong>{evaluation.serviceObj?.title}</strong>
        <p className="v6-muted">{evaluation.serviceObj?.description}</p>
        {evaluation.serviceObj?.nextSteps?.length > 0 && (
          <ol style={{ margin: '10px 0 0', paddingLeft: 20, fontSize: 14 }}>
            {evaluation.serviceObj.nextSteps.map((step) => (
              <li key={step} style={{ marginBottom: 4 }}>
                {step}
              </li>
            ))}
          </ol>
        )}
      </div>

      <label htmlFor="v6-plan-summary-text">Complete renovation plan summary</label>
      <textarea
        id="v6-plan-summary-text"
        className="v6-plan-textarea"
        readOnly
        value={plainTextPlan}
      />

      <div className="v6-actions">
        <button
          type="button"
          className="v6-btn v6-primary"
          onClick={handleCopy}
          id="v6-copy-plan-btn"
        >
          {copied ? 'Copied to clipboard' : 'Copy my plan'}
        </button>
        <button
          type="button"
          className="v6-btn"
          onClick={handleSaveFile}
          id="v6-download-file-btn"
        >
          Save my plan
        </button>
        <button
          type="button"
          className="v6-btn"
          onClick={handlePrintPdf}
          id="v6-download-pdf-btn"
        >
          Download PDF
        </button>
      </div>

      <div className="v6-actions" style={{ marginTop: 10 }}>
        <button type="button" className="v6-btn" onClick={onRestart}>
          Start a new plan
        </button>
      </div>
    </section>
  );
}
