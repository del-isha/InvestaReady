import React, { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  ShieldCheck,
  AlertTriangle,
  ArrowUpDown,
  CheckCircle,
  Clock,
  Plus,
  FileSpreadsheet,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../../components/common/Badge';
import { Transaction } from '../../types';

export const TransactionsPage: React.FC = () => {
  const { transactions, setSelectedTransaction } = useApp();
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterDepartment, setFilterDepartment] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [search, setSearch] = useState<string>('');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.vendor.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase()) ||
      tx.id.toLowerCase().includes(search.toLowerCase()) ||
      tx.source.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = filterCategory === 'All' || tx.category === filterCategory;
    const matchesDepartment = filterDepartment === 'All' || tx.department === filterDepartment;
    const matchesStatus = filterStatus === 'All' || tx.status === filterStatus;

    return matchesSearch && matchesCategory && matchesDepartment && matchesStatus;
  });

  const categories = ['All', ...Array.from(new Set(transactions.map((t) => t.category)))];
  const departments = ['All', 'Engineering', 'Sales & Marketing', 'Operations', 'G&A', 'Product'];

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title & Top Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Transactions & Ledger Proof</h1>
            <Badge variant="brand" size="sm">
              Live Bank Webhook Sync
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time auditable bank feeds with cryptographic source proof hashes for every entry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all">
            <Download className="w-3.5 h-3.5" />
            <span>Export General Ledger (CSV)</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all">
            <Plus className="w-3.5 h-3.5" />
            <span>Manual Entry / Receipt</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search vendor, transaction ID, hash or notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-4 text-xs bg-slate-950 text-slate-200 placeholder-slate-500 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Department Filter */}
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            className="h-9 px-3 text-xs bg-slate-950 text-slate-300 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                Dept: {d}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-9 px-3 text-xs bg-slate-950 text-slate-300 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
          >
            <option value="All">Status: All</option>
            <option value="reconciled">Reconciled</option>
            <option value="flagged">Flagged</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Summary Chips */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
          <span className="text-slate-400">Total Filtered</span>
          <span className="text-white font-mono font-bold">{filteredTransactions.length} items</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
          <span className="text-slate-400">Reconciled Rate</span>
          <span className="text-emerald-400 font-mono font-bold">92.3%</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
          <span className="text-slate-400">Flagged Exceptions</span>
          <span className="text-rose-400 font-mono font-bold">2 items</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
          <span className="text-slate-400">Source Verifier</span>
          <span className="text-cyan-400 font-mono font-bold">SHA-256 Ready</span>
        </div>
      </div>

      {/* Transactions Data Table */}
      <div className="rounded-2xl bg-slate-900/70 border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/40 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4 font-semibold">Tx ID & Date</th>
                <th className="py-3.5 px-4 font-semibold">Vendor / Description</th>
                <th className="py-3.5 px-4 font-semibold">Category & Dept</th>
                <th className="py-3.5 px-4 font-semibold">Bank / Source</th>
                <th className="py-3.5 px-4 font-semibold">Cryptographic Proof</th>
                <th className="py-3.5 px-4 font-semibold">Amount</th>
                <th className="py-3.5 px-4 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filteredTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  onClick={() => setSelectedTransaction(tx)}
                  className="hover:bg-slate-800/40 cursor-pointer transition-colors group"
                >
                  <td className="py-3.5 px-4 font-mono text-slate-300">
                    <div className="font-semibold text-blue-400 group-hover:underline">{tx.id}</div>
                    <div className="text-[10px] text-slate-500">{tx.date}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-white">{tx.vendor}</div>
                    {tx.notes && (
                      <div className="text-[11px] text-slate-400 truncate max-w-xs">{tx.notes}</div>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="text-slate-200 font-medium">{tx.category}</div>
                    <div className="text-[10px] text-slate-400">{tx.department}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                      <span>{tx.source}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800 flex items-center gap-1 w-max">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      {tx.verifiedSourceHash}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-bold">
                    <span className={tx.type === 'revenue' ? 'text-emerald-400' : 'text-white'}>
                      {tx.type === 'revenue' ? '+' : '-'}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <Badge
                      variant={
                        tx.status === 'reconciled'
                          ? 'success'
                          : tx.status === 'flagged'
                          ? 'danger'
                          : 'warning'
                      }
                      size="sm"
                      dot
                    >
                      {tx.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
