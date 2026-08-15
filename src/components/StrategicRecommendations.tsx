import React from 'react';
import { CheckCircle2, Zap, Clock, ShieldCheck, TrendingUp, Layers, Users2, ArrowRight } from 'lucide-react';
import { StoryMetrics } from '../analytics/storyEngine';

interface StrategicRecommendationsProps {
  metrics: StoryMetrics;
  onNavigateToSimulator: () => void;
}

export const StrategicRecommendations: React.FC<StrategicRecommendationsProps> = ({
  metrics,
  onNavigateToSimulator,
}) => {
  const pillars = [
    {
      number: '01',
      title: 'Algorithmic Skill-Matching Screening',
      targetProblem: `Solves ${metrics.screeningToShortlistDropoffPct}% screening drop-off`,
      description: 'Replace manual resume keyword filters with standardized PlaceMux skill score thresholding (&ge;75%), automatically promoting qualified candidates directly to the technical interview shortlist.',
      actions: [
        'Set automated auto-shortlist triggers for assessment scores &ge; 80%',
        'Provide candidate skill benchmark reports to hiring managers',
        'Eliminate manual recruiter triage backlogs for high-demand roles',
      ],
      impact: 'Reduces top-funnel drop-off by an estimated 24 percentage points.',
      badge: 'Screening Automation',
      color: 'border-cyan-500/30 bg-cyan-950/10 text-cyan-400',
    },
    {
      number: '02',
      title: '72-Hour Recruiter Fast-Track SLA',
      targetProblem: `Cuts ${metrics.avgReviewLatencyDays}-day latency causing ${Math.round(100 - metrics.slowLatencyAcceptanceRatePct)}% attrition`,
      description: 'Establish a strict 72-hour employer turnaround SLA for shortlisted candidates with automated notification alerts, candidate status tracking, and priority candidate fast-lanes.',
      actions: [
        'Enforce 3-day interview scheduling SLA for corporate hiring partners',
        'Automate SMS/WhatsApp real-time status nudges to prevent candidate dropout',
        'Award PlaceMux "Fast-Responder" badges to top hiring partners',
      ],
      impact: 'Lifts candidate offer acceptance from 42% back up to 88%+',
      badge: 'Turnaround Acceleration',
      color: 'border-amber-500/30 bg-amber-950/10 text-amber-400',
    },
    {
      number: '03',
      title: 'Institution-Blind Verified Skill Badging',
      targetProblem: `Unlocks ${metrics.tier3HighScorerShortlistRatePct}% suppressed Tier 2/3 talent`,
      description: 'Deploy PlaceMux Verified Technical Badges that mask college names during initial candidate screening, prioritizing demonstrated coding and analytical competence over collegiate pedigree.',
      actions: [
        'Anonymize collegiate pedigree during stage 1 & 2 review',
        'Highlight standardized PlaceMux test percentile & code execution metrics',
        'Curate top-quartile Tier 2/3 talent cohorts for high-growth tech firms',
      ],
      impact: 'Triples high-scoring non-Tier 1 shortlisting rate from 21% to 65%+',
      badge: 'Merit-Based Supply',
      color: 'border-indigo-500/30 bg-indigo-950/10 text-indigo-400',
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 md:p-8 shadow-xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-400"></span>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
              Section 5 — Strategic Recommendations
            </span>
          </div>
          <h2 className="text-xl font-display font-bold text-white tracking-tight">
            Targeted 3-Pillar Marketplace Action Plan
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            Concrete engineering and operational initiatives directly resolving the identified screening bottleneck and latency drag.
          </p>
        </div>

        <button
          onClick={onNavigateToSimulator}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all shadow"
        >
          <span>Simulate Target Impact</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 3 Pillars Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {pillars.map((pillar) => (
          <div
            key={pillar.number}
            className={`rounded-xl border ${pillar.color} p-6 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl font-display font-black text-slate-400 font-mono">
                  {pillar.number}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-900 border border-slate-800 text-slate-300">
                  {pillar.badge}
                </span>
              </div>

              <h3 className="text-base font-bold text-white mb-1">
                {pillar.title}
              </h3>
              <span className="text-[11px] font-mono text-amber-300 block mb-3">
                {pillar.targetProblem}
              </span>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {pillar.description}
              </p>

              <div className="space-y-2 mb-4 pt-3 border-t border-slate-800/80">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
                  Key Action Steps:
                </span>
                {pillar.actions.map((act, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">Expected Business Effect</span>
              <p className="text-xs font-semibold text-emerald-300 mt-0.5">
                {pillar.impact}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
