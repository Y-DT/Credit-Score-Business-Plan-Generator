export interface UserProfile {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  dateOfBirth: string;
  region: string;
  profession: string;
  sector: string;
  householdSize: number;
  dependents: number;
  yearsInOperation: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: ExpenseCategory;
  source: 'momo' | 'orange_money' | 'cash' | 'bank' | 'other';
}

export type ExpenseCategory =
  | 'bills'
  | 'food'
  | 'clothing'
  | 'healthcare'
  | 'transport'
  | 'business'
  | 'education'
  | 'entertainment'
  | 'rent'
  | 'irregular';

export interface FinancialData {
  monthlyIncome: number;
  additionalIncome: number;
  monthlyExpenses: Record<ExpenseCategory, number>;
  transactions: Transaction[];
  hasMomoAccount: boolean;
  hasOrangeMoney: boolean;
  momoUsageFrequency: 'daily' | 'weekly' | 'monthly' | 'rarely' | 'never';
  orangeMoneyUsageFrequency: 'daily' | 'weekly' | 'monthly' | 'rarely' | 'never';
  billPaymentHistory: {
    electricity: 'always_on_time' | 'sometimes_late' | 'often_late' | 'not_applicable';
    water: 'always_on_time' | 'sometimes_late' | 'often_late' | 'not_applicable';
    phone: 'always_on_time' | 'sometimes_late' | 'often_late' | 'not_applicable';
  };
  savingsAmount: number;
  outstandingLoans: number;
  loanRepaymentHistory: 'excellent' | 'good' | 'fair' | 'poor' | 'no_history';
}

export interface BusinessInfo {
  businessName: string;
  legalStructure: 'sole_proprietorship' | 'partnership' | 'llc' | 'cooperative' | 'unregistered';
  sector: string;
  yearsInOperation: number;
  employeeCount: number;
  description: string;
  productsServices: string;
  targetMarket: string;
  monthlyRevenue: number;
  monthlyExpenses: number;
  hasBusinessPlan: boolean;
  hasCashFlowStatement: boolean;
  requestedLoanAmount: number;
  loanPurpose: string;
  competitors: string;
  marketingStrategy: string;
  growthGoals: string;
  challenges: string;
}

export interface CreditScoreResult {
  score: number;
  maxScore: number;
  rating: 'excellent' | 'good' | 'fair' | 'poor' | 'very_poor';
  eligibilityTier: string;
  eligibilityDecision: string;
  riskScore: number;
  repaymentProbability: number;
  maxRecommendedLoan: number;
  positiveFactors: string[];
  negativeFactors: string[];
  improvementTips: string[];
  spendingBreakdown: { category: string; amount: number; percentage: number }[];
  monthlyTrend: { month: string; income: number; expenses: number; savings: number }[];
  generatedAt: string;
}

export interface BusinessPlanResult {
  executiveSummary: string;
  businessOverview: {
    mission: string;
    vision: string;
    objectives: string[];
  };
  marketAnalysis: {
    targetMarket: string;
    marketSize: string;
    competitiveAdvantage: string;
    growthOpportunities: string[];
  };
  financialProjections: {
    monthlyRevenue: number;
    monthlyExpenses: number;
    netProfit: number;
    profitMargin: number;
    sixMonthProjection: { month: string; revenue: number; expenses: number; profit: number }[];
  };
  riskAssessment: {
    risks: { risk: string; mitigation: string; severity: 'low' | 'medium' | 'high' }[];
  };
  loanRepaymentAnalysis: {
    probability: number;
    monthlyInstallment: number;
    debtServiceRatio: number;
    recommendation: string;
  };
  growthPlan: {
    strategies: { action: string; timeline: string; projectedImpact: string }[];
  };
  financialHealthScore: number;
  generatedAt: string;
}

export interface AppState {
  profile: UserProfile | null;
  financialData: FinancialData | null;
  businessInfo: BusinessInfo | null;
  creditScore: CreditScoreResult | null;
  businessPlan: BusinessPlanResult | null;
  currentStep: number;
}

export const EXPENSE_CATEGORIES: { value: ExpenseCategory; label: string }[] = [
  { value: 'bills', label: 'Bills & Utilities' },
  { value: 'food', label: 'Food & Groceries' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'transport', label: 'Transportation' },
  { value: 'business', label: 'Business Expenses' },
  { value: 'education', label: 'Education' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'rent', label: 'Rent/Housing' },
  { value: 'irregular', label: 'Other/Irregular' },
];

export const SECTORS = [
  'Agriculture',
  'Trading/Commerce',
  'Food & Restaurant',
  'Fashion & Textile',
  'Technology',
  'Construction',
  'Transportation',
  'Education',
  'Healthcare',
  'Manufacturing',
  'Services',
  'Arts & Crafts',
  'Other',
];

export const REGIONS = [
  'Douala',
  'Yaoundé',
  'Bamenda',
  'Bafoussam',
  'Garoua',
  'Maroua',
  'Limbe',
  'Kumba',
  'Ngaoundéré',
  'Buea',
  'Other',
];
