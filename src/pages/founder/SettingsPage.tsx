import React, { useState } from 'react';
import {
  Settings,
  Building,
  CreditCard,
  Users,
  Bell,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
  Lock,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

export const SettingsPage: React.FC = () => {
  const [companyName, setCompanyName] = useState('Apex Technologies Inc.');
  const [legalEntity, setLegalEntity] = useState('Delaware C-Corporation');
  const [ein, setEin] = useState('88-4920192');
  const [fiscalYearEnd, setFiscalYearEnd] = useState('December 31');
  const [currency, setCurrency] = useState('USD ($)');

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackAlerts, setSlackAlerts] = useState(true);
  const [anomalyThreshold, setAnomalyThreshold] = useState('$1,500');

  const integrations = [
    { name: 'Silicon Valley Bank', type: 'Primary Checking (..9102)', status: 'Connected', lastSync: '12m ago', active: true },
    { name: 'Mercury Treasury', type: 'Reserve & Money Market', status: 'Connected', lastSync: '12m ago', active: true },
    { name: 'Stripe Payments', type: 'B2B Billing Settlement', status: 'Connected', lastSync: '15m ago', active: true },
    { name: 'Brex Corporate Card', type: 'Credit Line & Expenses', status: 'Connected', lastSync: '5m ago', active: true },
    { name: 'QuickBooks Online', type: 'General Ledger Chart of Accounts', status: 'Connected', lastSync: '1h ago', active: true },
    { name: 'Gusto Payroll', type: 'Payroll & Employee Benefits', status: 'Connected', lastSync: '2h ago', active: true },
  ];

  const teamMembers = [
    { name: 'Alex Larson', email: 'alex@apextech.ai', role: 'Founder & CEO (Owner)', access: 'Admin / Signer' },
    { name: 'Priya Sharma', email: 'priya@apextech.ai', role: 'Co-Founder & CTO', access: 'Admin' },
    { name: 'Elena Rostova', email: 'elena@summitcpa.com', role: 'Fractional CFO / Bookkeeper', access: 'Accounting Editor' },
    { name: 'Sarah Jenkins', email: 'sarah@horizonvc.com', role: 'Lead Series A Investor', access: 'Board Observer (Read-Only)' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Organization & Platform Settings</h1>
            <Badge variant="brand" size="sm">
              SOC 2 Type II
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Configure company identity, bank feeds, accounting ledger integrations, and team permissions.
          </p>
        </div>

        <button
          onClick={() => alert('Settings successfully updated.')}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
        >
          Save Changes
        </button>
      </div>

      {/* Grid: Company Profile & Financial Parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Profile */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Building className="w-4 h-4 text-blue-400" />
            <span>Corporate Identity & Legal Info</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Company Legal Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">Legal Structure</label>
                <input
                  type="text"
                  value={legalEntity}
                  onChange={(e) => setLegalEntity(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Tax EIN</label>
                <input
                  type="text"
                  value={ein}
                  onChange={(e) => setEin(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">Fiscal Year-End</label>
                <input
                  type="text"
                  value={fiscalYearEnd}
                  onChange={(e) => setFiscalYearEnd(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Base Currency</label>
                <input
                  type="text"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Anomaly & Alert Rules */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            <span>Financial Anomaly Detection & Alerts</span>
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">
                Vendor Overage Anomaly Trigger
              </label>
              <input
                type="text"
                value={anomalyThreshold}
                onChange={(e) => setAnomalyThreshold(e.target.value)}
                className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 font-mono"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">
                Flag any credit card or wire charge exceeding historical 90-day average by this amount.
              </span>
            </div>

            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer">
                <div>
                  <span className="font-semibold text-white block">Email Intelligence Digest</span>
                  <span className="text-[11px] text-slate-400">Weekly burn rate and runway updates</span>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800 cursor-pointer">
                <div>
                  <span className="font-semibold text-white block">Slack Finance Alerts Webhook</span>
                  <span className="text-[11px] text-slate-400">Immediate alerts for unverified bank withdrawals</span>
                </div>
                <input
                  type="checkbox"
                  checked={slackAlerts}
                  onChange={(e) => setSlackAlerts(e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Connected Financial Feeds */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Connected Financial Feeds & Integrations</h3>
            <p className="text-xs text-slate-400">Direct read-only OAuth and OpenBanking API webhooks</p>
          </div>
          <button className="text-xs text-blue-400 font-semibold hover:underline">
            + Connect New Bank Account
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {integrations.map((item) => (
            <div
              key={item.name}
              className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-semibold text-white block">{item.name}</span>
                <span className="text-[11px] text-slate-400">{item.type}</span>
                <span className="text-[10px] text-slate-500 block mt-1">Sync: {item.lastSync}</span>
              </div>
              <Badge variant="success" size="sm" dot>
                {item.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Team & Role Permissions */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <h3 className="text-sm font-bold text-white mb-4">Team Members & Governance Access</h3>
        <div className="divide-y divide-slate-800 text-xs">
          {teamMembers.map((member) => (
            <div key={member.email} className="py-3 flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">{member.name}</span>
                <span className="text-slate-400 text-[11px]">{member.email}</span>
              </div>
              <div className="text-right">
                <span className="text-slate-300 block">{member.role}</span>
                <Badge variant="brand" size="sm">
                  {member.access}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
