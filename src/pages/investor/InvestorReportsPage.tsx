import React, { useState } from 'react';
import {
  FolderArchive,
  Download,
  FileSpreadsheet,
  Calendar,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Printer,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

export const InvestorReportsPage: React.FC = () => {
  const generatedReports = [
    {
      id: 'REP-Q3-2026',
      title: 'Portfolio Performance & Financial Health Summary (Q3 2026)',
      period: 'Period: July 1 - Sept 30, 2026',
      fileSize: '3.4 MB',
      type: 'PDF + Data Tables',
      status: 'Published',
      date: 'Oct 15, 2026',
    },
    {
      id: 'REP-VAL-2026',
      title: 'Company Valuation & Multiple Benchmarking Overview',
      period: 'As of Sept 30, 2026',
      fileSize: '1.8 MB',
      type: 'Excel (.XLSX)',
      status: 'Updated',
      date: 'Oct 22, 2026',
    },
    {
      id: 'REP-DIL-APEX',
      title: 'Apex Technologies Series A Financial & Due Diligence Package',
      period: 'Contributing Bank Statements & Cap Table Summary',
      fileSize: '8.4 MB',
      type: 'PDF Document Bundle',
      status: 'Reconciled',
      date: 'Nov 20, 2026',
    },
    {
      id: 'REP-ANN-2025',
      title: 'Portfolio Historical Financials Summary (2025)',
      period: 'Fiscal Year 2025',
      fileSize: '5.2 MB',
      type: 'PDF Package',
      status: 'Archived',
      date: 'March 14, 2026',
    },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Investor Reports & Diligence Packages</h1>
            <Badge variant="brand" size="sm">
              Portfolio Reporting
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Access quarterly performance summaries, company due diligence packages, and financial traceability schedules.
          </p>
        </div>

        <button
          onClick={() => alert('Generating custom Portfolio Summary Package...')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
        >
          <FolderArchive className="w-4 h-4" />
          <span>Generate Portfolio Summary</span>
        </button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {generatedReports.map((report) => (
          <div
            key={report.id}
            className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono text-slate-500 font-bold">{report.id}</span>
                <Badge variant="success" size="sm" dot>
                  {report.status}
                </Badge>
              </div>
              <h3 className="text-sm font-bold text-white">{report.title}</h3>
              <p className="text-xs text-slate-400 mt-1">{report.period}</p>
              <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-500">
                <span>Format: {report.type}</span>
                <span>•</span>
                <span>Size: {report.fileSize}</span>
                <span>•</span>
                <span>Published: {report.date}</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-sans flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Source Verified
              </span>
              <button
                onClick={() => alert(`Downloading ${report.title}`)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Report</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Methodology Note */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Financial Reporting Transparency</h3>
            <p className="text-xs text-slate-400">Underlying methodology for reported metrics and source records</p>
          </div>
          <button className="text-xs text-blue-400 font-semibold hover:underline flex items-center gap-1">
            <Download className="w-3.5 h-3.5" /> Export All Summary Tables (.XLSX)
          </button>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 leading-relaxed">
          All financial reports in Investor-Ready are compiled directly from monthly bank statements, general ledger accounting feeds, and customer contract deposits. Revenue multiples and growth benchmarks reflect standard B2B SaaS operational definitions.
        </div>
      </div>
    </div>
  );
};
