import { useTranslation } from '@/hooks/useTranslation';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { Globe } from 'lucide-react';

export default function Landing() {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">RE</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900">RealtyLeads</h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/pricing')}
              className="text-slate-700 hover:text-slate-900 font-medium"
            >
              {t('nav.pricing')}
            </button>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
              title={language === 'en' ? 'Switch to French' : 'Switch to English'}
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">
                {language === 'en' ? 'FR' : 'EN'}
              </span>
            </button>
            <Button
              variant="outline"
              onClick={() => navigate('/login')}
            >
              {t('nav.login')}
            </Button>
            <Button
              onClick={() => navigate('/wizard')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {t('nav.dashboard')}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-30 -z-10" />

        <div className="container mx-auto max-w-4xl">
          <div className="text-center space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
              {t('hero.title')}
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-lg"
                onClick={() => navigate('/wizard')}
              >
                {t('hero.cta.buy')}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-6 text-lg rounded-lg border-2"
                onClick={() => navigate('/wizard')}
              >
                {t('hero.cta.sell')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Market Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-slate-900">
            {language === 'en' ? 'Market Authority' : 'Autorité du marché'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Toronto Stats */}
            <div className="p-6 rounded-lg bg-slate-50 border border-slate-200">
              <h4 className="text-xl font-bold text-slate-900 mb-4">Toronto, ON</h4>
              <div className="space-y-2 text-slate-600">
                <p>
                  <span className="font-semibold">Avg. Price:</span> $1,200,000 CAD
                </p>
                <p>
                  <span className="font-semibold">Market Trend:</span> Stable
                </p>
                <p>
                  <span className="font-semibold">Active Listings:</span> 2,450+
                </p>
              </div>
            </div>

            {/* Montreal Stats */}
            <div className="p-6 rounded-lg bg-slate-50 border border-slate-200">
              <h4 className="text-xl font-bold text-slate-900 mb-4">Montreal, QC</h4>
              <div className="space-y-2 text-slate-600">
                <p>
                  <span className="font-semibold">Avg. Price:</span> $650,000 CAD
                </p>
                <p>
                  <span className="font-semibold">Market Trend:</span> Growing
                </p>
                <p>
                  <span className="font-semibold">Active Listings:</span> 1,890+
                </p>
              </div>
            </div>

            {/* Ottawa Stats */}
            <div className="p-6 rounded-lg bg-slate-50 border border-slate-200">
              <h4 className="text-xl font-bold text-slate-900 mb-4">Ottawa, ON</h4>
              <div className="space-y-2 text-slate-600">
                <p>
                  <span className="font-semibold">Avg. Price:</span> $750,000 CAD
                </p>
                <p>
                  <span className="font-semibold">Market Trend:</span> Stable
                </p>
                <p>
                  <span className="font-semibold">Active Listings:</span> 1,200+
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-slate-900">
            {language === 'en' ? 'Why Choose RealtyLeads?' : 'Pourquoi choisir RealtyLeads?'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                en: 'Real-time Leads',
                fr: 'Leads en temps réel',
                desc: {
                  en: 'Get instant notifications for properties matching your criteria',
                  fr: 'Recevez des notifications instantanées pour les propriétés correspondant à vos critères',
                },
              },
              {
                en: 'Bilingual Support',
                fr: 'Support bilingue',
                desc: {
                  en: 'Fully bilingual platform for Quebec and Ontario markets',
                  fr: 'Plateforme entièrement bilingue pour les marchés du Québec et de l\'Ontario',
                },
              },
              {
                en: 'Advanced Filtering',
                fr: 'Filtrage avancé',
                desc: {
                  en: 'Filter by price, location, property type, and more',
                  fr: 'Filtrez par prix, localisation, type de propriété, et plus',
                },
              },
              {
                en: 'CSV Export',
                fr: 'Export CSV',
                desc: {
                  en: 'Export leads to CSV for easy integration with your CRM',
                  fr: 'Exportez les leads en CSV pour une intégration facile avec votre CRM',
                },
              },
            ].map((feature, idx) => (
              <div key={idx} className="p-6 bg-white rounded-lg border border-slate-200 hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-slate-900 mb-2">
                  {language === 'en' ? feature.en : feature.fr}
                </h4>
                <p className="text-slate-600 text-sm">
                  {language === 'en' ? feature.desc.en : feature.desc.fr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            {language === 'en'
              ? 'Ready to Find Your Next Lead?'
              : 'Prêt à trouver votre prochain lead?'}
          </h3>
          <p className="text-blue-100 mb-8 text-lg">
            {language === 'en'
              ? 'Start generating qualified leads today'
              : 'Commencez à générer des leads qualifiés dès aujourd\'hui'}
          </p>
          <Button
            size="lg"
            className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg"
            onClick={() => navigate('/wizard')}
          >
            {t('hero.cta.buy')}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-4">
        <div className="container mx-auto text-center">
          <p>
            © 2026 RealtyLeads. {language === 'en' ? 'All rights reserved.' : 'Tous droits réservés.'}
          </p>
        </div>
      </footer>
    </div>
  );
}
