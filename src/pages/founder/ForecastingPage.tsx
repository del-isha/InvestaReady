import React, { useState } from 'react';
import {
  TrendingUp,
  Clock,
  DollarSign,
  AlertCircle,
  Calendar,
  Layers,
  Sparkles,
  Download,
  CheckCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Badge } from '../../components/common/Badge';

export const ForecastingPage: React.FC = () => {
  const [modelType, setModelType] = useState<'base' | 'conservative' | 'aggressive'>('base');

  const projectionData = [
    { month: 'Nov 2026', baseCash: 2480000, consCash: 2480000, aggCash: 2480000, burn: 84000 },
    { month: 'Dec 2026', baseCash: 2405000, consCash: 2380000, aggCash: 2440000, burn: 75000 },
    { month: 'Jan 2027', baseCash: 2335000, consCash: 2280000, aggCash: 2410000, burn: 70000 },
    { month: 'Feb 2027', baseCash: 2275000, consCash: 2185000, aggCash: 2390000, burn: 60000 },
    { month: 'Mar 2027', baseCash: 2225000, consCash: 2095000, aggCash: 2385000, burn: 50000 },
    { month: 'Apr 2027', baseCash: 2185000, consCash: 2010000, aggCash: 2390000, burn: 40000 },
    { month: 'May 2027', baseCash: 2155000, consCash: 1930000, aggCash: 2410000, burn: 30000 },
    { month: 'Jun 2027', baseCash: 2135000, consCash: 1855000, aggCash: 2445000, burn: 20000 },
    { month: 'Jul 2027', baseCash: 2125000, consCash: 1785000, aggCash: 2495000, burn: 10000 },
    { month: 'Aug 2027', baseCash: 2125000, consCash: 1720000, aggCash: 2560000, burn: 0 },
    { month: 'Sep 2027', baseCash: 2140000, consCash: 1660000, aggCash: 2645000, burn: -15000 },
    { month: 'Oct 2027', baseCash: 2170000, consCash: 1605000, aggCash: 2750000, burn: -30000 },
  ];

  const milestones = [
    { title: 'Cash Flow Breakeven Projected', targetDate: 'August 2027', status: 'On Track', detail: 'Net burn hits $0 at $410k MRR' },
    { title: 'Series B Target Runway Window', targetDate: 'Q1 2028', status: 'Healthy', detail: 'Estimated $2.1M liquid balance remaining' },
    { title: '$5.0M ARR Annualized Milestone', targetDate: 'March 2027', status: 'High Confidence', detail: 'Based on current 18.4% QoQ velocity' },
    { title: 'SOC 2 Type II Annual Recertification', targetDate: 'January 2027', status: 'Scheduled', detail: 'Automated evidence collection active' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">12-24 Month Cash & Runway Forecasting</h1>
            <Badge variant="brand" size="sm">
              Monte Carlo Multi-Model
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Dynamic forward-looking financial trajectory modeling cash-zero dates and Breakeven inflection points.
          </p>
        </div>

        {/* Model Switcher */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
            <button
              onClick={() => setModelType('conservative')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                modelType === 'conservative'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Conservative (-20% Growth)
            </button>
            <button
              onClick={() => setModelType('base')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                modelType === 'base'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Base Plan (Current Trajectory)
            </button>
            <button
              onClick={() => setModelType('aggressive')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                modelType === 'aggressive'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Aggressive (+25% Growth)
            </button>
          </div>
        </div>
      </div>

      {/* Projection Summary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
            Projected Cash-Zero Date
          </span>
          <div className="text-xl font-bold text-emerald-400 font-mono mt-1">
            {modelType === 'conservative' ? 'Q3 2028' : 'Self-Sustaining (Aug 2027)'}
          </div>
          <span className="text-xs text-slate-400 mt-1 block">
            {modelType === 'conservative' ? '21.4 months safe' : 'Hits profitable breakeven'}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
            ARR at Month 12 (Nov 2027)
          </span>
          <div className="text-xl font-bold text-white font-mono mt-1">
            {modelType === 'aggressive'
              ? '$6,250,000'
              : modelType === 'conservative'
              ? '$4,800,000'
              : '$5,540,000'}
          </div>
          <span className="text-xs text-emerald-400 font-semibold mt-1 block">+44% Net Expansion</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
            Lowest Cash Balance Point
          </span>
          <div className="text-xl font-bold text-white font-mono mt-1">$2,125,000</div>
          <span className="text-xs text-slate-400 mt-1 block">Trough occurs July 2027</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
            Series B Capital Required
          </span>
          <div className="text-xl font-bold text-cyan-400 font-mono mt-1">$0 (Optional)</div>
          <span className="text-xs text-emerald-400 font-semibold mt-1 block">Default Alive Status</span>
        </div>
      </div>

      {/* Main Cash Balance Projection Curve */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Liquid Cash Reserve Forecast (12 Months)</h3>
            <p className="text-xs text-slate-400">Modeled across SVB checking and Mercury treasury yields</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-500" />
              <span className="text-slate-300">Base Plan ($)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-500" />
              <span className="text-slate-300">Conservative ($)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500" />
              <span className="text-slate-300">Aggressive ($)</span>
            </div>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projectionData}>
              <defs>
                <linearGradient id="colorBase" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis
                stroke="#64748b"
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`}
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
              <Area
                type="monotone"
                dataKey="baseCash"
                stroke="#3b82f6"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorBase)"
                name="Base Plan"
              />
              <Area
                type="monotone"
                dataKey="consCash"
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="4 4"
                fill="none"
                name="Conservative"
              />
              <Area
                type="monotone"
                dataKey="aggCash"
                stroke="#10b981"
                strokeWidth={2}
                fill="none"
                name="Aggressive"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Strategic Milestones Checklist */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <h3 className="text-base font-bold text-white mb-4">Strategic Milestones & Health Checkpoints</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {milestones.map((m) => (
            <div
              key={m.title}
              className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white">{m.title}</span>
                  <Badge variant="success" size="sm">
                    {m.status}
                  </Badge>
                </div>
                <p className="text-xs text-slate-400 mt-1">{m.detail}</p>
                <div className="text-[11px] text-blue-400 font-mono mt-2">
                  Target: {m.targetDate}
                </div>
              </div>
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
