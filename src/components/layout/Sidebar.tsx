import React from 'react';
import {
  LayoutDashboard,
  BarChart3,
  Receipt,
  Scale,
  Zap,
  Bot,
  TrendingUp,
  Sliders,
  Lightbulb,
  FileSpreadsheet,
  Share2,
  Settings,
  LayoutGrid,
  Building2,
  LineChart,
  ShieldCheck,
  FolderArchive,
  MessageSquareQuote,
  Calculator,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FounderNavSection, InvestorNavSection } from '../../types';

export const Sidebar: React.FC = () => {
  const {
    viewMode,
    founderSection,
    setFounderSection,
    investorSection,
    setInvestorSection,
    setViewMode,
  } = useApp();

  const founderNavItems: { id: FounderNavSection; label: string; icon: any; badge?: string }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'analytics', label: 'Financial Analytics', icon: BarChart3 },
    { id: 'transactions', label: 'Transactions', icon: Receipt, badge: '12' },
    { id: 'reconciliation', label: 'Reconciliation', icon: Scale, badge: 'Matched' },
    { id: 'optimizer', label: 'AI Expense Optimizer', icon: Zap, badge: 'Est. $143k' },
    { id: 'advisor', label: 'AI Financial Advisor', icon: Bot, badge: 'Copilot' },
    { id: 'forecasting', label: '12-Month Forecasting', icon: TrendingUp },
    { id: 'simulator', label: 'Scenario Simulator', icon: Sliders },
    { id: 'recommendations', label: 'Recommendations', icon: Lightbulb, badge: '5 New' },
    { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
    { id: 'sharing', label: 'Investor Sharing', icon: Share2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const investorNavItems: { id: InvestorNavSection; label: string; icon: any; badge?: string }[] = [
    { id: 'portfolio', label: 'Portfolio Overview', icon: LayoutGrid },
    { id: 'companies', label: 'Companies', icon: Building2, badge: '6' },
    { id: 'performance', label: 'Financial Performance', icon: LineChart },
    { id: 'transparency', label: 'Financial Transparency', icon: ShieldCheck, badge: 'Traceable' },
    { id: 'reports', label: 'Reports', icon: FolderArchive },
    { id: 'questions', label: 'Founder Q&A', icon: MessageSquareQuote, badge: '1 Pending' },
    { id: 'simulator', label: 'Investment Simulator', icon: Calculator },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 h-screen sticky top-0 flex flex-col justify-between border-r border-slate-800 bg-[#090d16] select-none z-40">
      <div>
        {/* Brand Logo & Tagline */}
        <div className="p-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-400 p-[1.5px] shadow-lg shadow-blue-500/20">
              <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-blue-400" />
              </div>
            </div>
            <div>
              <div className="text-sm font-black tracking-wider text-white uppercase flex items-center gap-1.5">
                <span>INVESTOR</span>
                <span className="text-blue-400">READY</span>
              </div>
              <div className="text-[10px] text-slate-400 font-medium">Financial Intelligence</div>
            </div>
          </div>
          <p className="mt-2 text-[11px] text-slate-400 leading-tight">
            Know your money. Optimize your business. Earn investor trust.
          </p>
        </div>

        {/* Navigation Section Title */}
        <div className="px-5 pt-4 pb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            {viewMode === 'founder' ? 'Founder Mode' : 'Investor Mode'}
          </span>
          <span className="text-[10px] text-blue-400 font-semibold px-1.5 py-0.5 rounded bg-blue-500/10">
            {viewMode === 'founder' ? '12 Modules' : '8 Modules'}
          </span>
        </div>

        {/* Nav List */}
        <nav className="px-3 space-y-1 overflow-y-auto max-h-[calc(100vh-250px)]">
          {viewMode === 'founder'
            ? founderNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = founderSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setFounderSection(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-800 text-blue-400 group-hover:bg-slate-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })
            : investorNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = investorSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setInvestorSection(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all group ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-800 text-blue-400 group-hover:bg-slate-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
        </nav>
      </div>

      {/* Bottom Switch Card & Traceability Summary */}
      <div className="p-4 border-t border-slate-800/80 bg-[#070a12]">
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-semibold text-slate-300">
              {viewMode === 'founder' ? 'Founder Experience' : 'Investor Experience'}
            </span>
            <span className="text-[10px] text-blue-400 font-mono">Traceable</span>
          </div>
          <p className="text-[11px] text-slate-400 mb-2">
            {viewMode === 'founder'
              ? 'Switch to explore how investors view your metrics.'
              : 'Switch to review internal founder operations.'}
          </p>
          <button
            onClick={() => setViewMode(viewMode === 'founder' ? 'investor' : 'founder')}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 text-xs font-semibold transition-all"
          >
            <span>Switch to {viewMode === 'founder' ? 'Investor' : 'Founder'} Mode</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
