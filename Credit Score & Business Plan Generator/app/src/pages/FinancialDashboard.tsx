import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import {
  CreditCard,
  Briefcase,
  TrendingUp,
  Lightbulb,
  Shield,
  DollarSign,
  Percent,
  Award,
  FileText,
  BarChart3,
  ArrowRight,
  User,
  MapPin,
  Phone,
  Calendar,
} from 'lucide-react';
import { getScoreColor, getScoreLabel } from '@/lib/scoringEngine';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#6366f1'];

export function FinancialDashboard() {
  const navigate = useNavigate();
  const { state } = useApp();

  useEffect(() => {
    if (!state.profile) {
      navigate('/');
    }
  }, [state.profile, navigate]);

  if (!state.profile) return null;

  const hasCreditScore = state.creditScore !== null;
  const hasBusinessPlan = state.businessPlan !== null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Financial Dashboard</h1>
          <p className="text-slate-600">
            Overview of your credit profile and business health
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/credit-score">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Update Score
            </Button>
          </Link>
          <Link to="/business-plan">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Update Plan
            </Button>
          </Link>
        </div>
      </div>

      {/* Profile Summary */}
      <Card className="shadow-md border-0 mb-8">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <User className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{state.profile.fullName}</h2>
              <p className="text-slate-500 text-sm">{state.profile.profession} — {state.profile.sector}</p>
            </div>
          </div>
          <div className="border-t pt-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600">{state.profile.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600">{state.profile.region}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600">
                  {new Date(state.profile.dateOfBirth).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600">{state.profile.householdSize} in household</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="shadow-md border-0">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Credit Score</p>
                <p className="text-xl font-bold text-slate-900">
                  {hasCreditScore ? state.creditScore!.score : '—'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Monthly Income</p>
                <p className="text-xl font-bold text-slate-900">
                  {state.financialData
                    ? `${(state.financialData.monthlyIncome + state.financialData.additionalIncome).toLocaleString()} FCFA`
                    : '—'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Business Health</p>
                <p className="text-xl font-bold text-slate-900">
                  {hasBusinessPlan ? `${state.businessPlan!.financialHealthScore}/100` : '—'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-0">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Percent className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Repayment Prob.</p>
                <p className="text-xl font-bold text-slate-900">
                  {hasCreditScore ? `${state.creditScore!.repaymentProbability}%` : '—'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Credit Score Section */}
      {hasCreditScore && state.creditScore && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-blue-600" />
            Credit Score Analysis
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Score Card */}
            <Card className="shadow-md border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-slate-500">Your Credit Score</p>
                    <p className="text-4xl font-bold" style={{ color: getScoreColor(state.creditScore.score) }}>
                      {state.creditScore.score}
                    </p>
                    <p className="text-sm font-medium" style={{ color: getScoreColor(state.creditScore.score) }}>
                      {getScoreLabel(state.creditScore.score)}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant="outline"
                      className="mb-2"
                      style={{
                        borderColor: getScoreColor(state.creditScore.score),
                        color: getScoreColor(state.creditScore.score),
                      }}
                    >
                      {state.creditScore.eligibilityTier}
                    </Badge>
                    <p className="text-xs text-slate-500">{state.creditScore.eligibilityDecision}</p>
                  </div>
                </div>
                <Progress
                  value={(state.creditScore.score / state.creditScore.maxScore) * 100}
                  className="h-3"
                />
                <div className="flex justify-between mt-4">
                  <div className="text-center">
                    <p className="text-xs text-slate-500">Risk Score</p>
                    <p className="font-bold text-slate-900">{state.creditScore.riskScore}/100</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500">Repayment</p>
                    <p className="font-bold text-green-600">{state.creditScore.repaymentProbability}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500">Max Loan</p>
                    <p className="font-bold text-slate-900">
                      {state.creditScore.maxRecommendedLoan > 0
                        ? `${(state.creditScore.maxRecommendedLoan / 1000000).toFixed(1)}M`
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Spending Breakdown */}
            {state.creditScore.spendingBreakdown.length > 0 && (
              <Card className="shadow-md border-0">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                    Spending Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={state.creditScore.spendingBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={90}
                        paddingAngle={2}
                        dataKey="amount"
                        nameKey="category"
                      >
                        {state.creditScore.spendingBreakdown.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `${value.toLocaleString()} FCFA`} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Monthly Trend */}
          <Card className="shadow-md border-0 mt-6">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                6-Month Income vs Expenses Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={state.creditScore.monthlyTrend}>
                  <defs>
                    <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value: number) => `${value.toLocaleString()} FCFA`} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#incomeGrad)"
                    name="Income"
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stroke="#ef4444"
                    fillOpacity={1}
                    fill="url(#expenseGrad)"
                    name="Expenses"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Improvement Tips */}
          <Card className="shadow-md border-0 mt-6 bg-gradient-to-br from-amber-50 to-yellow-50">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2 text-amber-800">
                <Lightbulb className="w-4 h-4" />
                Personalized Improvement Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                {state.creditScore.improvementTips.slice(0, 4).map((tip, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 bg-white/70 rounded-lg">
                    <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-slate-700 text-sm">{tip}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Business Plan Section */}
      {hasBusinessPlan && state.businessPlan && state.businessInfo && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-emerald-600" />
            Business Plan Summary
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="shadow-md border-0">
              <CardContent className="p-5">
                <p className="text-sm text-slate-500 mb-1">Business Name</p>
                <p className="text-lg font-bold text-slate-900">{state.businessInfo.businessName}</p>
                <p className="text-sm text-slate-500 mt-1">{state.businessInfo.sector}</p>
              </CardContent>
            </Card>
            <Card className="shadow-md border-0">
              <CardContent className="p-5">
                <p className="text-sm text-slate-500 mb-1">Financial Health</p>
                <p className="text-lg font-bold" style={{ color: getHealthColor(state.businessPlan.financialHealthScore) }}>
                  {state.businessPlan.financialHealthScore}/100
                </p>
                <Progress
                  value={state.businessPlan.financialHealthScore}
                  className="h-2 mt-2"
                />
              </CardContent>
            </Card>
            <Card className="shadow-md border-0">
              <CardContent className="p-5">
                <p className="text-sm text-slate-500 mb-1">Profit Margin</p>
                <p className="text-lg font-bold text-slate-900">
                  {state.businessPlan.financialProjections.profitMargin.toFixed(1)}%
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {state.businessPlan.financialProjections.netProfit >= 0 ? 'Profitable' : 'Loss-making'}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Business Financial Chart */}
          <Card className="shadow-md border-0 mt-6">
            <CardHeader>
              <CardTitle className="text-base">6-Month Business Projection</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={state.businessPlan.financialProjections.sixMonthProjection} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value: number) => `${value.toLocaleString()} FCFA`} />
                  <Legend />
                  <Bar dataKey="revenue" fill="#10b981" name="Revenue" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" fill="#ef4444" name="Expenses" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="profit" fill="#3b82f6" name="Profit" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Loan Repayment */}
          {state.businessPlan.loanRepaymentAnalysis.probability > 0 && (
            <Card className="shadow-md border-0 mt-6 border-l-4 border-l-blue-500">
              <CardContent className="p-5">
                <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-blue-600" />
                  Loan Repayment Analysis
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-slate-500">Probability</p>
                    <p className="text-lg font-bold text-green-600">
                      {state.businessPlan.loanRepaymentAnalysis.probability}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Monthly Payment</p>
                    <p className="text-lg font-bold text-slate-900">
                      {state.businessPlan.loanRepaymentAnalysis.monthlyInstallment.toLocaleString()} FCFA
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Debt Service Ratio</p>
                    <p className="text-lg font-bold text-slate-900">
                      {state.businessPlan.loanRepaymentAnalysis.debtServiceRatio}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Empty States */}
      {!hasCreditScore && (
        <Card className="shadow-md border-0 mb-6 border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Get Your Credit Score</h3>
                  <p className="text-sm text-slate-500">Enter your financial data to get an AI-powered credit score</p>
                </div>
              </div>
              <Link to="/credit-score">
                <Button className="flex items-center gap-2">
                  Start
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {!hasBusinessPlan && (
        <Card className="shadow-md border-0 mb-6 border-l-4 border-l-emerald-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Create Business Plan</h3>
                  <p className="text-sm text-slate-500">Generate a professional business plan for banks and investors</p>
                </div>
              </div>
              <Link to="/business-plan">
                <Button className="bg-emerald-600 hover:bg-emerald-700 flex items-center gap-2">
                  Start
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Summary Footer */}
      <Card className="shadow-md border-0 mt-8 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <CardContent className="p-8 text-center">
          <Shield className="w-10 h-10 mx-auto mb-4 text-blue-300" />
          <h3 className="text-xl font-bold mb-2">Your Financial Profile is Secure</h3>
          <p className="text-blue-200 text-sm max-w-xl mx-auto">
            All data is processed locally in your browser. No personal information is sent to any server. 
            Your financial privacy is our top priority.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-sm text-blue-200">Privacy Protected</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-green-400" />
              <span className="text-sm text-blue-200">Bank-Ready Reports</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-green-400" />
              <span className="text-sm text-blue-200">AI-Powered Analysis</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function getHealthColor(score: number): string {
  if (score >= 70) return '#22c55e';
  if (score >= 50) return '#eab308';
  return '#ef4444';
}
