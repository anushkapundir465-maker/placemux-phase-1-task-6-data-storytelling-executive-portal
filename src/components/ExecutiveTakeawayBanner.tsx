import React from 'react';
import { Target, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';

interface ExecutiveTakeawayBannerProps {
  takeawaySentence: string;
  placementRate: number;
  dropoffRate: number;
  latencyDays: number;
}

export const ExecutiveTakeawayBanner: React.FC<ExecutiveTakeawayBannerProps> = ({
  takeawaySentence,
  placementRate,
  dropoffRate,
  latencyDays,
}) => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-cyan-500/40 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 p-6 md:p-8 shadow-2xl">
      {/* Decorative accent highlight line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-400" />

      <div className="flex flex-col gap-5">
        {/* Badge & Label */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Phase 1 — Task 6: Executive Takeaway
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
            <span>Overall Conversion: <strong className="text-cyan-300 font-mono-tabular">{placementRate}%</strong></span>
            <span className="text-slate-600">•</span>
            <span>Funnel Drop-off: <strong className="text-rose-400 font-mono-tabular">{dropoffRate}%</strong></span>
            <span className="text-slate-600">•</span>
            <span>Avg Response: <strong className="text-amber-300 font-mono-tabular">{latencyDays}d</strong></span>
          </div>
        </div>

        {/* The Exact One-Sentence Business Takeaway */}
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
            <Target className="w-4 h-4 text-cyan-400" />
            Decision Takeaway
          </h2>
          <p className="text-lg md:text-xl font-display font-medium text-slate-100 leading-relaxed max-w-5xl">
            &ldquo;{takeawaySentence}&rdquo;
          </p>
        </div>

        {/* Story Framework Indicator */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-semibold text-slate-300">Executive Narrative Arc:</span>
          <span className="inline-flex items-center gap-1 text-slate-200 bg-slate-800/60 px-2 py-0.5 rounded text-[11px]">
            1. Problem <ArrowRight className="w-3 h-3 text-slate-500" />
          </span>
          <span className="inline-flex items-center gap-1 text-slate-200 bg-slate-800/60 px-2 py-0.5 rounded text-[11px]">
            2. Evidence <ArrowRight className="w-3 h-3 text-slate-500" />
          </span>
          <span className="inline-flex items-center gap-1 text-slate-200 bg-slate-800/60 px-2 py-0.5 rounded text-[11px]">
            3. Root Cause <ArrowRight className="w-3 h-3 text-slate-500" />
          </span>
          <span className="inline-flex items-center gap-1 text-slate-200 bg-slate-800/60 px-2 py-0.5 rounded text-[11px]">
            4. Business Impact <ArrowRight className="w-3 h-3 text-slate-500" />
          </span>
          <span className="inline-flex items-center gap-1 text-slate-200 bg-slate-800/60 px-2 py-0.5 rounded text-[11px]">
            5. Action Plan <ArrowRight className="w-3 h-3 text-slate-500" />
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-300 bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded text-[11px]">
            6. Expected ROI
          </span>
        </div>
      </div>
    </div>
  );
};
