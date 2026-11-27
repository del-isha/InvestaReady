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
  sourceRecordRef: string;
  sourceType: string;
  hasReceipt: boolean;
  notes?: string;
  calculationTrace?: string;
}

export interface MetricSummary {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  trend: 'up' | 'down' | 'neutral';
  subtext?: string;
  traceable?: boolean;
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
  traceabilityScore: number;
  reconciliationStatus: 'Reconciled to Bank Records' | 'Pending Monthly Statements' | 'Discrepancy Under Review';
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
  recommendationType:
    | 'Duplicate Subscription'
    | 'Overlapping Tool'
    | 'Unused Seats'
    | 'Contract Renegotiation'
    | 'Billing Cycle Shift'
    | 'Unusual Recurring Cost';
  evidence: string;
  actionStatus: 'Pending Review' | 'Approved' | 'Dismissed';
}

export interface FinancialTraceabilityItem {
  id: string;
  metric: string;
  reportedValue: string;
  sourceCalculatedValue: string;
  variance: string;
  calculationFormula: string;
  contributingRecordsCount: number;
  sourceInstitution: string;
  sourceRecordRef: string;
  reconciliationStatus: 'Reconciled' | 'Under Review' | 'Variance Explained';
  lastReconciledDate: string;
}
