import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { Check } from 'lucide-react';

interface PricingTier {
  key: string;
  priceKey: string;
  features: string[];
}

const pricingTiers: PricingTier[] = [
  {
    key: 'basic',
    priceKey: 'basicPrice',
    features: [
      'pricing.leads10',
      'pricing.searches1',
      'pricing.emailNotifications',
      'pricing.csvExport',
      'pricing.support',
    ],
  },
  {
    key: 'pro',
    priceKey: 'proPrice',
    features: [
      'pricing.leads100',
      'pricing.searches5',
      'pricing.emailNotifications',
      'pricing.realtimeNotifications',
      'pricing.csvExport',
      'pricing.prioritySupport',
    ],
  },
  {
    key: 'enterprise',
    priceKey: 'enterprisePrice',
    features: [
      'pricing.leadsUnlimited',
      'pricing.searchesUnlimited',
      'pricing.realtimeNotifications',
      'pricing.csvExport',
      'pricing.apiAccess',
      'pricing.prioritySupport',
    ],
  },
];

export default function Pricing() {
  const { t, language } = useTranslation();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← {language === 'en' ? 'Back to Home' : 'Retour à l\'accueil'}
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            {t('pricing.title')}
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            {t('pricing.subtitle')}
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingTiers.map((tier, idx) => {
              const isPopular = tier.key === 'pro';

              return (
                <Card
                  key={tier.key}
                  className={`relative p-8 flex flex-col ${
                    isPopular ? 'ring-2 ring-blue-600 md:scale-105' : ''
                  }`}
                >
                  {isPopular && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        {language === 'en' ? 'Most Popular' : 'Plus populaire'}
                      </span>
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {t(`pricing.${tier.key}` as any)}
                  </h3>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-slate-900">
                      {t(`pricing.${tier.priceKey}` as any)}
                    </span>
                  </div>

                  <Button
                    onClick={() => navigate('/wizard')}
                    className={`w-full mb-8 ${
                      isPopular
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                    }`}
                  >
                    {t('pricing.cta')}
                  </Button>

                  <div className="space-y-4">
                    {tier.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">
                          {t(feature as any)}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            {language === 'en' ? 'Frequently Asked Questions' : 'Questions fréquemment posées'}
          </h2>

          <div className="space-y-6">
            {[
              {
                en: 'Can I change my plan anytime?',
                fr: 'Puis-je changer mon plan à tout moment?',
                ansEn: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
                ansFr: 'Oui, vous pouvez améliorer ou rétrograder votre plan à tout moment. Les modifications prennent effet immédiatement.',
              },
              {
                en: 'What payment methods do you accept?',
                fr: 'Quels modes de paiement acceptez-vous?',
                ansEn: 'We accept all major credit cards (Visa, Mastercard, American Express) and bank transfers.',
                ansFr: 'Nous acceptons toutes les principales cartes de crédit (Visa, Mastercard, American Express) et les virements bancaires.',
              },
              {
                en: 'Is there a free trial?',
                fr: 'Y a-t-il un essai gratuit?',
                ansEn: 'Yes, we offer a 14-day free trial for all plans. No credit card required.',
                ansFr: 'Oui, nous proposons un essai gratuit de 14 jours pour tous les plans. Aucune carte de crédit requise.',
              },
              {
                en: 'What is included in API access?',
                fr: 'Qu\'est-ce qui est inclus dans l\'accès API?',
                ansEn: 'API access allows you to integrate RealtyLeads with your own systems and applications.',
                ansFr: 'L\'accès API vous permet d\'intégrer RealtyLeads avec vos propres systèmes et applications.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="border-b border-slate-200 pb-6 last:border-b-0">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {language === 'en' ? faq.en : faq.fr}
                </h3>
                <p className="text-slate-600">
                  {language === 'en' ? faq.ansEn : faq.ansFr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {language === 'en'
              ? 'Ready to Get Started?'
              : 'Prêt à commencer?'}
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            {language === 'en'
              ? 'Join hundreds of realtors already using RealtyLeads'
              : 'Rejoignez des centaines d\'agents immobiliers utilisant déjà RealtyLeads'}
          </p>
          <Button
            onClick={() => navigate('/wizard')}
            className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-3 text-lg font-semibold"
          >
            {language === 'en' ? 'Start Free Trial' : 'Commencer l\'essai gratuit'}
          </Button>
        </div>
      </section>
    </div>
  );
}
