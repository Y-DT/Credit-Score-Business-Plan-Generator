import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { calculateCreditScore } from '@/lib/scoringEngine';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import type { FinancialData, ExpenseCategory } from '@/types';
import {
  Wallet,
  Receipt,
  PiggyBank,
  CreditCard,
  Smartphone,
  ArrowRight,
  ArrowLeft,
  Calculator,
  AlertCircle,
} from 'lucide-react';

const EXPENSE_CATEGORIES: { value: ExpenseCategory; label: string }[] = [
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

const FREQUENCY_OPTIONS = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'rarely', label: 'Rarely' },
  { value: 'never', label: 'Never' },
];

const PAYMENT_HISTORY_OPTIONS = [
  { value: 'always_on_time', label: 'Always on time' },
  { value: 'sometimes_late', label: 'Sometimes late' },
  { value: 'often_late', label: 'Often late' },
  { value: 'not_applicable', label: 'Not applicable' },
];

const LOAN_HISTORY_OPTIONS = [
  { value: 'excellent', label: 'Excellent - Always paid on time' },
  { value: 'good', label: 'Good - Mostly on time' },
  { value: 'fair', label: 'Fair - Some delays' },
  { value: 'poor', label: 'Poor - Frequent defaults' },
  { value: 'no_history', label: 'No loan history' },
];

export function FinancialDataForm() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    monthlyIncome: '',
    additionalIncome: '',
    expenses: Object.fromEntries(EXPENSE_CATEGORIES.map((c) => [c.value, ''])) as Record<string, string>,
    hasMomoAccount: false,
    hasOrangeMoney: false,
    momoUsageFrequency: '',
    orangeMoneyUsageFrequency: '',
    electricityPayment: '',
    waterPayment: '',
    phonePayment: '',
    savingsAmount: '',
    outstandingLoans: '',
    loanRepaymentHistory: '',
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const updateField = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const updateExpense = (category: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      expenses: { ...prev.expenses, [category]: value },
    }));
  };

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.monthlyIncome || parseFloat(formData.monthlyIncome) <= 0) {
        newErrors.monthlyIncome = 'Monthly income is required';
      }
    }

    if (step === 2) {
      if (formData.hasMomoAccount && !formData.momoUsageFrequency) {
        newErrors.momoUsageFrequency = 'Please select usage frequency';
      }
      if (formData.hasOrangeMoney && !formData.orangeMoneyUsageFrequency) {
        newErrors.orangeMoneyUsageFrequency = 'Please select usage frequency';
      }
    }

    if (step === 3) {
      if (!formData.electricityPayment) newErrors.electricityPayment = 'Required';
      if (!formData.waterPayment) newErrors.waterPayment = 'Required';
      if (!formData.phonePayment) newErrors.phonePayment = 'Required';
    }

    if (step === 4) {
      if (!formData.loanRepaymentHistory) {
        newErrors.loanRepaymentHistory = 'Please select your loan repayment history';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step < totalSteps) {
        setStep(step + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    if (!state.profile) {
      navigate('/profile');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const expenses: Record<string, number> = {};
      for (const [key, value] of Object.entries(formData.expenses)) {
        expenses[key] = parseFloat(value) || 0;
      }

      const financialData: FinancialData = {
        monthlyIncome: parseFloat(formData.monthlyIncome) || 0,
        additionalIncome: parseFloat(formData.additionalIncome) || 0,
        monthlyExpenses: expenses as Record<ExpenseCategory, number>,
        transactions: [],
        hasMomoAccount: formData.hasMomoAccount,
        hasOrangeMoney: formData.hasOrangeMoney,
        momoUsageFrequency: formData.momoUsageFrequency as 'daily' | 'weekly' | 'monthly' | 'rarely' | 'never',
        orangeMoneyUsageFrequency: formData.orangeMoneyUsageFrequency as 'daily' | 'weekly' | 'monthly' | 'rarely' | 'never',
        billPaymentHistory: {
          electricity: formData.electricityPayment as 'always_on_time' | 'sometimes_late' | 'often_late' | 'not_applicable',
          water: formData.waterPayment as 'always_on_time' | 'sometimes_late' | 'often_late' | 'not_applicable',
          phone: formData.phonePayment as 'always_on_time' | 'sometimes_late' | 'often_late' | 'not_applicable',
        },
        savingsAmount: parseFloat(formData.savingsAmount) || 0,
        outstandingLoans: parseFloat(formData.outstandingLoans) || 0,
        loanRepaymentHistory: formData.loanRepaymentHistory as 'excellent' | 'good' | 'fair' | 'poor' | 'no_history',
      };

      dispatch({ type: 'SET_FINANCIAL_DATA', payload: financialData });

      const profile = state.profile;
      if (!profile) {
        navigate('/profile');
        return;
      }

      const creditScore = calculateCreditScore(financialData, {
        profession: profile.profession,
        sector: profile.sector,
        yearsInOperation: profile.yearsInOperation,
        householdSize: profile.householdSize,
        region: profile.region,
      });

      dispatch({ type: 'SET_CREDIT_SCORE', payload: creditScore });
      navigate('/credit-result');
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Calculator className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Financial Information</h1>
        <p className="text-slate-600">Step {step} of {totalSteps} — Enter your financial details for AI analysis</p>
        <Progress value={progress} className="mt-4 h-2" />
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {step === 1 && <><Wallet className="w-5 h-5 text-blue-600" /> Income & Expenses</>}
            {step === 2 && <><Smartphone className="w-5 h-5 text-blue-600" /> Mobile Money Usage</>}
            {step === 3 && <><Receipt className="w-5 h-5 text-blue-600" /> Bill Payment History</>}
            {step === 4 && <><CreditCard className="w-5 h-5 text-blue-600" /> Loans & Savings</>}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Enter your monthly income and expense breakdown'}
            {step === 2 && 'Tell us about your mobile money account usage'}
            {step === 3 && 'How do you manage your utility bills?'}
            {step === 4 && 'Share your loan history and savings information'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="monthlyIncome" className="font-semibold">
                    Primary Monthly Income (FCFA) *
                  </Label>
                  <Input
                    id="monthlyIncome"
                    type="number"
                    value={formData.monthlyIncome}
                    onChange={(e) => updateField('monthlyIncome', e.target.value)}
                    placeholder="e.g., 250000"
                    className={errors.monthlyIncome ? 'border-red-500' : ''}
                  />
                  {errors.monthlyIncome && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.monthlyIncome}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="additionalIncome">Additional Monthly Income (FCFA)</Label>
                  <Input
                    id="additionalIncome"
                    type="number"
                    value={formData.additionalIncome}
                    onChange={(e) => updateField('additionalIncome', e.target.value)}
                    placeholder="e.g., 50000"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-blue-600" />
                  Monthly Expenses (FCFA)
                </h3>
                <p className="text-sm text-slate-500 mb-4">
                  Enter your average monthly spending for each category. Leave blank if not applicable.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {EXPENSE_CATEGORIES.map((cat) => (
                    <div key={cat.value} className="space-y-2">
                      <Label htmlFor={`exp-${cat.value}`} className="text-sm">
                        {cat.label}
                      </Label>
                      <Input
                        id={`exp-${cat.value}`}
                        type="number"
                        value={formData.expenses[cat.value]}
                        onChange={(e) => updateExpense(cat.value, e.target.value)}
                        placeholder="0"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <Label className="font-semibold text-slate-900">Do you have an MTN MoMo account?</Label>
                    <p className="text-sm text-slate-500">Mobile Money account with MTN</p>
                  </div>
                  <Switch
                    checked={formData.hasMomoAccount}
                    onCheckedChange={(checked) => updateField('hasMomoAccount', checked)}
                  />
                </div>
                {formData.hasMomoAccount && (
                  <div className="ml-6 space-y-2">
                    <Label>How often do you use MoMo?</Label>
                    <Select
                      value={formData.momoUsageFrequency}
                      onValueChange={(value) => updateField('momoUsageFrequency', value)}
                    >
                      <SelectTrigger className={errors.momoUsageFrequency ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        {FREQUENCY_OPTIONS.map((f) => (
                          <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.momoUsageFrequency && <p className="text-sm text-red-500">{errors.momoUsageFrequency}</p>}
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <Label className="font-semibold text-slate-900">Do you have an Orange Money account?</Label>
                    <p className="text-sm text-slate-500">Mobile Money account with Orange</p>
                  </div>
                  <Switch
                    checked={formData.hasOrangeMoney}
                    onCheckedChange={(checked) => updateField('hasOrangeMoney', checked)}
                  />
                </div>
                {formData.hasOrangeMoney && (
                  <div className="ml-6 space-y-2">
                    <Label>How often do you use Orange Money?</Label>
                    <Select
                      value={formData.orangeMoneyUsageFrequency}
                      onValueChange={(value) => updateField('orangeMoneyUsageFrequency', value)}
                    >
                      <SelectTrigger className={errors.orangeMoneyUsageFrequency ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        {FREQUENCY_OPTIONS.map((f) => (
                          <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.orangeMoneyUsageFrequency && <p className="text-sm text-red-500">{errors.orangeMoneyUsageFrequency}</p>}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <p className="text-sm text-slate-500">
                Your bill payment history helps us assess your financial discipline. Select the option that best describes your payment behavior.
              </p>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="font-semibold flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-yellow-500" />
                    Electricity Bills (ENEO)
                  </Label>
                  <Select value={formData.electricityPayment} onValueChange={(value) => updateField('electricityPayment', value)}>
                    <SelectTrigger className={errors.electricityPayment ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select payment history" />
                    </SelectTrigger>
                    <SelectContent>
                      {PAYMENT_HISTORY_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.electricityPayment && <p className="text-sm text-red-500">{errors.electricityPayment}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-blue-500" />
                    Water Bills (CamWater)
                  </Label>
                  <Select value={formData.waterPayment} onValueChange={(value) => updateField('waterPayment', value)}>
                    <SelectTrigger className={errors.waterPayment ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select payment history" />
                    </SelectTrigger>
                    <SelectContent>
                      {PAYMENT_HISTORY_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.waterPayment && <p className="text-sm text-red-500">{errors.waterPayment}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-green-500" />
                    Phone Bills (MTN/Orange)
                  </Label>
                  <Select value={formData.phonePayment} onValueChange={(value) => updateField('phonePayment', value)}>
                    <SelectTrigger className={errors.phonePayment ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select payment history" />
                    </SelectTrigger>
                    <SelectContent>
                      {PAYMENT_HISTORY_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.phonePayment && <p className="text-sm text-red-500">{errors.phonePayment}</p>}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="savingsAmount" className="font-semibold flex items-center gap-2">
                  <PiggyBank className="w-4 h-4 text-pink-500" />
                  Current Savings Amount (FCFA)
                </Label>
                <Input
                  id="savingsAmount"
                  type="number"
                  value={formData.savingsAmount}
                  onChange={(e) => updateField('savingsAmount', e.target.value)}
                  placeholder="Total savings across all accounts"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="outstandingLoans" className="font-semibold flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-red-500" />
                  Total Outstanding Loans (FCFA)
                </Label>
                <Input
                  id="outstandingLoans"
                  type="number"
                  value={formData.outstandingLoans}
                  onChange={(e) => updateField('outstandingLoans', e.target.value)}
                  placeholder="Total amount you currently owe"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-semibold">Loan Repayment History</Label>
                <Select
                  value={formData.loanRepaymentHistory}
                  onValueChange={(value) => updateField('loanRepaymentHistory', value)}
                >
                  <SelectTrigger className={errors.loanRepaymentHistory ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select your loan repayment history" />
                  </SelectTrigger>
                  <SelectContent>
                    {LOAN_HISTORY_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.loanRepaymentHistory && (
                  <p className="text-sm text-red-500">{errors.loanRepaymentHistory}</p>
                )}
              </div>
            </div>
          )}

          <div className="flex justify-between pt-6 border-t">
            <Button variant="outline" onClick={handleBack} disabled={step === 1} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : step === totalSteps ? (
                <>
                  Calculate My Score
                  <Calculator className="w-4 h-4" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
