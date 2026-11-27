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
  const [reportType, setReportType] = useState<'lp' | 'valuation' | 'audit'>('lp');

  const generatedReports = [
    {
      id: 'REP-Q3-2026',
      title: 'Horizon Ventures Fund II — Q3 2026 LP Quarterly Report',
      period: 'Period: July 1 - Sept 30, 2026',
      fileSize: '4.8 MB',
      type: 'PDF + Financial Model',
      status: 'Audited & Published',
      date: 'Oct 15, 2026',
    },
    {
      id: 'REP-VAL-2026',
      title: 'ASC 820 Mark-to-Market Portfolio Valuation Schedule',
      period: 'Fair Value as of Sept 30, 2026',
      fileSize: '2.1 MB',
      type: 'Excel (.XLSX)',
      status: 'Verified by EY',
      date: 'Oct 22, 2026',
    },
    {
      id: 'REP-DIL-APEX',
      title: 'Apex Technologies Series A Verified Diligence Package',
      period: 'Complete Bank Feeds & Cap Table Proof',
      fileSize: '12.4 MB',
      type: 'Encrypted Zip',
      status: 'Live Webhook Sync',
      date: 'Nov 20, 2026',
    },
    {
      id: 'REP-ANN-2025',
      title: 'Fund II Annual Audit & Tax Schedule K-1 Pack',
      period: 'Fiscal Year 2025',
      fileSize: '8.2 MB',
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
            <h1 className="text-2xl font-bold text-white tracking-tight">Investor & LP Reporting Center</h1>
            <Badge variant="brand" size="sm">
              Fund Administration
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Generate and export institutional LP quarterly letters, ASC 820 fair-value schedules, and comprehensive audit packs.
          </p>
        </div>

        <button
          onClick={() => alert('Generating custom LP Report Package...')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
        >
          <FolderArchive className="w-4 h-4" />
          <span>Generate Q4 LP Memo</span>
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
              <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Tamper Evident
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

      {/* ASC 820 Valuation Preview */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">ASC 820 Fair Value Mark-to-Market Schedule</h3>
            <p className="text-xs text-slate-400">Audited quarterly valuation matrix across all Fund II portfolio holdings</p>
          </div>
          <button className="text-xs text-blue-400 font-semibold hover:underline flex items-center gap-1">
            <Download className="w-3.5 h-3.5" /> Export Schedule (.XLSX)
          </button>
        </div>

        <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 leading-relaxed">
          All investments are valued using Level 3 unobservable market inputs compliant with US GAAP ASC 820. Revenue multiples are derived from median enterprise B2B SaaS public comps calibrated to current ARR velocity and gross margins.
        </div>
      </div>
    </div>
  );
};
