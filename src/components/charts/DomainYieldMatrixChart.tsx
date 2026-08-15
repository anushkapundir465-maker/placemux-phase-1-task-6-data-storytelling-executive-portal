import React from 'react';
import { DomainYieldMetric } from '../../analytics/storyEngine';
import { Briefcase, ArrowUpRight, Award, Zap } from 'lucide-react';

interface DomainYieldMatrixChartProps {
  domains: DomainYieldMetric[];
  annotation: string;
}

export const DomainYieldMatrixChart: React.FC<DomainYieldMatrixChartProps> = ({
  domains,
  annotation,
}) => {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-6 flex flex-col justify-between shadow-lg backdrop-blur-sm">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            <h3 className="text-base font-semibold text-white tracking-tight">
              Domain-Level Conversion & CTC Yield Matrix
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            <Zap className="w-3 h-3" /> High-Value Segments
          </span>
        </div>
        <p className="text-xs text-slate-400 mb-6">
          Comparing candidate volume, shortlisting rate, final placement conversion, and average offered CTC.
        </p>
      </div>

      {/* Grid of Domain Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {domains.map((dom) => {
          const isTopYield = dom.domain.includes('Cloud') || dom.domain.includes('Data Science');

          return (
            <div
              key={dom.domain}
              className={`rounded-lg p-3.5 border transition-all ${
                isTopYield
                  ? 'border-emerald-500/40 bg-emerald-950/20'
                  : 'border-slate-800 bg-slate-950/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-200 truncate">{dom.domain}</span>
                <span className="text-[11px] font-mono text-slate-400">{dom.applicants} apps</span>
              </div>

              <div className="grid grid-cols-2 gap-2 my-2 pt-2 border-t border-slate-800/80 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Conversion</span>
                  <span className="text-sm font-bold font-mono-tabular text-cyan-300">
                    {dom.placementConversionPct}%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">Avg CTC</span>
                  <span className="text-sm font-bold font-mono-tabular text-emerald-300">
                    ₹{dom.avgOfferedCtcLpa} LPA
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span>Shortlist Yield:</span>
                <span className="font-mono text-slate-300">{dom.shortlistRatePct}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Key Message Annotation */}
      <div className="rounded-lg bg-emerald-950/40 border border-emerald-500/30 p-3.5 flex items-start gap-2.5 text-xs text-emerald-200">
        <ArrowUpRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-white tracking-wide uppercase text-[10px] block mb-0.5">
            Key Story Message
          </span>
          <p className="leading-relaxed text-emerald-100/90 font-medium">
            {annotation}
          </p>
        </div>
      </div>
    </div>
  );
};
