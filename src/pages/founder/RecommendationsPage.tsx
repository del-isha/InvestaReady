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
  category: 'Tax & Deductions' | 'Vendor Renegotiation' | 'Billing & Cash Flow' | 'Cloud Infrastructure';
  title: string;
  impactScore: number; // 1-10
  annualValue: string;
  effort: 'Low' | 'Medium' | 'High';
  description: string;
  status: 'New' | 'In Progress' | 'Completed';
  complianceRef?: string;
}

export const RecommendationsPage: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: 'REC-01',
      category: 'Tax & Deductions',
      title: 'Claim Federal R&D Tax Credit (IRS Form 6765)',
      impactScore: 9.8,
      annualValue: '$124,000 Cash Credit',
      effort: 'Low',
      description:
        'Because your engineering team writes proprietary AI model architectures and distributed algorithms, 72% of payroll qualifies under Section 41. Offsets employer payroll taxes directly via Gusto.',
      status: 'New',
      complianceRef: 'IRC Section 41 / 3111(f) Payroll Tax Credit',
    },
    {
      id: 'REC-02',
      category: 'Billing & Cash Flow',
      title: 'Incentivize Annual Upfront Prepayments with 10% Discount',
      impactScore: 9.2,
      annualValue: '+$420,000 Upfront Cash',
      effort: 'Low',
      description:
        'Converting 30% of monthly paying customers to annual upfront billing increases liquid bank reserves by $420k without taking equity dilution.',
      status: 'In Progress',
      complianceRef: 'ASC 606 Deferred Revenue Standard',
    },
    {
      id: 'REC-03',
      category: 'Vendor Renegotiation',
      title: 'Consolidate Observability Spend from Datadog to Grafana Cloud',
      impactScore: 8.5,
      annualValue: '$34,000 / yr Savings',
      effort: 'Medium',
      description:
        'Current Datadog APM bills are inflated by debug trace retention. Moving to Grafana Cloud or OpenTelemetry collector saves $2,830 monthly.',
      status: 'New',
    },
    {
      id: 'REC-04',
      category: 'Tax & Deductions',
      title: 'State SaaS Sales Tax Exemption Certificates',
      impactScore: 7.8,
      annualValue: '$18,400 / yr Recovery',
      effort: 'Low',
      description:
        'Filing reseller / production exemption certificates with AWS and Google Cloud removes unjust state sales tax charged on wholesale compute pipelines.',
      status: 'New',
      complianceRef: 'California BOE-230 Exemption Certificate',
    },
    {
      id: 'REC-05',
      category: 'Cloud Infrastructure',
      title: 'Activate AWS S3 Intelligent-Tiering on Training Datasets',
      impactScore: 7.2,
      annualValue: '$14,200 / yr Savings',
      effort: 'Low',
      description:
        '84 TB of training embeddings and historical model weights are stored on Standard S3. Enabling auto-tiering to Glacier Instant Retrieval reduces storage costs by 68%.',
      status: 'Completed',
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
              5 High-Impact Actions
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Prioritized tactical improvements across corporate tax credits, vendor contract renegotiations, and working capital acceleration.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="success" size="md">
            <DollarSign className="w-3.5 h-3.5 inline mr-0.5" />
            Total Value: $610,600 Identified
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
                  {rec.complianceRef && (
                    <div className="mt-2 text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Reference: {rec.complianceRef}</span>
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
                      <CheckCircle2 className="w-3.5 h-3.5" /> Completed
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
