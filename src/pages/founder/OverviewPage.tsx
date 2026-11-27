import React from 'react';
import {
  TrendingUp,
  DollarSign,
  Flame,
  Clock,
  ShieldCheck,
  AlertTriangle,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Calendar,
  Wallet,
  Building,
  ChevronRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { founderMetrics, monthlyFinancials, departmentSpending } from '../../data/mockData';
import { MetricCard } from '../../components/common/MetricCard';
import { Badge } from '../../components/common/Badge';
import { useApp } from '../../context/AppContext';

export const OverviewPage: React.FC = () => {
  const { setFounderSection, setSelectedTransaction, transactions } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome Banner & AI Executive Summary */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/30 border border-blue-900/30 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> AI Executive Summary • November 2026
              </span>
              <span className="text-xs text-slate-400">Sample Company Workspace • Reconciled Records</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Strong Q4 Trajectory: 29.5 Months of Estimated Runway
            </h1>
            <p className="mt-1 text-sm text-slate-300 max-w-2xl leading-relaxed">
              Revenue reached $320k MRR (+18.4% QoQ) while net monthly burn lowered by 12.8% to $84k.
              All operating transactions are mapped to bank statement records with high traceability.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setFounderSection('advisor')}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask AI Financial Advisor</span>
            </button>
            <button
              onClick={() => setFounderSection('sharing')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-2 transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Investor Sharing Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Annual Recurring Revenue"
          value={founderMetrics.arr.value}
          change={founderMetrics.arr.change}
          isPositive={founderMetrics.arr.isPositive}
          subtext={founderMetrics.arr.subtext}
          sourceVerified
          icon={<DollarSign className="w-5 h-5 text-blue-400" />}
          onClick={() => setFounderSection('analytics')}
        />
        <MetricCard
          title="Monthly Net Burn"
          value={founderMetrics.netBurn.value}
          change={founderMetrics.netBurn.change}
          isPositive={founderMetrics.netBurn.isPositive}
          subtext={founderMetrics.netBurn.subtext}
          sourceVerified
          icon={<Flame className="w-5 h-5 text-amber-400" />}
          onClick={() => setFounderSection('optimizer')}
        />
        <MetricCard
          title="Estimated Cash Runway"
          value={founderMetrics.runway.value}
          change={founderMetrics.runway.change}
          isPositive={founderMetrics.runway.isPositive}
          subtext={founderMetrics.runway.subtext}
          sourceVerified
          icon={<Clock className="w-5 h-5 text-emerald-400" />}
          onClick={() => setFounderSection('forecasting')}
        />
        <MetricCard
          title="Financial Traceability"
          value={founderMetrics.traceabilityScore.value}
          change={founderMetrics.traceabilityScore.change}
          isPositive={founderMetrics.traceabilityScore.isPositive}
          subtext={founderMetrics.traceabilityScore.subtext}
          sourceVerified
          icon={<ShieldCheck className="w-5 h-5 text-cyan-400" />}
          onClick={() => setFounderSection('reconciliation')}
        />
      </div>

      {/* Secondary Quick Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Monthly MRR</div>
          <div className="text-base font-bold text-white font-mono mt-0.5">{founderMetrics.mrr.value}</div>
          <div className="text-[10px] text-emerald-400 font-medium mt-1">{founderMetrics.mrr.change}</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Gross Margin</div>
          <div className="text-base font-bold text-white font-mono mt-0.5">{founderMetrics.grossMargin.value}</div>
          <div className="text-[10px] text-emerald-400 font-medium mt-1">{founderMetrics.grossMargin.change}</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Rule of 40</div>
          <div className="text-base font-bold text-white font-mono mt-0.5">{founderMetrics.ruleOf40.value}</div>
          <div className="text-[10px] text-emerald-400 font-medium mt-1">Growth + Margin</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">CAC Payback</div>
          <div className="text-base font-bold text-white font-mono mt-0.5">{founderMetrics.cacPayback.value}</div>
          <div className="text-[10px] text-emerald-400 font-medium mt-1">Target &lt; 12 mo</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Magic Number</div>
          <div className="text-base font-bold text-white font-mono mt-0.5">{founderMetrics.magicNumber.value}</div>
          <div className="text-[10px] text-emerald-400 font-medium mt-1">Sales Efficiency</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-[11px] text-slate-400 font-medium">Liquid Cash Reserves</div>
          <div className="text-base font-bold text-white font-mono mt-0.5">{founderMetrics.cashOnHand.value}</div>
          <div className="text-[10px] text-slate-400 font-medium mt-1">SVB & Mercury Balances</div>
        </div>
      </div>

      {/* Main Charts: Revenue vs Expenses & Department Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 cols: Revenue & Cash Flow Trend */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Revenue vs Operating Expenses</h3>
              <p className="text-xs text-slate-400">Monthly recognized revenue versus total operational cash outflow</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-blue-500" />
                <span className="text-slate-300">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-rose-500/80" />
                <span className="text-slate-300">Expenses</span>
              </div>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyFinancials}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  tickFormatter={(val) => `$${val / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                  formatter={(value: any) => [`$${Number(value).toLocaleString()}`, '']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRev)"
                  name="Revenue"
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  stroke="#f43f5e"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorExp)"
                  name="Expenses"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 col: Department Spending Split */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white">Spend by Department</h3>
              <button
                onClick={() => setFounderSection('analytics')}
                className="text-xs text-blue-400 hover:underline"
              >
                Deep Dive
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              November active spend distribution ($404k total)
            </p>

            <div className="space-y-3.5">
              {departmentSpending.map((dept) => (
                <div key={dept.name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-300 font-medium">{dept.name}</span>
                    <span className="text-white font-mono font-semibold">
                      ${dept.value.toLocaleString()} ({dept.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${dept.percentage}%`,
                        backgroundColor: dept.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 p-3 rounded-xl bg-blue-950/20 border border-blue-900/30 text-xs text-slate-300">
            <span className="font-semibold text-blue-400 block mb-0.5">Optimization Insight</span>
            Consolidating overlapping observability tools into a single platform can save an estimated $2,360/mo.
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Verified Activity & Health Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions List (2 cols) */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Recent Transactions</h3>
              <p className="text-xs text-slate-400">Reconciled against bank and corporate card statements</p>
            </div>
            <button
              onClick={() => setFounderSection('transactions')}
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
            >
              <span>View all transactions</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-800/80">
            {transactions.slice(0, 5).map((tx) => (
              <div
                key={tx.id}
                onClick={() => setSelectedTransaction(tx)}
                className="py-3 flex items-center justify-between hover:bg-slate-800/40 px-2 rounded-xl cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                      tx.type === 'revenue'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-slate-800 text-slate-300 border border-slate-700'
                    }`}
                  >
                    {tx.type === 'revenue' ? '+' : '-'}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-2">
                      <span>{tx.vendor}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{tx.id}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>{tx.category}</span>
                      <span>•</span>
                      <span>{tx.department}</span>
                      <span>•</span>
                      <span className="text-slate-500 font-mono text-[10px]">{tx.date}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className={`text-xs font-mono font-bold ${
                      tx.type === 'revenue' ? 'text-emerald-400' : 'text-slate-200'
                    }`}
                  >
                    {tx.type === 'revenue' ? '+' : '-'}${tx.amount.toLocaleString()}
                  </div>
                  <div className="mt-0.5">
                    <Badge
                      variant={
                        tx.status === 'reconciled'
                          ? 'success'
                          : tx.status === 'flagged'
                          ? 'danger'
                          : 'warning'
                      }
                      size="sm"
                    >
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Health Indicators & AI Insights */}
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
            <h3 className="text-base font-bold text-white mb-2">Financial Health Indicators</h3>
            <div className="space-y-3 mt-4 text-xs">
              <div>
                <div className="flex items-center justify-between text-slate-300 mb-1">
                  <span>Reconciliation Coverage</span>
                  <span className="text-emerald-400 font-semibold">98% (Reconciled)</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '98%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-slate-300 mb-1">
                  <span>Burn Efficiency</span>
                  <span className="text-blue-400 font-semibold">88% (Healthy)</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '88%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-slate-300 mb-1">
                  <span>Tool Overlap Index</span>
                  <span className="text-amber-400 font-semibold">14% (Action Recommended)</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '14%' }} />
                </div>
              </div>
            </div>

            <button
              onClick={() => setFounderSection('optimizer')}
              className="w-full mt-5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            >
              Review Optimization Opportunities
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-indigo-900/40">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Investor Update Ready</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your monthly financial summary and contributing records for November are compiled and ready for review.
            </p>
            <button
              onClick={() => setFounderSection('reports')}
              className="mt-3 text-xs text-blue-400 font-semibold hover:underline flex items-center gap-1"
            >
              Review Financial Reports <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
