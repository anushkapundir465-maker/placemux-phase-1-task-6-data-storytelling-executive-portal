import React, { useState } from 'react';
import { DataQualityReport } from '../data/validator';
import { CandidateApplication, exportDatasetToCsv } from '../data/placemuxDataset';
import { X, ShieldCheck, Download, AlertTriangle, CheckCircle, Database, FileText } from 'lucide-react';

interface DataQualityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  report: DataQualityReport;
  rawDataset: CandidateApplication[];
}

export const DataQualityDrawer: React.FC<DataQualityDrawerProps> = ({
  isOpen,
  onClose,
  report,
  rawDataset,
}) => {
  const [activeTab, setActiveTab] = useState<'health' | 'raw'>('health');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const handleDownloadCsv = () => {
    const csvContent = exportDatasetToCsv(rawDataset);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `placemux_task6_validated_dataset_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredRaw = rawDataset.filter(d => 
    d.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-5xl h-[85vh] rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-display font-bold text-white tracking-tight">
                  PlaceMux Data Quality & Audit Inspector
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {report.overallHealthScore}% Health
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Automated validation across {report.totalRecords.toLocaleString()} application records • Validated: {report.validatedAt}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadCsv}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="px-6 py-3 border-b border-slate-800 bg-slate-950/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('health')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                activeTab === 'health'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Health Check Summary
            </button>
            <button
              onClick={() => setActiveTab('raw')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                activeTab === 'raw'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Raw Dataset Viewer ({rawDataset.length})
            </button>
          </div>

          {activeTab === 'raw' && (
            <input
              type="text"
              placeholder="Search candidate, role, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-1 rounded-lg border border-slate-800 bg-slate-900 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 w-64"
            />
          )}
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'health' ? (
            <div className="space-y-6">
              {/* 4 Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                  <span className="text-[11px] font-mono uppercase text-slate-400">Completeness</span>
                  <div className="text-2xl font-bold font-mono text-emerald-400 my-1">
                    {report.completenessScore}%
                  </div>
                  <span className="text-[10px] text-slate-400">0 critical null values</span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                  <span className="text-[11px] font-mono uppercase text-slate-400">Validity</span>
                  <div className="text-2xl font-bold font-mono text-emerald-400 my-1">
                    {report.validityScore}%
                  </div>
                  <span className="text-[10px] text-slate-400">Scores & dates in range</span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                  <span className="text-[11px] font-mono uppercase text-slate-400">Uniqueness</span>
                  <div className="text-2xl font-bold font-mono text-emerald-400 my-1">
                    {report.uniquenessScore}%
                  </div>
                  <span className="text-[10px] text-slate-400">0 duplicate application IDs</span>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                  <span className="text-[11px] font-mono uppercase text-slate-400">Consistency</span>
                  <div className="text-2xl font-bold font-mono text-emerald-400 my-1">
                    {report.consistencyScore}%
                  </div>
                  <span className="text-[10px] text-slate-400">Schema categories 100% aligned</span>
                </div>
              </div>

              {/* Validation Checklist Items */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
                <h4 className="text-xs font-mono uppercase font-semibold text-slate-300 mb-3">
                  Verification Rules Applied:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Schema verification: All 18 required candidate fields present.</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Assessment scores bounded to valid [0, 100] distribution.</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>GPA normalized to standard 10.0 scale.</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Review latency constrained to positive integers (1 to 24 days).</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>College tiers & domains mapped strictly to official PlaceMux taxonomy.</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Funnel progression sequence validated across 7 states.</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-800 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 font-mono uppercase text-[10px] border-b border-slate-800">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Candidate</th>
                    <th className="p-3">Domain</th>
                    <th className="p-3">College Tier</th>
                    <th className="p-3">Test Score</th>
                    <th className="p-3">Latency</th>
                    <th className="p-3">Stage</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">CTC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {filteredRaw.slice(0, 50).map((row) => (
                    <tr key={row.id} className="hover:bg-slate-800/40">
                      <td className="p-3 font-mono text-cyan-400">{row.id}</td>
                      <td className="p-3 font-medium text-white">{row.candidateName}</td>
                      <td className="p-3">{row.domain}</td>
                      <td className="p-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                          row.collegeTier === 'Tier 1' ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300'
                        }`}>
                          {row.collegeTier}
                        </span>
                      </td>
                      <td className="p-3 font-mono font-bold">{row.assessmentScore}/100</td>
                      <td className="p-3 font-mono">{row.recruiterReviewLatencyDays}d</td>
                      <td className="p-3">{row.stageReached}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          row.finalStatus === 'Placed'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : row.finalStatus === 'Offer Declined'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-slate-800 text-slate-400'
                        }`}>
                          {row.finalStatus}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-emerald-400">
                        {row.offeredCtcLpa ? `₹${row.offeredCtcLpa}L` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-3 text-center text-xs text-slate-500 bg-slate-950 border-t border-slate-800">
                Showing first 50 records of {filteredRaw.length} total rows. Export CSV for entire dataset.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
