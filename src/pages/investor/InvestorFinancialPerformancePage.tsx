import React, { useState } from 'react';
import {
  LineChart as LineChartIcon,
  TrendingUp,
  Award,
  ShieldCheck,
  Building,
  BarChart3,
  Calendar,
  Filter,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { portfolioCompanies, monthlyFinancials } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';
import { useApp } from '../../context/AppContext';

export const InvestorFinancialPerformancePage: React.FC = () => {
  const { selectedCompany, setSelectedCompanyId } = useApp();
  const [metricTab, setMetricTab] = useState<'arr' | 'rule40' | 'burn' | 'moic'>('arr');

  const benchmarkRanking = [...portfolioCompanies].sort((a, b) => b.arr - a.arr);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Portfolio Financial Performance</h1>
            <Badge variant="brand" size="sm">
              Cross-Company Benchmarks
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Comparative analysis of revenue growth velocity, Rule of 40 efficiency, burn multiples, and investment returns.
          </p>
        </div>

        {/* Company Quick Switcher */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400">Deep Dive Focus:</span>
          <select
            value={selectedCompany.id}
            onChange={(e) => setSelectedCompanyId(e.target.value)}
            className="h-9 px-3 bg-slate-900 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-semibold"
          >
            {portfolioCompanies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.stage})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Company Focus Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{selectedCompany.logo}</span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">{selectedCompany.name}</h2>
              <Badge variant="brand" size="sm">{selectedCompany.stage}</Badge>
              <Badge variant="success" size="sm">{selectedCompany.status}</Badge>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {selectedCompany.sector} • Lead Partner: {selectedCompany.leadPartner}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs">
          <div>
            <span className="text-[10px] text-slate-500 uppercase block">Annualized ARR</span>
            <span className="font-mono font-bold text-white text-base">
              ${(selectedCompany.arr / 1000000).toFixed(2)}M
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block">YoY Growth</span>
            <span className="font-mono font-bold text-emerald-400 text-base">
              +{selectedCompany.yoyGrowth}%
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block">Rule of 40</span>
            <span className="font-mono font-bold text-white text-base">
              {selectedCompany.ruleOf40}%
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase block">Fund MOIC</span>
            <span className="font-mono font-bold text-emerald-400 text-base">
              {selectedCompany.moic}x
            </span>
          </div>
        </div>
      </div>

      {/* Benchmark Metric Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs">
        <button
          onClick={() => setMetricTab('arr')}
          className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
            metricTab === 'arr' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          ARR Velocity Leaderboard
        </button>
        <button
          onClick={() => setMetricTab('rule40')}
          className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
            metricTab === 'rule40' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          Rule of 40 Efficiency
        </button>
        <button
          onClick={() => setMetricTab('burn')}
          className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
            metricTab === 'burn' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          Burn Rates & Runway
        </button>
        <button
          onClick={() => setMetricTab('moic')}
          className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
            metricTab === 'moic' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          Fund Return (MOIC / IRR)
        </button>
      </div>

      {/* Benchmark Chart */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-white">
            {metricTab === 'arr'
              ? 'ARR Run Rate Comparison ($M)'
              : metricTab === 'rule40'
              ? 'Rule of 40 Score (%)'
              : metricTab === 'burn'
              ? 'Net Monthly Burn Rate ($k)'
              : 'Fund Multiple on Invested Capital (MOIC)'}
          </h3>
          <span className="text-xs text-slate-400">6 Portfolio Companies</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={portfolioCompanies.map((c) => ({
                name: c.name,
                value:
                  metricTab === 'arr'
                    ? c.arr / 1000000
                    : metricTab === 'rule40'
                    ? c.ruleOf40
                    : metricTab === 'burn'
                    ? c.burnRate / 1000
                    : c.moic,
              }))}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
                formatter={(val: any) => [
                  metricTab === 'arr'
                    ? `$${Number(val).toFixed(2)}M`
                    : metricTab === 'rule40'
                    ? `${Number(val)}%`
                    : metricTab === 'burn'
                    ? `$${Number(val)}k/mo`
                    : `${Number(val)}x`,
                  'Metric',
                ]}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cross-Portfolio Performance Ranking Table */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <h3 className="text-base font-bold text-white mb-4">Portfolio Ranking & Metrics Leaderboard</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-semibold">Rank & Company</th>
                <th className="pb-3 font-semibold">ARR (Run Rate)</th>
                <th className="pb-3 font-semibold">YoY Velocity</th>
                <th className="pb-3 font-semibold">Rule of 40</th>
                <th className="pb-3 font-semibold">Runway</th>
                <th className="pb-3 font-semibold">MOIC</th>
                <th className="pb-3 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono">
              {benchmarkRanking.map((c, index) => (
                <tr key={c.id} className="hover:bg-slate-800/30">
                  <td className="py-3 font-sans">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-slate-400">
                        {index + 1}
                      </span>
                      <span className="font-bold text-white">{c.name}</span>
                    </div>
                  </td>
                  <td className="py-3 font-bold text-white">${(c.arr / 1000000).toFixed(2)}M</td>
                  <td className="py-3 text-emerald-400 font-bold">+{c.yoyGrowth}%</td>
                  <td className="py-3 text-slate-200">{c.ruleOf40}%</td>
                  <td className="py-3 text-slate-300">{c.runwayMonths} Mo</td>
                  <td className="py-3 font-bold text-emerald-400">{c.moic}x</td>
                  <td className="py-3 text-center font-sans">
                    <Badge
                      variant={
                        c.status === 'Outperforming'
                          ? 'success'
                          : c.status === 'On Track'
                          ? 'brand'
                          : 'warning'
                      }
                      size="sm"
                    >
                      {c.status}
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
