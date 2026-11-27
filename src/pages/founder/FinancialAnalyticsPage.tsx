import React, { useState } from 'react';
import {
  Calendar,
  Filter,
  Download,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Layers,
  PieChart as PieIcon,
  BarChart3,
  Search,
  ExternalLink,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { monthlyFinancials, departmentSpending, topVendors } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';

export const FinancialAnalyticsPage: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'30D' | 'Q3' | 'Q4' | 'TTM' | 'YTD'>('TTM');
  const [vendorCategory, setVendorCategory] = useState<string>('All');

  const unitEconomics = [
    { metric: 'Customer Acquisition Cost (CAC)', value: '$4,120', benchmark: '$5,200', status: 'Healthy' },
    { metric: 'Customer Lifetime Value (LTV)', value: '$34,600', benchmark: '$28,000', status: 'Strong' },
    { metric: 'LTV to CAC Ratio', value: '8.4x', benchmark: '> 3.0x', status: 'Exceptional' },
    { metric: 'Net Revenue Retention (NRR)', value: '124%', benchmark: '> 115%', status: 'Top Decile' },
    { metric: 'Gross Revenue Retention (GRR)', value: '96.2%', benchmark: '> 90%', status: 'Healthy' },
    { metric: 'Gross Margin (Adjusted)', value: '82.4%', benchmark: '> 75%', status: 'Strong' },
  ];

  const filteredVendors =
    vendorCategory === 'All'
      ? topVendors
      : topVendors.filter((v) => v.category === vendorCategory);

  return (
    <div className="space-y-6 pb-12">
      {/* Page Header with Date Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Financial Analytics & Profitability</h1>
          <p className="text-xs text-slate-400 mt-1">
            Deep multi-dimensional breakdown of revenue velocity, unit economics, department burn, and vendor drift.
          </p>
        </div>

        {/* Timeframe & Export Buttons */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            {(['30D', 'Q3', 'Q4', 'YTD', 'TTM'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  timeframe === t
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all">
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Top Level Growth & Profitability Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">ARR Run Rate</span>
          <div className="text-xl font-bold text-white font-mono mt-1">$3,840,000</div>
          <div className="text-xs text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +114% YoY Growth
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">EBITDA Margin</span>
          <div className="text-xl font-bold text-white font-mono mt-1">-21.8%</div>
          <div className="text-xs text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +8.4 pts vs Q2
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Burn Multiple</span>
          <div className="text-xl font-bold text-white font-mono mt-1">0.68x</div>
          <div className="text-xs text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Top Tier (&lt; 1.0x)
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Rule of 40 Score</span>
          <div className="text-xl font-bold text-white font-mono mt-1">54.2%</div>
          <div className="text-xs text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> High Growth + Efficiency
          </div>
        </div>
      </div>

      {/* Combined Chart: Revenue Growth & EBITDA Margins */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Revenue vs Net Operating Margin</h3>
            <p className="text-xs text-slate-400">Monthly trajectory illustrating path toward EBITDA breakeven</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-500" />
              <span className="text-slate-300">Revenue ($)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500" />
              <span className="text-slate-300">Expenses ($)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-emerald-400" />
              <span className="text-slate-300">EBITDA ($)</span>
            </div>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={monthlyFinancials}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `$${v / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
                formatter={(val: any) => [`$${Number(val).toLocaleString()}`, '']}
              />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenue" />
              <Bar dataKey="expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} name="Expenses" />
              <Line
                type="monotone"
                dataKey="ebitda"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ r: 4, fill: '#10b981' }}
                name="EBITDA"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Unit Economics & Department Spending Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Unit Economics Benchmarks */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">SaaS Unit Economics</h3>
              <p className="text-xs text-slate-400">Validated against industry median Seed/Series A benchmarks</p>
            </div>
            <Badge variant="brand" size="sm">Audited Metrics</Badge>
          </div>

          <div className="divide-y divide-slate-800">
            {unitEconomics.map((item) => (
              <div key={item.metric} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-slate-200 block">{item.metric}</span>
                  <span className="text-slate-400 text-[11px]">Benchmark: {item.benchmark}</span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-white text-sm block">{item.value}</span>
                  <Badge variant="success" size="sm">{item.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Spend Allocation */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Department Spend Allocation</h3>
              <p className="text-xs text-slate-400">Current monthly functional expenditure distribution</p>
            </div>
            <PieIcon className="w-4 h-4 text-blue-400" />
          </div>

          <div className="space-y-4">
            {departmentSpending.map((dept) => (
              <div key={dept.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dept.color }} />
                    <span className="text-slate-200 font-medium">{dept.name}</span>
                  </div>
                  <span className="text-white font-mono font-semibold">
                    ${dept.value.toLocaleString()} ({dept.percentage}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${dept.percentage}%`, backgroundColor: dept.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vendor Analysis Table */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Top Vendor Analysis & Contract Run Rates</h3>
            <p className="text-xs text-slate-400">Tracking vendor drift, annual commitments, and immediate optimization opportunities</p>
          </div>

          <div className="flex items-center gap-2">
            {['All', 'Infrastructure', 'Sales CRM', 'DevOps & Monitoring', 'Productivity'].map((cat) => (
              <button
                key={cat}
                onClick={() => setVendorCategory(cat)}
                className={`text-[11px] px-2.5 py-1 rounded-lg font-medium transition-all ${
                  vendorCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-semibold">Vendor</th>
                <th className="pb-3 font-semibold">Category</th>
                <th className="pb-3 font-semibold">Monthly Spend</th>
                <th className="pb-3 font-semibold">Annualized Run Rate</th>
                <th className="pb-3 font-semibold">MoM Trend</th>
                <th className="pb-3 font-semibold">Optimization Alert</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredVendors.map((v) => (
                <tr key={v.vendor} className="hover:bg-slate-800/30">
                  <td className="py-3 font-semibold text-white">{v.vendor}</td>
                  <td className="py-3 text-slate-300">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px]">
                      {v.category}
                    </span>
                  </td>
                  <td className="py-3 font-mono font-semibold text-white">
                    ${v.monthly.toLocaleString()}
                  </td>
                  <td className="py-3 font-mono text-slate-300">
                    ${v.annualRunrate.toLocaleString()}
                  </td>
                  <td className="py-3">
                    <span
                      className={`font-semibold ${
                        v.trend.startsWith('+') && Number(v.trend.replace(/[^0-9]/g, '')) > 10
                          ? 'text-rose-400'
                          : v.trend.startsWith('-')
                          ? 'text-emerald-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {v.trend}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded inline-block">
                      {v.optimizationAlert}
                    </span>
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
