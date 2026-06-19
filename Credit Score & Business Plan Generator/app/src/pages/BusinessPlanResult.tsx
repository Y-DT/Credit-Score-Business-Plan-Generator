import { useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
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
  FileText,
  Download,
  TrendingUp,
  AlertTriangle,
  Target,
  Shield,
  DollarSign,
  ArrowLeft,
  BarChart3,
  Award,
  Zap,
  Lightbulb,
  CheckCircle,
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export function BusinessPlanResult() {
  const navigate = useNavigate();
  const { state } = useApp();
  const planRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!state.businessPlan) {
      navigate('/business-plan');
    }
  }, [state.businessPlan, navigate]);

  if (!state.businessPlan) return null;

  const plan = state.businessPlan;

  const handleExportPDF = async () => {
    if (!planRef.current) return;

    const element = planRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;

    let position = 0;
    let heightLeft = imgHeight * (pdfWidth / imgWidth);

    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight * (pdfWidth / imgWidth));
    heightLeft -= pdfHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight * (pdfWidth / imgWidth);
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight * (pdfWidth / imgWidth));
      heightLeft -= pdfHeight;
    }

    pdf.save(`${state.businessInfo?.businessName || 'Business'}_Plan_CreditAI.pdf`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-sm font-medium text-emerald-700 mb-4">
          <Zap className="w-4 h-4" />
          AI Business Plan Generated
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
          {state.businessInfo?.businessName} — Business Plan
        </h1>
        <p className="text-slate-600">
          Generated on {new Date(plan.generatedAt).toLocaleDateString('en-US', { dateStyle: 'long' })}
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <Button
            onClick={handleExportPDF}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export as PDF
          </Button>
          <Link to="/dashboard">
            <Button variant="outline" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              View Dashboard
            </Button>
          </Link>
        </div>
      </div>

      {/* Business Plan Content for PDF */}
      <div ref={planRef} className="space-y-8">
        {/* Cover Section */}
        <Card className="shadow-lg border-0 bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
          <CardContent className="p-10 text-center">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-2">{state.businessInfo?.businessName}</h2>
            <p className="text-emerald-100 text-lg mb-4">
              {state.businessInfo?.sector} — {getLegalLabel(state.businessInfo?.legalStructure || '')}
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <p className="text-sm text-emerald-200">Financial Health</p>
                <p className="text-2xl font-bold">{plan.financialHealthScore}/100</p>
              </div>
              {plan.loanRepaymentAnalysis.probability > 0 && (
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                  <p className="text-sm text-emerald-200">Repayment Probability</p>
                  <p className="text-2xl font-bold">{plan.loanRepaymentAnalysis.probability}%</p>
                </div>
              )}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
                <p className="text-sm text-emerald-200">Employees</p>
                <p className="text-2xl font-bold">{state.businessInfo?.employeeCount || 0}</p>
              </div>
            </div>
            {state.creditScore && (
              <div className="mt-6 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2">
                <Shield className="w-4 h-4 text-emerald-300" />
                <span className="text-sm">Credit Score: {state.creditScore.score}/850 — {state.creditScore.eligibilityTier}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Executive Summary */}
        <Card className="shadow-md border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <FileText className="w-5 h-5 text-blue-600" />
              Executive Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">{plan.executiveSummary}</p>
          </CardContent>
        </Card>

        {/* Business Overview */}
        <Card className="shadow-md border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Target className="w-5 h-5 text-purple-600" />
              Business Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-900 mb-2">Mission</h4>
                <p className="text-slate-700 text-sm">{plan.businessOverview.mission}</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Vision</h4>
                <p className="text-slate-700 text-sm">{plan.businessOverview.vision}</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">Key Objectives</h4>
              <div className="grid md:grid-cols-2 gap-3">
                {plan.businessOverview.objectives.map((obj, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Market Analysis */}
        <Card className="shadow-md border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              Market Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Target Market</h4>
                <p className="text-slate-600 text-sm">{plan.marketAnalysis.targetMarket}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">Competitive Advantage</h4>
                <p className="text-slate-600 text-sm">{plan.marketAnalysis.competitiveAdvantage}</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Growth Opportunities</h4>
              <div className="space-y-2">
                {plan.marketAnalysis.growthOpportunities.map((opp, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 text-sm">{opp}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Projections */}
        <Card className="shadow-md border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <DollarSign className="w-5 h-5 text-green-600" />
              Financial Projections
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <p className="text-sm text-green-600 mb-1">Monthly Revenue</p>
                <p className="text-xl font-bold text-green-900">
                  {plan.financialProjections.monthlyRevenue.toLocaleString()} FCFA
                </p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg text-center">
                <p className="text-sm text-red-600 mb-1">Monthly Expenses</p>
                <p className="text-xl font-bold text-red-900">
                  {plan.financialProjections.monthlyExpenses.toLocaleString()} FCFA
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg text-center">
                <p className="text-sm text-blue-600 mb-1">Net Profit</p>
                <p className="text-xl font-bold text-blue-900">
                  {plan.financialProjections.netProfit.toLocaleString()} FCFA
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg text-center">
                <p className="text-sm text-purple-600 mb-1">Profit Margin</p>
                <p className="text-xl font-bold text-purple-900">
                  {plan.financialProjections.profitMargin.toFixed(1)}%
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">6-Month Projection</h4>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={plan.financialProjections.sixMonthProjection} barGap={2}>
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
            </div>
          </CardContent>
        </Card>

        {/* Loan Repayment Analysis */}
        {plan.loanRepaymentAnalysis.probability > 0 && (
          <Card className="shadow-md border-0 border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <DollarSign className="w-5 h-5 text-blue-600" />
                Loan Repayment Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg text-center">
                  <p className="text-sm text-blue-600 mb-1">Repayment Probability</p>
                  <p className="text-2xl font-bold text-blue-900">{plan.loanRepaymentAnalysis.probability}%</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-lg text-center">
                  <p className="text-sm text-amber-600 mb-1">Monthly Installment</p>
                  <p className="text-2xl font-bold text-amber-900">
                    {plan.loanRepaymentAnalysis.monthlyInstallment.toLocaleString()} FCFA
                  </p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg text-center">
                  <p className="text-sm text-purple-600 mb-1">Debt Service Ratio</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {plan.loanRepaymentAnalysis.debtServiceRatio}%
                  </p>
                </div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-900 mb-2">Recommendation</h4>
                <p className="text-slate-700 text-sm leading-relaxed">{plan.loanRepaymentAnalysis.recommendation}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Risk Assessment */}
        <Card className="shadow-md border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              Risk Assessment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plan.riskAssessment.risks.map((risk, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-lg border-l-4 ${
                    risk.severity === 'high'
                      ? 'bg-red-50 border-red-500'
                      : risk.severity === 'medium'
                      ? 'bg-amber-50 border-amber-500'
                      : 'bg-green-50 border-green-500'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant="outline"
                      className={`${
                        risk.severity === 'high'
                          ? 'border-red-500 text-red-700'
                          : risk.severity === 'medium'
                          ? 'border-amber-500 text-amber-700'
                          : 'border-green-500 text-green-700'
                      }`}
                    >
                      {risk.severity.toUpperCase()} RISK
                    </Badge>
                  </div>
                  <p className="text-slate-700 text-sm mb-2">
                    <strong>Risk:</strong> {risk.risk}
                  </p>
                  <p className="text-slate-600 text-sm">
                    <strong>Mitigation:</strong> {risk.mitigation}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Growth Plan */}
        <Card className="shadow-md border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Award className="w-5 h-5 text-indigo-600" />
              Growth Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plan.growthPlan.strategies.map((strategy, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-indigo-50 rounded-lg">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 text-sm">{strategy.action}</p>
                    <div className="flex flex-wrap gap-4 mt-2">
                      <span className="text-xs text-slate-500">
                        <strong>Timeline:</strong> {strategy.timeline}
                      </span>
                      <span className="text-xs text-emerald-600">
                        <strong>Impact:</strong> {strategy.projectedImpact}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center py-8 border-t">
          <div className="flex items-center justify-center gap-2 text-slate-500 mb-2">
            <Shield className="w-4 h-4" />
            <span className="text-sm">Generated by CreditAI CM — AI-Powered Financial Inclusion</span>
          </div>
          <p className="text-xs text-slate-400">
            This business plan is generated for informational purposes. Please review with a financial advisor before making decisions.
          </p>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
        <Link to="/business-plan">
          <Button variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Regenerate Plan
          </Button>
        </Link>
        <Button
          onClick={handleExportPDF}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Export as PDF
        </Button>
        <Link to="/dashboard">
          <Button variant="outline" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            View Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}

function getLegalLabel(structure: string): string {
  const labels: Record<string, string> = {
    sole_proprietorship: 'Sole Proprietorship',
    partnership: 'Partnership',
    llc: 'LLC (SARL)',
    cooperative: 'Cooperative',
    unregistered: 'Unregistered Business',
  };
  return labels[structure] || structure;
}
