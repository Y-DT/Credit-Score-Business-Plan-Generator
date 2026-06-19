import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  CreditCard,
  Briefcase,
  Shield,
  TrendingUp,
  Users,
  FileText,
  ArrowRight,
  BarChart3,
  Lock,
  Sparkles,
} from 'lucide-react';

export function LandingPage() {
  const { state } = useApp();
  const hasProfile = state.profile !== null;

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA4KSIvPjwvc3ZnPg==')] opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              AI-Powered Financial Inclusion for Cameroon
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Get Your{' '}
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Credit Score
              </span>{' '}
              & Business Plan
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl mx-auto">
              No bank history? No problem. Our AI analyzes your mobile money transactions, 
              bills, and business data to generate a credit score and professional business plan 
              that banks will trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={hasProfile ? '/credit-score' : '/profile'}>
                <Button
                  size="lg"
                  className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  Check Your Credit Score
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to={hasProfile ? '/business-plan' : '/profile'}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  Create Business Plan
                  <Briefcase className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Four simple steps to get your AI-generated credit score and professional business plan
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: 'Create Profile',
                description: 'Enter your basic information and business details.',
                color: 'bg-blue-500',
              },
              {
                icon: FileText,
                title: 'Enter Financial Data',
                description: 'Share your income, expenses, mobile money usage, and bill payment history.',
                color: 'bg-indigo-500',
              },
              {
                icon: Sparkles,
                title: 'AI Analysis',
                description: 'Our AI engine analyzes your data using alternative credit scoring models.',
                color: 'bg-purple-500',
              },
              {
                icon: TrendingUp,
                title: 'Get Results',
                description: 'Receive your credit score, financial dashboard, and business plan.',
                color: 'bg-emerald-500',
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="text-center">
                  <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm font-bold text-slate-400 mb-2">STEP {i + 1}</div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 transform translate-x-1/2">
                    <ArrowRight className="w-6 h-6 text-slate-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Platform Features
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to build financial credibility and grow your business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <CreditCard className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">AI Credit Scoring</h3>
                <p className="text-slate-600 leading-relaxed">
                  Get a credit score from 0-850 using alternative data from mobile money transactions, 
                  utility bills, and income patterns. No bank history required.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Business Plan Generator</h3>
                <p className="text-slate-600 leading-relaxed">
                  AI-generated professional business plan with executive summary, market analysis, 
                  financial projections, and risk assessment for bank presentation.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Financial Dashboard</h3>
                <p className="text-slate-600 leading-relaxed">
                  Track your spending patterns, view income vs expenses trends, and get 
                  personalized tips to improve your credit score over time.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Blockchain Trust Layer</h3>
                <p className="text-slate-600 leading-relaxed">
                  All your financial data is secured with cryptographic hashing, creating 
                  tamper-proof records that banks can independently verify.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Risk Assessment</h3>
                <p className="text-slate-600 leading-relaxed">
                  Comprehensive risk analysis with actionable mitigation strategies. 
                  Know exactly where you stand and what to improve.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-md overflow-hidden">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Lock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Privacy Protected</h3>
                <p className="text-slate-600 leading-relaxed">
                  Your personal data stays encrypted and secure. Only financial records and 
                  scores are used for verification — your privacy is our priority.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Build Your Financial Future?
          </h2>
          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of Cameroonian entrepreneurs who are unlocking financial opportunities 
            through AI-powered credit scoring and professional business planning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={hasProfile ? '/credit-score' : '/profile'}>
              <Button
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl px-8 py-6 text-lg font-semibold rounded-xl"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
          <p className="text-sm text-blue-300 mt-6">
            Free to use. No bank account required. Takes less than 10 minutes.
          </p>
        </div>
      </section>
    </div>
  );
}
