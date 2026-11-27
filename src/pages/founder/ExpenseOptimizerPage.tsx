import React, { useState } from 'react';
import {
  Zap,
  TrendingDown,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Filter,
  DollarSign,
  Layers,
  Sparkles,
  ExternalLink,
  Eye,
  Check,
} from 'lucide-react';
import { expenseOptimizations } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';
import { ExpenseOptimizationItem } from '../../types';

export const ExpenseOptimizerPage: React.FC = () => {
  const [items, setItems] = useState<ExpenseOptimizationItem[]>(expenseOptimizations);
  const [filterType, setFilterType] = useState<string>('All');

  const totalEstimatedSavings = items.reduce((acc, item) => acc + item.projectedSavings, 0);
  const approvedSavings = items
    .filter((item) => item.actionStatus === 'Approved')
    .reduce((acc, item) => acc + item.projectedSavings, 0);

  const handleApprove = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, actionStatus: 'Approved' } : item))
    );
  };

  const handleDismiss = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, actionStatus: 'Dismissed' } : item))
    );
  };

  const filteredItems =
    filterType === 'All'
      ? items
      : items.filter((item) => item.recommendationType === filterType);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">AI Expense Intelligence & Optimization</h1>
            <Badge variant="brand" size="sm">
              Continuous Inefficiency Detection
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Detects potential duplicate subscriptions, overlapping services, unusual recurring expenses, and rising vendor costs with human approval controls.
          </p>
        </div>

        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all">
          <Sparkles className="w-4 h-4" />
          <span>Scan Vendor Accounts</span>
        </button>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/40 to-slate-900 border border-blue-900/40">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
              Potential Annual Savings
            </span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white font-mono mt-2">
            ${totalEstimatedSavings.toLocaleString()}
          </div>
          <p className="text-xs text-slate-400 font-medium mt-1">
            Estimated runway extension: ~3.8 months if all actions approved
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/30 to-slate-900 border border-emerald-900/40">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
              Approved Action Items
            </span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono mt-2">
            ${approvedSavings.toLocaleString()}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            AWS Compute Savings Plan reviewed and queued
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
              Pending Review
            </span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white font-mono mt-2">
            {items.filter((i) => i.actionStatus === 'Pending Review').length} Items
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Requires founder / manager approval
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {['All', 'Duplicate Subscription', 'Overlapping Tool', 'Unused Seats', 'Contract Renegotiation', 'Billing Cycle Shift', 'Unusual Recurring Cost'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
              filterType === type
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Actionable Cards List */}
      <div className="space-y-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`p-6 rounded-2xl border transition-all ${
              item.actionStatus === 'Approved'
                ? 'bg-emerald-950/10 border-emerald-900/30'
                : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    item.actionStatus === 'Approved'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  }`}
                >
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-bold text-white">{item.vendor}</h3>
                    <Badge variant="brand" size="sm">
                      {item.recommendationType}
                    </Badge>
                    <Badge
                      variant={
                        item.riskLevel === 'Low'
                          ? 'success'
                          : item.riskLevel === 'Medium'
                          ? 'warning'
                          : 'danger'
                      }
                      size="sm"
                    >
                      {item.riskLevel} Operational Risk
                    </Badge>
                  </div>
                  <div className="mt-2 text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                    <span className="font-semibold text-blue-400 block mb-1">Evidence & Findings:</span>
                    {item.evidence}
                  </div>
                  <div className="mt-2 flex items-center gap-4 text-xs text-slate-400">
                    <span>
                      Current Annual Spend:{' '}
                      <strong className="text-slate-200">
                        ${item.currentAnnualCost.toLocaleString()}/yr
                      </strong>
                    </span>
                    <span>•</span>
                    <span>Category: {item.category}</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Estimated Savings & Human Approval Controls */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-800 shrink-0">
                <div className="text-left lg:text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                    Estimated Annual Savings
                  </span>
                  <div className="text-xl font-bold font-mono text-emerald-400">
                    ~${item.projectedSavings.toLocaleString()}
                  </div>
                  <span className="text-[11px] text-slate-400">
                    (~{item.savingsPercentage}% reduction)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {item.actionStatus === 'Approved' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approved by Founder
                    </span>
                  ) : (
                    <>
                      <button
                        onClick={() => handleApprove(item.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-sm transition-all"
                      >
                        Approve for Action
                      </button>
                      <button
                        onClick={() => handleDismiss(item.id)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 text-xs font-medium transition-all"
                      >
                        Dismiss
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
