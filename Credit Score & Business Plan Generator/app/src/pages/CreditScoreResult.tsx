import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  ArrowRight,
  ArrowLeft,
  Shield,
  DollarSign,
  Percent,
  Award,
  FileText,
  BarChart3,
} from 'lucide-react';
import { getScoreColor, getScoreLabel } from '@/lib/scoringEngine';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#6366f1'];

export function CreditScoreResult() {
  const navigate = useNavigate();
  const { state } = useApp();

  useEffect(() => {
    if (!state.creditScore) {
      navigate('/credit-score');
    }
  }, [state.creditScore, navigate]);

  if (!state.creditScore) return null;

  const score = state.creditScore;
  const scoreColor = getScoreColor(score.score);
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (score.score / score.maxScore) * circumference;

  const getRatingIcon = () => {
    if (score.rating === 'excellent') return <Award className="w-6 h-6" style={{ color: scoreColor }} />;
    if (score.rating === 'good') return <CheckCircle className="w-6 h-6" style={{ color: scoreColor }} />;
    return <AlertTriangle className="w-6 h-6" style={{ color: scoreColor }} />;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-sm font-medium text-blue-700 mb-4">
          <Shield className="w-4 h-4" />
          AI Credit Analysis Complete
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Your Credit Score Result</h1>
        <p className="text-slate-600">
          Generated on {new Date(score.generatedAt).toLocaleDateString('en-US', { dateStyle: 'long' })}
        </p>
      </div>

      {/* Score Gauge & Key Metrics */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Score Gauge */}
        <Card className="md:col-span-1 shadow-lg border-0 overflow-hidden">
          <CardContent className="p-8 flex flex-col items-center justify-center">
            <div className="relative w-64 h-64">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 260 260">
                <circle cx="130" cy="130" r="120" fill="none" stroke="#e2e8f0" strokeWidth="16" />
                <circle
                  cx="130"
                  cy="130"
                  r="120"
                  fill="none"
                  stroke={scoreColor}
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold" style={{ color: scoreColor }}>
                  {score.score}
                </span>
                <span className="text-sm text-slate-500 mt-1">of {score.maxScore}</span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                {getRatingIcon()}
                <span className="text-xl font-bold" style={{ color: scoreColor }}>
                  {getScoreLabel(score.score)}
                </span>
              </div>
              <Badge
                variant="outline"
                className="mt-2 text-sm px-4 py-1"
                style={{ borderColor: scoreColor, color: scoreColor, backgroundColor: `${scoreColor}10` }}
              >
                {score.eligibilityDecision}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <Card className="shadow-md border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Risk Score</p>
                  <p className="text-2xl font-bold text-slate-900">{score.riskScore}/100</p>
                </div>
              </div>
              <Progress value={score.riskScore} className="h-2" />
              <p className="text-xs text-slate-500 mt-2">
                {score.riskScore < 40 ? 'Low risk profile' : score.riskScore < 65 ? 'Moderate risk' : 'Higher risk detected'}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <Percent className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Repayment Probability</p>
                  <p className="text-2xl font-bold text-slate-900">{score.repaymentProbability}%</p>
                </div>
              </div>
              <Progress value={score.repaymentProbability} className="h-2 bg-green-100 [&>div]:bg-green-500" />
              <p className="text-xs text-slate-500 mt-2">
                {score.repaymentProbability > 75 ? 'Strong repayment capacity' : score.repaymentProbability > 50 ? 'Moderate capacity' : 'Careful evaluation needed'}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Max Recommended Loan</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {score.maxRecommendedLoan > 0
                      ? `${(score.maxRecommendedLoan / 1000000).toFixed(1)}M FCFA`
                      : 'N/A'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                Based on your {score.eligibilityTier}
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Eligibility Tier</p>
                  <p className="text-lg font-bold text-slate-900">{score.eligibilityTier}</p>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                {score.eligibilityDecision}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Spending Breakdown Chart */}
      {score.spendingBreakdown.length > 0 && (
        <Card className="shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Monthly Spending Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={score.spendingBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={2}
                    dataKey="amount"
                    nameKey="category"
                  >
                    {score.spendingBreakdown.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `${value.toLocaleString()} FCFA`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>

              <div className="space-y-3">
                {score.spendingBreakdown.map((item, index) => (
                  <div key={item.category} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="font-medium text-slate-700">{item.category}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-semibold text-slate-900">
                        {item.amount.toLocaleString()} FCFA
                      </span>
                      <span className="text-sm text-slate-500 ml-2">({item.percentage}%)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Monthly Trend */}
      <Card className="shadow-lg border-0 mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            6-Month Financial Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={score.monthlyTrend} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value: number) => `${value.toLocaleString()} FCFA`} />
              <Legend />
              <Bar dataKey="income" fill="#3b82f6" name="Income" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="#ef4444" name="Expenses" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Factors */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Positive Factors */}
        <Card className="shadow-md border-0 border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              Positive Factors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {score.positiveFactors.map((factor, i) => (
                <li key={i} className="flex items-start gap-3">
                  <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700 text-sm leading-relaxed">{factor}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Negative Factors */}
        <Card className="shadow-md border-0 border-l-4 border-l-red-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-5 h-5" />
              Areas for Improvement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {score.negativeFactors.map((factor, i) => (
                <li key={i} className="flex items-start gap-3">
                  <TrendingDown className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700 text-sm leading-relaxed">{factor}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Improvement Tips */}
      <Card className="shadow-lg border-0 mb-8 bg-gradient-to-br from-amber-50 to-yellow-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-800">
            <Lightbulb className="w-5 h-5" />
            Personalized Improvement Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {score.improvementTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 p-3 bg-white/70 rounded-lg">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-slate-700 text-sm leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/credit-score">
          <Button variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Recalculate Score
          </Button>
        </Link>
        <Link to="/business-plan">
          <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Create Business Plan
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        <Link to="/dashboard">
          <Button variant="outline" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            View Full Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
