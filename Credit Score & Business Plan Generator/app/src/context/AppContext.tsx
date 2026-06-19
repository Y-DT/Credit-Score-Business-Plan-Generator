import React, { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { AppState, UserProfile, FinancialData, BusinessInfo, CreditScoreResult, BusinessPlanResult } from '@/types';

type AppAction =
  | { type: 'SET_PROFILE'; payload: UserProfile }
  | { type: 'SET_FINANCIAL_DATA'; payload: FinancialData }
  | { type: 'SET_BUSINESS_INFO'; payload: BusinessInfo }
  | { type: 'SET_CREDIT_SCORE'; payload: CreditScoreResult }
  | { type: 'SET_BUSINESS_PLAN'; payload: BusinessPlanResult }
  | { type: 'SET_STEP'; payload: number }
  | { type: 'RESET' };

const initialState: AppState = {
  profile: null,
  financialData: null,
  businessInfo: null,
  creditScore: null,
  businessPlan: null,
  currentStep: 0,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, profile: action.payload };
    case 'SET_FINANCIAL_DATA':
      return { ...state, financialData: action.payload };
    case 'SET_BUSINESS_INFO':
      return { ...state, businessInfo: action.payload };
    case 'SET_CREDIT_SCORE':
      return { ...state, creditScore: action.payload };
    case 'SET_BUSINESS_PLAN':
      return { ...state, businessPlan: action.payload };
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
