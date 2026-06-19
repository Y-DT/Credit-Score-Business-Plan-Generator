import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { generateBusinessPlan } from '@/lib/businessPlanGenerator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import type { BusinessInfo } from '@/types';
import { SECTORS } from '@/types';
import {
  Building2,
  Users,
  Target,
  DollarSign,
  FileText,
  ArrowRight,
  ArrowLeft,
  Calculator,
  AlertCircle,
  Briefcase,
  TrendingUp,
} from 'lucide-react';

const LEGAL_STRUCTURES = [
  { value: 'sole_proprietorship', label: 'Sole Proprietorship' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'llc', label: 'Limited Liability Company (SARL)' },
  { value: 'cooperative', label: 'Cooperative Society' },
  { value: 'unregistered', label: 'Not Yet Registered' },
];

export function BusinessInfoForm() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    businessName: '',
    legalStructure: '',
    sector: '',
    yearsInOperation: '',
    employeeCount: '',
    description: '',
    productsServices: '',
    targetMarket: '',
    monthlyRevenue: '',
    monthlyExpenses: '',
    hasBusinessPlan: false,
    hasCashFlowStatement: false,
    requestedLoanAmount: '',
    loanPurpose: '',
    competitors: '',
    marketingStrategy: '',
    growthGoals: '',
    challenges: '',
  });

  const totalSteps = 3;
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

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.businessName.trim()) newErrors.businessName = 'Business name is required';
      if (!formData.legalStructure) newErrors.legalStructure = 'Select a legal structure';
      if (!formData.sector) newErrors.sector = 'Select a sector';
      if (!formData.description.trim()) newErrors.description = 'Business description is required';
    }

    if (step === 2) {
      if (!formData.productsServices.trim()) newErrors.productsServices = 'Products/services are required';
      if (!formData.targetMarket.trim()) newErrors.targetMarket = 'Target market is required';
    }

    if (step === 3) {
      if (!formData.monthlyRevenue || parseFloat(formData.monthlyRevenue) <= 0) {
        newErrors.monthlyRevenue = 'Monthly revenue is required';
      }
      if (!formData.monthlyExpenses || parseFloat(formData.monthlyExpenses) <= 0) {
        newErrors.monthlyExpenses = 'Monthly expenses are required';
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
    if (!state.profile || !state.financialData) {
      navigate('/profile');
      return;
    }

    setLoading(true);

    const financialData = state.financialData;

    setTimeout(() => {
      const businessInfo: BusinessInfo = {
        businessName: formData.businessName,
        legalStructure: formData.legalStructure as 'sole_proprietorship' | 'partnership' | 'llc' | 'cooperative' | 'unregistered',
        sector: formData.sector,
        yearsInOperation: parseInt(formData.yearsInOperation) || 0,
        employeeCount: parseInt(formData.employeeCount) || 0,
        description: formData.description,
        productsServices: formData.productsServices,
        targetMarket: formData.targetMarket,
        monthlyRevenue: parseFloat(formData.monthlyRevenue) || 0,
        monthlyExpenses: parseFloat(formData.monthlyExpenses) || 0,
        hasBusinessPlan: formData.hasBusinessPlan,
        hasCashFlowStatement: formData.hasCashFlowStatement,
        requestedLoanAmount: parseFloat(formData.requestedLoanAmount) || 0,
        loanPurpose: formData.loanPurpose,
        competitors: formData.competitors,
        marketingStrategy: formData.marketingStrategy,
        growthGoals: formData.growthGoals,
        challenges: formData.challenges,
      };

      dispatch({ type: 'SET_BUSINESS_INFO', payload: businessInfo });

      const businessPlan = generateBusinessPlan(
        businessInfo,
        financialData,
        state.creditScore
      );

      dispatch({ type: 'SET_BUSINESS_PLAN', payload: businessPlan });
      navigate('/business-result');
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Briefcase className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Business Information</h1>
        <p className="text-slate-600">Step {step} of {totalSteps} — Tell us about your business</p>
        <Progress value={progress} className="mt-4 h-2" />
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {step === 1 && <><Building2 className="w-5 h-5 text-emerald-600" /> Business Identity</>}
            {step === 2 && <><Target className="w-5 h-5 text-emerald-600" /> Market & Products</>}
            {step === 3 && <><DollarSign className="w-5 h-5 text-emerald-600" /> Financials & Growth</>}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Basic business information and structure'}
            {step === 2 && 'Products, services, and market positioning'}
            {step === 3 && 'Financial details and growth strategy'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="businessName" className="font-semibold flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-emerald-600" />
                  Business Name *
                </Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={(e) => updateField('businessName', e.target.value)}
                  placeholder="Your business name"
                  className={errors.businessName ? 'border-red-500' : ''}
                />
                {errors.businessName && <p className="text-sm text-red-500">{errors.businessName}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="font-semibold">Legal Structure *</Label>
                  <Select value={formData.legalStructure} onValueChange={(value) => updateField('legalStructure', value)}>
                    <SelectTrigger className={errors.legalStructure ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select structure" />
                    </SelectTrigger>
                    <SelectContent>
                      {LEGAL_STRUCTURES.map((s) => (
                        <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.legalStructure && <p className="text-sm text-red-500">{errors.legalStructure}</p>}
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold">Sector *</Label>
                  <Select value={formData.sector} onValueChange={(value) => updateField('sector', value)}>
                    <SelectTrigger className={errors.sector ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select sector" />
                    </SelectTrigger>
                    <SelectContent>
                      {SECTORS.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.sector && <p className="text-sm text-red-500">{errors.sector}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="yearsInOperation" className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    Years in Operation
                  </Label>
                  <Input
                    id="yearsInOperation"
                    type="number"
                    min={0}
                    value={formData.yearsInOperation}
                    onChange={(e) => updateField('yearsInOperation', e.target.value)}
                    placeholder="0 if startup"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employeeCount" className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-600" />
                    Number of Employees
                  </Label>
                  <Input
                    id="employeeCount"
                    type="number"
                    min={0}
                    value={formData.employeeCount}
                    onChange={(e) => updateField('employeeCount', e.target.value)}
                    placeholder="Include yourself"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="font-semibold">
                  Business Description *
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Describe what your business does, its mission, and how it operates..."
                  rows={4}
                  className={errors.description ? 'border-red-500' : ''}
                />
                {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
              </div>

              <div className="flex gap-4">
                <div className="flex items-center justify-between flex-1 p-3 bg-emerald-50 rounded-lg">
                  <div>
                    <Label className="font-medium text-slate-900">Have a business plan?</Label>
                    <p className="text-xs text-slate-500">Already documented</p>
                  </div>
                  <Switch
                    checked={formData.hasBusinessPlan}
                    onCheckedChange={(checked) => updateField('hasBusinessPlan', checked)}
                  />
                </div>
                <div className="flex items-center justify-between flex-1 p-3 bg-emerald-50 rounded-lg">
                  <div>
                    <Label className="font-medium text-slate-900">Have cash flow records?</Label>
                    <p className="text-xs text-slate-500">Track income/expenses</p>
                  </div>
                  <Switch
                    checked={formData.hasCashFlowStatement}
                    onCheckedChange={(checked) => updateField('hasCashFlowStatement', checked)}
                  />
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="productsServices" className="font-semibold flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  Products & Services *
                </Label>
                <Textarea
                  id="productsServices"
                  value={formData.productsServices}
                  onChange={(e) => updateField('productsServices', e.target.value)}
                  placeholder="List the products or services your business offers..."
                  rows={3}
                  className={errors.productsServices ? 'border-red-500' : ''}
                />
                {errors.productsServices && <p className="text-sm text-red-500">{errors.productsServices}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetMarket" className="font-semibold flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-600" />
                  Target Market *
                </Label>
                <Textarea
                  id="targetMarket"
                  value={formData.targetMarket}
                  onChange={(e) => updateField('targetMarket', e.target.value)}
                  placeholder="Who are your customers? Where are they located? What are their needs?"
                  rows={3}
                  className={errors.targetMarket ? 'border-red-500' : ''}
                />
                {errors.targetMarket && <p className="text-sm text-red-500">{errors.targetMarket}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="competitors">Competitors</Label>
                <Textarea
                  id="competitors"
                  value={formData.competitors}
                  onChange={(e) => updateField('competitors', e.target.value)}
                  placeholder="Who are your main competitors and how do you differentiate?"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="marketingStrategy">Marketing Strategy</Label>
                <Textarea
                  id="marketingStrategy"
                  value={formData.marketingStrategy}
                  onChange={(e) => updateField('marketingStrategy', e.target.value)}
                  placeholder="How do you attract and retain customers?"
                  rows={2}
                />
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="monthlyRevenue" className="font-semibold flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    Monthly Revenue (FCFA) *
                  </Label>
                  <Input
                    id="monthlyRevenue"
                    type="number"
                    value={formData.monthlyRevenue}
                    onChange={(e) => updateField('monthlyRevenue', e.target.value)}
                    placeholder="e.g., 500000"
                    className={errors.monthlyRevenue ? 'border-red-500' : ''}
                  />
                  {errors.monthlyRevenue && <p className="text-sm text-red-500">{errors.monthlyRevenue}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monthlyExpenses" className="font-semibold flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-red-500" />
                    Monthly Expenses (FCFA) *
                  </Label>
                  <Input
                    id="monthlyExpenses"
                    type="number"
                    value={formData.monthlyExpenses}
                    onChange={(e) => updateField('monthlyExpenses', e.target.value)}
                    placeholder="e.g., 350000"
                    className={errors.monthlyExpenses ? 'border-red-500' : ''}
                  />
                  {errors.monthlyExpenses && <p className="text-sm text-red-500">{errors.monthlyExpenses}</p>}
                </div>
              </div>

              <Separator />

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="requestedLoanAmount" className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-blue-600" />
                    Requested Loan Amount (FCFA)
                  </Label>
                  <Input
                    id="requestedLoanAmount"
                    type="number"
                    value={formData.requestedLoanAmount}
                    onChange={(e) => updateField('requestedLoanAmount', e.target.value)}
                    placeholder="Leave blank if not seeking a loan"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loanPurpose">Loan Purpose</Label>
                  <Input
                    id="loanPurpose"
                    value={formData.loanPurpose}
                    onChange={(e) => updateField('loanPurpose', e.target.value)}
                    placeholder="e.g., Expand inventory"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="growthGoals">Growth Goals</Label>
                <Textarea
                  id="growthGoals"
                  value={formData.growthGoals}
                  onChange={(e) => updateField('growthGoals', e.target.value)}
                  placeholder="What are your business growth objectives for the next 1-3 years?"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="challenges" className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  Key Challenges
                </Label>
                <Textarea
                  id="challenges"
                  value={formData.challenges}
                  onChange={(e) => updateField('challenges', e.target.value)}
                  placeholder="What are the main challenges your business faces?"
                  rows={3}
                />
              </div>
            </>
          )}

          <div className="flex justify-between pt-6 border-t">
            <Button variant="outline" onClick={handleBack} disabled={step === 1} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={loading}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating Plan...
                </>
              ) : step === totalSteps ? (
                <>
                  Generate Business Plan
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
