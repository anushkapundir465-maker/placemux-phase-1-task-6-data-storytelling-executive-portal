import React, { useState, useMemo } from 'react';
import { PLACEMUX_DATASET } from './data/placemuxDataset';
import { validatePlaceMuxData } from './data/validator';
import {
  FilterState,
  filterDataset,
  calculateStoryMetrics,
} from './analytics/storyEngine';
import { ExecutiveHeader } from './components/ExecutiveHeader';
import { ExecutiveTakeawayBanner } from './components/ExecutiveTakeawayBanner';
import { ExecutiveSummaryGrid } from './components/ExecutiveSummaryGrid';
import { StoryFilters } from './components/StoryFilters';
import { FunnelConversionChart } from './components/charts/FunnelConversionChart';
import { LatencyImpactChart } from './components/charts/LatencyImpactChart';
import { TierSkillDisparityChart } from './components/charts/TierSkillDisparityChart';
import { DomainYieldMatrixChart } from './components/charts/DomainYieldMatrixChart';
import { StrategicRecommendations } from './components/StrategicRecommendations';
import { RoiSimulator } from './components/RoiSimulator';
import { StoryDryRunModal } from './components/StoryDryRunModal';
import { DataQualityDrawer } from './components/DataQualityDrawer';
import {
  TrendingUp,
  AlertCircle,
  HelpCircle,
  Search,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  ShieldCheck,
  Zap,
  Briefcase,
  Layers,
  FileSpreadsheet,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('story');
  const [isDryRunOpen, setIsDryRunOpen] = useState<boolean>(false);
  const [isDataQualityOpen, setIsDataQualityOpen] = useState<boolean>(false);

  const [filters, setFilters] = useState<FilterState>({
    domain: 'all',
    collegeTier: 'all',
    companyTier: 'all',
    experienceLevel: 'all',
    dateRange: 'all',
  });

  // Automated Data Validation
  const dataQualityReport = useMemo(() => {
    return validatePlaceMuxData(PLACEMUX_DATASET);
  }, []);

  // Filtered dataset & dynamic metrics calculation
  const filteredData = useMemo(() => {
    return filterDataset(PLACEMUX_DATASET, filters);
  }, [filters]);

  const metrics = useMemo(() => {
    return calculateStoryMetrics(filteredData);
  }, [filteredData]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Bar Header */}
      <ExecutiveHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDryRun={() => setIsDryRunOpen(true)}
        onOpenDataQuality={() => setIsDataQualityOpen(true)}
        dataQualityReport={dataQualityReport}
      />

      {/* Main Storytelling Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Title Header Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-slate-800/80">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2.5 py-0.5 rounded">
                PlaceMux Marketplace Intelligence
              </span>
              <span className="text-xs font-mono text-slate-400">
                Phase 1 — Task 6
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">
              The Art of Data Storytelling
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              A decisive, action-oriented executive briefing translating candidate recruitment analytics into an ROI-driven placement expansion strategy.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDryRunOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
            >
              <span>60s Pitch Rehearsal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Section 1: Executive Takeaway (Prominent Top Banner) */}
        <section id="takeaway">
          <ExecutiveTakeawayBanner
            takeawaySentence={metrics.executiveTakeaway}
            placementRate={metrics.overallPlacementRatePct}
            dropoffRate={metrics.screeningToShortlistDropoffPct}
            latencyDays={metrics.avgReviewLatencyDays}
          />
        </section>

        {/* Executive Summary Grid (Finding, Driver, Recommendation, Expected Impact) */}
        <section id="summary">
          <ExecutiveSummaryGrid metrics={metrics} />
        </section>

        {/* Narrative Filter Controls */}
        <StoryFilters
          filters={filters}
          setFilters={setFilters}
          totalActiveCount={filteredData.length}
          totalTotalCount={PLACEMUX_DATASET.length}
        />

        {/* Section 2: What Is Happening? (Funnel Evidence) */}
        <section id="evidence" className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-400"></span>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
              Section 2 — What Is Happening?
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <FunnelConversionChart
              stages={metrics.funnelStages}
              annotation={metrics.funnelAnnotation}
              totalApplications={metrics.totalApplications}
            />
          </div>
        </section>

        {/* Section 3: Why Is It Happening? (Root Cause & Latency/Tier Drivers) */}
        <section id="drivers" className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400"></span>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-400">
              Section 3 — Why Is It Happening? (Root Causes)
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <LatencyImpactChart
              buckets={metrics.latencyBuckets}
              annotation={metrics.latencyAnnotation}
              avgLatencyDays={metrics.avgReviewLatencyDays}
            />
            <TierSkillDisparityChart
              tierData={metrics.tierDisparity}
              annotation={metrics.tierAnnotation}
            />
          </div>
        </section>

        {/* Section 4: Business Impact (Domain Matrix & Compensation Economics) */}
        <section id="impact" className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
              Section 4 — Business & Domain Impact
            </span>
          </div>
          <DomainYieldMatrixChart
            domains={metrics.domainYields}
            annotation={metrics.domainAnnotation}
          />
        </section>

        {/* Section 5: Strategic Recommendations */}
        <section id="recommendations">
          <StrategicRecommendations
            metrics={metrics}
            onNavigateToSimulator={() => {
              const el = document.getElementById('roi-simulator');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </section>

        {/* Section 6: Expected Impact & ROI Simulator */}
        <section id="roi-simulator">
          <RoiSimulator metrics={metrics} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-300">PlaceMux Analytics Core</span> • Phase 1 Task 6: The Art of Data Storytelling
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDataQualityOpen(true)}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Data Audit & Quality Report ({dataQualityReport.overallHealthScore}%)
            </button>
            <span>•</span>
            <button
              onClick={() => setIsDryRunOpen(true)}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              60s Story Dry-Run
            </button>
          </div>
        </div>
      </footer>

      {/* Story Dry-Run Pitch Modal */}
      <StoryDryRunModal
        isOpen={isDryRunOpen}
        onClose={() => setIsDryRunOpen(false)}
        metrics={metrics}
      />

      {/* Data Quality & Audit Modal */}
      <DataQualityDrawer
        isOpen={isDataQualityOpen}
        onClose={() => setIsDataQualityOpen(false)}
        report={dataQualityReport}
        rawDataset={PLACEMUX_DATASET}
      />
    </div>
  );
}
