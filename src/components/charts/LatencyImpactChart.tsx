import React from 'react';
import { LatencyBucketMetric } from '../../analytics/storyEngine';
import { Clock, TrendingDown, CheckCircle2, ShieldAlert } from 'lucide-react';

interface LatencyImpactChartProps {
  buckets: LatencyBucketMetric[];
  annotation: string;
  avgLatencyDays: number;
}

export const LatencyImpactChart: React.FC<LatencyImpactChartProps> = ({
  buckets,
  annotation,
  avgLatencyDays,
}) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-6 flex flex-col justify-between shadow-lg backdrop-blur-sm">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400"></span>
            <h3 className="text-base font-semibold text-white tracking-tight">
              Recruiter Review Latency vs. Placement Acceptance
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <Clock className="w-3 h-3" />
            Avg Latency: {avgLatencyDays} days
          </span>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Impact of employer response turnaround time on candidate offer acceptance and retention.
        </p>
      </div>

      {/* Latency Cards / Bars */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {buckets.map((b, idx) => {
          const isOptimal = idx === 0;
          const isCritical = b.rejectionRisk === 'Critical' || b.rejectionRisk === 'Severe';

          return (
            <div
              key={b.bucket}
              className={`rounded-lg p-3.5 border transition-all flex flex-col justify-between ${
                isOptimal
                  ? 'border-emerald-500/40 bg-emerald-950/20'
                  : isCritical
                  ? 'border-rose-500/30 bg-rose-950/20'
                  : 'border-slate-800 bg-slate-950/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-semibold text-slate-300 truncate">
                    {b.rangeDays}
                  </span>
                  <span
                    className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded font-semibold ${
                      b.rejectionRisk === 'Low'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : b.rejectionRisk === 'Moderate'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {b.rejectionRisk}
                  </span>
                </div>
                <div className="text-2xl font-bold font-mono-tabular text-white tracking-tight my-1">
                  {b.acceptanceRatePct}%
                </div>
                <span className="text-[11px] text-slate-400 block mb-2">
                  Acceptance Yield
                </span>
              </div>

              {/* Progress visual */}
              <div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full ${
                      isOptimal ? 'bg-emerald-400' : isCritical ? 'bg-rose-400' : 'bg-amber-400'
                    }`}
                    style={{ width: `${b.acceptanceRatePct}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 font-mono block">
                  {b.totalPlaced} / {b.totalOffered} placed
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Key Message Annotation */}
      <div className="rounded-lg bg-amber-950/40 border border-amber-500/30 p-3.5 flex items-start gap-2.5 text-xs text-amber-200">
        <TrendingDown className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white tracking-wide uppercase text-[10px] block mb-0.5">
            Key Story Message
          </span>
          <p className="leading-relaxed text-amber-100/90 font-medium">
            {annotation}
          </p>
        </div>
      </div>
    </div>
  );
};
