import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FileCode2,
  ExternalLink,
  Copy,
  Check,
  Search,
  Filter,
  RefreshCw,
  FileText,
  Building,
  HelpCircle,
  FileSpreadsheet,
} from 'lucide-react';
import { financialTraceabilityItems } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';

export const FinancialTransparencyPage: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyRef = (ref: string, id: string) => {
    navigator.clipboard?.writeText(ref);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Financial Traceability & Source Records</h1>
            <Badge variant="brand" size="sm">
              Source Record Traceability
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore how reported metrics are calculated, their contributing source records, underlying accounts, and reconciliation status.
          </p>
        </div>

        <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Reconciliation</span>
        </button>
      </div>

      {/* Traceability Overview Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/30 via-slate-900 to-indigo-950/30 border border-blue-900/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Underlying Record Traceability</h3>
                <Badge variant="brand" size="sm">Audit-Ready Ledger</Badge>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Investor-Ready maps high-level portfolio metrics directly back to cleared bank statement entries, customer invoices, and payroll runs, giving investors transparent visibility into how every number is derived.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <div>
              <span className="text-[10px] text-slate-400 uppercase block">Traceability Coverage</span>
              <span className="font-mono font-bold text-emerald-400 text-lg">98%</span>
            </div>
            <div className="border-l border-slate-800 pl-6">
              <span className="text-[10px] text-slate-400 uppercase block">Reconciled Status</span>
              <span className="font-mono font-bold text-white text-lg">4 of 5 Matched</span>
            </div>
          </div>
        </div>
      </div>

      {/* Traceability Table */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Metric Calculation & Contributing Records</h3>
            <p className="text-xs text-slate-400">Detailed breakdown of calculation formulas, contributing item counts, and source references</p>
          </div>
          <Badge variant="brand" size="sm">Reconciliation Matrix</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-semibold">Reported Metric</th>
                <th className="pb-3 font-semibold">Calculation Formula</th>
                <th className="pb-3 font-semibold">Reported vs Source Value</th>
                <th className="pb-3 font-semibold">Source Institution & Reference</th>
                <th className="pb-3 font-semibold">Contributing Records</th>
                <th className="pb-3 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {financialTraceabilityItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/30">
                  <td className="py-4">
                    <span className="font-bold text-white block">{item.metric}</span>
                    <span className="text-[10px] text-slate-500 font-mono">Reconciled: {item.lastReconciledDate}</span>
                  </td>
                  <td className="py-4 max-w-xs">
                    <span className="text-slate-300 text-[11px] leading-relaxed block">
                      {item.calculationFormula}
                    </span>
                  </td>
                  <td className="py-4 font-mono">
                    <div className="text-white font-bold">{item.reportedValue} (Reported)</div>
                    <div className="text-slate-400 text-[11px]">{item.sourceCalculatedValue} (Source)</div>
                    <div className={`text-[10px] font-semibold mt-0.5 ${
                      item.variance.includes('Matched') ? 'text-emerald-400' : 'text-amber-400'
                    }`}>
                      {item.variance}
                    </div>
                  </td>
                  <td className="py-4 text-slate-300">
                    <div className="font-medium text-slate-200">{item.sourceInstitution}</div>
                    <button
                      onClick={() => handleCopyRef(item.sourceRecordRef, item.id)}
                      className="mt-1 inline-flex items-center gap-1 text-[10px] text-blue-400 hover:underline font-mono"
                    >
                      <span>Ref: {item.sourceRecordRef}</span>
                      {copiedId === item.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-500" />}
                    </button>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-950 border border-slate-800 font-mono text-slate-300">
                      <FileSpreadsheet className="w-3 h-3 text-blue-400" />
                      {item.contributingRecordsCount} records
                    </span>
                  </td>
                  <td className="py-4 text-center">
                    <Badge
                      variant={item.reconciliationStatus === 'Reconciled' ? 'success' : 'warning'}
                      size="sm"
                      dot
                    >
                      {item.reconciliationStatus}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Traceability Principles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Formula Transparency</span>
          </div>
          <p className="text-slate-300 text-[11px]">
            Every metric displays the specific arithmetic formula and contributing transaction categories used in its calculation.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Contributing Record Mapping</span>
          </div>
          <p className="text-slate-300 text-[11px]">
            Drill directly into the individual customer invoices and payroll batches that comprise total recognized revenue and burn.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center gap-2 text-blue-400 font-semibold mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Reconciliation Audit Status</span>
          </div>
          <p className="text-slate-300 text-[11px]">
            Clear visual status flags differentiating fully reconciled ledger entries from items currently pending statement confirmation.
          </p>
        </div>
      </div>
    </div>
  );
};
