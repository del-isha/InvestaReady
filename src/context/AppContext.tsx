import React, { createContext, useContext, useState } from 'react';
import { ViewMode, FounderNavSection, InvestorNavSection, Transaction, CompanyPortfolioItem } from '../types';
import { mockTransactions, portfolioCompanies } from '../data/mockData';

interface AppContextType {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  founderSection: FounderNavSection;
  setFounderSection: (sec: FounderNavSection) => void;
  investorSection: InvestorNavSection;
  setInvestorSection: (sec: InvestorNavSection) => void;
  selectedCompanyId: string;
  setSelectedCompanyId: (id: string) => void;
  selectedCompany: CompanyPortfolioItem;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  selectedTransaction: Transaction | null;
  setSelectedTransaction: (tx: Transaction | null) => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
  dateRange: string;
  setDateRange: (range: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeNotificationsCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('founder');
  const [founderSection, setFounderSection] = useState<FounderNavSection>('overview');
  const [investorSection, setInvestorSection] = useState<InvestorNavSection>('portfolio');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('COMP-101');
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [dateRange, setDateRange] = useState<string>('Last 30 Days');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const selectedCompany = portfolioCompanies.find(c => c.id === selectedCompanyId) || portfolioCompanies[0];

  return (
    <AppContext.Provider
      value={{
        viewMode,
        setViewMode,
        founderSection,
        setFounderSection,
        investorSection,
        setInvestorSection,
        selectedCompanyId,
        setSelectedCompanyId,
        selectedCompany,
        transactions,
        setTransactions,
        selectedTransaction,
        setSelectedTransaction,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        dateRange,
        setDateRange,
        searchQuery,
        setSearchQuery,
        activeNotificationsCount: 3,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
