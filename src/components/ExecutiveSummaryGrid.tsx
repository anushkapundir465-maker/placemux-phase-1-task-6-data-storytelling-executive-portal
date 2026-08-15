import React from 'react';
import { Search, HelpCircle, CheckCircle2, TrendingUp, AlertCircle, ArrowUpRight } from 'lucide-react';
import { StoryMetrics } from '../analytics/storyEngine';

interface ExecutiveSummaryGridProps {
  metrics: StoryMetrics;
}

export const ExecutiveSummaryGrid: React.FC<ExecutiveSummaryGridProps> = ({ metrics }) => {
  const cards = [
    {
      title: 'Finding (What Is Happening?)',
      icon: Search,
      accentColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/30',
      bgColor: 'bg-slate-900/80',
      badge: 'Core Problem',
      summary: `PlaceMux converts only ${metrics.overallPlacementRatePct}% of candidate applications to verified placements, suffering a massive ${metrics.screeningToShortlistDropoffPct}% loss between screening and shortlisting despite strong technical skills.`,
      statLabel: 'Funnel Drop-off',
      statValue: `${metrics.screeningToShortlistDropoffPct}%`,
    },
    {
      title: 'Driver (Why Is It Happening?)',
      icon: HelpCircle,
      accentColor: 'text-amber-400',
      borderColor: 'border-amber-500/30',
      bgColor: 'bg-slate-900/80',
      badge: 'Root Causes',
      summary: `Prolonged recruiter review turnaround (avg ${metrics.avgReviewLatencyDays} days) causes ${Math.round(100 - metrics.slowLatencyAcceptanceRatePct)}% candidate attrition, compounded by a ${Math.round(metrics.tier1HighScorerShortlistRatePct - metrics.tier3HighScorerShortlistRatePct)}% shortlist penalty against high-scoring Tier 2/3 candidates.`,
      statLabel: 'Latency Drag',
      statValue: `${metrics.avgReviewLatencyDays} Days`,
    },
    {
      title: 'Recommendation (What Should We Do?)',
      icon: CheckCircle2,
      accentColor: 'text-indigo-400',
      borderColor: 'border-indigo-500/30',
      bgColor: 'bg-slate-900/80',
      badge: 'Action Plan',
      summary: `Deploy algorithmic skill-matching screening, enforce a 72-hour recruiter review SLA, and introduce institution-blind verified skill badges to unlock high-performing non-Tier-1 talent.`,
      statLabel: 'Fast-Track SLA',
      statValue: '72 Hours',
    },
    {
      title: 'Expected Impact (What Will Improve?)',
      icon: TrendingUp,
      accentColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/30',
      bgColor: 'bg-slate-900/80',
      badge: 'ROI Projection',
      summary: `Lift overall placement conversion by +3.5 percentage points (+30% to +35% relative placement volume), cut time-to-hire by 55%, and unlock ₹3.2Cr+ in incremental CTC placement value.`,
      statLabel: 'Expected Lift',
      statValue: '+3.5% pts',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const IconComponent = card.icon;
        return (
          <div
            key={card.title}
            className={`rounded-xl border ${card.borderColor} ${card.bgColor} p-5 flex flex-col justify-between shadow-md transition-all hover:border-slate-700`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <IconComponent className={`w-4 h-4 ${card.accentColor}`} />
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                    {card.badge}
                  </span>
                </div>
                <span className="text-xs font-mono-tabular font-bold text-white px-2 py-0.5 rounded bg-slate-800">
                  {card.statValue}
                </span>
              </div>

              <h3 className="text-sm font-semibold text-slate-100 mb-2">
                {card.title}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                {card.summary}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span>Metric Focus:</span>
              <span className="font-mono text-slate-200">{card.statLabel}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
