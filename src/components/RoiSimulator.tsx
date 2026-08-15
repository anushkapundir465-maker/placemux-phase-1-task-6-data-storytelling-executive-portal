import React, { useState } from 'react';
import { StoryMetrics, simulateExpectedImpact } from '../analytics/storyEngine';
import { Calculator, TrendingUp, Users, Clock, DollarSign, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';

interface RoiSimulatorProps {
  metrics: StoryMetrics;
}

export const RoiSimulator: React.FC<RoiSimulatorProps> = ({ metrics }) => {
  const [liftPoints, setLiftPoints] = useState<number>(3.5);
  const result = simulateExpectedImpact(metrics, liftPoints);

  const presets = [
    { label: 'Conservative (+2.0% pts)', value: 2.0 },
    { label: 'Target / Baseline (+3.5% pts)', value: 3.5 },
    { label: 'Aggressive (+5.0% pts)', value: 5.0 },
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 md:p-8 shadow-xl backdrop-blur-md">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              Section 6 — Expected Business Impact & ROI Model
            </span>
          </div>
          <h2 className="text-xl font-display font-bold text-white tracking-tight">
            Marketplace Optimization & Target Placement Simulation
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            Model the measurable return on reducing recruiter screening latency to 72 hours and enabling blind skill-matching.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-2">
          {presets.map((p) => (
            <button
              key={p.value}
              onClick={() => setLiftPoints(p.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                liftPoints === p.value
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                  : 'border border-slate-800 bg-slate-950 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simulator Controls & Metric Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Interactive Slider */}
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-semibold text-slate-300">
                Target Conversion Improvement
              </label>
              <span className="text-sm font-bold font-mono-tabular text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded">
                +{liftPoints.toFixed(1)}% pts
              </span>
            </div>

            <input
              type="range"
              min="0.5"
              max="8.0"
              step="0.5"
              value={liftPoints}
              onChange={(e) => setLiftPoints(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />

            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-2">
              <span>+0.5% (Minimal)</span>
              <span>+3.5% (Target)</span>
              <span>+8.0% (Stretch)</span>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800/80 text-xs text-slate-400 space-y-2">
              <div className="flex justify-between">
                <span>Current Baseline Conversion:</span>
                <strong className="text-slate-200 font-mono-tabular">{result.currentPlacementRatePct}%</strong>
              </div>
              <div className="flex justify-between">
                <span>Modeled Target Conversion:</span>
                <strong className="text-emerald-300 font-mono-tabular">{result.targetPlacementRatePct}%</strong>
              </div>
              <div className="flex justify-between">
                <span>Candidate Pool Size:</span>
                <strong className="text-slate-200 font-mono-tabular">{metrics.totalApplications.toLocaleString()}</strong>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-4 text-xs text-emerald-300/90 leading-relaxed">
            <span className="font-bold text-white block mb-1">Analytical Modeling Note:</span>
            Impact calculations are strictly derived from verified application volume ({metrics.totalApplications} records) and historical offer values. Financial metrics represent cumulative placed candidate CTC throughput.
          </div>
        </div>

        {/* Right Columns: Projected Impact Metrics */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Card 1: Incremental Placements */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase text-slate-400">Total Placements</span>
                <Users className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold text-white font-mono-tabular">
                  {result.projectedPlacements}
                </span>
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  (+{result.incrementalPlacements} hires)
                </span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
              <span>Baseline: {result.currentPlacements} placed</span>
              <span className="text-emerald-400 font-mono font-medium">+{result.liftPercentage}% lift</span>
            </div>
          </div>

          {/* Card 2: Recruiter Hours Saved */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase text-slate-400">Screening Efficiency</span>
                <Clock className="w-4 h-4 text-amber-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold text-white font-mono-tabular">
                  {result.estimatedRecruiterHoursSaved.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400">recruiter hrs</span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
              <span>Fast-Track SLA Target</span>
              <span className="text-amber-300 font-mono font-medium">&le; 72 Hours</span>
            </div>
          </div>

          {/* Card 3: Economic Throughput */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase text-slate-400">Placed CTC Unlocked</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold text-emerald-300 font-mono-tabular">
                  ₹{result.projectedEconomicThroughputLpa.toLocaleString()}
                </span>
                <span className="text-xs font-mono text-emerald-400">Lakhs (INR)</span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
              <span>Avg Salary: ₹{metrics.avgOfferedCtcLpa} LPA</span>
              <span className="text-emerald-400 font-mono font-medium">New Annual CTC</span>
            </div>
          </div>

          {/* Card 4: Marketplace Conversion Shift */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase text-slate-400">Placement Yield Shift</span>
                <TrendingUp className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold text-white font-mono-tabular">
                  {result.currentPlacementRatePct}% <ArrowRight className="inline w-5 h-5 text-slate-500" /> {result.targetPlacementRatePct}%
                </span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
              <span>Conversion Delta</span>
              <span className="text-cyan-400 font-mono font-medium">+{result.conversionImprovementPercentagePoints}% pts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
