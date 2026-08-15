import React from 'react';
import { Presentation, ShieldCheck, Download, Sparkles } from 'lucide-react';
import { DataQualityReport } from '../data/validator';

interface ExecutiveHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenDryRun: () => void;
  onOpenDataQuality: () => void;
  dataQualityReport: DataQualityReport;
}

export const ExecutiveHeader: React.FC<ExecutiveHeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenDryRun,
  onOpenDataQuality,
  dataQualityReport,
}) => {
  const navItems = [
    { id: 'story', label: 'Executive Story' },
    { id: 'evidence', label: 'Evidence & Funnel' },
    { id: 'drivers', label: 'Root Causes' },
    { id: 'recommendations', label: 'Strategic Plan' },
    { id: 'roi', label: 'ROI Simulator' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Title (Single line text element) */}
        <div className="shrink-0 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-base shadow-sm">
            P
          </div>
          <span className="font-display font-bold text-lg text-white tracking-tight whitespace-nowrap">
            PlaceMux <span className="text-cyan-400 font-normal">| Data Storytelling</span>
          </span>
        </div>

        {/* Zone 2: Navigation Links (4-5 single-line items) */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1 rounded-lg border border-slate-800">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Actions (1-2 single-line controls) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenDataQuality}
            title="Inspect dataset health and validation status"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-medium transition-all whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Data Health:</span>
            <span className="font-mono text-emerald-400 font-bold">{dataQualityReport.overallHealthScore}%</span>
          </button>

          <button
            onClick={onOpenDryRun}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs transition-all shadow-sm whitespace-nowrap shrink-0"
          >
            <Presentation className="w-3.5 h-3.5" />
            <span>Story Dry-Run</span>
          </button>
        </div>
      </div>
    </header>
  );
};
