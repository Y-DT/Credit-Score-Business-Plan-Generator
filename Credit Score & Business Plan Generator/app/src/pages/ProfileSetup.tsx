import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import type { UserProfile } from '@/types';
import { REGIONS, SECTORS } from '@/types';
import { User, Phone, Mail, Calendar, MapPin, Briefcase, Users, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export function ProfileSetup() {
  const navigate = useNavigate();
  const { dispatch } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    dateOfBirth: '',
    region: '',
    profession: '',
    sector: '',
    householdSize: '1',
    dependents: '0',
    yearsInOperation: '0',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Invalid email format';
      }
    }

    if (currentStep === 2) {
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
      if (!formData.region) newErrors.region = 'Region is required';
    }

    if (currentStep === 3) {
      if (!formData.profession.trim()) newErrors.profession = 'Profession is required';
      if (!formData.sector) newErrors.sector = 'Sector is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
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
    const profile: UserProfile = {
      id: uuidv4(),
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      dateOfBirth: formData.dateOfBirth,
      region: formData.region,
      profession: formData.profession,
      sector: formData.sector,
      householdSize: parseInt(formData.householdSize) || 1,
      dependents: parseInt(formData.dependents) || 0,
      yearsInOperation: parseInt(formData.yearsInOperation) || 0,
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'SET_PROFILE', payload: profile });
    dispatch({ type: 'SET_STEP', payload: 1 });
    navigate('/credit-score');
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Create Your Profile</h1>
        <p className="text-slate-600">Step {step} of {totalSteps} — Tell us about yourself</p>
        <Progress value={progress} className="mt-4 h-2" />
      </div>

      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>
            {step === 1 && 'Personal Information'}
            {step === 2 && 'Location & Demographics'}
            {step === 3 && 'Professional Details'}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Enter your basic contact information'}
            {step === 2 && 'Tell us about where you live'}
            {step === 3 && 'Share your work and business information'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="fullName" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  Full Name *
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Enter your full name"
                  className={errors.fullName ? 'border-red-500' : ''}
                />
                {errors.fullName && <p className="text-sm text-red-500">{errors.fullName}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-600" />
                  Phone Number (MTN/Orange) *
                </Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="e.g., +237 6XX XXX XXX"
                  className={errors.phone ? 'border-red-500' : ''}
                />
                {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-600" />
                  Email (optional)
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="your@email.com"
                  className={errors.email ? 'border-red-500' : ''}
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  Date of Birth *
                </Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateField('dateOfBirth', e.target.value)}
                  className={errors.dateOfBirth ? 'border-red-500' : ''}
                />
                {errors.dateOfBirth && <p className="text-sm text-red-500">{errors.dateOfBirth}</p>}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Region *
                </Label>
                <Select value={formData.region} onValueChange={(value) => updateField('region', value)}>
                  <SelectTrigger className={errors.region ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select your region" />
                  </SelectTrigger>
                  <SelectContent>
                    {REGIONS.map((r) => (
                      <SelectItem key={r} value={r}>{r}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.region && <p className="text-sm text-red-500">{errors.region}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="householdSize" className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-blue-600" />
                    Household Size
                  </Label>
                  <Input
                    id="householdSize"
                    type="number"
                    min={1}
                    value={formData.householdSize}
                    onChange={(e) => updateField('householdSize', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dependents">Dependents</Label>
                  <Input
                    id="dependents"
                    type="number"
                    min={0}
                    value={formData.dependents}
                    onChange={(e) => updateField('dependents', e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="profession" className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  Profession/Job Title *
                </Label>
                <Input
                  id="profession"
                  value={formData.profession}
                  onChange={(e) => updateField('profession', e.target.value)}
                  placeholder="e.g., Market Trader, Software Developer"
                  className={errors.profession ? 'border-red-500' : ''}
                />
                {errors.profession && <p className="text-sm text-red-500">{errors.profession}</p>}
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  Sector *
                </Label>
                <Select value={formData.sector} onValueChange={(value) => updateField('sector', value)}>
                  <SelectTrigger className={errors.sector ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select your sector" />
                  </SelectTrigger>
                  <SelectContent>
                    {SECTORS.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.sector && <p className="text-sm text-red-500">{errors.sector}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="yearsInOperation">Years in Current Profession/Business</Label>
                <Input
                  id="yearsInOperation"
                  type="number"
                  min={0}
                  value={formData.yearsInOperation}
                  onChange={(e) => updateField('yearsInOperation', e.target.value)}
                  placeholder="0 if less than 1 year"
                />
              </div>
            </>
          )}

          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 flex items-center gap-2"
            >
              {step === totalSteps ? (
                <>
                  Complete
                  <Check className="w-4 h-4" />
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
