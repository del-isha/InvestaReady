import React, { useState } from 'react';
import {
  Sliders,
  TrendingUp,
  DollarSign,
  Users,
  Flame,
  Clock,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

export const ScenarioSimulatorPage: React.FC = () => {
  // Baseline parameters
  const [headcountHires, setHeadcountHires] = useState<number>(3);
  const [avgSalary, setAvgSalary] = useState<number>(185000);
  const [pricingChangePercent, setPricingChangePercent] = useState<number>(15);
  const [marketingBudgetMonthly, setMarketingBudgetMonthly] = useState<number>(25000);
  const [monthlyChurnPercent, setMonthlyChurnPercent] = useState<number>(1.2);

  // Baseline values
  const baseCash = 2480000;
  const baseArr = 3840000;
  const baseBurn = 84000;
  const baseRunway = 29.5;

  // Real-time calculated simulated values
  const monthlySalaryPerHire = (avgSalary * 1.2) / 12; // Base + 20% taxes/benefits
  const incrementalPayrollBurn = headcountHires * monthlySalaryPerHire;
  const marketingDelta = marketingBudgetMonthly - 15000; // Baseline is 15k
  const simulatedBurn = Math.max(
    10000,
    baseBurn + incrementalPayrollBurn + marketingDelta - (baseArr * (pricingChangePercent / 100)) / 12
  );
  const simulatedRunway = Number((baseCash / simulatedBurn).toFixed(1));
  const simulatedArr = Math.round(
    baseArr * (1 + pricingChangePercent / 100) * (1 - (monthlyChurnPercent * 12) / 200)
  );

  const resetToBaseline = () => {
    setHeadcountHires(3);
    setAvgSalary(185000);
    setPricingChangePercent(15);
    setMarketingBudgetMonthly(25000);
    setMonthlyChurnPercent(1.2);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Interactive Scenario Simulator</h1>
            <Badge variant="brand" size="sm">
              Monte Carlo Sensitivity
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Test "what-if" strategic pivots: simulate hiring pace, pricing increases, marketing expansion, and churn sensitivity.
          </p>
        </div>

        <button
          onClick={resetToBaseline}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset to Baseline</span>
        </button>
      </div>

      {/* Comparison Grid: Baseline vs Simulated */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Runway Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
            Projected Runway
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold font-mono text-white">{simulatedRunway} Mo</span>
            <span className="text-xs text-slate-500 line-through">{baseRunway} Mo</span>
          </div>
          <span
            className={`text-xs font-semibold mt-1 block ${
              simulatedRunway >= baseRunway ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {simulatedRunway >= baseRunway
              ? `+${(simulatedRunway - baseRunway).toFixed(1)} Months Safe`
              : `${(simulatedRunway - baseRunway).toFixed(1)} Months Buffer`}
          </span>
        </div>

        {/* Monthly Net Burn */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
            Simulated Net Monthly Burn
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold font-mono text-white">
              ${Math.round(simulatedBurn).toLocaleString()}
            </span>
            <span className="text-xs text-slate-500 line-through">
              ${baseBurn.toLocaleString()}
            </span>
          </div>
          <span className="text-xs text-slate-400 mt-1 block">
            Delta: {simulatedBurn > baseBurn ? '+' : ''}$
            {Math.round(simulatedBurn - baseBurn).toLocaleString()}/mo
          </span>
        </div>

        {/* 12-Month ARR Target */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
            Simulated Annual ARR
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-bold font-mono text-emerald-400">
              ${(simulatedArr / 1000000).toFixed(2)}M
            </span>
            <span className="text-xs text-slate-500 line-through">
              ${(baseArr / 1000000).toFixed(2)}M
            </span>
          </div>
          <span className="text-xs text-emerald-400 font-semibold mt-1 block">
            +{(((simulatedArr - baseArr) / baseArr) * 100).toFixed(1)}% Expansion
          </span>
        </div>

        {/* Capital Raised Requirement */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
            Capital Need for Series B
          </span>
          <div className="text-2xl font-bold font-mono text-cyan-400 mt-2">
            {simulatedRunway < 18 ? '$4,500,000' : '$0 (Default Alive)'}
          </div>
          <span className="text-xs text-slate-400 mt-1 block">
            {simulatedRunway < 18 ? 'Fundraising required by Q2 2027' : 'Self-funded growth'}
          </span>
        </div>
      </div>

      {/* Simulator Sliders Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: People & Marketing */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-400" />
            <span>Headcount & Operating Expenditure</span>
          </h3>

          {/* Slider 1: Hires */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">New Full-Time Hires (Next 6 Mos)</span>
              <span className="font-mono font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-700">
                {headcountHires} Hires
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="15"
              step="1"
              value={headcountHires}
              onChange={(e) => setHeadcountHires(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0 (Freeze)</span>
              <span>7 Hires</span>
              <span>15 Hires</span>
            </div>
          </div>

          {/* Slider 2: Salary Benchmark */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Average Annual Compensation per Hire</span>
              <span className="font-mono font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-700">
                ${avgSalary.toLocaleString()}/yr
              </span>
            </div>
            <input
              type="range"
              min="120000"
              max="250000"
              step="5000"
              value={avgSalary}
              onChange={(e) => setAvgSalary(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>$120k</span>
              <span>$185k (Market Avg)</span>
              <span>$250k</span>
            </div>
          </div>

          {/* Slider 3: Marketing Budget */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Monthly Paid Acquisition & Marketing</span>
              <span className="font-mono font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-700">
                ${marketingBudgetMonthly.toLocaleString()}/mo
              </span>
            </div>
            <input
              type="range"
              min="5000"
              max="60000"
              step="2500"
              value={marketingBudgetMonthly}
              onChange={(e) => setMarketingBudgetMonthly(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>$5k</span>
              <span>$25k</span>
              <span>$60k</span>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Retention */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span>Pricing Power & Retention Dynamics</span>
          </h3>

          {/* Slider 4: Pricing Expansion */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Annual Contract Value (ACV) Price Shift</span>
              <span className="font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-500/20">
                +{pricingChangePercent}% Increase
              </span>
            </div>
            <input
              type="range"
              min="-15"
              max="40"
              step="5"
              value={pricingChangePercent}
              onChange={(e) => setPricingChangePercent(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>-15% (Discount)</span>
              <span>+15% (Target)</span>
              <span>+40% (Enterprise Tier)</span>
            </div>
          </div>

          {/* Slider 5: Churn Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Monthly Logo Churn Rate</span>
              <span className="font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20">
                {monthlyChurnPercent}% Monthly
              </span>
            </div>
            <input
              type="range"
              min="0.4"
              max="4.0"
              step="0.2"
              value={monthlyChurnPercent}
              onChange={(e) => setMonthlyChurnPercent(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0.4% (Best in Class)</span>
              <span>1.2% (Current)</span>
              <span>4.0% (Elevated)</span>
            </div>
          </div>

          {/* AI Simulator Feedback Summary */}
          <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/40 text-xs text-slate-300 space-y-1.5">
            <div className="flex items-center gap-1.5 text-blue-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sensitivity Analysis Verdict</span>
            </div>
            <p>
              Under this scenario, your ARR reaches <strong>${(simulatedArr / 1000000).toFixed(2)}M</strong> with{' '}
              <strong>{simulatedRunway} months</strong> of liquid reserves remaining. You retain institutional leverage without facing dilutive emergency capital calls.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
