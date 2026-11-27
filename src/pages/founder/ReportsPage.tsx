import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  Share2,
  Printer,
  Calendar,
  CheckCircle2,
  Building,
  FileText,
  PieChart as PieIcon,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

export const ReportsPage: React.FC = () => {
  const [activeReportTab, setActiveReportTab] = useState<'pnl' | 'balance' | 'cashflow' | 'captable'>('pnl');

  const pnlStatements = [
    { section: 'Revenue', items: [
      { name: 'SaaS Enterprise Subscription Revenue', q1: '$683,000', q2: '$815,000', q3: '$943,000', ytd: '$2,441,000' },
      { name: 'Professional Services & Deployment Pilots', q1: '$42,000', q2: '$65,000', q3: '$85,000', ytd: '$192,000' },
      { name: 'Total Recognized Revenue', q1: '$725,000', q2: '$880,000', q3: '$1,028,000', ytd: '$2,633,000', isTotal: true },
    ]},
    { section: 'Cost of Goods Sold (COGS)', items: [
      { name: 'Hosting & Cloud Infrastructure (AWS / GCP)', q1: '$92,000', q2: '$110,000', q3: '$126,000', ytd: '$328,000' },
      { name: 'Third-Party AI API Consumption (OpenAI / Anthropic)', q1: '$28,000', q2: '$34,000', q3: '$38,000', ytd: '$100,000' },
      { name: 'Customer Support & Onboarding Salaries', q1: '$32,000', q2: '$38,000', q3: '$42,000', ytd: '$112,000' },
      { name: 'Total COGS', q1: '$152,000', q2: '$182,000', q3: '$206,000', ytd: '$540,000', isTotal: true },
    ]},
    { section: 'Gross Profit', items: [
      { name: 'Gross Profit (GAAP)', q1: '$573,000 (79.0%)', q2: '$698,000 (79.3%)', q3: '$822,000 (80.0%)', ytd: '$2,093,000 (79.5%)', isTotal: true },
    ]},
    { section: 'Operating Expenses (OpEx)', items: [
      { name: 'Research & Development (Engineering)', q1: '$480,000', q2: '$510,000', q3: '$535,000', ytd: '$1,525,000' },
      { name: 'Sales & Marketing', q1: '$310,000', q2: '$345,000', q3: '$380,000', ytd: '$1,035,000' },
      { name: 'General & Administrative (G&A, Legal, Rent)', q1: '$130,000', q2: '$142,000', q3: '$148,000', ytd: '$420,000' },
      { name: 'Total Operating Expenses', q1: '$920,000', q2: '$997,000', q3: '$1,063,000', ytd: '$2,980,000', isTotal: true },
    ]},
    { section: 'Operating Income', items: [
      { name: 'Net Operating Loss (EBITDA)', q1: '-$347,000', q2: '-$299,000', q3: '-$241,000', ytd: '-$887,000', isTotal: true },
    ]}
  ];

  const capTable = [
    { shareholder: 'Alex Larson (Founder & CEO)', class: 'Common Stock', shares: '4,200,000', ownership: '42.0%', investment: '$42,000' },
    { shareholder: 'Priya Sharma (Co-Founder & CTO)', class: 'Common Stock', shares: '2,800,000', ownership: '28.0%', investment: '$28,000' },
    { shareholder: 'Horizon Ventures (Lead Series A)', class: 'Series A Preferred', shares: '1,500,000', ownership: '15.0%', investment: '$3,500,000' },
    { shareholder: 'FirstRound Syndicate (Seed Lead)', class: 'Series Seed Preferred', shares: '700,000', ownership: '7.0%', investment: '$1,200,000' },
    { shareholder: 'Employee Stock Option Pool (ESOP)', class: 'Options Reserved', shares: '800,000', ownership: '8.0%', investment: 'N/A' },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Financial Reports & Statements</h1>
            <Badge variant="brand" size="sm">
              GAAP & Audit Ready
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Certified financial statements generated directly from reconciled bank feeds and general ledger double entries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all">
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF Package</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export Excel (XLSX)</span>
          </button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xs">
        <button
          onClick={() => setActiveReportTab('pnl')}
          className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
            activeReportTab === 'pnl'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Income Statement (P&L)
        </button>
        <button
          onClick={() => setActiveReportTab('balance')}
          className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
            activeReportTab === 'balance'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Balance Sheet
        </button>
        <button
          onClick={() => setActiveReportTab('cashflow')}
          className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
            activeReportTab === 'cashflow'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Statement of Cash Flows
        </button>
        <button
          onClick={() => setActiveReportTab('captable')}
          className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
            activeReportTab === 'captable'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Capitalization Table (Cap Table)
        </button>
      </div>

      {/* P&L Statement View */}
      {activeReportTab === 'pnl' && (
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 overflow-x-auto">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Apex Technologies Inc. — Statement of Operations (P&L)</h3>
              <p className="text-[11px] text-slate-400">For the Periods Ended Q1, Q2, Q3 2026 (In USD, Accrual Basis)</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Bank Feed Verified
              </span>
            </div>
          </div>

          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-2.5 font-semibold">Line Item</th>
                <th className="py-2.5 font-semibold text-right">Q1 2026</th>
                <th className="py-2.5 font-semibold text-right">Q2 2026</th>
                <th className="py-2.5 font-semibold text-right">Q3 2026</th>
                <th className="py-2.5 font-semibold text-right">2026 YTD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {pnlStatements.map((section) => (
                <React.Fragment key={section.section}>
                  <tr className="bg-slate-950/40">
                    <td colSpan={5} className="py-2 px-1 text-slate-300 font-sans font-bold text-xs uppercase tracking-wide">
                      {section.section}
                    </td>
                  </tr>
                  {section.items.map((item) => (
                    <tr
                      key={item.name}
                      className={item.isTotal ? 'font-bold bg-slate-800/30 text-white' : 'text-slate-300'}
                    >
                      <td className="py-2 px-3 font-sans">{item.name}</td>
                      <td className="py-2 px-3 text-right">{item.q1}</td>
                      <td className="py-2 px-3 text-right">{item.q2}</td>
                      <td className="py-2 px-3 text-right">{item.q3}</td>
                      <td className="py-2 px-3 text-right text-blue-400">{item.ytd}</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Cap Table View */}
      {activeReportTab === 'captable' && (
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 overflow-x-auto">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Fully Diluted Cap Table Overview</h3>
              <p className="text-[11px] text-slate-400">Total Authorized: 12,000,000 • Issued & Outstanding: 10,000,000 Shares</p>
            </div>
            <Badge variant="brand" size="sm">Series A Round Form C</Badge>
          </div>

          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-3 font-semibold">Shareholder / Investor</th>
                <th className="py-3 font-semibold">Security Class</th>
                <th className="py-3 font-semibold text-right">Shares Held</th>
                <th className="py-3 font-semibold text-right">Fully Diluted %</th>
                <th className="py-3 font-semibold text-right">Capital Invested</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {capTable.map((share) => (
                <tr key={share.shareholder} className="hover:bg-slate-800/30">
                  <td className="py-3 text-white font-sans font-medium">{share.shareholder}</td>
                  <td className="py-3 text-slate-400 font-sans">{share.class}</td>
                  <td className="py-3 text-right text-slate-200">{share.shares}</td>
                  <td className="py-3 text-right text-emerald-400 font-bold">{share.ownership}</td>
                  <td className="py-3 text-right text-slate-300">{share.investment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Balance Sheet Preview */}
      {activeReportTab === 'balance' && (
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white">Consolidated Balance Sheet (Snapshot)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-3 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="font-bold text-blue-400 uppercase tracking-wider text-[10px] block">ASSETS</span>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-300">Cash and Cash Equivalents (SVB)</span>
                <span className="font-mono text-white font-bold">$1,840,000</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-300">Short-Term Treasury Reserves (Mercury)</span>
                <span className="font-mono text-white font-bold">$640,000</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-300">Accounts Receivable (Net)</span>
                <span className="font-mono text-white font-bold">$142,000</span>
              </div>
              <div className="flex justify-between pt-2 font-bold text-emerald-400">
                <span>TOTAL CURRENT ASSETS</span>
                <span className="font-mono">$2,622,000</span>
              </div>
            </div>

            <div className="space-y-3 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="font-bold text-amber-400 uppercase tracking-wider text-[10px] block">LIABILITIES & EQUITY</span>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-300">Accounts Payable (Trade)</span>
                <span className="font-mono text-white font-bold">$48,000</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-300">Accrued Payroll & Benefits</span>
                <span className="font-mono text-white font-bold">$56,000</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-300">Stockholders' Equity</span>
                <span className="font-mono text-white font-bold">$2,518,000</span>
              </div>
              <div className="flex justify-between pt-2 font-bold text-amber-400">
                <span>TOTAL LIABILITIES & EQUITY</span>
                <span className="font-mono">$2,622,000</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cash Flow Preview */}
      {activeReportTab === 'cashflow' && (
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3 text-xs">
          <h3 className="text-sm font-bold text-white">Statement of Cash Flows (Monthly Average)</h3>
          <div className="divide-y divide-slate-800">
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-300">Net Cash Used in Operating Activities</span>
              <span className="font-mono font-bold text-rose-400">-$84,000 / mo</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-300">Cash Flow from Investing Activities (Equipment & Patents)</span>
              <span className="font-mono font-bold text-slate-300">-$3,500 / mo</span>
            </div>
            <div className="py-2.5 flex justify-between">
              <span className="text-slate-300">Cash Flow from Financing Activities (Yields & Treasury)</span>
              <span className="font-mono font-bold text-emerald-400">+$2,800 / mo</span>
            </div>
            <div className="py-2.5 flex justify-between font-bold text-white pt-3">
              <span>Net Monthly Change in Cash</span>
              <span className="font-mono text-rose-400">-$84,700</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
