import React, { useState } from 'react';
import {
  Search,
  Filter,
  Building2,
  TrendingUp,
  Flame,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { portfolioCompanies } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';
import { useApp } from '../../context/AppContext';

export const CompaniesPage: React.FC = () => {
  const { setSelectedCompanyId, setInvestorSection } = useApp();
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = portfolioCompanies.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.sector.toLowerCase().includes(search.toLowerCase()) ||
      c.leadPartner.toLowerCase().includes(search.toLowerCase());

    const matchesStage = stageFilter === 'All' || c.stage === stageFilter;
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;

    return matchesSearch && matchesStage && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Portfolio Companies Directory</h1>
            <Badge variant="brand" size="sm">
              {portfolioCompanies.length} Active Investments
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Monitor company financial performance, growth trajectory, and underlying bank record reconciliation status.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search company, sector, lead partner..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-4 text-xs bg-slate-950 text-slate-200 placeholder-slate-500 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="h-9 px-3 text-xs bg-slate-950 text-slate-300 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Stages</option>
            <option value="Seed">Seed</option>
            <option value="Series A">Series A</option>
            <option value="Series B">Series B</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 px-3 text-xs bg-slate-950 text-slate-300 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Performance</option>
            <option value="Outperforming">Outperforming</option>
            <option value="On Track">On Track</option>
            <option value="Watchlist">Watchlist</option>
          </select>
        </div>
      </div>

      {/* Grid of Company Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((company) => (
          <div
            key={company.id}
            className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between group"
          >
            <div>
              {/* Card Top: Logo & Title */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                    {company.logo}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                      {company.name}
                    </h3>
                    <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>{company.stage}</span>
                      <span>•</span>
                      <span>{company.sector}</span>
                    </div>
                  </div>
                </div>

                <Badge
                  variant={
                    company.status === 'Outperforming'
                      ? 'success'
                      : company.status === 'On Track'
                      ? 'brand'
                      : 'warning'
                  }
                  size="sm"
                >
                  {company.status}
                </Badge>
              </div>

              {/* Key Financial KPIs */}
              <div className="grid grid-cols-2 gap-3 my-5 text-xs bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Current ARR</span>
                  <div className="text-base font-bold font-mono text-white mt-0.5">
                    ${(company.arr / 1000000).toFixed(2)}M
                  </div>
                  <span className="text-[10px] text-emerald-400 font-semibold">
                    +{company.yoyGrowth}% YoY
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Monthly Net Burn</span>
                  <div className="text-base font-bold font-mono text-white mt-0.5">
                    ${(company.burnRate / 1000).toFixed(0)}k / mo
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {company.runwayMonths} Mo Runway
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800/80">
                  <span className="text-[10px] text-slate-500 uppercase block">Rule of 40</span>
                  <div className="text-sm font-bold font-mono text-emerald-400 mt-0.5">
                    {company.ruleOf40}%
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800/80">
                  <span className="text-[10px] text-slate-500 uppercase block">Return Multiple (MOIC)</span>
                  <div className="text-sm font-bold font-mono text-white mt-0.5">
                    {company.moic}x <span className="text-slate-400 text-xs">({company.irr}% IRR)</span>
                  </div>
                </div>
              </div>

              {/* Traceability & Audit status */}
              <div className="flex items-center justify-between text-xs text-slate-400 pb-4 border-b border-slate-800/80">
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {company.reconciliationStatus} ({company.traceabilityScore}%)
                </span>
                <span className="text-[11px] text-slate-500">Lead: {company.leadPartner}</span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedCompanyId(company.id);
                  setInvestorSection('performance');
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-sm transition-all text-center"
              >
                Financial Performance
              </button>
              <button
                onClick={() => {
                  setSelectedCompanyId(company.id);
                  setInvestorSection('transparency');
                }}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
                title="View Source Record Traceability"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
