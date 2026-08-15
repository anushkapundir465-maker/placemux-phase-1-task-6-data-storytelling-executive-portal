import React from 'react';
import { TierDisparityMetric } from '../../analytics/storyEngine';
import { Award, Compass, AlertCircle, Sparkles } from 'lucide-react';

interface TierSkillDisparityChartProps {
  tierData: TierDisparityMetric[];
  annotation: string;
}

export const TierSkillDisparityChart: React.FC<TierSkillDisparityChartProps> = ({
  tierData,
  annotation,
}) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-6 flex flex-col justify-between shadow-lg backdrop-blur-sm">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-indigo-400"></span>
            <h3 className="text-base font-semibold text-white tracking-tight">
              Skill Score vs. Shortlist Rate by College Tier
            </h3>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            Untapped Supply Opportunity
          </span>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Comparing technical assessment competency with actual recruiter shortlisting probability.
        </p>
      </div>

      {/* Tier comparison table / visual bars */}
      <div className="space-y-4 mb-6">
        {tierData.map((tierItem) => {
          const isTier1 = tierItem.tier === 'Tier 1';
          const isTier3 = tierItem.tier === 'Tier 3';

          return (
            <div
              key={tierItem.tier}
              className={`rounded-lg p-4 border transition-all ${
                isTier3
                  ? 'border-indigo-500/40 bg-indigo-950/20'
                  : 'border-slate-800 bg-slate-950/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-sm">{tierItem.tier} Institutions</span>
                  <span className="text-xs font-mono text-slate-400">
                    ({tierItem.totalApplicants} applicants)
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-slate-300">
                    Avg Test Score: <strong className="text-cyan-300 font-bold">{tierItem.avgAssessmentScore}/100</strong>
                  </span>
                  <span className="text-slate-300">
                    Final Placements: <strong className="text-emerald-300 font-bold">{tierItem.placementRatePct}%</strong>
                  </span>
                </div>
              </div>

              {/* Two comparative bars: High-Scorer Shortlist Rate vs Total Shortlist Rate */}
              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex items-center justify-between text-slate-300 mb-1">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      Shortlist rate for Top Scorers (&ge;80%):
                    </span>
                    <span className="font-mono-tabular font-bold text-amber-300">
                      {tierItem.highScorerShortlistRatePct}% ({tierItem.highScorersShortlistedCount}/{tierItem.highScorersCount})
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        isTier1 ? 'bg-amber-400' : 'bg-indigo-400'
                      }`}
                      style={{ width: `${tierItem.highScorerShortlistRatePct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span>Overall Shortlist Rate across all applicants:</span>
                    <span className="font-mono-tabular font-medium text-slate-300">
                      {tierItem.overallShortlistRatePct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-500 rounded-full"
                      style={{ width: `${tierItem.overallShortlistRatePct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Key Message Annotation */}
      <div className="rounded-lg bg-indigo-950/40 border border-indigo-500/30 p-3.5 flex items-start gap-2.5 text-xs text-indigo-200">
        <Compass className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white tracking-wide uppercase text-[10px] block mb-0.5">
            Key Story Message
          </span>
          <p className="leading-relaxed text-indigo-100/90 font-medium">
            {annotation}
          </p>
        </div>
      </div>
    </div>
  );
};
