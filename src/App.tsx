import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { TransactionDrawer } from './components/common/TransactionDrawer';

// Founder Pages
import { OverviewPage } from './pages/founder/OverviewPage';
import { FinancialAnalyticsPage } from './pages/founder/FinancialAnalyticsPage';
import { TransactionsPage } from './pages/founder/TransactionsPage';
import { ReconciliationPage } from './pages/founder/ReconciliationPage';
import { ExpenseOptimizerPage } from './pages/founder/ExpenseOptimizerPage';
import { AIFinancialAdvisorPage } from './pages/founder/AIFinancialAdvisorPage';
import { ForecastingPage } from './pages/founder/ForecastingPage';
import { ScenarioSimulatorPage } from './pages/founder/ScenarioSimulatorPage';
import { RecommendationsPage } from './pages/founder/RecommendationsPage';
import { ReportsPage } from './pages/founder/ReportsPage';
import { InvestorSharingPage } from './pages/founder/InvestorSharingPage';
import { SettingsPage } from './pages/founder/SettingsPage';

// Investor Pages
import { PortfolioOverviewPage } from './pages/investor/PortfolioOverviewPage';
import { CompaniesPage } from './pages/investor/CompaniesPage';
import { InvestorFinancialPerformancePage } from './pages/investor/InvestorFinancialPerformancePage';
import { FinancialTransparencyPage } from './pages/investor/FinancialTransparencyPage';
import { InvestorReportsPage } from './pages/investor/InvestorReportsPage';
import { FounderQuestionsPage } from './pages/investor/FounderQuestionsPage';
import { InvestmentSimulatorPage } from './pages/investor/InvestmentSimulatorPage';
import { InvestorSettingsPage } from './pages/investor/InvestorSettingsPage';

const AppContent: React.FC = () => {
  const {
    viewMode,
    founderSection,
    investorSection,
    selectedTransaction,
    setSelectedTransaction,
    setTransactions,
  } = useApp();

  const handleTransactionStatusChange = (id: string, status: any) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, status } : tx))
    );
  };

  const renderFounderContent = () => {
    switch (founderSection) {
      case 'overview':
        return <OverviewPage />;
      case 'analytics':
        return <FinancialAnalyticsPage />;
      case 'transactions':
        return <TransactionsPage />;
      case 'reconciliation':
        return <ReconciliationPage />;
      case 'optimizer':
        return <ExpenseOptimizerPage />;
      case 'advisor':
        return <AIFinancialAdvisorPage />;
      case 'forecasting':
        return <ForecastingPage />;
      case 'simulator':
        return <ScenarioSimulatorPage />;
      case 'recommendations':
        return <RecommendationsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'sharing':
        return <InvestorSharingPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  const renderInvestorContent = () => {
    switch (investorSection) {
      case 'portfolio':
        return <PortfolioOverviewPage />;
      case 'companies':
        return <CompaniesPage />;
      case 'performance':
        return <InvestorFinancialPerformancePage />;
      case 'transparency':
        return <FinancialTransparencyPage />;
      case 'reports':
        return <InvestorReportsPage />;
      case 'questions':
        return <FounderQuestionsPage />;
      case 'simulator':
        return <InvestmentSimulatorPage />;
      case 'settings':
        return <InvestorSettingsPage />;
      default:
        return <PortfolioOverviewPage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0b0f19] text-slate-100">
      {/* Persistent Left Sidebar */}
      <Sidebar />

      {/* Main App Container */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
          {viewMode === 'founder' ? renderFounderContent() : renderInvestorContent()}
        </main>
      </div>

      {/* Slide-out Transaction Proof Drawer */}
      <TransactionDrawer
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        onStatusChange={handleTransactionStatusChange}
      />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
