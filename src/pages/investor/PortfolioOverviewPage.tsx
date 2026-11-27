import React from 'react';
import {
  LayoutGrid,
  TrendingUp,
  ShieldCheck,
  Building,
  DollarSign,
  AlertTriangle,
  ArrowUpRight,
  PieChart as PieIcon,
  ChevronRight,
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
} from 'recharts';
import { portfolioCompanies } from '../../data/mockData';
import { MetricCard } from '../../components/common/MetricCard';
import { Badge } from '../../components/common/Badge';
import { useApp } from '../../context/AppContext';

export const PortfolioOverviewPage: React.FC = () => {
  const { setInvestorSection, setSelectedCompanyId } = useApp();

  const totalDeployed = portfolioCompanies.reduce((acc, c) => acc + c.initialInvestment, 0);
  const totalValuation = portfolioCompanies.reduce((acc, c) => acc + c.currentValuation, 0);
  const portfolioMoic = (totalValuation / totalDeployed).toFixed(2);
  const aggregateArr = portfolioCompanies.reduce((acc, c) => acc + c.arr, 0);

  const sectorChartData = [
    { sector: 'AI Infrastructure', value: 28000000, arr: 3840000 },
    { sector: 'Post-Quantum Crypto', value: 45000000, arr: 7420000 },
    { sector: 'Autonomous Supply Chain', value: 24000000, arr: 4120000 },
    { sector: 'BioSciences', value: 16500000, arr: 2150000 },
    { sector: 'B2B Fintech', value: 11000000, arr: 1280000 },
    { sector: 'Legal Intelligence', value: 9500000, arr: 890000 },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Investor Brief Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/30 border border-blue-900/30">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Horizon Ventures Fund II • 100% Bank-Audited
              </span>
              <span className="text-xs text-slate-400">All 6 portfolio companies synchronized</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Portfolio Health & Performance Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-300 max-w-2xl leading-relaxed">
              Monitoring $18.2M in deployed institutional capital across 6 active investments. Aggregate portfolio MOIC is <strong>2.46x</strong> with verified bank source hashes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setInvestorSection('transparency')}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Inspect Source Proofs</span>
            </button>
            <button
              onClick={() => setInvestorSection('questions')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-2 transition-all"
            >
              <span>Founder Q&A (1 Pending)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Aggregate Portfolio Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Capital Deployed"
          value={`$${(totalDeployed / 1000000).toFixed(1)}M`}
          change="6 Active Portfolio Co."
          isPositive={true}
          subtext="Initial check size across Fund II"
          icon={<DollarSign className="w-5 h-5 text-blue-400" />}
        />
        <MetricCard
          title="Current Fair Market Value"
          value={`$${(totalValuation / 1000000).toFixed(1)}M`}
          change={`+${portfolioMoic}x Gross MOIC`}
          isPositive={true}
          subtext="Net IRR: 38.4% annualized"
          icon={<TrendingUp className="w-5 h-5 text-emerald-400" />}
        />
        <MetricCard
          title="Combined Portfolio ARR"
          value={`$${(aggregateArr / 1000000).toFixed(2)}M`}
          change="+88% YoY Growth"
          isPositive={true}
          subtext="Average ARR per co: $3.28M"
          icon={<Building className="w-5 h-5 text-purple-400" />}
          sourceVerified
        />
        <MetricCard
          title="Audited Transparency Index"
          value="95.5%"
          change="5/6 Fully Reconciled"
          isPositive={true}
          subtext="1 company pending QBO refresh"
          icon={<ShieldCheck className="w-5 h-5 text-cyan-400" />}
          sourceVerified
        />
      </div>

      {/* Main Grid: Sector Exposure & Watchlist Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Valuation Exposure Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Fair Value & ARR by Portfolio Company</h3>
              <p className="text-xs text-slate-400">Current implied post-money valuation against annualized revenue</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-3 h-3 rounded bg-blue-500" /> Valuation ($)
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={portfolioCompanies}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) => `$${v / 1000000}M`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                  formatter={(val: any) => [`$${(Number(val) / 1000000).toFixed(2)}M`, 'Valuation']}
                />
                <Bar dataKey="currentValuation" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 Col: Urgent Watchlist & Health Indicators */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Portfolio Risk Watchlist</h3>
            <p className="text-xs text-slate-400 mb-4">Companies requiring lead partner attention</p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-900/40 text-xs">
                <div className="flex items-center justify-between font-bold text-white mb-1">
                  <span>CyberShield Quantum</span>
                  <Badge variant="warning" size="sm">
                    14.1 Mo Runway
                  </Badge>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Monthly burn expanded to $285k. Two Fortune 50 enterprise contracts pending deployment in Dec.
                </p>
                <div className="mt-2 text-[10px] text-amber-400 font-semibold flex items-center justify-between">
                  <span>Lead: David Chen</span>
                  <button
                    onClick={() => setInvestorSection('questions')}
                    className="hover:underline"
                  >
                    View Q&A Thread →
                  </button>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/40 text-xs">
                <div className="flex items-center justify-between font-bold text-white mb-1">
                  <span>Veritas Intelligence</span>
                  <Badge variant="success" size="sm">
                    240% YoY ARR
                  </Badge>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Seed breakout outperforming target. Rule of 40 score hit 72.0%. Candidate for Series A preemptive term sheet.
                </p>
                <div className="mt-2 text-[10px] text-emerald-400 font-semibold">
                  Lead: Sarah Jenkins
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setInvestorSection('companies')}
            className="w-full mt-4 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            Review All 6 Companies
          </button>
        </div>
      </div>

      {/* Portfolio Companies Table Preview */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Active Portfolio Companies</h3>
            <p className="text-xs text-slate-400">Live operational financial data and verification status</p>
          </div>
          <button
            onClick={() => setInvestorSection('companies')}
            className="text-xs text-blue-400 hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Full Directory</span> <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-semibold">Company</th>
                <th className="pb-3 font-semibold">Stage & Sector</th>
                <th className="pb-3 font-semibold">ARR (Run Rate)</th>
                <th className="pb-3 font-semibold">YoY Growth</th>
                <th className="pb-3 font-semibold">Runway</th>
                <th className="pb-3 font-semibold">MOIC / IRR</th>
                <th className="pb-3 font-semibold">Transparency</th>
                <th className="pb-3 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {portfolioCompanies.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => {
                    setSelectedCompanyId(c.id);
                    setInvestorSection('performance');
                  }}
                  className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                >
                  <td className="py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg">{c.logo}</span>
                      <div>
                        <span className="font-bold text-white block hover:text-blue-400 transition-colors">
                          {c.name}
                        </span>
                        <span className="text-[10px] text-slate-500">{c.leadPartner}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 text-slate-300">
                    <span className="font-semibold text-white block">{c.stage}</span>
                    <span className="text-[10px] text-slate-400">{c.sector}</span>
                  </td>
                  <td className="py-3.5 font-mono font-bold text-white">
                    ${(c.arr / 1000000).toFixed(2)}M
                  </td>
                  <td className="py-3.5 font-semibold text-emerald-400">
                    +{c.yoyGrowth}%
                  </td>
                  <td className="py-3.5 font-mono text-slate-200">
                    {c.runwayMonths} Mo
                  </td>
                  <td className="py-3.5 font-mono">
                    <span className="text-white font-bold">{c.moic}x</span>
                    <span className="text-[10px] text-slate-400 block">{c.irr}% IRR</span>
                  </td>
                  <td className="py-3.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      <ShieldCheck className="w-3 h-3" /> {c.transparencyScore}% Proof
                    </span>
                  </td>
                  <td className="py-3.5 text-center">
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
