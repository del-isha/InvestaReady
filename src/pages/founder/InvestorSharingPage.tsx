import React, { useState } from 'react';
import {
  Share2,
  Lock,
  KeyRound,
  ShieldCheck,
  Eye,
  Clock,
  Copy,
  Check,
  Globe,
  UserCheck,
  FileText,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

export const InvestorSharingPage: React.FC = () => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [watermarkEnabled, setWatermarkEnabled] = useState(true);
  const [requireNda, setRequireNda] = useState(true);
  const [expiryDays, setExpiryDays] = useState('14');
  const [selectedTier, setSelectedTier] = useState<'institutional' | 'angels' | 'prospective'>('institutional');

  const activeLinks = [
    {
      id: 'LINK-881',
      recipient: 'Horizon Ventures (Lead Series A)',
      tier: 'Institutional Diligence',
      permissions: 'Reconciled Statements + Cap Table + GL Records',
      created: 'Nov 12, 2026',
      expiresIn: '24 days left',
      viewsCount: 18,
      status: 'Active',
      ndaSigned: true,
    },
    {
      id: 'LINK-882',
      recipient: 'FirstRound Syndicate LPs',
      tier: 'Syndicate & Angel View',
      permissions: 'Summary P&L + Growth Metrics (Redacted Vendors)',
      created: 'Nov 18, 2026',
      expiresIn: '7 days left',
      viewsCount: 9,
      status: 'Active',
      ndaSigned: true,
    },
    {
      id: 'LINK-883',
      recipient: 'Growth Fund Investment Team',
      tier: 'Prospective Diligence (Watermarked)',
      permissions: '12-Month Historicals + Unit Economics',
      created: 'Nov 24, 2026',
      expiresIn: '11 days left',
      viewsCount: 4,
      status: 'Active',
      ndaSigned: true,
    },
  ];

  const accessAuditLogs = [
    {
      id: 'LOG-01',
      investor: 'Sarah Jenkins (Horizon Ventures)',
      action: 'Inspected October 2026 Stripe Payout Settlement Record #STRIPE-BATCH-202610-314K',
      ip: '198.51.100.44 (San Francisco, CA)',
      time: '12 minutes ago',
      verified: true,
    },
    {
      id: 'LOG-02',
      investor: 'Marcus Vance (Horizon Ventures)',
      action: 'Exported GAAP P&L Statement (Q1-Q3 2026 PDF)',
      ip: '198.51.100.12 (Palo Alto, CA)',
      time: '2 hours ago',
      verified: true,
    },
    {
      id: 'LOG-03',
      investor: 'David Chen (Syndicate Member)',
      action: 'Viewed Cash Runway Forecasting Monte Carlo chart',
      ip: '203.0.113.89 (New York, NY)',
      time: 'Yesterday at 4:15 PM',
      verified: true,
    },
  ];

  const handleCopy = () => {
    navigator.clipboard?.writeText('https://investor-ready.com/portal/apex-tech/diligence-auth-9021');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Investor Sharing & Granular Data Room</h1>
            <Badge variant="brand" size="sm">
              End-to-End Encrypted
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Safely share verified financial metrics with prospective investors, lead VCs, and board observers with granular access control.
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
        >
          {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copiedLink ? 'Copied Secure Link!' : 'Copy Active Data Room Link'}</span>
        </button>
      </div>

      {/* Sharing Link Creator Panel */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-bold text-white">Generate Custom Investor Access Link</h3>
          </div>
          <Badge variant="success" size="sm">
            Watermark & Dynamic NDA Enabled
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Tier Selector */}
          <div>
            <label className="text-slate-400 font-medium block mb-1.5">Permission Tier</label>
            <select
              value={selectedTier}
              onChange={(e: any) => setSelectedTier(e.target.value)}
              className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="institutional">Lead Institutional (Full Hashes & Cap Table)</option>
              <option value="angels">Syndicate / Angels (Summary & Financials)</option>
              <option value="prospective">Prospective Diligence (Watermarked Teaser)</option>
            </select>
          </div>

          {/* Expiration */}
          <div>
            <label className="text-slate-400 font-medium block mb-1.5">Link Expiration</label>
            <select
              value={expiryDays}
              onChange={(e) => setExpiryDays(e.target.value)}
              className="w-full h-9 px-3 bg-slate-950 text-slate-200 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="7">Expires in 7 Days</option>
              <option value="14">Expires in 14 Days</option>
              <option value="30">Expires in 30 Days</option>
              <option value="90">Expires in 90 Days</option>
            </select>
          </div>

          {/* Recipient Domain restriction */}
          <div>
            <label className="text-slate-400 font-medium block mb-1.5">
              Domain Gate (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. @sequoiacap.com, @a16z.com"
              className="w-full h-9 px-3 bg-slate-950 text-slate-200 placeholder-slate-500 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-300">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={requireNda}
              onChange={(e) => setRequireNda(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0 cursor-pointer"
            />
            <span>Require 1-Click Electronic NDA Signature</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={watermarkEnabled}
              onChange={(e) => setWatermarkEnabled(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-0 cursor-pointer"
            />
            <span>Burn Viewer Email Watermark into All Pages</span>
          </label>
        </div>
      </div>

      {/* Active Shared Links */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <h3 className="text-sm font-bold text-white mb-4">Active Investor Access Portals</h3>
        <div className="space-y-3">
          {activeLinks.map((link) => (
            <div
              key={link.id}
              className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-white text-sm">{link.recipient}</span>
                  <Badge variant="brand" size="sm">
                    {link.tier}
                  </Badge>
                  {link.ndaSigned && (
                    <Badge variant="success" size="sm">
                      <ShieldCheck className="w-3 h-3 inline mr-1" /> NDA Signed
                    </Badge>
                  )}
                </div>
                <p className="text-slate-400">{link.permissions}</p>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-500">
                  <span>Created: {link.created}</span>
                  <span>•</span>
                  <span>Expires: {link.expiresIn}</span>
                  <span>•</span>
                  <span className="text-blue-400 font-semibold">{link.viewsCount} View Sessions</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition-all"
                >
                  Copy Link
                </button>
                <button
                  onClick={() => alert(`Revoked access for ${link.recipient}`)}
                  className="px-3 py-1.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 font-semibold transition-all border border-rose-900/40"
                >
                  Revoke
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Investor Access Audit Trail */}
      <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-white">Real-Time Diligence Access Logs</h3>
            <p className="text-xs text-slate-400">Auditable tamper-evident record of all investor document views</p>
          </div>
          <Badge variant="brand" size="sm">
            Live Stream
          </Badge>
        </div>

        <div className="divide-y divide-slate-800 text-xs">
          {accessAuditLogs.map((log) => (
            <div key={log.id} className="py-3 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{log.investor}</span>
                  <span className="text-[10px] text-slate-500 font-mono">{log.ip}</span>
                </div>
                <p className="text-slate-300 mt-0.5">{log.action}</p>
              </div>
              <div className="text-right">
                <span className="text-slate-400 text-[11px] block">{log.time}</span>
                <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 justify-end">
                  <ShieldCheck className="w-3 h-3" /> Log Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
