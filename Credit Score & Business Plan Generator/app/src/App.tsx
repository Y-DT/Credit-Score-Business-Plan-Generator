import { Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { Navigation } from '@/components/Navigation';
import { LandingPage } from '@/pages/LandingPage';
import { ProfileSetup } from '@/pages/ProfileSetup';
import { FinancialDataForm } from '@/pages/FinancialDataForm';
import { CreditScoreResult } from '@/pages/CreditScoreResult';
import { BusinessInfoForm } from '@/pages/BusinessInfoForm';
import { BusinessPlanResult } from '@/pages/BusinessPlanResult';
import { FinancialDashboard } from '@/pages/FinancialDashboard';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/profile" element={<ProfileSetup />} />
            <Route path="/credit-score" element={<FinancialDataForm />} />
            <Route path="/credit-result" element={<CreditScoreResult />} />
            <Route path="/business-plan" element={<BusinessInfoForm />} />
            <Route path="/business-result" element={<BusinessPlanResult />} />
            <Route path="/dashboard" element={<FinancialDashboard />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
