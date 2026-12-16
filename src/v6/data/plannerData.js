// ============================================================================
// Quiz v6 — Bathroom Renovation Planner Data, Conditional Logic & Pricing Engine
// Smart Tools Construction Academy (STCA)
// ============================================================================

export const plannerMeta = {
  eyebrow: 'BATHROOM RENOVATION PLANNER',
  title: 'What could your bathroom renovation cost?',
  subtitle:
    'Choose the improvements you want. Compare Good, Better and Best finishes, see how the numbers are calculated, and plan your next step.',
  freshStartNote: 'No answers are preselected. Every estimate is built from your selections.',
  academyName: 'Smart Tools Construction Academy',
  academyShort: 'STCA',
  ctaStart: 'Start my renovation plan',
};

export const SCOPE_OPTIONS = [
  {
    id: 'complete',
    title: 'Complete bathroom renovation',
    description: 'Shower or tub, vanity, floor, toilet, lighting, paint, trim and accessories.',
  },
  {
    id: 'specific',
    title: 'Choose specific improvements',
    description: 'Shower only, vanity only, flooring, or any combination.',
  },
  {
    id: 'not-sure',
    title: 'Not sure yet',
    description: 'Explore planning assistance.',
  },
];

export const IMPROVEMENT_ITEMS = [
  {
    id: 'shower_tub',
    label: 'Shower or Bathtub',
    description: 'Tub/shower replacement, waterproofing membrane, valve trim, and surround or tile.',
    pricing: {
      good: { demolition: 950, materials: 2100, labor: 2400, plumbingElectrical: 1100, finishing: 350 },
      better: { demolition: 1200, materials: 4200, labor: 3800, plumbingElectrical: 1550, finishing: 550 },
      best: { demolition: 1600, materials: 7800, labor: 6200, plumbingElectrical: 2200, finishing: 900 },
    },
  },
  {
    id: 'vanity_counter',
    label: 'Vanity & Countertop',
    description: 'Vanity cabinet, sink basin, faucet, countertop, and under-sink connections.',
    pricing: {
      good: { demolition: 350, materials: 1100, labor: 850, plumbingElectrical: 450, finishing: 200 },
      better: { demolition: 450, materials: 2400, labor: 1250, plumbingElectrical: 650, finishing: 350 },
      best: { demolition: 600, materials: 4800, labor: 1950, plumbingElectrical: 900, finishing: 550 },
    },
  },
  {
    id: 'flooring_tile',
    label: 'Flooring & Wall Tile',
    description: 'Subfloor prep, underlayment, floor tile installation, grout, and sealing.',
    pricing: {
      good: { demolition: 550, materials: 950, labor: 1350, plumbingElectrical: 0, finishing: 250 },
      better: { demolition: 700, materials: 1900, labor: 2100, plumbingElectrical: 250, finishing: 400 },
      best: { demolition: 900, materials: 3600, labor: 3200, plumbingElectrical: 950, finishing: 600 },
    },
  },
  {
    id: 'toilet_fixtures',
    label: 'Toilet & Plumbing Fixtures',
    description: 'Toilet replacement, shut-off valve, wax ring/seal, and coordinated trim hardware.',
    pricing: {
      good: { demolition: 150, materials: 420, labor: 380, plumbingElectrical: 250, finishing: 120 },
      better: { demolition: 200, materials: 780, labor: 480, plumbingElectrical: 350, finishing: 180 },
      best: { demolition: 250, materials: 1650, labor: 680, plumbingElectrical: 550, finishing: 280 },
    },
  },
  {
    id: 'lighting_electrical',
    label: 'Lighting & Ventilation',
    description: 'Vanity lighting, recessed LEDs, exhaust fan upgrade, GFCI outlets, and switches.',
    pricing: {
      good: { demolition: 150, materials: 450, labor: 550, plumbingElectrical: 650, finishing: 150 },
      better: { demolition: 200, materials: 950, labor: 800, plumbingElectrical: 1050, finishing: 250 },
      best: { demolition: 280, materials: 1850, labor: 1150, plumbingElectrical: 1600, finishing: 380 },
    },
  },
  {
    id: 'paint_trim_accessories',
    label: 'Paint, Trim & Accessories',
    description: 'Moisture-resistant paint, baseboards/casing, mirror, towel bars, and hardware.',
    pricing: {
      good: { demolition: 150, materials: 380, labor: 620, plumbingElectrical: 0, finishing: 350 },
      better: { demolition: 200, materials: 750, labor: 850, plumbingElectrical: 0, finishing: 550 },
      best: { demolition: 250, materials: 1450, labor: 1200, plumbingElectrical: 0, finishing: 850 },
    },
  },
];

export const FINISH_TIERS = [
  {
    id: 'good',
    label: 'Good',
    tagline: 'Essential finishes',
    summary: 'Clean, durable builder-grade materials focused on value and reliability.',
    highlights: [
      'Acrylic tub/shower surround or standard ceramic tile',
      'Stock vanity with cultured marble top & chrome fixtures',
      'Standard ceramic floor tile & essential LED lighting',
    ],
  },
  {
    id: 'better',
    label: 'Better',
    tagline: 'Mid-range finishes',
    summary: 'Upgraded materials, modern fixtures, and stronger long-term durability.',
    highlights: [
      'Porcelain tile shower with glass door & upgraded valve trim',
      'Solid-wood vanity with quartz countertop & brushed/matte hardware',
      'Large-format porcelain flooring & quiet exhaust/recessed lighting',
    ],
  },
  {
    id: 'best',
    label: 'Best',
    tagline: 'Premium finishes',
    summary: 'Designer selections, custom tilework, and luxury comfort upgrades.',
    highlights: [
      'Custom tiled walk-in shower with frameless glass & rain head',
      'Furniture-grade or custom vanity with natural stone/designer quartz',
      'Heated stone/porcelain floors, smart toilet & architectural lighting',
    ],
  },
];

export const HOME_YEAR_OPTIONS = [
  { id: '1978_or_earlier', label: '1978 or earlier', needsHazardCheck: true },
  { id: '1979_1990', label: '1979–1990', needsHazardCheck: true },
  { id: '1991_or_later', label: '1991 or later', needsHazardCheck: false },
  { id: 'unknown', label: 'Unknown', needsHazardCheck: true },
];

export const HAZARD_CONCERN_OPTIONS = [
  { id: 'yes', label: 'Yes', needsTestingDetails: true },
  { id: 'no', label: 'No known concerns', needsTestingDetails: false },
  { id: 'unknown', label: 'Unknown', needsTestingDetails: true },
];

export const TEST_RESULT_OPTIONS = [
  { id: 'positive', label: 'Positive' },
  { id: 'negative', label: 'Negative — documented' },
  { id: 'pending', label: 'Not tested or pending' },
  { id: 'unknown', label: 'Unknown' },
];

export const TIMELINE_OPTIONS = [
  { id: 'within_30_days', label: 'Within 30 days' },
  { id: '1_3_months', label: '1–3 months' },
  { id: '3_6_months', label: '3–6 months' },
  { id: '6_12_months', label: '6–12 months' },
  { id: 'just_exploring', label: 'Just exploring' },
];

export const STCA_SERVICE_OPTIONS = [
  {
    id: 'construction_consultation',
    title: 'STCA Construction consultation',
    description: 'Explore having a qualified contractor perform your renovation.',
    nextSteps: [
      'Schedule an STCA Construction Consultation to review site conditions and scope.',
      'Confirm material allowances, permit requirements, and realistic build duration.',
      'Request an itemized contractor scope before committing to a deposit.',
    ],
  },
  {
    id: 'independent_consulting',
    title: 'STCA Independent consulting',
    description: 'Get professional guidance on scope, selections and construction decisions.',
    nextSteps: [
      'Book an independent consulting session to pressure-test your scope and finish selections.',
      'Review hidden risk areas (waterproofing, ventilation, plumbing rough-in, hazard testing).',
      'Build a clear decision log before interviewing contractors.',
    ],
  },
  {
    id: 'remodel_roadmap',
    title: 'STCA Remodel Roadmap',
    description: 'Develop a personalized step-by-step plan, from scope and budget through scheduling.',
    nextSteps: [
      'Map out your Remodel Roadmap: scope definition, material lead times, and trade sequencing.',
      'Establish a realistic contingency reserve alongside your target investment.',
      'Lock in pre-construction milestones before demolition begins.',
    ],
  },
  {
    id: 'build_smart',
    title: 'STCA Build Smart',
    description: 'Learn how to organize your renovation, coordinate trades and track costs.',
    nextSteps: [
      'Set up your Build Smart project binder, trade schedule, and cost tracker.',
      'Define which work is DIY vs. licensed trade work (plumbing, electrical, waterproofing).',
      'Track quotes, invoices, and change orders against your provisional plan.',
    ],
  },
  {
    id: 'proposal_review',
    title: 'STCA Contractor proposal review',
    description: 'Compare contractor proposals, inclusions, exclusions and missing work.',
    nextSteps: [
      'Gather 2–3 written contractor proposals using the same scope checklist.',
      'Submit proposals for an STCA line-by-line review of exclusions and allowances.',
      'Verify licensing, insurance, payment schedule, and warranty terms before signing.',
    ],
  },
  {
    id: 'planning_budgeting',
    title: 'STCA Planning and budgeting',
    description: 'Refine priorities, materials and a realistic investment.',
    nextSteps: [
      'Compare Good, Better, and Best finish trade-offs against your investment target.',
      'Prioritize must-have infrastructure upgrades before cosmetic finishes.',
      'Finalize a realistic budget range including a 12% contingency allowance.',
    ],
  },
  {
    id: 'just_exploring',
    title: 'Just exploring',
    description: 'Explore at your own pace without requesting assistance.',
    nextSteps: [
      'Save or print your Bathroom Renovation Plan for future reference.',
      'Use the Good / Better / Best breakdown to refine your wish list and budget.',
      'Reach out to Smart Tools Construction Academy whenever you are ready to plan next steps.',
    ],
  },
];

// ============================================================================
// Conditional Flow & Step Resolution
// ============================================================================

export function getActiveSteps(state) {
  const steps = ['scope'];

  if (state.scope === 'specific') {
    steps.push('improvements');
  }

  if (state.scope === 'complete' || state.scope === 'specific') {
    steps.push('finishes');
  }

  steps.push('homeYear');

  const yearOpt = HOME_YEAR_OPTIONS.find((y) => y.id === state.homeYear);
  const needsHazard = yearOpt ? yearOpt.needsHazardCheck : false;

  if (needsHazard) {
    steps.push('hazardConcern');
    const concernOpt = HAZARD_CONCERN_OPTIONS.find((c) => c.id === state.hazardConcern);
    if (concernOpt?.needsTestingDetails) {
      steps.push('asbestosTest');
      steps.push('leadTest');
    }
  }

  steps.push('assessment');
  steps.push('investment');
  steps.push('services');
  steps.push('feedback');

  return steps;
}

// ============================================================================
// Hazard & Scope Evaluation + Pricing Calculation Engine
// ============================================================================

export function evaluatePlanner(state) {
  const scopeEstablished =
    state.scope === 'complete' ||
    (state.scope === 'specific' && Array.isArray(state.improvements) && state.improvements.length > 0);

  const selectedImprovementIds =
    state.scope === 'complete'
      ? IMPROVEMENT_ITEMS.map((i) => i.id)
      : state.scope === 'specific'
      ? state.improvements || []
      : [];

  const selectedImprovements = IMPROVEMENT_ITEMS.filter((item) =>
    selectedImprovementIds.includes(item.id)
  );

  const yearOpt = HOME_YEAR_OPTIONS.find((y) => y.id === state.homeYear);
  const hazardScreeningTriggered = Boolean(yearOpt?.needsHazardCheck);
  const testingTriggered =
    hazardScreeningTriggered && (state.hazardConcern === 'yes' || state.hazardConcern === 'unknown');

  const hasPositiveHazard =
    testingTriggered && (state.asbestosTest === 'positive' || state.leadTest === 'positive');

  const hasUnresolvedHazard =
    testingTriggered &&
    !hasPositiveHazard &&
    (state.asbestosTest === 'pending' ||
      state.asbestosTest === 'unknown' ||
      state.leadTest === 'pending' ||
      state.leadTest === 'unknown');

  // Safety & Pricing Rule:
  // Do NOT calculate a misleading numerical total if scope is not established,
  // or if hazardous-material findings are positive, pending, or unknown.
  const canCalculatePricing = scopeEstablished && !hasPositiveHazard && !hasUnresolvedHazard;

  let hazardStatus = 'clear';
  let hazardSummary = 'No pre-1991 hazard concerns flagged.';

  if (!hazardScreeningTriggered) {
    hazardStatus = 'clear';
    hazardSummary = 'Home built 1991 or later — standard renovation screening applies.';
  } else if (state.hazardConcern === 'no') {
    hazardStatus = 'clear';
    hazardSummary = 'No known or suspected asbestos or lead-based paint concerns reported.';
  } else if (hasPositiveHazard) {
    hazardStatus = 'positive';
    hazardSummary =
      'Additional costs expected: confirmed findings in affected materials require separate location-specific professional pricing for applicable regulated removal, containment, handling, disposal and clearance.';
  } else if (hasUnresolvedHazard) {
    hazardStatus = 'unresolved';
    hazardSummary =
      'Testing results are pending or unknown. Hazardous-material testing and qualified assessment should be completed before establishing project pricing.';
  } else if (testingTriggered && state.asbestosTest === 'negative' && state.leadTest === 'negative') {
    hazardStatus = 'documented_negative';
    hazardSummary = 'Documented negative results for both asbestos and lead-based paint.';
  }

  let estimates = null;

  if (canCalculatePricing) {
    const reservePct = typeof state.reservePct === 'number' ? state.reservePct : 15;
    estimates = {};
    for (const tier of FINISH_TIERS) {
      let demolition = 0;
      let materials = 0;
      let labor = 0;
      let plumbingElectrical = 0;
      let finishing = 0;

      for (const item of selectedImprovements) {
        const p = item.pricing[tier.id];
        demolition += p.demolition;
        materials += p.materials;
        labor += p.labor;
        plumbingElectrical += p.plumbingElectrical;
        finishing += p.finishing;
      }

      const subtotal = demolition + materials + labor + plumbingElectrical + finishing;
      const contingency = Math.round(subtotal * (reservePct / 100));
      const total = subtotal + contingency;

      estimates[tier.id] = {
        tierId: tier.id,
        label: tier.label,
        tagline: tier.tagline,
        demolition,
        materials,
        labor,
        plumbingElectrical,
        finishing,
        subtotal,
        reservePct,
        contingency,
        total,
      };
    }
  }

  const preferredTier = state.finishTier || 'better';
  const selectedEstimate = estimates ? estimates[preferredTier] : null;

  const serviceObj =
    STCA_SERVICE_OPTIONS.find((s) => s.id === state.stcaService) || STCA_SERVICE_OPTIONS[6];
  const timelineObj = TIMELINE_OPTIONS.find((t) => t.id === state.timeline);
  const scopeObj = SCOPE_OPTIONS.find((s) => s.id === state.scope);

  // Build concise quiz_tag for Supabase table
  let quizTag = 'Custom Pricing Required';
  if (canCalculatePricing && selectedEstimate) {
    const scopeTag = state.scope === 'complete' ? 'Complete Renovation' : 'Specific Improvements';
    quizTag = `${scopeTag} - ${selectedEstimate.label}`;
  } else if (!scopeEstablished) {
    quizTag = 'Scope Not Established';
  } else if (hasPositiveHazard) {
    quizTag = 'Hazard Positive - Custom Pricing';
  } else if (hasUnresolvedHazard) {
    quizTag = 'Hazard Unresolved - Testing Needed';
  }

  return {
    scopeEstablished,
    scopeLabel: scopeObj?.title || 'Not specified',
    selectedImprovements,
    hazardScreeningTriggered,
    testingTriggered,
    hasPositiveHazard,
    hasUnresolvedHazard,
    hazardStatus,
    hazardSummary,
    canCalculatePricing,
    estimates,
    preferredTier,
    selectedEstimate,
    serviceObj,
    timelineLabel: timelineObj?.label || 'Not specified',
    homeYearLabel: yearOpt?.label || 'Not specified',
    quizTag,
  };
}

export function formatCurrency(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getTestLabel(val) {
  const found = TEST_RESULT_OPTIONS.find((o) => o.id === val);
  return found ? found.label : 'Not applicable';
}

export function getHazardConcernLabel(val) {
  const found = HAZARD_CONCERN_OPTIONS.find((o) => o.id === val);
  return found ? found.label : 'Not applicable';
}
