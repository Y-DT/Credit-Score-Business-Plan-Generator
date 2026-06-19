import type { BusinessInfo, FinancialData, BusinessPlanResult, CreditScoreResult } from '@/types';

export function generateBusinessPlan(
  business: BusinessInfo,
  financial: FinancialData,
  creditScore: CreditScoreResult | null
): BusinessPlanResult {
  const monthlyRevenue = business.monthlyRevenue || financial.monthlyIncome;
  const monthlyExpenses = business.monthlyExpenses || Object.values(financial.monthlyExpenses).reduce((a, b) => a + b, 0);
  const netProfit = monthlyRevenue - monthlyExpenses;
  const profitMargin = monthlyRevenue > 0 ? (netProfit / monthlyRevenue) * 100 : 0;

  const repaymentAnalysis = calculateRepaymentAnalysis(business, financial, creditScore);
  const riskAssessment = assessRisks(business, financial);
  const growthPlan = generateGrowthPlan(business, financial);
  const marketAnalysis = analyzeMarket(business);
  const overview = generateOverview(business);
  const executiveSummary = generateExecutiveSummary(business, financial, creditScore, profitMargin, repaymentAnalysis);
  const projections = generateProjections(monthlyRevenue, monthlyExpenses);
  const healthScore = calculateFinancialHealth(monthlyRevenue, monthlyExpenses, financial, creditScore);

  return {
    executiveSummary,
    businessOverview: overview,
    marketAnalysis,
    financialProjections: {
      monthlyRevenue,
      monthlyExpenses,
      netProfit,
      profitMargin,
      sixMonthProjection: projections,
    },
    riskAssessment,
    loanRepaymentAnalysis: repaymentAnalysis,
    growthPlan,
    financialHealthScore: healthScore,
    generatedAt: new Date().toISOString(),
  };
}

function generateExecutiveSummary(
  business: BusinessInfo,
  _financial: FinancialData,
  creditScore: CreditScoreResult | null,
  profitMargin: number,
  repaymentAnalysis: { probability: number; recommendation: string }
): string {
  const score = creditScore?.score || 600;
  const rating = creditScore?.rating || 'fair';
  const ratingLabel = rating.charAt(0).toUpperCase() + rating.slice(1).replace('_', ' ');

  const paragraphs: string[] = [];

  paragraphs.push(
    `${business.businessName} is a ${getLegalStructureLabel(business.legalStructure)} operating in the ${business.sector} sector for ${business.yearsInOperation} year${business.yearsInOperation > 1 ? 's' : ''}. ` +
    `The business generates approximately ${monthlyRevenue.toLocaleString()} FCFA in monthly revenue with a ${profitMargin > 0 ? 'positive' : 'negative'} profit margin of ${Math.abs(profitMargin).toFixed(1)}%. ` +
    `The primary products/services offered are: ${business.productsServices}.`
  );

  paragraphs.push(
    `The business serves ${business.targetMarket.toLowerCase()} and has identified ${business.competitors || 'several competitors'} in the market. ` +
    `The owner has outlined a marketing strategy focused on ${business.marketingStrategy || 'growth and customer acquisition'}. ` +
    `Key growth goals include: ${business.growthGoals || 'expanding market share and increasing revenue'}.`
  );

  if (creditScore) {
    paragraphs.push(
      `The owner has a CreditAI score of ${score} (${ratingLabel}), indicating ${score >= 650 ? 'strong' : score >= 550 ? 'moderate' : 'developing'} creditworthiness based on alternative financial data analysis. ` +
      `The loan repayment probability is estimated at ${repaymentAnalysis.probability}% with a ${getRiskLevelFromScore(score)} risk profile.`
    );
  }

  paragraphs.push(
    `This business plan presents a comprehensive analysis of the company's market position, financial health, growth strategy, and loan repayment capacity. ` +
    `${repaymentAnalysis.recommendation}`
  );

  return paragraphs.join('\n\n');
}

function generateOverview(business: BusinessInfo) {
  const objectives: string[] = [];

  if (business.requestedLoanAmount > 0) {
    objectives.push(`Secure ${business.requestedLoanAmount.toLocaleString()} FCFA in financing for ${business.loanPurpose || 'business growth'}`);
  }
  objectives.push(`Increase monthly revenue by 25% within 12 months`);
  objectives.push(`Expand customer base and market reach in ${business.targetMarket || 'the target market'}`);
  objectives.push(`Strengthen operational capacity and business infrastructure`);
  if (business.employeeCount < 5) {
    objectives.push(`Create ${Math.min(3, 5 - business.employeeCount)} new jobs within 18 months`);
  }

  return {
    mission: `To provide high-quality ${business.productsServices.toLowerCase()} to ${business.targetMarket.toLowerCase()}, ` +
             `while building a sustainable and profitable enterprise that contributes to the local economy.`,
    vision: `To become a leading ${business.sector.toLowerCase()} business recognized for quality, reliability, ` +
            `and innovation in the region within the next 3-5 years.`,
    objectives,
  };
}

function analyzeMarket(business: BusinessInfo) {
  const growthOpportunities: string[] = [];

  growthOpportunities.push(`Expand digital presence through social media marketing and online sales channels`);
  growthOpportunities.push(`Diversify product/service offerings to attract new customer segments`);

  if (business.legalStructure === 'unregistered') {
    growthOpportunities.push(`Formalize business registration to access larger contracts and institutional clients`);
  }

  if (business.employeeCount < 3) {
    growthOpportunities.push(`Hire additional staff to increase production capacity and service delivery`);
  }

  growthOpportunities.push(`Develop strategic partnerships with complementary businesses in the ${business.sector} sector`);
  growthOpportunities.push(`Explore opportunities in adjacent geographic markets`);

  return {
    targetMarket: business.targetMarket || `Local consumers and businesses in the ${business.sector} sector`,
    marketSize: `The ${business.sector} market in Cameroon represents a significant opportunity, ` +
                `with growing urban populations and increasing consumer spending driving demand.`,
    competitiveAdvantage: `${business.businessName} differentiates itself through ${business.competitors ? 'its unique approach to' : 'quality and personalized service in'} ` +
                          `${business.productsServices.toLowerCase()}. The business benefits from ${business.yearsInOperation > 2 ? 'established' : 'growing'} ` +
                          `local market knowledge and direct customer relationships.`,
    growthOpportunities,
  };
}

function generateProjections(revenue: number, expenses: number) {
  const months = [];
  const currentMonth = new Date().getMonth();
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  for (let i = 0; i < 6; i++) {
    const monthIndex = (currentMonth + i) % 12;
    const growthFactor = 1 + i * 0.03;
    const seasonalVariance = 0.95 + Math.random() * 0.1;
    const projRevenue = Math.round(revenue * growthFactor * seasonalVariance);
    const projExpenses = Math.round(expenses * (1 + i * 0.015));
    months.push({
      month: monthNames[monthIndex],
      revenue: projRevenue,
      expenses: projExpenses,
      profit: projRevenue - projExpenses,
    });
  }

  return months;
}

function assessRisks(business: BusinessInfo, financial: FinancialData) {
  const risks: { risk: string; mitigation: string; severity: 'low' | 'medium' | 'high' }[] = [];

  const profitMargin = ((business.monthlyRevenue - business.monthlyExpenses) / Math.max(business.monthlyRevenue, 1)) * 100;

  if (profitMargin < 10) {
    risks.push({
      risk: 'Low profit margins may limit ability to absorb unexpected costs or economic downturns',
      mitigation: 'Focus on cost reduction strategies and identify high-margin products/services to prioritize',
      severity: 'high',
    });
  } else if (profitMargin < 20) {
    risks.push({
      risk: 'Moderate profit margins require careful cost management',
      mitigation: 'Implement regular financial reviews and optimize operational efficiency',
      severity: 'medium',
    });
  }

  if (business.legalStructure === 'unregistered') {
    risks.push({
      risk: 'Operating without formal registration limits access to institutional clients and larger contracts',
      mitigation: 'Complete business registration process and obtain necessary permits and licenses',
      severity: 'medium',
    });
  }

  if (business.employeeCount <= 1) {
    risks.push({
      risk: 'Over-reliance on a single person (owner) creates operational vulnerability',
      mitigation: 'Develop operational documentation and consider training a backup operator',
      severity: 'medium',
    });
  }

  if (financial.outstandingLoans > financial.monthlyIncome * 3) {
    risks.push({
      risk: 'High existing debt burden relative to income',
      mitigation: 'Prioritize debt reduction before taking on additional financing obligations',
      severity: 'high',
    });
  }

  if (business.challenges) {
    risks.push({
      risk: `Reported challenges: ${business.challenges}`,
      mitigation: 'Develop specific action plans to address each identified challenge with timelines',
      severity: 'medium',
    });
  }

  risks.push({
    risk: 'Market competition and potential price pressure from established players',
    mitigation: 'Focus on service differentiation, customer loyalty programs, and niche market positioning',
    severity: 'low',
  });

  risks.push({
    risk: 'Economic fluctuations and seasonal demand variations',
    mitigation: 'Build emergency fund (3-6 months expenses) and diversify revenue streams',
    severity: 'medium',
  });

  return { risks };
}

function calculateRepaymentAnalysis(
  business: BusinessInfo,
  _financial: FinancialData,
  creditScore: CreditScoreResult | null
) {
  const monthlySurplus = business.monthlyRevenue - business.monthlyExpenses;
  const loanAmount = business.requestedLoanAmount;

  if (loanAmount <= 0) {
    return {
      probability: 0,
      monthlyInstallment: 0,
      debtServiceRatio: 0,
      recommendation: 'No loan amount specified. Please specify a loan amount for repayment analysis.',
    };
  }

  const annualRate = 0.15;
  const termMonths = 24;
  const monthlyRate = annualRate / 12;
  const monthlyInstallment = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
    (Math.pow(1 + monthlyRate, termMonths) - 1)
  );

  const dsr = business.monthlyRevenue > 0 ? (monthlyInstallment / business.monthlyRevenue) * 100 : 100;

  let probability = creditScore?.repaymentProbability || 70;

  if (monthlySurplus < monthlyInstallment) probability -= 20;
  else if (monthlySurplus > monthlyInstallment * 2) probability += 10;

  if (dsr > 50) probability -= 15;
  else if (dsr < 30) probability += 10;

  probability = Math.max(5, Math.min(95, probability));

  let recommendation: string;
  if (probability >= 75) {
    recommendation = `Strong repayment capacity predicted. The business generates sufficient surplus (${monthlySurplus.toLocaleString()} FCFA/month) ` +
                    `to comfortably service the proposed loan installment of ${monthlyInstallment.toLocaleString()} FCFA/month. ` +
                    `Debt service ratio of ${dsr.toFixed(1)}% is within acceptable limits.`;
  } else if (probability >= 50) {
    recommendation = `Moderate repayment capacity. The business should be able to service the loan with careful financial management. ` +
                    `Consider a smaller loan amount or longer repayment term to improve comfort level.`;
  } else {
    recommendation = `Repayment capacity concerns identified. The business may struggle to service the proposed loan given current revenue levels. ` +
                    `Recommend reducing loan amount or implementing revenue growth strategies before borrowing.`;
  }

  return {
    probability,
    monthlyInstallment,
    debtServiceRatio: Math.round(dsr * 10) / 10,
    recommendation,
  };
}

function generateGrowthPlan(business: BusinessInfo, financial: FinancialData) {
  const strategies: { action: string; timeline: string; projectedImpact: string }[] = [];

  strategies.push({
    action: `Expand ${business.productsServices.toLowerCase()} offerings to capture new customer segments`,
    timeline: '3-6 months',
    projectedImpact: '15-25% revenue increase',
  });

  strategies.push({
    action: 'Implement digital marketing through social media and WhatsApp Business',
    timeline: '1-3 months',
    projectedImpact: '20% increase in customer acquisition',
  });

  if (business.legalStructure === 'unregistered') {
    strategies.push({
      action: 'Complete business formalization and registration',
      timeline: '2-4 months',
      projectedImpact: 'Access to institutional contracts and larger clients',
    });
  }

  if (business.employeeCount < 5) {
    strategies.push({
      action: `Hire ${Math.min(2, 5 - business.employeeCount)} additional staff member(s) to increase capacity`,
      timeline: '3-6 months',
      projectedImpact: '30% increase in production/service capacity',
    });
  }

  strategies.push({
    action: 'Establish relationships with 2-3 complementary business partners',
    timeline: '3-6 months',
    projectedImpact: 'Cross-referral revenue stream and market expansion',
  });

  if (financial.savingsAmount < financial.monthlyIncome * 2) {
    strategies.push({
      action: 'Build emergency reserve fund (target: 3 months operating expenses)',
      timeline: '6-12 months',
      projectedImpact: 'Improved financial resilience and creditworthiness',
    });
  }

  return { strategies };
}

function calculateFinancialHealth(
  monthlyRevenue: number,
  monthlyExpenses: number,
  financial: FinancialData,
  creditScore: CreditScoreResult | null
): number {
  let score = 50;

  const profitMargin = ((monthlyRevenue - monthlyExpenses) / Math.max(monthlyRevenue, 1)) * 100;
  if (profitMargin > 30) score += 20;
  else if (profitMargin > 20) score += 15;
  else if (profitMargin > 10) score += 10;
  else if (profitMargin > 0) score += 5;
  else score -= 10;

  if (financial.savingsAmount > monthlyRevenue * 3) score += 15;
  else if (financial.savingsAmount > monthlyRevenue) score += 10;
  else if (financial.savingsAmount > 0) score += 5;

  if (financial.loanRepaymentHistory === 'excellent') score += 10;
  else if (financial.loanRepaymentHistory === 'good') score += 5;
  else if (financial.loanRepaymentHistory === 'poor') score -= 10;

  if (creditScore) {
    score += (creditScore.score / 850) * 10;
  }

  return Math.round(Math.max(0, Math.min(100, score)));
}

function getLegalStructureLabel(structure: string): string {
  const labels: Record<string, string> = {
    sole_proprietorship: 'sole proprietorship',
    partnership: 'partnership',
    llc: 'limited liability company (SARL)',
    cooperative: 'cooperative society',
    unregistered: 'business',
  };
  return labels[structure] || 'business';
}

function getRiskLevelFromScore(score: number): string {
  if (score >= 750) return 'low';
  if (score >= 650) return 'low-to-moderate';
  if (score >= 550) return 'moderate';
  if (score >= 400) return 'moderate-to-high';
  return 'high';
}

const monthlyRevenue = 0;
