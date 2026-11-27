# INVESTOR-READY
> **"Know your money. Optimize your business. Earn investor trust."**

Investor-Ready is an institutional-grade, AI-powered Financial Intelligence and Transparency Platform designed with two interconnected experiences sharing a unified design language:

1. **Business Financial Intelligence (Founder Experience)**: Empowering founders and business operators to understand financial health, analyze burn velocity, optimize vendor expenditures, simulate scenarios, and share audit-ready data.
2. **Investor Intelligence (Investor Experience)**: Enabling venture capital partners and angel syndicates to monitor portfolio companies, benchmark growth against industry metrics, review cryptographic source ledger proofs, and simulate follow-on investments.

---

## Architecture & Product Structure

### A. Founder / Business Dashboard (12 Modules)
1. **Overview**: Financial KPI cards (ARR, Net Burn, Liquid Runway, Transparency Index), interactive revenue vs expense charts, spend by department, recent verified transactions, and financial health scorecard.
2. **Financial Analytics**: SaaS unit economics (CAC, LTV, LTV:CAC, NRR), EBITDA progression, vendor drift analysis, department burn allocation, and date range filters (30D, Q3, Q4, YTD, TTM).
3. **Transactions**: General ledger table with search, category/department filters, source labels (SVB, Mercury, Stripe, Brex), cryptographic SHA-256 proofs, and an interactive slide-out **Transaction Proof Drawer**.
4. **Reconciliation**: Statement upload drag-and-drop zone, automated double-entry matching engine, discrepancy resolution queue with variance explainers, and live bank feed sync indicators.
5. **Expense Optimizer**: Burn audit identifying SaaS leakages, unallocated software seats, redundant tools (Notion vs Confluence), and cloud compute reservation discounts ($143k+ identified annual savings).
6. **AI Financial Advisor**: Continuous conversational copilot grounded in verified bank data, prompt suggestions, risk assessments, and structured recommendations.
7. **Forecasting**: 12-to-24 month runway projections, Monte Carlo multi-model switcher (Base, Conservative, Aggressive), and cash-zero/breakeven milestone trackers.
8. **Scenario Simulator**: Real-time sensitivity sliders for headcount hires, average salary, ACV pricing shifts, marketing budget, and monthly churn rates.
9. **Recommendations**: Prioritized high-impact financial actions (Federal R&D Tax Credit Form 6765, annual upfront prepayment incentives, sales tax exemptions) with priority scores and status workflows.
10. **Reports**: GAAP-compliant Income Statement (P&L), Balance Sheet snapshot, Statement of Cash Flows, and fully diluted Capitalization Table (Cap Table).
11. **Investor Sharing**: Granular data room permission tiers, dynamic NDA gating, viewer email watermarking, and real-time investor access audit logs.
12. **Settings**: Corporate identity (Delaware C-Corp, EIN), anomaly detection rules, connected bank API webhooks, and team access governance.

---

### B. Investor Dashboard (8 Modules)
1. **Portfolio Overview**: Fund II aggregate capital deployed ($18.2M), fair market value ($45M), gross MOIC (2.46x), sector exposure chart, and partner watchlist alerts.
2. **Companies**: Searchable and filterable portfolio company directory across Seed, Series A, and Series B with stage badges, ARR velocity, and lead partner attribution.
3. **Financial Performance**: Cross-company comparative leaderboard, ARR growth velocity, Rule of 40 leaderboard, burn multiples, and fund return multiples.
4. **Financial Transparency**: Institutional cryptographic proof engine tracing reported founder metrics to bank webhook receipts, cleared wires, and ledger hashes ($0.00 verified variance).
5. **Reports**: LP quarterly letter generator, ASC 820 mark-to-market fair-value schedule, and downloadable diligence audit packs.
6. **Founder Questions**: Direct Q&A inquiry channel between investment committee partners and portfolio founders with attached proof receipts.
7. **Investment Simulator**: Exit waterfall calculator modeling target valuations ($50M - $1.0B), Series B follow-on check sizes, future dilution, net fund MOIC, and carried interest.
8. **Settings**: Fund II parameters ($75M committed capital, hurdle rate, carry), independent auditor settings (EY), and portfolio runway warning thresholds.

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```
