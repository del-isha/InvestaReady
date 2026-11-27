import React, { useState } from 'react';
import {
  Scale,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  FileText,
  Building,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Link2,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

export const ReconciliationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'matched' | 'unmatched' | 'feeds'>('matched');
  const [dragActive, setDragActive] = useState(false);

  const matchedPairs = [
    {
      id: 'REC-101',
      bankDesc: 'STRIPE PAYOUT * SAAS B2B ARR',
      bankAmount: '$88,500.00',
      bankDate: '2026-11-25',
      bankSource: 'Silicon Valley Bank (Ending #9102)',
      ledgerDesc: 'Stripe SaaS Recognized Revenue Nov Batch',
      ledgerAmount: '$88,500.00',
      ledgerAccount: '4000 • Operating Revenue',
      matchConfidence: 100,
      rule: 'Exact Settlement Reference Match',
    },
    {
      id: 'REC-102',
      bankDesc: 'AMAZON WEB SERVICES AWS.AMAZON.COM WA',
      bankAmount: '$14,820.50',
      bankDate: '2026-11-26',
      bankSource: 'Silicon Valley Bank (Ending #9102)',
      ledgerDesc: 'AWS Cloud Hosting - Production Cluster',
      ledgerAmount: '$14,820.50',
      ledgerAccount: '5100 • Cloud Hosting COGS',
      matchConfidence: 100,
      rule: 'Automated Invoice Match & Statement Debit',
    },
    {
      id: 'REC-103',
      bankDesc: 'GUSTO PAYROLL * APEX TECH SALARIES',
      bankAmount: '$112,000.00',
      bankDate: '2026-11-22',
      bankSource: 'Silicon Valley Bank (Ending #9102)',
      ledgerDesc: 'Payroll Semi-Monthly Cycle 2',
      ledgerAmount: '$112,000.00',
      ledgerAccount: '6000 • Payroll & Benefits',
      matchConfidence: 100,
      rule: 'Payroll Batch Reference Match',
    },
    {
      id: 'REC-104',
      bankDesc: 'FENWICK WEST LEGAL COUNSEL SOW',
      bankAmount: '$8,750.00',
      bankDate: '2026-11-19',
      bankSource: 'Silicon Valley Bank (Ending #9102)',
      ledgerDesc: 'Legal Consultation & Contract Templates',
      ledgerAmount: '$8,750.00',
      ledgerAccount: '6400 • Legal & Professional',
      matchConfidence: 98,
      rule: 'Invoice PDF #FW-9812 Match',
    },
  ];

  const discrepancies = [
    {
      id: 'DISC-01',
      bankItem: 'DATADOG INC * NY 11/24 ($6,412.30)',
      ledgerItem: 'Datadog Subscription ($4,600.00 budgeted)',
      variance: '+$1,812.30 (Overage Charge)',
      reason: 'Spike in custom log ingestion not captured in recurring invoice estimate.',
      recommendedAction: 'Approve $1,812.30 variance to 5200 • DevOps Software',
    },
    {
      id: 'DISC-02',
      bankItem: 'NOTION LABS SAN FRANCISCO 11/16 ($960.00)',
      ledgerItem: 'Uncategorized Brex Card Charge',
      variance: '$960.00 (Unmatched receipt)',
      reason: 'No receipt uploaded. Possible duplicate knowledge-base tool.',
      recommendedAction: 'Request receipt from Marketing team or flag for cancellation',
    },
  ];

  const connectedFeeds = [
    { name: 'Silicon Valley Bank', account: 'Primary Operating Checking (..9102)', balance: '$1,840,000.00', status: 'Reconciled', lastSync: '12 mins ago' },
    { name: 'Mercury Bank', account: 'Treasury & Reserve Account (..4011)', balance: '$640,000.00', status: 'Reconciled', lastSync: '12 mins ago' },
    { name: 'Stripe Payments', account: 'SaaS Merchant Settlement', balance: '$88,500.00 (In Transit)', status: 'Reconciled', lastSync: '15 mins ago' },
    { name: 'Brex Corporate Card', account: 'Corporate Expense Card Line', balance: '$34,120.00 Pending', status: 'Reconciled', lastSync: '5 mins ago' },
    { name: 'QuickBooks Online', account: 'Chart of Accounts & GL sync', balance: '2,842 Records', status: 'Reconciled', lastSync: '1 hour ago' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Bank & Ledger Reconciliation</h1>
            <Badge variant="success" size="sm" dot>
              98.2% Reconciled
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Automated double-entry reconciliation between bank statements, credit cards, and general ledger records.
          </p>
        </div>

        <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Reconciliation</span>
        </button>
      </div>

      {/* Upload Drag & Drop Box */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        className={`p-6 rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center text-center cursor-pointer ${
          dragActive
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60'
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-3">
          <UploadCloud className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-bold text-white">Upload Bank Statement or Accounting Export</h3>
        <p className="text-xs text-slate-400 mt-1 max-w-md">
          Drag & drop your CSV, QBO, OFX or PDF files. Our AI engine extracts line items, reconciles dates and hashes receipts in seconds.
        </p>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">
          <span>Supported: SVB, Chase, Mercury, Brex, Ramp, QuickBooks, Xero</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs">
        <button
          onClick={() => setActiveTab('matched')}
          className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
            activeTab === 'matched'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Matched Ledger Items ({matchedPairs.length})
        </button>
        <button
          onClick={() => setActiveTab('unmatched')}
          className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
            activeTab === 'unmatched'
              ? 'bg-rose-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>Discrepancies & Anomaly Queue</span>
          <span className="w-4 h-4 rounded-full bg-rose-500/20 text-rose-300 flex items-center justify-center text-[10px]">
            {discrepancies.length}
          </span>
        </button>
        <button
          onClick={() => setActiveTab('feeds')}
          className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
            activeTab === 'feeds'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Active Bank Feeds ({connectedFeeds.length})
        </button>
      </div>

      {/* Matched View */}
      {activeTab === 'matched' && (
        <div className="space-y-3">
          {matchedPairs.map((pair) => (
            <div
              key={pair.id}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              {/* Left: Bank Side */}
              <div className="flex-1">
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mb-1">
                  <span>BANK FEED SOURCE</span>
                  <span>•</span>
                  <span>{pair.bankDate}</span>
                </div>
                <div className="text-xs font-semibold text-white">{pair.bankDesc}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{pair.bankSource}</div>
                <div className="text-sm font-bold font-mono text-emerald-400 mt-1">
                  {pair.bankAmount}
                </div>
              </div>

              {/* Center: Match Confidence Pill */}
              <div className="flex lg:flex-col items-center justify-center gap-1 shrink-0 px-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-[11px] font-bold text-white">{pair.matchConfidence}% Match</span>
                <span className="text-[9px] text-slate-500 font-medium">{pair.rule}</span>
              </div>

              {/* Right: Ledger Side */}
              <div className="flex-1 lg:text-right">
                <div className="flex lg:justify-end items-center gap-2 text-[10px] text-slate-500 font-mono mb-1">
                  <span>GENERAL LEDGER ENTRY</span>
                  <span>•</span>
                  <span>{pair.ledgerAccount}</span>
                </div>
                <div className="text-xs font-semibold text-white">{pair.ledgerDesc}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Categorized to General Ledger</div>
                <div className="text-sm font-bold font-mono text-emerald-400 mt-1">
                  {pair.ledgerAmount}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Discrepancies View */}
      {activeTab === 'unmatched' && (
        <div className="space-y-4">
          {discrepancies.map((disc) => (
            <div
              key={disc.id}
              className="p-5 rounded-2xl bg-rose-950/20 border border-rose-900/40 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span className="text-xs font-bold text-white">{disc.id}: Discrepancy Detected</span>
                </div>
                <Badge variant="danger" size="sm">
                  {disc.variance}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Bank Statement Item</span>
                  <span className="text-slate-200 font-medium">{disc.bankItem}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase">Accounting Ledger Expected</span>
                  <span className="text-slate-200 font-medium">{disc.ledgerItem}</span>
                </div>
              </div>

              <div className="text-xs text-slate-300">
                <span className="font-semibold text-slate-400">Diagnosis: </span>
                {disc.reason}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-rose-900/30">
                <span className="text-[11px] text-slate-400">{disc.recommendedAction}</span>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors">
                    Accept & Adjust Ledger
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors">
                    Flag to Bookkeeper
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Connected Feeds View */}
      {activeTab === 'feeds' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {connectedFeeds.map((feed) => (
            <div key={feed.name} className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{feed.name}</h4>
                    <p className="text-[10px] text-slate-400">{feed.account}</p>
                  </div>
                </div>
                <Badge variant="success" size="sm" dot>
                  {feed.status}
                </Badge>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs pt-3 border-t border-slate-800/80">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Reported Balance</span>
                  <span className="font-mono font-bold text-white text-sm">{feed.balance}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 uppercase block">Last Sync</span>
                  <span className="text-slate-400 text-xs">{feed.lastSync}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
