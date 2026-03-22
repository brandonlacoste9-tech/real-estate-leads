import { useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

type UserType = 'buy' | 'rent' | 'sell' | null;
type Province = 'ON' | 'QC' | null;

interface WizardState {
  userType: UserType;
  province: Province;
  cities: string[];
  propertyTypes: string[];
  minPrice: number | null;
  maxPrice: number | null;
  timeline: string;
  name: string;
  email: string;
  phone: string;
}

const initialState: WizardState = {
  userType: null,
  province: null,
  cities: [],
  propertyTypes: [],
  minPrice: null,
  maxPrice: null,
  timeline: 'flexible',
  name: '',
  email: '',
  phone: '',
};

export default function LeadWizard() {
  const { t, language } = useTranslation();
  const [, navigate] = useLocation();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<WizardState>(initialState);
  const [cityInput, setCityInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createLeadMutation = trpc.leads.create.useMutation();

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(Math.max(1, step - 1));
  };

  const validateStep = (currentStep: number): boolean => {
    switch (currentStep) {
      case 1:
        if (!state.userType) {
          toast.error(t('common.error'));
          return false;
        }
        return true;
      case 2:
        if (!state.province) {
          toast.error(t('common.error'));
          return false;
        }
        return true;
      case 3:
        if (state.cities.length === 0) {
          toast.error(t('common.error'));
          return false;
        }
        return true;
      case 4:
        if (state.propertyTypes.length === 0) {
          toast.error(t('common.error'));
          return false;
        }
        return true;
      case 5:
        if (state.minPrice === null || state.maxPrice === null) {
          toast.error(t('common.error'));
          return false;
        }
        return true;
      case 6:
        if (!state.timeline) {
          toast.error(t('common.error'));
          return false;
        }
        return true;
      case 7:
        if (!state.name || !state.email || !state.phone) {
          toast.error(t('common.error'));
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(7)) return;

    setIsSubmitting(true);
    try {
      await createLeadMutation.mutateAsync({
        userType: state.userType || 'buy',
        province: state.province || 'ON',
        cities: state.cities,
        propertyTypes: state.propertyTypes,
        minPrice: state.minPrice ?? 0,
        maxPrice: state.maxPrice ?? 0,
        timeline: state.timeline,
        name: state.name,
        email: state.email,
        phone: state.phone,
      });

      toast.success(t('common.success'));
      navigate('/dashboard');
    } catch (error) {
      toast.error(t('common.error'));
      console.error('Error creating lead:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const addCity = () => {
    if (cityInput.trim() && !state.cities.includes(cityInput.trim())) {
      setState({
        ...state,
        cities: [...state.cities, cityInput.trim()],
      });
      setCityInput('');
    }
  };

  const removeCity = (city: string) => {
    setState({
      ...state,
      cities: state.cities.filter((c) => c !== city),
    });
  };

  const togglePropertyType = (type: string) => {
    setState({
      ...state,
      propertyTypes: state.propertyTypes.includes(type)
        ? state.propertyTypes.filter((t) => t !== type)
        : [...state.propertyTypes, type],
    });
  };

  const progressPercentage = (step / 7) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            {t('wizard.title')}
          </h1>
          <p className="text-slate-600">
            {language === 'en'
              ? `Step ${step} of 7`
              : `Étape ${step} sur 7`}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Card */}
        <Card className="p-8 mb-8">
          {/* Step 1: User Type */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {t('wizard.step1.title')}
              </h2>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'buy', label: 'wizard.step1.buy' },
                  { value: 'rent', label: 'wizard.step1.rent' },
                  { value: 'sell', label: 'wizard.step1.sell' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      setState({ ...state, userType: option.value as UserType })
                    }
                    className={`p-4 rounded-lg border-2 transition-all ${
                      state.userType === option.value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="font-semibold text-slate-900">
                      {t(option.label as any)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Province */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {t('wizard.step2.title')}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'ON', label: 'wizard.step2.ontario' },
                  { value: 'QC', label: 'wizard.step2.quebec' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      setState({ ...state, province: option.value as Province })
                    }
                    className={`p-6 rounded-lg border-2 transition-all ${
                      state.province === option.value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="text-lg font-semibold text-slate-900">
                      {t(option.label as any)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Cities */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {t('wizard.step3.title')}
              </h2>
              <div className="flex gap-2 mb-4">
                <Input
                  placeholder={t('wizard.step3.placeholder')}
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCity();
                    }
                  }}
                />
                <Button onClick={addCity} className="bg-blue-600">
                  {language === 'en' ? 'Add' : 'Ajouter'}
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {state.cities.map((city) => (
                  <div
                    key={city}
                    className="bg-blue-100 text-blue-900 px-3 py-1 rounded-full flex items-center gap-2"
                  >
                    {city}
                    <button
                      onClick={() => removeCity(city)}
                      className="hover:text-blue-700"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Property Type */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {t('wizard.step4.title')}
              </h2>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'house', label: 'wizard.step4.house' },
                  { value: 'condo', label: 'wizard.step4.condo' },
                  { value: 'townhouse', label: 'wizard.step4.townhouse' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => togglePropertyType(option.value)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      state.propertyTypes.includes(option.value)
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="font-semibold text-slate-900">
                      {t(option.label as any)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Budget */}
          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {t('wizard.step5.title')}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {t('wizard.step5.min')}
                  </label>
                  <Input
                    type="number"
                    placeholder="$100,000"
                    value={state.minPrice || ''}
                    onChange={(e) =>
                      setState({
                        ...state,
                        minPrice: e.target.value ? parseInt(e.target.value) : null,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {t('wizard.step5.max')}
                  </label>
                  <Input
                    type="number"
                    placeholder="$1,000,000"
                    value={state.maxPrice || ''}
                    onChange={(e) =>
                      setState({
                        ...state,
                        maxPrice: e.target.value ? parseInt(e.target.value) : null,
                      })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Timeline */}
          {step === 6 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {t('wizard.step6.title')}
              </h2>
              <div className="space-y-2">
                {[
                  { value: 'urgent', label: 'wizard.step6.urgent' },
                  { value: '1-3months', label: 'wizard.step6.short' },
                  { value: '3-6months', label: 'wizard.step6.medium' },
                  { value: 'flexible', label: 'wizard.step6.flexible' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setState({ ...state, timeline: option.value })}
                    className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                      state.timeline === option.value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <p className="font-semibold text-slate-900">
                      {t(option.label as any)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 7: Contact Info */}
          {step === 7 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                {t('wizard.step7.title')}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {t('wizard.step7.name')}
                  </label>
                  <Input
                    placeholder={t('wizard.step7.name')}
                    value={state.name}
                    onChange={(e) =>
                      setState({ ...state, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {t('wizard.step7.email')}
                  </label>
                  <Input
                    type="email"
                    placeholder={t('wizard.step7.email')}
                    value={state.email}
                    onChange={(e) =>
                      setState({ ...state, email: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    {t('wizard.step7.phone')}
                  </label>
                  <Input
                    type="tel"
                    placeholder={t('wizard.step7.phone')}
                    value={state.phone}
                    onChange={(e) =>
                      setState({ ...state, phone: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-4 justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            {t('wizard.back')}
          </Button>

          {step < 7 ? (
            <Button
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
            >
              {t('wizard.next')}
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700"
            >
              {isSubmitting ? t('common.loading') : t('wizard.submit')}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
