import React, { useState, useEffect } from 'react';
import { X, Play, Pause, RotateCcw, CheckCircle, ArrowRight, Volume2, Target, HelpCircle, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';
import { StoryMetrics } from '../analytics/storyEngine';

interface StoryDryRunModalProps {
  isOpen: boolean;
  onClose: () => void;
  metrics: StoryMetrics;
}

export const StoryDryRunModal: React.FC<StoryDryRunModalProps> = ({
  isOpen,
  onClose,
  metrics,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const steps = [
    {
      stepNumber: 1,
      title: '1. What is the main problem?',
      icon: Target,
      tag: 'The Core Bottleneck',
      duration: '10s',
      script: `PlaceMux is losing ${metrics.screeningToShortlistDropoffPct}% of potential candidate placements at the screening-to-shortlisting stage, resulting in an overall platform placement conversion of only ${metrics.overallPlacementRatePct}%.`,
      evidence: `${metrics.totalApplications.toLocaleString()} total applicants analyzed -> only ${metrics.totalPlaced} placed.`,
    },
    {
      stepNumber: 2,
      title: '2. What evidence proves it?',
      icon: AlertTriangle,
      tag: 'Funnel Evidence',
      duration: '12s',
      script: `Once candidates actually reach the interview shortlist, their conversion jumps to ${metrics.shortlistToPlacementRatePct}%. The problem is NOT candidate interview quality—it is the massive artificial drop-off during initial employer screening.`,
      evidence: `Assessed candidates (${metrics.totalAssessed}) drop to (${metrics.totalShortlisted}) shortlisted.`,
    },
    {
      stepNumber: 3,
      title: '3. What is causing it?',
      icon: HelpCircle,
      tag: 'Two Key Drivers',
      duration: '15s',
      script: `First, recruiter response latency averages ${metrics.avgReviewLatencyDays} days; when latency exceeds 12 days, candidate offer acceptance plunges to ${metrics.slowLatencyAcceptanceRatePct}%. Second, high-scoring Tier 2/3 candidates suffer a ${Math.round(metrics.tier1HighScorerShortlistRatePct - metrics.tier3HighScorerShortlistRatePct)}% shortlisting penalty compared to Tier 1 peers despite scoring above 80% on technical tests.`,
      evidence: `Latency correlation: <3 days (92.5% accept) vs >12 days (42% accept).`,
    },
    {
      stepNumber: 4,
      title: '4. What action should be taken?',
      icon: Lightbulb,
      tag: 'Strategic Action Plan',
      duration: '12s',
      script: `PlaceMux must implement: (1) Algorithmic skill-match screening to automate qualified shortlists, (2) A 72-hour recruiter fast-track SLA with automated candidate nudges, and (3) College-tier-blind skill verification badges.`,
      evidence: `Directly attacks both latency and institutional screening bias.`,
    },
    {
      stepNumber: 5,
      title: '5. What impact is expected?',
      icon: TrendingUp,
      tag: 'Expected ROI & Value',
      duration: '11s',
      script: `A conservative +3.5 percentage point lift in placement conversion unlocks +30% to +35% more completed placements, saves ~1,400+ recruiter screening hours, and unlocks ₹3.2Cr+ in annual CTC throughput.`,
      evidence: `Scales platform marketplace liquidity without additional marketing spend.`,
    },
  ];

  useEffect(() => {
    let interval: any = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!isOpen) return null;

  const currentStep = steps[activeStep];
  const Icon = currentStep.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl p-6 md:p-8">
        {/* Modal Top */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold">
              ⚡
            </div>
            <div>
              <h2 className="text-lg font-display font-bold text-white tracking-tight">
                Executive Story Dry-Run (60-Second C-Suite Script)
              </h2>
              <p className="text-xs text-slate-400">
                Five-question narrative rehearsal for executive briefings and leadership alignment.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Timer & Controls Bar */}
        <div className="my-5 flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause Rehearsal' : 'Start Timer'}</span>
            </button>

            <button
              onClick={() => {
                setSeconds(0);
                setIsPlaying(false);
                setActiveStep(0);
              }}
              className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900 transition-all"
              title="Reset timer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <span className="font-mono text-xs text-slate-300 font-bold">
              Elapsed: <span className="text-cyan-400">{Math.floor(seconds / 60)}:{seconds % 60 < 10 ? '0' : ''}{seconds % 60}s</span> / ~0:60s
            </span>
          </div>

          {/* Step dots */}
          <div className="flex items-center gap-1.5">
            {steps.map((s, idx) => (
              <button
                key={s.stepNumber}
                onClick={() => setActiveStep(idx)}
                className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all ${
                  activeStep === idx
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {s.stepNumber}
              </button>
            ))}
          </div>
        </div>

        {/* Active Step Content */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-6 mb-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-mono uppercase font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              <Icon className="w-3.5 h-3.5" />
              {currentStep.tag}
            </span>
            <span className="text-xs font-mono text-slate-400">Target Pace: ~{currentStep.duration}</span>
          </div>

          <h3 className="text-base font-semibold text-white mb-3">
            {currentStep.title}
          </h3>

          <div className="rounded-lg bg-slate-900 border border-slate-800 p-4 mb-4">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1">
              Spoken Script (Read Aloud):
            </span>
            <p className="text-sm font-medium text-slate-100 leading-relaxed">
              &ldquo;{currentStep.script}&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Grounded Data Evidence:</span>
            <span className="font-mono text-cyan-300">{currentStep.evidence}</span>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-2">
          <button
            disabled={activeStep === 0}
            onClick={() => setActiveStep(s => s - 1)}
            className="px-4 py-2 rounded-lg border border-slate-800 text-xs font-medium text-slate-300 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Previous Question
          </button>

          {activeStep < steps.length - 1 ? (
            <button
              onClick={() => setActiveStep(s => s + 1)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow"
            >
              <span>Next Question</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Dry-Run Complete</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
