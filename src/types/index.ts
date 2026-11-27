export type ViewMode = 'founder' | 'investor';

export type FounderNavSection =
  | 'overview'
  | 'analytics'
  | 'transactions'
  | 'reconciliation'
  | 'optimizer'
  | 'advisor'
  | 'forecasting'
  | 'simulator'
  | 'recommendations'
  | 'reports'
  | 'sharing'
  | 'settings';

export type InvestorNavSection =
  | 'portfolio'
  | 'companies'
  | 'performance'
  | 'transparency'
  | 'reports'
  | 'questions'
  | 'simulator'
  | 'settings';

export interface Transaction {
  id: string;
  date: string;
  vendor: string;
  category: string;
  department: 'Engineering' | 'Sales & Marketing' | 'Operations' | 'G&A' | 'Product';
  amount: number;
  type: 'expense' | 'revenue';
  status: 'reconciled' | 'flagged' | 'pending';
  source: 'Silicon Valley Bank' | 'Stripe' | 'Brex Card' | 'QuickBooks' | 'Mercury';
  verifiedSourceHash: string;
  hasReceipt: boolean;
  notes?: string;
}

export interface MetricSummary {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  trend: 'up' | 'down' | 'neutral';
  subtext?: string;
  sourceVerified?: boolean;
}

export interface CompanyPortfolioItem {
  id: string;
  name: string;
  logo: string;
  stage: 'Seed' | 'Series A' | 'Series B' | 'Growth';
  sector: string;
  arr: number;
  yoyGrowth: number;
  burnRate: number;
  runwayMonths: number;
  ruleOf40: number;
  transparencyScore: number;
  sourceAuditStatus: 'Fully Verified' | 'Partial Sync' | 'Discrepancy Detected';
  leadPartner: string;
  initialInvestment: number;
  currentValuation: number;
  moic: number;
  irr: number;
  status: 'Outperforming' | 'On Track' | 'Watchlist';
}

export interface ExpenseOptimizationItem {
  id: string;
  vendor: string;
  category: string;
  currentAnnualCost: number;
  projectedSavings: number;
  savingsPercentage: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  recommendationType: 'Redundant Tool' | 'Unused Seats' | 'Tier Renegotiation' | 'Billing Cycle Shift';
  description: string;
  actionStatus: 'Pending' | 'Applied' | 'Dismissed';
}

export interface AuditVerificationItem {
  id: string;
  metric: string;
  reportedValue: string;
  auditedValue: string;
  variance: string;
  ledgerProofId: string;
  sourceInstitution: string;
  syncTimestamp: string;
  confidenceScore: number;
  status: 'Verified' | 'Investigating' | 'Resolved';
}
