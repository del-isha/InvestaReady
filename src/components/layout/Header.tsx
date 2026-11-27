import React, { useState } from 'react';
import {
  Search,
  Bell,
  ChevronDown,
  Building,
  ShieldCheck,
  Share2,
  CheckCircle2,
  AlertTriangle,
  Download,
  Command,
  HelpCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { portfolioCompanies } from '../../data/mockData';
import { Badge } from '../common/Badge';

export const Header: React.FC = () => {
  const {
    viewMode,
    setViewMode,
    selectedCompanyId,
    setSelectedCompanyId,
    searchQuery,
    setSearchQuery,
    setFounderSection,
  } = useApp();

  const [showCompanyMenu, setShowCompanyMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const selectedCompany =
    portfolioCompanies.find((c) => c.id === selectedCompanyId) || portfolioCompanies[0];

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-slate-800 bg-[#0b0f19]/90 backdrop-blur-md px-6 flex items-center justify-between">
      {/* Left: Company Selector, Demo Badge & Search */}
      <div className="flex items-center gap-4">
        {/* Company Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowCompanyMenu(!showCompanyMenu)}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-sm font-semibold text-white transition-all shadow-sm"
          >
            <span className="text-base">{selectedCompany.logo}</span>
            <span className="max-w-[150px] truncate">{selectedCompany.name}</span>
            <Badge variant="brand" size="sm">
              {selectedCompany.stage}
            </Badge>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {showCompanyMenu && (
            <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-[#0f172a] border border-slate-800 shadow-2xl py-2 z-50">
              <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Select Company Workspace
              </div>
              {portfolioCompanies.map((comp) => (
                <button
                  key={comp.id}
                  onClick={() => {
                    setSelectedCompanyId(comp.id);
                    setShowCompanyMenu(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-slate-800/80 transition-colors ${
                    comp.id === selectedCompanyId ? 'bg-blue-600/10 text-blue-400' : 'text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="text-base">{comp.logo}</span>
                    <span className="truncate">{comp.name}</span>
                  </div>
                  <span className="text-xs text-slate-400">{comp.stage}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Demo Data Environment Pill */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-400 text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          <span>Demo Workspace</span>
        </div>

        {/* Search Bar */}
        <div className="relative hidden md:flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search transactions, vendors, records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64 lg:w-72 h-9 pl-9 pr-8 text-xs bg-slate-900/90 text-slate-200 placeholder-slate-500 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
          <div className="absolute right-2.5 flex items-center gap-0.5 text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
            <Command className="w-2.5 h-2.5" /> K
          </div>
        </div>
      </div>

      {/* Right: Dual Mode Switcher, Reconciled Status, Actions, Profile */}
      <div className="flex items-center gap-3">
        {/* Equal-Prominence Dual Mode Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setViewMode('founder')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'founder'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>Founder Mode</span>
          </button>
          <button
            onClick={() => setViewMode('investor')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'investor'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Investor Mode</span>
          </button>
        </div>

        {/* Reconciled Records Indicator */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Records Reconciled</span>
        </div>

        {/* Contextual Action */}
        {viewMode === 'founder' ? (
          <button
            onClick={() => setFounderSection('sharing')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 text-xs font-semibold transition-all"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Investor Sharing</span>
          </button>
        ) : (
          <button
            onClick={() => alert('Diligence summary exported.')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 text-xs font-semibold transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Summary</span>
          </button>
        )}

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all relative"
            title="Expense & Anomaly Alerts"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#0f172a] border border-slate-800 shadow-2xl py-3 px-4 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Expense Intelligence Alerts
                </span>
                <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full font-medium">
                  3 Flagged
                </span>
              </div>
              <div className="mt-3 space-y-3">
                <div className="flex items-start gap-2.5 text-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-200 block">
                      Datadog Ingestion Spike
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      Spend increased by 28% ($1,812 over baseline) due to debug logs.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-200 block">
                      Stripe Payout Reconciled
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      $88,500 net settlement matched to bank statement inflow.
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-xs">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-200 block">
                      Potential Duplicate Tool
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      Notion and Confluence active across separate teams.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-xs text-white shadow-md">
            {viewMode === 'founder' ? 'AL' : 'SJ'}
          </div>
          <div className="hidden xl:block text-left">
            <div className="text-xs font-semibold text-white">
              {viewMode === 'founder' ? 'Alex Larson' : 'Sarah Jenkins'}
            </div>
            <div className="text-[10px] text-slate-400">
              {viewMode === 'founder' ? 'Founder & CEO' : 'Investment Partner'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
