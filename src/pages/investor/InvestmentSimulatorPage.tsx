import React, { useState } from 'react';
import {
  Calculator,
  DollarSign,
  TrendingUp,
  Sliders,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { portfolioCompanies } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';

export const InvestmentSimulatorPage: React.FC = () => {
  const [selectedCoId, setSelectedCoId] = useState(portfolioCompanies[0].id);
  const [exitValuationM, setExitValuationM] = useState(250); // $250M
  const [followOnCheckM, setFollowOnCheckM] = useState(2.5); // $2.5M
  const [futureDilutionPercent, setFutureDilutionPercent] = useState(20); // 20%
  const [yearsToExit, setYearsToExit] = useState(4); // 4 years

  const company = portfolioCompanies.find((c) => c.id === selectedCoId) || portfolioCompanies[0];

  // Calculations
  const initialInvested = company.initialInvestment; // e.g. 3.5M
  const totalInvested = initialInvested + followOnCheckM * 1000000;

  // Initial ownership ~ initialInvested / (currentValuation / moic)
  const entryValuation = company.currentValuation / company.moic;
  const initialOwnershipPct = (initialInvested / entryValuation) * 100;
  const finalOwnershipPct = initialOwnershipPct * (1 - futureDilutionPercent / 100) + (followOnCheckM * 1000000 / (company.currentValuation * 1.5)) * 100;

  const grossProceeds = (exitValuationM * 1000000 * finalOwnershipPct) / 100;
  const simulatedMoic = totalInvested > 0 ? (grossProceeds / totalInvested).toFixed(2) : '1.0';
  const simulatedIrr = (
    (Math.pow(grossProceeds / totalInvested, 1 / Math.max(1, yearsToExit)) - 1) *
    100
  ).toFixed(1);

  const carriedInterest = Math.max(0, (grossProceeds - totalInvested) * 0.2);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Investment & Exit Waterfall Simulator</h1>
            <Badge variant="brand" size="sm">
              Fund Modeling Engine
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulate follow-on check allocations, future dilution rounds, exit valuations, and fund-level return multiples.
          </p>
        </div>

        <button
          onClick={() => {
            setExitValuationM(250);
            setFollowOnCheckM(2.5);
            setFutureDilutionPercent(20);
            setYearsToExit(4);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Return Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-950/40 to-slate-900 border border-blue-900/40">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
            Gross Exit Proceeds
          </span>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-2">
            ${(grossProceeds / 1000000).toFixed(2)}M
          </div>
          <span className="text-xs text-slate-400 mt-1 block">
            From ${(totalInvested / 1000000).toFixed(2)}M total capital invested
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
            Net Return Multiple (MOIC)
          </span>
          <div className="text-2xl font-bold font-mono text-white mt-2">
            {simulatedMoic}x
          </div>
          <span className="text-xs text-emerald-400 font-semibold mt-1 block">
            +{((Number(simulatedMoic) - company.moic) * 100).toFixed(0)} bps expansion
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
            Annualized Net IRR
          </span>
          <div className="text-2xl font-bold font-mono text-cyan-400 mt-2">
            {simulatedIrr}%
          </div>
          <span className="text-xs text-slate-400 mt-1 block">
            Over {yearsToExit}-year liquidity timeline
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold block">
            Estimated GP Carry Pool
          </span>
          <div className="text-2xl font-bold font-mono text-white mt-2">
            ${(carriedInterest / 1000000).toFixed(2)}M
          </div>
          <span className="text-xs text-slate-400 mt-1 block">
            20% above 8% preferred hurdle
          </span>
        </div>
      </div>

      {/* Simulator Inputs & Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company & Valuation Setup */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-blue-400" />
            <span>Valuation & Liquidity Target</span>
          </h3>

          <div>
            <label className="text-xs text-slate-300 font-medium block mb-1.5">
              Portfolio Company
            </label>
            <select
              value={selectedCoId}
              onChange={(e) => setSelectedCoId(e.target.value)}
              className="w-full h-10 px-3 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-semibold text-xs"
            >
              {portfolioCompanies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — Current Val: ${(c.currentValuation / 1000000).toFixed(1)}M ({c.moic}x)
                </option>
              ))}
            </select>
          </div>

          {/* Slider 1: Exit Valuation */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Target Exit Valuation ($M)</span>
              <span className="font-mono font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-700">
                ${exitValuationM}M
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="1000"
              step="25"
              value={exitValuationM}
              onChange={(e) => setExitValuationM(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>$50M</span>
              <span>$250M (Baseline)</span>
              <span>$1.0B (Unicorn)</span>
            </div>
          </div>

          {/* Slider 2: Years to Exit */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Horizon to Liquidity Event</span>
              <span className="font-mono font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-700">
                {yearsToExit} Years
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="7"
              step="1"
              value={yearsToExit}
              onChange={(e) => setYearsToExit(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>1 Year (Fast M&A)</span>
              <span>4 Years (Normal)</span>
              <span>7 Years (IPO)</span>
            </div>
          </div>
        </div>

        {/* Follow-on & Dilution */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-emerald-400" />
            <span>Follow-On Check & Dilution Shield</span>
          </h3>

          {/* Slider 3: Follow-on Check */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Series B Pro-Rata Follow-On Check</span>
              <span className="font-mono font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded-lg border border-slate-700">
                ${followOnCheckM.toFixed(1)}M Check
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={followOnCheckM}
              onChange={(e) => setFollowOnCheckM(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>$0 (No Follow-on)</span>
              <span>$2.5M (Full Pro-Rata)</span>
              <span>$8.0M (Super Pro-Rata)</span>
            </div>
          </div>

          {/* Slider 4: Subsequent Dilution */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Estimated Future Dilution Rounds</span>
              <span className="font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-lg border border-amber-500/20">
                {futureDilutionPercent}% Dilution
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="40"
              step="5"
              value={futureDilutionPercent}
              onChange={(e) => setFutureDilutionPercent(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>5% (Light ESOP)</span>
              <span>20% (Series B)</span>
              <span>40% (Series B+C)</span>
            </div>
          </div>

          {/* Fund Impact Highlight */}
          <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/40 text-xs text-slate-300 space-y-1.5">
            <div className="flex items-center gap-1.5 text-blue-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Fund Return Impact</span>
            </div>
            <p>
              At a <strong>${exitValuationM}M</strong> exit, this single position returns{' '}
              <strong>${(grossProceeds / 1000000).toFixed(1)}M</strong>, returning{' '}
              <strong>{((grossProceeds / 75000000) * 100).toFixed(0)}%</strong> of Horizon Ventures Fund II's total $75M fund size.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
