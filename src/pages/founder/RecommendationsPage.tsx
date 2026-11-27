import React, { useState } from 'react';
import {
  Lightbulb,
  Award,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  FileCheck,
  Calendar,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';

interface Recommendation {
  id: string;
  category: 'Contract Renegotiation' | 'Billing & Cash Flow' | 'SaaS Consolidation' | 'Cloud Infrastructure';
  title: string;
  impactScore: number; // 1-10
  annualValue: string;
  effort: 'Low' | 'Medium' | 'High';
  description: string;
  status: 'New' | 'In Progress' | 'Completed';
  actionableStep?: string;
}

export const RecommendationsPage: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: 'REC-01',
      category: 'Billing & Cash Flow',
      title: 'Incentivize Customer Annual Upfront Prepayments with 10% Discount',
      impactScore: 9.4,
      annualValue: '+$420,000 Upfront Cash',
      effort: 'Low',
      description:
        'Converting 30% of monthly subscription accounts to annual upfront invoicing accelerates cash inflow into operating reserves, extending runway without equity dilution.',
      status: 'In Progress',
      actionableStep: 'Enable annual billing option on customer renewal invoices with automated 10% discount toggle.',
    },
    {
      id: 'REC-02',
      category: 'SaaS Consolidation',
      title: 'Consolidate Overlapping Monitoring Spend from Datadog to Unified Platform',
      impactScore: 8.8,
      annualValue: '~$34,000 / yr Estimated Savings',
      effort: 'Medium',
      description:
        'Custom metric ingestion and debug logs currently account for ~35% of monthly observability spend. Filtering staging logs and consolidating tools reduces recurring monthly charges.',
      status: 'New',
      actionableStep: 'Audit dev-cluster log pipelines and set retention caps to 7 days.',
    },
    {
      id: 'REC-03',
      category: 'Contract Renegotiation',
      title: 'Right-Size Enterprise CRM License Tiers Based on Active Usage',
      impactScore: 8.2,
      annualValue: '~$22,400 / yr Estimated Savings',
      effort: 'Low',
      description:
        'Advanced behavioral reporting and custom event add-ons show zero team usage over the last 90 days. Switching to the standard tier lowers the monthly software commitment.',
      status: 'New',
      actionableStep: 'Request plan tier adjustment on the upcoming quarterly contract renewal.',
    },
    {
      id: 'REC-04',
      category: 'Cloud Infrastructure',
      title: 'Automate Cold Storage Tiering on Historical Datasets',
      impactScore: 7.9,
      annualValue: '~$14,200 / yr Estimated Savings',
      effort: 'Low',
      description:
        'Over 80 TB of historical training embeddings and archived assets reside on high-frequency standard storage tiers. Enabling lifecycle rules to cold storage reduces storage costs by ~65%.',
      status: 'Completed',
      actionableStep: 'Applied automated 30-day lifecycle rule to deep archive buckets.',
    },
    {
      id: 'REC-05',
      category: 'SaaS Consolidation',
      title: 'Remove Inactive Workspace & Productivity Software Seats',
      impactScore: 7.4,
      annualValue: '~$10,080 / yr Estimated Savings',
      effort: 'Low',
      description:
        '14 team workspace licenses have had zero login activity for over 60 days following team transitions. Reclaiming these licenses avoids recurring idle seat charges.',
      status: 'New',
      actionableStep: 'Deprovision unassigned accounts in admin settings.',
    },
  ]);

  const handleStatusChange = (id: string, status: Recommendation['status']) => {
    setRecommendations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white tracking-tight">Financial Intelligence Recommendations</h1>
            <Badge variant="brand" size="sm">
              5 Actionable Opportunities
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Prioritized operational improvements across vendor contract renegotiation, tool consolidation, and working capital acceleration.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="neutral" size="md">
            <DollarSign className="w-3.5 h-3.5 inline mr-0.5 text-emerald-400" />
            Estimated Annual Impact: ~$500k+ Cash & Savings
          </Badge>
        </div>
      </div>

      {/* Recommendations Cards Grid */}
      <div className="space-y-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className={`p-6 rounded-2xl border transition-all ${
              rec.status === 'Completed'
                ? 'bg-slate-900/40 border-slate-800/60 opacity-80'
                : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-slate-500 font-bold">{rec.id}</span>
                    <Badge variant="brand" size="sm">
                      {rec.category}
                    </Badge>
                    <Badge
                      variant={
                        rec.effort === 'Low'
                          ? 'success'
                          : rec.effort === 'Medium'
                          ? 'warning'
                          : 'danger'
                      }
                      size="sm"
                    >
                      {rec.effort} Effort
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold text-white mt-1.5">{rec.title}</h3>
                  <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                    {rec.description}
                  </p>
                  {rec.actionableStep && (
                    <div className="mt-2 text-[11px] text-slate-400 flex items-center gap-1 font-sans">
                      <span className="font-semibold text-slate-300">Action Step:</span>
                      <span>{rec.actionableStep}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Estimated Value & Action */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-800">
                <div className="text-left lg:text-right">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                    Estimated Benefit
                  </span>
                  <div className="text-lg font-bold font-mono text-emerald-400">
                    {rec.annualValue}
                  </div>
                  <span className="text-[10px] text-slate-400">
                    Priority Score: <strong>{rec.impactScore} / 10</strong>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {rec.status === 'Completed' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Actioned
                    </span>
                  ) : rec.status === 'In Progress' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-blue-400 font-semibold bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/20">
                      In Progress
                    </span>
                  ) : (
                    <button
                      onClick={() => handleStatusChange(rec.id, 'In Progress')}
                      className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-sm transition-all"
                    >
                      Begin Implementation
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
