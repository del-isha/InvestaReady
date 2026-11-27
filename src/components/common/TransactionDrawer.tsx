import React from 'react';
import {
  X,
  ShieldCheck,
  Building,
  Calendar,
  CreditCard,
  FileText,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  FileCode2,
} from 'lucide-react';
import { Transaction } from '../../types';
import { Badge } from './Badge';

interface TransactionDrawerProps {
  transaction: Transaction | null;
  onClose: () => void;
  onStatusChange?: (id: string, status: Transaction['status']) => void;
}

export const TransactionDrawer: React.FC<TransactionDrawerProps> = ({
  transaction,
  onClose,
  onStatusChange,
}) => {
  if (!transaction) return null;

  const isRevenue = transaction.type === 'revenue';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#0e1422] border-l border-slate-800 h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-400">{transaction.id}</span>
                <Badge
                  variant={
                    transaction.status === 'reconciled'
                      ? 'success'
                      : transaction.status === 'flagged'
                      ? 'danger'
                      : 'warning'
                  }
                  dot
                >
                  {transaction.status.toUpperCase()}
                </Badge>
              </div>
              <h2 className="text-lg font-bold text-white mt-1">Transaction Source & Traceability</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Amount Summary */}
          <div className="my-6 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider block">
              {isRevenue ? 'Recognized Revenue' : 'Operational Expense'}
            </span>
            <div
              className={`text-3xl font-extrabold font-mono mt-1 ${
                isRevenue ? 'text-emerald-400' : 'text-slate-100'
              }`}
            >
              {isRevenue ? '+' : '-'}${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-xs text-slate-400 mt-1 flex items-center justify-center gap-1.5">
              <span>Settled via {transaction.source}</span>
            </div>
          </div>

          {/* Source Record Traceability Box */}
          <div className="mb-6 p-4 rounded-xl bg-blue-950/20 border border-blue-900/40">
            <div className="flex items-center gap-2 text-blue-400 font-semibold text-xs mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Underlying Source Record Reference</span>
            </div>
            <p className="text-xs text-slate-300">
              Traced to bank statement settlement entry and general ledger chart of accounts:
            </p>
            <div className="mt-2 font-mono text-xs bg-slate-900/90 text-blue-300 p-2.5 rounded-lg border border-blue-900/50 flex items-center justify-between">
              <span>{transaction.sourceRecordRef}</span>
              <span className="text-[10px] text-slate-400 font-sans">{transaction.sourceType}</span>
            </div>
          </div>

          {/* Calculation Trace if available */}
          {transaction.calculationTrace && (
            <div className="mb-6 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2 text-slate-300 font-semibold text-xs mb-1">
                <FileCode2 className="w-4 h-4 text-emerald-400" />
                <span>Calculation Trace & Contributing Items</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {transaction.calculationTrace}
              </p>
            </div>
          )}

          {/* Attributes List */}
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-slate-800/60">
              <span className="text-slate-400 flex items-center gap-2 text-xs">
                <Building className="w-4 h-4 text-slate-500" /> Vendor / Counterparty
              </span>
              <span className="text-white font-medium text-xs">{transaction.vendor}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-800/60">
              <span className="text-slate-400 flex items-center gap-2 text-xs">
                <Calendar className="w-4 h-4 text-slate-500" /> Settlement Date
              </span>
              <span className="text-white font-mono text-xs">{transaction.date}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-800/60">
              <span className="text-slate-400 flex items-center gap-2 text-xs">
                <CreditCard className="w-4 h-4 text-slate-500" /> Department Cost Center
              </span>
              <span className="text-white font-medium text-xs">{transaction.department}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-800/60">
              <span className="text-slate-400 flex items-center gap-2 text-xs">
                <FileText className="w-4 h-4 text-slate-500" /> Accounting Category
              </span>
              <span className="text-slate-200 text-xs">{transaction.category}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-800/60">
              <span className="text-slate-400 text-xs">Receipt / Invoice Attached</span>
              {transaction.hasReceipt ? (
                <span className="inline-flex items-center text-xs text-emerald-400 font-medium">
                  <CheckCircle className="w-3.5 h-3.5 mr-1" /> Invoice Attached (PDF)
                </span>
              ) : (
                <span className="inline-flex items-center text-xs text-rose-400 font-medium">
                  <AlertTriangle className="w-3.5 h-3.5 mr-1" /> Missing Invoice
                </span>
              )}
            </div>

            {transaction.notes && (
              <div className="pt-2">
                <label className="text-xs text-slate-400 font-medium block mb-1.5">
                  Accounting & Operational Notes
                </label>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  {transaction.notes}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-slate-800 flex items-center gap-3">
          {transaction.status === 'flagged' && onStatusChange && (
            <button
              onClick={() => {
                onStatusChange(transaction.id, 'reconciled');
                onClose();
              }}
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2 px-3 rounded-xl text-xs transition-colors"
            >
              Resolve & Mark Reconciled
            </button>
          )}
          <button
            onClick={onClose}
            className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-2 px-3 rounded-xl text-xs transition-colors"
          >
            Close Drawer
          </button>
        </div>
      </div>
    </div>
  );
};
