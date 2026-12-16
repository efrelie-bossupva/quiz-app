import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import { supabase } from '../lib/supabase';
import {
  plannerMeta,
  getActiveSteps,
  evaluatePlanner,
} from './data/plannerData';
import Header from './components/Header';
import WelcomeScreen from './components/WelcomeScreen';
import PlannerSteps from './components/PlannerSteps';
import PlanResultScreen from './components/PlanResultScreen';

const INITIAL_STATE = {
  scope: '',
  improvements: [],
  finishTier: '',
  reservePct: 15,
  homeYear: '',
  hazardConcern: '',
  asbestosTest: '',
  leadTest: '',
  investmentTarget: '',
  timeline: '',
  stcaService: '',
  zipCode: '',
  experienceRating: null,
  feedbackText: '',
  acknowledgedProvisional: false,
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
};

export default function App() {
  const [screen, setScreen] = useState('welcome'); // 'welcome' | 'steps' | 'result'
  const [state, setState] = useState(INITIAL_STATE);
  const [stepIndex, setStepIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const activeSteps = useMemo(() => getActiveSteps(state), [state]);
  const evaluation = useMemo(() => evaluatePlanner(state), [state]);

  const currentStepId = activeSteps[Math.min(stepIndex, activeSteps.length - 1)];

  // Progress bar matches live demo: 0% on welcome, grows per step, 100% on final plan
  const progressPercent = useMemo(() => {
    if (screen === 'welcome') return 0;
    if (screen === 'result') return 100;
    return Math.round(((stepIndex + 1) / (activeSteps.length + 1)) * 100);
  }, [screen, stepIndex, activeSteps.length]);

  useEffect(() => {
    document.title = `Bathroom Renovation Planner | ${plannerMeta.academyName}`;
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen, stepIndex]);

  const updateState = (patch) => {
    setState((prev) => {
      const next = { ...prev, ...patch };

      if ('scope' in patch && patch.scope !== prev.scope) {
        if (patch.scope !== 'specific') {
          next.improvements = [];
        }
        if (patch.scope === 'not-sure') {
          next.finishTier = '';
        }
      }

      if ('homeYear' in patch && patch.homeYear === '1991_or_later') {
        next.hazardConcern = '';
        next.asbestosTest = '';
        next.leadTest = '';
      }

      if ('hazardConcern' in patch && patch.hazardConcern === 'no') {
        next.asbestosTest = '';
        next.leadTest = '';
      }

      return next;
    });
  };

  const handleStart = () => {
    setState(INITIAL_STATE);
    setStepIndex(0);
    setSubmitError('');
    setScreen('steps');
  };

  const handleNext = () => {
    if (stepIndex < activeSteps.length - 1) {
      setStepIndex((idx) => idx + 1);
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex((idx) => idx - 1);
    } else {
      setScreen('welcome');
    }
  };

  const handleSubmitFinal = async () => {
    if (!state.firstName.trim()) {
      setSubmitError('Please enter your first name.');
      return;
    }
    if (!state.email.trim() || !state.email.includes('@')) {
      setSubmitError('Please enter a valid email address.');
      return;
    }
    if (!state.experienceRating) {
      setSubmitError('Please rate your experience from 1 to 10.');
      return;
    }
    if (!state.acknowledgedProvisional) {
      setSubmitError('Please confirm that you understand these are provisional planning figures.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    const fullPayload = {
      project_type: evaluation.scopeLabel,
      scope_id: state.scope,
      improvements: evaluation.selectedImprovements.map((i) => i.label),
      home_age: evaluation.homeYearLabel,
      hazard_concern: state.hazardConcern || 'not_applicable',
      asbestos_concern: evaluation.hazardScreeningTriggered
        ? state.hazardConcern || 'unknown'
        : 'not_applicable',
      asbestos_test: evaluation.testingTriggered
        ? state.asbestosTest || 'not_tested'
        : 'not_applicable',
      lead_concern: evaluation.hazardScreeningTriggered
        ? state.hazardConcern || 'unknown'
        : 'not_applicable',
      lead_test: evaluation.testingTriggered
        ? state.leadTest || 'not_tested'
        : 'not_applicable',
      hazard_status: evaluation.hazardStatus,
      hazard_summary: evaluation.hazardSummary,
      can_calculate_pricing: evaluation.canCalculatePricing,
      pricing_tier: evaluation.canCalculatePricing ? evaluation.preferredTier : null,
      reserve_pct: state.reservePct,
      calculated_estimates: evaluation.estimates,
      investment_target: state.investmentTarget.trim() || null,
      start_date: evaluation.timelineLabel,
      stca_service: evaluation.serviceObj?.title || 'Just exploring',
      zip_code: state.zipCode.trim() || null,
      experience_rating: state.experienceRating,
      feedback: state.feedbackText.trim() || null,
      acknowledged_provisional: Boolean(state.acknowledgedProvisional),
      quiz_tag: evaluation.quizTag,
    };

    try {
      if (supabase) {
        const { error: dbErr } = await supabase.from('quiz_submissions_v6').insert([
          {
            first_name: state.firstName.trim(),
            last_name: state.lastName.trim(),
            email: state.email.trim(),
            phone: state.phone.trim(),
            business_name: '',
            website_url: '',
            quiz_tag: evaluation.quizTag,
            score: state.experienceRating || 0,
            answers: fullPayload,
          },
        ]);

        if (dbErr) {
          console.warn('Supabase insert notice (quiz_submissions_v6):', dbErr.message);
        }
      }
    } catch (err) {
      console.warn('Supabase insert skipped or failed:', err);
    } finally {
      setIsSubmitting(false);
      setScreen('result');
    }
  };

  const handleRestart = () => {
    setState(INITIAL_STATE);
    setStepIndex(0);
    setSubmitError('');
    setScreen('welcome');
  };

  return (
    <div className="v6-app-root">
      <Header onLogoClick={screen !== 'welcome' ? handleRestart : undefined} />

      <main className="v6-main">
        <div className="v6-muted v6-eyebrow">{plannerMeta.eyebrow}</div>
        <div
          className="v6-progress"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div style={{ width: `${progressPercent}%` }} />
        </div>

        {screen === 'welcome' && <WelcomeScreen onStart={handleStart} />}

        {screen === 'steps' && (
          <PlannerSteps
            stepId={currentStepId}
            state={state}
            evaluation={evaluation}
            updateState={updateState}
            onNext={handleNext}
            onBack={handleBack}
            onRestart={handleRestart}
            onSubmitFinal={handleSubmitFinal}
            isSubmitting={isSubmitting}
            submitError={submitError}
          />
        )}

        {screen === 'result' && (
          <PlanResultScreen
            state={state}
            evaluation={evaluation}
            onSelectTier={(tierId) => updateState({ finishTier: tierId })}
            onRestart={handleRestart}
          />
        )}

        <footer className="v6-footer">
          <div>Smart Tools Construction Academy · Bathroom Renovation Planner</div>
          <div>Provisional planning figures only — not a contractor quote or guaranteed price.</div>
        </footer>
      </main>
    </div>
  );
}
