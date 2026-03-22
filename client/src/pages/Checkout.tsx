import { useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

type SubscriptionTier = 'basic' | 'pro' | 'enterprise';

export default function Checkout() {
  const { t, language } = useTranslation();
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [selectedTier, setSelectedTier] = useState<SubscriptionTier>('pro');
  const [currency, setCurrency] = useState<'usd' | 'cad'>('usd');
  const [isLoading, setIsLoading] = useState(false);

  const createCheckoutMutation = trpc.subscriptions.createCheckoutSession.useMutation();

  const handleCheckout = async () => {
    if (!user) {
      toast.error(language === 'en' ? 'Please log in first' : 'Veuillez d\'abord vous connecter');
      return;
    }

    setIsLoading(true);
    try {
      const result = await createCheckoutMutation.mutateAsync({
        tier: selectedTier,
        currency,
        origin: window.location.origin,
      });

      if (result.url) {
        // Open checkout in new tab
        window.open(result.url, '_blank');
        toast.success(
          language === 'en'
            ? 'Redirecting to checkout...'
            : 'Redirection vers le paiement...'
        );
      }
    } catch (error) {
      toast.error(t('common.error'));
      console.error('Checkout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const tiers = [
    {
      key: 'basic',
      priceUSD: '$49',
      priceCAD: '$67',
      features: [
        'pricing.leads10',
        'pricing.searches1',
        'pricing.emailNotifications',
        'pricing.csvExport',
      ],
    },
    {
      key: 'pro',
      priceUSD: '$199',
      priceCAD: '$270',
      features: [
        'pricing.leads100',
        'pricing.searches5',
        'pricing.realtimeNotifications',
        'pricing.csvExport',
        'pricing.prioritySupport',
      ],
      popular: true,
    },
    {
      key: 'enterprise',
      priceUSD: 'Custom',
      priceCAD: 'Custom',
      features: [
        'pricing.leadsUnlimited',
        'pricing.searchesUnlimited',
        'pricing.realtimeNotifications',
        'pricing.apiAccess',
        'pricing.prioritySupport',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/pricing')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← {language === 'en' ? 'Back to Pricing' : 'Retour à la tarification'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Choose Your Plan' : 'Choisissez votre plan'}
          </h1>
          <p className="text-xl text-slate-600 mb-6">
            {language === 'en'
              ? 'Select a subscription tier to get started'
              : 'Sélectionnez un niveau d\'abonnement pour commencer'}
          </p>

          {/* Currency Selector */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setCurrency('usd')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currency === 'usd'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              USD ($)
            </button>
            <button
              onClick={() => setCurrency('cad')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                currency === 'cad'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              CAD ($)
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {tiers.map((tier) => {
            const isSelected = selectedTier === (tier.key as SubscriptionTier);
            const price = currency === 'usd' ? tier.priceUSD : tier.priceCAD;

            return (
              <Card
                key={tier.key}
                className={`relative p-8 cursor-pointer transition-all ${
                  isSelected
                    ? 'ring-2 ring-blue-600 md:scale-105'
                    : 'hover:shadow-lg'
                } ${tier.popular ? 'md:scale-105' : ''}`}
                onClick={() => setSelectedTier(tier.key as SubscriptionTier)}
              >
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {language === 'en' ? 'Most Popular' : 'Plus populaire'}
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold text-slate-900 mb-2 capitalize">
                  {t(`pricing.${tier.key}` as any)}
                </h3>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">{price}</span>
                  <span className="text-slate-600 ml-2">/month</span>
                </div>

                <div className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                        <span className="text-green-600 text-sm">✓</span>
                      </div>
                      <span className="text-slate-700">{t(feature as any)}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => setSelectedTier(tier.key as SubscriptionTier)}
                  className={`w-full ${
                    isSelected
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                  }`}
                >
                  {isSelected
                    ? language === 'en'
                      ? 'Selected'
                      : 'Sélectionné'
                    : language === 'en'
                    ? 'Select Plan'
                    : 'Sélectionner le plan'}
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Checkout Button */}
        <div className="text-center">
          <Button
            onClick={handleCheckout}
            disabled={isLoading || selectedTier === 'enterprise'}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-semibold"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t('common.loading')}
              </>
            ) : selectedTier === 'enterprise' ? (
              language === 'en' ? 'Contact Sales' : 'Contacter les ventes'
            ) : (
              language === 'en' ? 'Proceed to Checkout' : 'Procéder au paiement'
            )}
          </Button>

          {selectedTier === 'enterprise' && (
            <p className="text-slate-600 mt-4">
              {language === 'en'
                ? 'Please contact our sales team for enterprise pricing'
                : 'Veuillez contacter notre équipe commerciale pour la tarification entreprise'}
            </p>
          )}
        </div>

        {/* Test Card Info */}
        <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">
            {language === 'en' ? 'Testing with Stripe' : 'Test avec Stripe'}
          </h3>
          <p className="text-blue-800">
            {language === 'en'
              ? 'Use card number 4242 4242 4242 4242 with any future expiration date and CVC to test payments.'
              : 'Utilisez le numéro de carte 4242 4242 4242 4242 avec une date d\'expiration future et un CVC pour tester les paiements.'}
          </p>
        </div>
      </div>
    </div>
  );
}
