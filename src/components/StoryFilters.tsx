import React from 'react';
import { FilterState } from '../analytics/storyEngine';
import { Filter, RotateCcw, ChevronDown } from 'lucide-react';

interface StoryFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  totalActiveCount: number;
  totalTotalCount: number;
}

export const StoryFilters: React.FC<StoryFiltersProps> = ({
  filters,
  setFilters,
  totalActiveCount,
  totalTotalCount,
}) => {
  const isFiltered =
    filters.domain !== 'all' ||
    filters.collegeTier !== 'all' ||
    filters.companyTier !== 'all' ||
    filters.experienceLevel !== 'all' ||
    filters.dateRange !== 'all';

  const handleReset = () => {
    setFilters({
      domain: 'all',
      collegeTier: 'all',
      companyTier: 'all',
      experienceLevel: 'all',
      dateRange: 'all',
    });
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
            Story Segment Filters
          </span>
          <span className="text-xs text-slate-400 font-mono">
            ({totalActiveCount.toLocaleString()} / {totalTotalCount.toLocaleString()} applicants analyzed)
          </span>
        </div>

        {isFiltered && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-medium cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Full Story View</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {/* Domain Filter */}
        <div>
          <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
            Job Domain
          </label>
          <select
            value={filters.domain}
            onChange={(e) => setFilters(prev => ({ ...prev, domain: e.target.value }))}
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="all">All Domains (6)</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="Data Science & AI">Data Science & AI</option>
            <option value="Cloud & DevOps">Cloud & DevOps</option>
            <option value="Product & Analytics">Product & Analytics</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="QA & Automation">QA & Automation</option>
          </select>
        </div>

        {/* College Tier Filter */}
        <div>
          <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
            College Tier
          </label>
          <select
            value={filters.collegeTier}
            onChange={(e) => setFilters(prev => ({ ...prev, collegeTier: e.target.value }))}
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="all">All College Tiers</option>
            <option value="Tier 1">Tier 1 (IIT/BITS/IIIT)</option>
            <option value="Tier 2">Tier 2 (VIT/Manipal/NIT)</option>
            <option value="Tier 3">Tier 3 (Affiliated / State)</option>
          </select>
        </div>

        {/* Company Segment Filter */}
        <div>
          <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
            Employer Segment
          </label>
          <select
            value={filters.companyTier}
            onChange={(e) => setFilters(prev => ({ ...prev, companyTier: e.target.value }))}
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="all">All Company Tiers</option>
            <option value="Big Tech / Product">Big Tech / Product</option>
            <option value="High-Growth Startup">High-Growth Startup</option>
            <option value="Enterprise / BFSI">Enterprise / BFSI</option>
            <option value="IT Services">IT Services</option>
          </select>
        </div>

        {/* Experience Level Filter */}
        <div>
          <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
            Experience Level
          </label>
          <select
            value={filters.experienceLevel}
            onChange={(e) => setFilters(prev => ({ ...prev, experienceLevel: e.target.value }))}
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="all">All Experience Levels</option>
            <option value="Freshers (0-1 yr)">Freshers (0-1 yr)</option>
            <option value="Associate (1-3 yrs)">Associate (1-3 yrs)</option>
            <option value="Mid-Level (3-5 yrs)">Mid-Level (3-5 yrs)</option>
          </select>
        </div>

        {/* Date Period Filter */}
        <div>
          <label className="block text-[10px] font-mono uppercase text-slate-400 mb-1">
            Timeframe
          </label>
          <select
            value={filters.dateRange}
            onChange={(e) => setFilters(prev => ({ ...prev, dateRange: e.target.value as FilterState['dateRange'] }))}
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="all">All Time (YTD)</option>
            <option value="q1">Q1 (Jan - Mar)</option>
            <option value="q2">Q2 (Apr - Jun)</option>
            <option value="q3">Q3 (Jul - Aug)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
