import type { FinancialData, CreditScoreResult } from '@/types';

interface ScoreFactors {
  positive: string[];
  negative: string[];
  tips: string[];
}

export function calculateCreditScore(
  financialData: FinancialData,
  profile: { profession: string; sector: string; yearsInOperation: number; householdSize: number; region: string }
): CreditScoreResult {
  const scoreComponents = computeScoreComponents(financialData, profile);
  const totalScore = Math.round(scoreComponents.total);
  const normalizedScore = Math.max(0, Math.min(850, totalScore));

  const rating = getScoreRating(normalizedScore);
  const tier = getEligibilityTier(normalizedScore);
  const riskScore = calculateRiskScore(financialData, scoreComponents);
  const repaymentProb = calculateRepaymentProbability(normalizedScore, financialData, riskScore);

  const factors = generateFactors(financialData, scoreComponents, normalizedScore);

  const spendingBreakdown = generateSpendingBreakdown(financialData);
  const monthlyTrend = generateMonthlyTrend(financialData);

  return {
    score: normalizedScore,
    maxScore: 850,
    rating,
    eligibilityTier: tier.tier,
    eligibilityDecision: tier.decision,
    riskScore,
    repaymentProbability: repaymentProb,
    maxRecommendedLoan: tier.maxLoan,
    positiveFactors: factors.positive,
    negativeFactors: factors.negative,
    improvementTips: factors.tips,
    spendingBreakdown,
    monthlyTrend,
    generatedAt: new Date().toISOString(),
  };
}

interface ScoreComponents {
  incomeStability: number;
  paymentDiscipline: number;
  debtManagement: number;
  savingsBehavior: number;
  transactionDiversity: number;
  expenseControl: number;
  mobileEngagement: number;
  total: number;
}

function computeScoreComponents(
  data: FinancialData,
  profile: { profession: string; sector: string; yearsInOperation: number; householdSize: number; region: string }
): ScoreComponents {
  const totalIncome = data.monthlyIncome + data.additionalIncome;
  const totalExpenses = Object.values(data.monthlyExpenses).reduce((a, b) => a + b, 0);
  const savingsRate = totalIncome > 0 ? (totalIncome - totalExpenses) / totalIncome : 0;

  // 1. Income Stability Score (0-150)
  let incomeStability = 100;
  if (totalIncome > 500000) incomeStability += 30;
  else if (totalIncome > 200000) incomeStability += 20;
  else if (totalIncome > 100000) incomeStability += 10;
  else incomeStability -= 20;

  if (data.additionalIncome > 0) incomeStability += 10;
  if (profile.yearsInOperation >= 3) incomeStability += 10;
  else if (profile.yearsInOperation >= 1) incomeStability += 5;
  else incomeStability -= 10;

  incomeStability = Math.max(0, Math.min(150, incomeStability));

  // 2. Payment Discipline Score (0-150)
  let paymentDiscipline = 100;
  const billScores: Record<string, number> = {
    always_on_time: 15,
    sometimes_late: 5,
    often_late: -15,
    not_applicable: 0,
  };
  paymentDiscipline += billScores[data.billPaymentHistory.electricity] || 0;
  paymentDiscipline += billScores[data.billPaymentHistory.water] || 0;
  paymentDiscipline += billScores[data.billPaymentHistory.phone] || 0;
  paymentDiscipline = Math.max(0, Math.min(150, paymentDiscipline));

  // 3. Debt Management Score (0-150)
  let debtManagement = 100;
  const dti = totalIncome > 0 ? (data.outstandingLoans * 0.1) / totalIncome : 0;
  if (dti < 0.1) debtManagement += 30;
  else if (dti < 0.2) debtManagement += 15;
  else if (dti < 0.4) debtManagement += 0;
  else debtManagement -= 30;

  const loanScores: Record<string, number> = {
    excellent: 20,
    good: 15,
    fair: 0,
    poor: -25,
    no_history: 5,
  };
  debtManagement += loanScores[data.loanRepaymentHistory] || 0;
  debtManagement = Math.max(0, Math.min(150, debtManagement));

  // 4. Savings Behavior Score (0-150)
  let savingsBehavior = 80;
  if (savingsRate > 0.3) savingsBehavior += 50;
  else if (savingsRate > 0.2) savingsBehavior += 40;
  else if (savingsRate > 0.1) savingsBehavior += 25;
  else if (savingsRate > 0) savingsBehavior += 10;
  else savingsBehavior -= 20;

  if (data.savingsAmount > totalIncome * 3) savingsBehavior += 20;
  else if (data.savingsAmount > totalIncome) savingsBehavior += 10;
  savingsBehavior = Math.max(0, Math.min(150, savingsBehavior));

  // 5. Transaction Diversity Score (0-100)
  let transactionDiversity = 70;
  if (data.hasMomoAccount) transactionDiversity += 10;
  if (data.hasOrangeMoney) transactionDiversity += 10;
  const freqScores: Record<string, number> = {
    daily: 10,
    weekly: 8,
    monthly: 5,
    rarely: 2,
    never: 0,
  };
  transactionDiversity += freqScores[data.momoUsageFrequency] || 0;
  transactionDiversity += freqScores[data.orangeMoneyUsageFrequency] || 0;
  transactionDiversity = Math.max(0, Math.min(100, transactionDiversity));

  // 6. Expense Control Score (0-100)
  let expenseControl = 100;
  const expenseRatio = totalIncome > 0 ? totalExpenses / totalIncome : 1;
  if (expenseRatio > 1) expenseControl -= 40;
  else if (expenseRatio > 0.9) expenseControl -= 25;
  else if (expenseRatio > 0.8) expenseControl -= 10;
  else if (expenseRatio > 0.7) expenseControl += 5;
  else if (expenseRatio > 0.5) expenseControl += 15;
  else expenseControl += 25;

  const irregularExpense = data.monthlyExpenses.irregular || 0;
  if (irregularExpense > totalIncome * 0.2) expenseControl -= 20;
  expenseControl = Math.max(0, Math.min(100, expenseControl));

  // 7. Mobile Engagement Score (0-50)
  let mobileEngagement = 25;
  if (data.hasMomoAccount && data.momoUsageFrequency === 'daily') mobileEngagement += 15;
  if (data.hasOrangeMoney && data.orangeMoneyUsageFrequency === 'daily') mobileEngagement += 10;
  mobileEngagement = Math.max(0, Math.min(50, mobileEngagement));

  const total =
    incomeStability +
    paymentDiscipline +
    debtManagement +
    savingsBehavior +
    transactionDiversity +
    expenseControl +
    mobileEngagement;

  return {
    incomeStability,
    paymentDiscipline,
    debtManagement,
    savingsBehavior,
    transactionDiversity,
    expenseControl,
    mobileEngagement,
    total,
  };
}

function getScoreRating(score: number): 'excellent' | 'good' | 'fair' | 'poor' | 'very_poor' {
  if (score >= 750) return 'excellent';
  if (score >= 650) return 'good';
  if (score >= 550) return 'fair';
  if (score >= 400) return 'poor';
  return 'very_poor';
}

function getEligibilityTier(score: number) {
  if (score >= 750)
    return {
      tier: 'Tier 1 - Excellent',
      decision: 'Approved with favorable rates',
      maxLoan: 10000000,
    };
  if (score >= 650)
    return {
      tier: 'Tier 2 - Good',
      decision: 'Approved - Standard processing',
      maxLoan: 5000000,
    };
  if (score >= 550)
    return {
      tier: 'Tier 3 - Fair',
      decision: 'Approved with conditions',
      maxLoan: 2500000,
    };
  if (score >= 450)
    return {
      tier: 'Tier 4 - Below Average',
      decision: 'Conditional - Additional verification required',
      maxLoan: 1000000,
    };
  if (score >= 350)
    return {
      tier: 'Tier 5 - High Risk',
      decision: 'Micro-loan only with supervision',
      maxLoan: 500000,
    };
  return {
    tier: 'Tier 6 - Very High Risk',
    decision: 'Not eligible - Improvement plan recommended',
    maxLoan: 0,
  };
}

function calculateRiskScore(data: FinancialData, components: ScoreComponents): number {
  let risk = 50;

  const totalIncome = data.monthlyIncome + data.additionalIncome;
  const totalExpenses = Object.values(data.monthlyExpenses).reduce((a, b) => a + b, 0);
  const expenseRatio = totalIncome > 0 ? totalExpenses / totalIncome : 1;

  if (expenseRatio > 1) risk += 20;
  else if (expenseRatio > 0.9) risk += 10;
  else if (expenseRatio < 0.5) risk -= 15;

  if (data.loanRepaymentHistory === 'poor') risk += 15;
  if (data.outstandingLoans > totalIncome * 2) risk += 10;
  if (data.billPaymentHistory.electricity === 'often_late') risk += 5;
  if (data.billPaymentHistory.water === 'often_late') risk += 5;

  risk -= (components.savingsBehavior - 80) * 0.1;
  risk -= (components.incomeStability - 100) * 0.05;

  return Math.max(0, Math.min(100, Math.round(risk)));
}

function calculateRepaymentProbability(
  score: number,
  data: FinancialData,
  riskScore: number
): number {
  const totalIncome = data.monthlyIncome + data.additionalIncome;
  const totalExpenses = Object.values(data.monthlyExpenses).reduce((a, b) => a + b, 0);
  const surplus = totalIncome - totalExpenses;

  let prob = score / 850 * 80;
  prob += (1 - riskScore / 100) * 10;

  if (surplus > totalIncome * 0.2) prob += 5;
  if (data.loanRepaymentHistory === 'excellent') prob += 5;
  else if (data.loanRepaymentHistory === 'poor') prob -= 10;

  return Math.max(5, Math.min(99, Math.round(prob)));
}

function generateFactors(
  data: FinancialData,
  components: ScoreComponents,
  score: number
): ScoreFactors {
  const positive: string[] = [];
  const negative: string[] = [];
  const tips: string[] = [];

  const totalIncome = data.monthlyIncome + data.additionalIncome;
  const totalExpenses = Object.values(data.monthlyExpenses).reduce((a, b) => a + b, 0);
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  if (components.incomeStability >= 100) {
    positive.push(`Stable income profile with ${totalIncome.toLocaleString()} FCFA monthly`);
  } else {
    negative.push('Income stability could be improved');
    tips.push('Try to establish more regular income streams or document all income sources');
  }

  if (components.savingsBehavior >= 100) {
    positive.push(`Good savings discipline (${savingsRate.toFixed(1)}% savings rate)`);
  } else {
    negative.push('Low savings rate detected');
    tips.push('Aim to save at least 10% of your monthly income');
  }

  if (data.billPaymentHistory.electricity === 'always_on_time') {
    positive.push('Excellent electricity bill payment record');
  } else if (data.billPaymentHistory.electricity === 'often_late') {
    negative.push('Late electricity bill payments detected');
    tips.push('Set reminders to pay electricity bills on time - this improves your score');
  }

  if (data.billPaymentHistory.water === 'always_on_time') {
    positive.push('Consistent water bill payments');
  } else if (data.billPaymentHistory.water === 'often_late') {
    negative.push('Late water bill payments');
    tips.push('Prioritize paying water bills by the due date');
  }

  if (data.loanRepaymentHistory === 'excellent' || data.loanRepaymentHistory === 'good') {
    positive.push('Good loan repayment track record');
  } else if (data.loanRepaymentHistory === 'poor') {
    negative.push('Previous loan repayment issues');
    tips.push('Work on rebuilding trust by taking and repaying a small micro-loan');
  }

  if (data.hasMomoAccount && data.momoUsageFrequency === 'daily') {
    positive.push('Active mobile money user - good digital financial footprint');
  }

  if (components.debtManagement >= 100) {
    positive.push('Healthy debt-to-income ratio');
  } else {
    negative.push('High debt burden relative to income');
    tips.push('Focus on reducing outstanding loans before applying for new credit');
  }

  const expenseRatio = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 100;
  if (expenseRatio > 90) {
    negative.push('High expense-to-income ratio');
    tips.push('Review expenses - consider reducing spending in non-essential categories');
  }

  if (score < 550) {
    tips.push('Pay all utility bills on time for the next 3 months to boost your score');
    tips.push('Increase your mobile money transaction frequency to build digital presence');
  }

  if (score >= 650) {
    tips.push('Maintain your excellent financial habits to keep your high score');
  }

  tips.push('Regularly update your financial data to keep your score current');
  tips.push('Consider joining a savings group (tontine) to strengthen community financial ties');

  return { positive, negative, tips };
}

function generateSpendingBreakdown(data: FinancialData): { category: string; amount: number; percentage: number }[] {
  const total = Object.values(data.monthlyExpenses).reduce((a, b) => a + b, 0);
  if (total === 0) return [];

  const categoryLabels: Record<string, string> = {
    bills: 'Bills & Utilities',
    food: 'Food & Groceries',
    clothing: 'Clothing',
    healthcare: 'Healthcare',
    transport: 'Transportation',
    business: 'Business Expenses',
    education: 'Education',
    entertainment: 'Entertainment',
    rent: 'Rent/Housing',
    irregular: 'Other',
  };

  return (Object.entries(data.monthlyExpenses) as [string, number][])
    .map(([category, amount]) => ({
      category: categoryLabels[category] || category,
      amount,
      percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
    }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

function generateMonthlyTrend(data: FinancialData): { month: string; income: number; expenses: number; savings: number }[] {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonth = new Date().getMonth();
  const result = [];

  const totalIncome = data.monthlyIncome + data.additionalIncome;
  const totalExpenses = Object.values(data.monthlyExpenses).reduce((a, b) => a + b, 0);

  for (let i = 5; i >= 0; i--) {
    const monthIndex = (currentMonth - i + 12) % 12;
    const variance = 0.85 + Math.random() * 0.3;
    const income = Math.round(totalIncome * variance);
    const expenses = Math.round(totalExpenses * (0.9 + Math.random() * 0.2));
    result.push({
      month: months[monthIndex],
      income,
      expenses,
      savings: income - expenses,
    });
  }

  return result;
}

export function getScoreColor(score: number): string {
  if (score >= 750) return '#22c55e';
  if (score >= 650) return '#84cc16';
  if (score >= 550) return '#eab308';
  if (score >= 400) return '#f97316';
  return '#ef4444';
}

export function getScoreLabel(score: number): string {
  if (score >= 750) return 'Excellent';
  if (score >= 650) return 'Good';
  if (score >= 550) return 'Fair';
  if (score >= 400) return 'Poor';
  return 'Very Poor';
}
