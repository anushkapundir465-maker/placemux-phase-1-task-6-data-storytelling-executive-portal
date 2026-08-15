import React, { useState } from 'react';
import { FunnelStageMetric } from '../../analytics/storyEngine';
import { ArrowDownRight, AlertTriangle, CheckCircle2, Users, ChevronRight } from 'lucide-react';

interface FunnelConversionChartProps {
  stages: FunnelStageMetric[];
  annotation: string;
  totalApplications: number;
}

export const FunnelConversionChart: React.FC<FunnelConversionChartProps> = ({
  stages,
  annotation,
  totalApplications,
}) => {
  const [activeStage, setActiveStage] = useState<number | null>(3); // Default to Shortlisting stage
  const maxCount = stages[0]?.count || 1;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-6 flex flex-col justify-between shadow-lg backdrop-blur-sm">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-400"></span>
            <h3 className="text-base font-semibold text-white tracking-tight">
              Marketplace Placement Funnel & Stage Drop-off
            </h3>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
            Friction Point: Stage 3 → 4
          </span>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Sequential candidate progression across 5 core PlaceMux recruitment milestones.
        </p>
      </div>

      {/* Visual Funnel */}
      <div className="space-y-3.5 mb-6">
        {stages.map((stage, idx) => {
          const widthPct = Math.max(12, (stage.count / maxCount) * 100);
          const isBottleneck = stage.stage.includes('Shortlisted') || stage.stage.includes('Assessed');
          const isSelected = activeStage === idx;

          return (
            <div
              key={stage.stage}
              onClick={() => setActiveStage(isSelected ? null : idx)}
              className={`group cursor-pointer rounded-lg p-3 transition-all border ${
                isSelected
                  ? 'border-cyan-500/60 bg-slate-800/80 shadow-md'
                  : 'border-slate-800/60 bg-slate-950/40 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              {/* Row Top */}
              <div className="flex items-center justify-between text-xs mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-200">{stage.stage}</span>
                  {idx > 0 && (
                    <span className={`text-[11px] font-mono-tabular px-1.5 py-0.5 rounded ${
                      stage.dropOffPct > 50
                        ? 'bg-rose-500/20 text-rose-300 font-medium'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      -{stage.dropOffPct}% drop
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular font-bold text-slate-100 text-sm">
                    {stage.count.toLocaleString()}
                  </span>
                  <span className="font-mono-tabular text-slate-400 text-xs w-14 text-right">
                    ({stage.pctOfTotal}%)
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative h-2.5 w-full rounded-full bg-slate-800/80 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    idx === 0
                      ? 'bg-slate-400'
                      : idx === 1
                      ? 'bg-sky-400'
                      : idx === 2
                      ? 'bg-amber-400'
                      : idx === 3
                      ? 'bg-rose-400'
                      : 'bg-emerald-400'
                  }`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>

              {/* Detail snippet when active */}
              {isSelected && idx > 0 && (
                <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <ArrowDownRight className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span>Drop-off volume: <strong className="text-white font-mono-tabular">{stage.dropOffCount} candidates</strong></span>
                  </span>
                  <span className="text-slate-400">
                    Step conversion: <strong className="text-cyan-300 font-mono-tabular">{stage.conversionFromPrev}%</strong>
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Dynamic Key Message Annotation */}
      <div className="rounded-lg bg-cyan-950/40 border border-cyan-500/30 p-3.5 flex items-start gap-2.5 text-xs text-cyan-200">
        <AlertTriangle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white tracking-wide uppercase text-[10px] block mb-0.5">
            Key Story Message
          </span>
          <p className="leading-relaxed text-cyan-100/90 font-medium">
            {annotation}
          </p>
        </div>
      </div>
    </div>
  );
};
