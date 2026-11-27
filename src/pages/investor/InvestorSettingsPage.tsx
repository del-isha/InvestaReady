import React, { useState } from 'react';
import {
  Settings,
  Building,
  ShieldCheck,
  KeyRound,
  Users,
  Bell,
  Download,
  Lock,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

export const InvestorSettingsPage: React.FC = () => {
  const [fundName, setFundName] = useState('Horizon Ventures Fund II LP');
  const [vintage, setVintage] = useState('2024');
  const [fundSize, setFundSize] = useState('$75,000,000');
  const [hurdleRate, setHurdleRate] = useState('8.0%');
  const [carriedInterest, setCarriedInterest] = useState('20.0%');
  const [auditor, setAuditor] = useState('Ernst & Young LLP (San Francisco)');

  const [lpEmailDigests, setLpEmailDigests] = useState(true);
  const [runwayAlertMonths, setRunwayAlertMonths] = useState('12');

  const partners = [
    { name: 'Sarah Jenkins', role: 'General Partner', email: 'sarah@horizonvc.com', leadDeals: 'Apex Tech, KitePay, Veritas' },
    { name: 'David Chen', role: 'Partner', email: 'david@horizonvc.com', leadDeals: 'CyberShield Quantum' },
    { name: 'Marcus Vance', role: 'Partner', email: 'marcus@horizonvc.com', leadDeals: 'Luminary Bio, HyperScale Fleet' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Fund Parameters & Investor Settings</h1>
            <Badge variant="brand" size="sm">
              Fund Administration
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Configure fund entity parameters, LP reporting watermarks, portfolio audit triggers, and partner assignments.
          </p>
        </div>

        <button
          onClick={() => alert('Fund parameters updated.')}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
        >
          Save Fund Settings
        </button>
      </div>

      {/* Fund Parameters Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fund Information */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Building className="w-4 h-4 text-blue-400" />
            <span>Fund Vehicle & LP Partnership</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Fund Entity Name</label>
              <input
                type="text"
                value={fundName}
                onChange={(e) => setFundName(e.target.value)}
                className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">Fund Vintage Year</label>
                <input
                  type="text"
                  value={vintage}
                  onChange={(e) => setVintage(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Total Committed Capital</label>
                <input
                  type="text"
                  value={fundSize}
                  onChange={(e) => setFundSize(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">Carried Interest (%)</label>
                <input
                  type="text"
                  value={carriedInterest}
                  onChange={(e) => setCarriedInterest(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Preferred Hurdle Rate (%)</label>
                <input
                  type="text"
                  value={hurdleRate}
                  onChange={(e) => setHurdleRate(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Independent Fund Audit Firm</label>
              <input
                type="text"
                value={auditor}
                onChange={(e) => setAuditor(e.target.value)}
                className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Portfolio Warning Rules */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            <span>Portfolio Alert & Warning Triggers</span>
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">
                Runway Warning Threshold (Months)
              </label>
              <input
                type="text"
                value={runwayAlertMonths}
                onChange={(e) => setRunwayAlertMonths(e.target.value)}
                className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-mono"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Automatically add company to Partner Watchlist when cash runway falls below this buffer.
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer">
                <div>
                  <span className="font-semibold text-white block">Continuous Bank Sync Verification</span>
                  <span className="text-[11px] text-slate-400">Notify partners if any portfolio company drops API bank sync</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer">
                <div>
                  <span className="font-semibold text-white block">LP Portal Dynamic Watermarking</span>
                  <span className="text-[11px] text-slate-400">Embed LP name, IP address and timestamp on downloaded PDFs</span>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Investment Team Roster */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <h3 className="text-sm font-bold text-white mb-4">Investment Committee Partners & Board Seats</h3>
        <div className="divide-y divide-slate-800 text-xs">
          {partners.map((p) => (
            <div key={p.email} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">{p.name}</span>
                <span className="text-slate-400 text-[11px]">{p.email}</span>
              </div>
              <div className="text-right">
                <span className="text-slate-300 block">{p.role}</span>
                <span className="text-[11px] text-blue-400 font-mono">{p.leadDeals}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
