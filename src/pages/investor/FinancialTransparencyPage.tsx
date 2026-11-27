import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lock,
  ExternalLink,
  Copy,
  Check,
  Search,
  Filter,
  RefreshCw,
  FileText,
  Building,
  KeyRound,
} from 'lucide-react';
import { auditVerifications } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';

export const FinancialTransparencyPage: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyHash = (hash: string, id: string) => {
    navigator.clipboard?.writeText(hash);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Institutional Financial Transparency</h1>
            <Badge variant="success" size="sm" dot>
              Cryptographic Proof Engine
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Trace every reported founder metric directly to immutable bank webhook receipts, cleared wires, and ledger hashes.
          </p>
        </div>

        <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Verify All Ledger Hashes</span>
        </button>
      </div>

      {/* Trust & Proof Guarantee Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/30 via-slate-900 to-blue-950/30 border border-emerald-900/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Continuous Bank-Statement Ledger Verification</h3>
                <Badge variant="brand" size="sm">SOC 2 Type II Certified</Badge>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Investor-Ready cryptographically cross-checks self-reported investor deck numbers against direct, read-only SVB and Mercury statement feeds. Eliminates financial inflation and reporting lag.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs bg-slate-950/60 p-4 rounded-xl border border-slate-800">
            <div>
              <span className="text-[10px] text-slate-400 uppercase block">Audit Confidence</span>
              <span className="font-mono font-bold text-emerald-400 text-lg">99.4%</span>
            </div>
            <div className="border-l border-slate-800 pl-6">
              <span className="text-[10px] text-slate-400 uppercase block">Verified Variance</span>
              <span className="font-mono font-bold text-white text-lg">$0.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Verification Ledger Table */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Source Verification Proofs</h3>
            <p className="text-xs text-slate-400">Granular reconciliation trail between reported values and institution statements</p>
          </div>
          <Badge variant="brand" size="sm">Live Auditable Trail</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-semibold">Metric Name</th>
                <th className="pb-3 font-semibold">Reported vs Audited Value</th>
                <th className="pb-3 font-semibold">Variance</th>
                <th className="pb-3 font-semibold">Source Institution & Account</th>
                <th className="pb-3 font-semibold">Cryptographic Proof Hash</th>
                <th className="pb-3 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {auditVerifications.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/30">
                  <td className="py-4">
                    <span className="font-bold text-white block">{item.metric}</span>
                    <span className="text-[10px] text-slate-500 font-mono">Sync: {item.syncTimestamp}</span>
                  </td>
                  <td className="py-4 font-mono">
                    <div className="text-white font-bold">{item.reportedValue} (Reported)</div>
                    <div className="text-slate-400 text-[11px]">{item.auditedValue} (Audited)</div>
                  </td>
                  <td className="py-4 font-mono">
                    <span
                      className={`font-semibold ${
                        item.variance.includes('0.0%')
                          ? 'text-emerald-400'
                          : 'text-amber-400'
                      }`}
                    >
                      {item.variance}
                    </span>
                  </td>
                  <td className="py-4 text-slate-300">
                    <div className="font-medium text-slate-200">{item.sourceInstitution}</div>
                    <span className="text-[10px] text-slate-500 font-mono">Confidence: {item.confidenceScore}%</span>
                  </td>
                  <td className="py-4 font-mono">
                    <button
                      onClick={() => handleCopyHash(item.ledgerProofId, item.id)}
                      className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-blue-400 text-[11px] transition-colors"
                      title="Click to copy SHA-256 verification proof"
                    >
                      <KeyRound className="w-3 h-3 text-emerald-400" />
                      <span>{item.ledgerProofId}</span>
                      {copiedId === item.id ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3 text-slate-500" />
                      )}
                    </button>
                  </td>
                  <td className="py-4 text-center">
                    <Badge
                      variant={item.status === 'Verified' ? 'success' : 'warning'}
                      size="sm"
                      dot
                    >
                      {item.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confidence Indicators Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Bank Feed Direct Hash</span>
          </div>
          <p className="text-slate-300 text-[11px]">
            100% of reported liquid balances match real-time SVB Operating and Mercury Treasury API syncs.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Stripe Revenue Payout Match</span>
          </div>
          <p className="text-slate-300 text-[11px]">
            $88,500 enterprise subscription payouts verified against deposit account credits with zero float variance.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center gap-2 text-blue-400 font-semibold mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Audit-Ready Due Diligence Pack</span>
          </div>
          <p className="text-slate-300 text-[11px]">
            Export immutable diligence packages for LP advisory committees and annual fund audits.
          </p>
        </div>
      </div>
    </div>
  );
};
