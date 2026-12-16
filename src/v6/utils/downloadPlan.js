import {
  FINISH_TIERS,
  formatCurrency,
  getHazardConcernLabel,
  getTestLabel,
} from '../data/plannerData';

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildDownloadableHtml(state, evaluation) {
  const fullName = [state.firstName, state.lastName].filter(Boolean).join(' ') || 'Homeowner';
  const generatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const improvementsList =
    evaluation.selectedImprovements.length > 0
      ? evaluation.selectedImprovements
          .map((item) => `<li><strong>${escapeHtml(item.label)}</strong> — ${escapeHtml(item.description)}</li>`)
          .join('')
      : '<li>Scope not yet established — planning assistance recommended.</li>';

  const pricingSection = evaluation.canCalculatePricing && evaluation.estimates
    ? `
      <h2>Good, Better &amp; Best Finish Comparison</h2>
      <div class="tier-grid">
        ${FINISH_TIERS.map((tier) => {
          const est = evaluation.estimates[tier.id];
          const isPreferred = evaluation.preferredTier === tier.id;
          return `
            <div class="tier-card ${isPreferred ? 'tier-card--selected' : ''}">
              <div class="tier-label">${escapeHtml(tier.label)}${isPreferred ? ' (Selected)' : ''}</div>
              <div class="tier-price">${formatCurrency(est.total)}</div>
              <div class="tier-tagline">${escapeHtml(tier.tagline)}</div>
              <p class="tier-summary">${escapeHtml(tier.summary)}</p>
            </div>
          `;
        }).join('')}
      </div>

      <h2>Itemized Cost Breakdown (${escapeHtml(evaluation.selectedEstimate.label)} Tier)</h2>
      <table class="breakdown-table">
        <tbody>
          <tr><td>Demolition &amp; preparation</td><td class="num">${formatCurrency(evaluation.selectedEstimate.demolition)}</td></tr>
          <tr><td>Materials &amp; fixtures</td><td class="num">${formatCurrency(evaluation.selectedEstimate.materials)}</td></tr>
          <tr><td>Installation labor</td><td class="num">${formatCurrency(evaluation.selectedEstimate.labor)}</td></tr>
          <tr><td>Plumbing &amp; electrical allowances</td><td class="num">${formatCurrency(evaluation.selectedEstimate.plumbingElectrical)}</td></tr>
          <tr><td>Finishing &amp; accessories</td><td class="num">${formatCurrency(evaluation.selectedEstimate.finishing)}</td></tr>
          <tr><td>Planning reserve (${evaluation.selectedEstimate.reservePct}%)</td><td class="num">${formatCurrency(evaluation.selectedEstimate.contingency)}</td></tr>
          <tr class="total-row"><td><strong>Total Estimated Investment</strong></td><td class="num"><strong>${formatCurrency(evaluation.selectedEstimate.total)}</strong></td></tr>
        </tbody>
      </table>
    `
    : `
      <h2>Project Pricing Assessment</h2>
      <div class="alert-box">
        <strong>Separate Project Pricing Required — No Numerical Total Calculated</strong>
        <p>${escapeHtml(
          !evaluation.scopeEstablished
            ? 'Scope is not yet established. Define specific renovation goals with planning assistance before calculating an estimate.'
            : evaluation.hazardSummary
        )}</p>
      </div>
    `;

  const nextStepsHtml = (evaluation.serviceObj?.nextSteps || [])
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Bathroom Renovation Plan — ${escapeHtml(fullName)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 36px; line-height: 1.55; }
    .container { max-width: 820px; margin: 0 auto; }
    .header { border-bottom: 3px solid #176e68; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; }
    .brand { font-size: 12px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #176e68; }
    h1 { margin: 4px 0 0; font-size: 26px; color: #17332f; }
    .meta { text-align: right; font-size: 13px; color: #526a64; }
    h2 { font-size: 17px; color: #17332f; border-bottom: 1px solid #e1e9e6; padding-bottom: 6px; margin: 26px 0 12px; }
    .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 16px; }
    .info-card { background: #f4f8f7; border: 1px solid #d9e4e0; border-radius: 8px; padding: 12px 14px; }
    .info-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #526a64; font-weight: 700; }
    .info-value { font-size: 15px; font-weight: 600; color: #17332f; margin-top: 2px; }
    .tier-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin: 14px 0 20px; }
    .tier-card { border: 1px solid #b9cbc6; border-radius: 10px; padding: 14px; background: #ffffff; }
    .tier-card--selected { border: 2px solid #176e68; background: #edf8f4; }
    .tier-label { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #176e68; }
    .tier-price { font-size: 24px; font-weight: 800; color: #17332f; margin: 6px 0 2px; }
    .tier-tagline { font-size: 13px; font-weight: 600; color: #526a64; }
    .tier-summary { font-size: 12px; color: #526a64; margin: 8px 0 0; }
    .breakdown-table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    .breakdown-table td { padding: 9px 10px; border-bottom: 1px solid #e1e9e6; font-size: 14px; }
    .breakdown-table td.num { text-align: right; font-variant-numeric: tabular-nums; }
    .breakdown-table tr.total-row td { border-top: 2px solid #176e68; border-bottom: none; font-size: 15px; padding-top: 12px; }
    .alert-box { background: #fffaee; border-left: 3px solid #bb8e46; padding: 14px 16px; font-size: 14px; color: #17332f; }
    ul { margin: 8px 0 0; padding-left: 20px; }
    li { margin-bottom: 6px; font-size: 14px; }
    .disclaimer { margin-top: 32px; padding-top: 14px; border-top: 1px solid #cbd5e1; font-size: 12px; color: #64748b; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div>
        <div class="brand">Smart Tools Construction Academy</div>
        <h1>Bathroom Renovation Plan</h1>
      </div>
      <div class="meta">
        <div><strong>Prepared for:</strong> ${escapeHtml(fullName)}</div>
        <div><strong>Date:</strong> ${escapeHtml(generatedDate)}</div>
        ${state.zipCode ? `<div><strong>Project ZIP:</strong> ${escapeHtml(state.zipCode)}</div>` : ''}
      </div>
    </div>

    <h2>Project Overview</h2>
    <div class="info-grid">
      <div class="info-card">
        <div class="info-label">Renovation Scope</div>
        <div class="info-value">${escapeHtml(evaluation.scopeLabel)}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Home Construction Year</div>
        <div class="info-value">${escapeHtml(evaluation.homeYearLabel)}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Target Start Timeline</div>
        <div class="info-value">${escapeHtml(evaluation.timelineLabel)}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Investment Target</div>
        <div class="info-value">${escapeHtml(state.investmentTarget || 'Not specified')}</div>
      </div>
    </div>

    <h2>Selected Improvements</h2>
    <ul>${improvementsList}</ul>

    ${pricingSection}

    <h2>Hazard Screening Summary</h2>
    <div class="info-grid">
      <div class="info-card">
        <div class="info-label">Known or Suspected Concerns</div>
        <div class="info-value">${escapeHtml(evaluation.hazardScreeningTriggered ? getHazardConcernLabel(state.hazardConcern) : 'Not applicable (1991 or later)')}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Asbestos Testing</div>
        <div class="info-value">${escapeHtml(evaluation.testingTriggered ? getTestLabel(state.asbestosTest) : 'Not applicable')}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Lead-Based Paint Testing</div>
        <div class="info-value">${escapeHtml(evaluation.testingTriggered ? getTestLabel(state.leadTest) : 'Not applicable')}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Assessment Status</div>
        <div class="info-value">${escapeHtml(evaluation.hazardStatus.replace('_', ' '))}</div>
      </div>
    </div>
    <p style="font-size: 13.5px; color: #334155;">${escapeHtml(evaluation.hazardSummary)}</p>

    <h2>Selected STCA Assistance &amp; Recommended Next Steps</h2>
    <p><strong>${escapeHtml(evaluation.serviceObj?.title || 'Just exploring')}</strong> — ${escapeHtml(evaluation.serviceObj?.description || '')}</p>
    <ul>${nextStepsHtml}</ul>

    <div class="disclaimer">
      <strong>Provisional Planning Notice:</strong> These figures are provisional planning estimates generated by the Smart Tools Construction Academy Bathroom Renovation Planner. They are not a contractor quote, bid, or guaranteed price. Final project costs depend on site inspection, local labor rates, permitting, material selections, and any required environmental testing or abatement.
    </div>
  </div>
</body>
</html>`;
}

export function downloadPlanHtmlFile(state, evaluation) {
  const html = buildDownloadableHtml(state, evaluation);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = (state.firstName || 'bathroom')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  link.href = url;
  link.download = `${safeName || 'bathroom'}-renovation-plan.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
