import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { TrendingUp, Users, Target, CheckCircle } from 'lucide-react';

export default function Analytics() {
  const { t, language } = useTranslation();
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const { data: leads } = trpc.leads.list.useQuery(
    { limit: 1000, offset: 0 },
    { enabled: !!user }
  );

  const { data: subscription } = trpc.subscriptions.getCurrent.useQuery();

  // Calculate statistics
  const totalLeads = leads?.length || 0;
  const viewedLeads = leads?.filter((l) => l.status === 'viewed').length || 0;
  const contactedLeads = leads?.filter((l) => l.status === 'contacted').length || 0;
  const convertedLeads = leads?.filter((l) => l.status === 'converted').length || 0;
  const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0';

  const stats = [
    {
      label: language === 'en' ? 'Total Leads' : 'Leads totaux',
      value: totalLeads,
      icon: Target,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      label: language === 'en' ? 'Viewed' : 'Consultés',
      value: viewedLeads,
      icon: Users,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      label: language === 'en' ? 'Contacted' : 'Contactés',
      value: contactedLeads,
      icon: TrendingUp,
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      label: language === 'en' ? 'Converted' : 'Convertis',
      value: convertedLeads,
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">
            {language === 'en' ? 'Analytics' : 'Analytique'}
          </h1>
          <Button
            onClick={() => navigate('/dashboard')}
            variant="outline"
          >
            ← {language === 'en' ? 'Back to Dashboard' : 'Retour au tableau de bord'}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Conversion Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              {language === 'en' ? 'Conversion Rate' : 'Taux de conversion'}
            </h3>
            <div className="flex items-end gap-4">
              <div>
                <p className="text-4xl font-bold text-green-600">{conversionRate}%</p>
                <p className="text-sm text-slate-600 mt-2">
                  {convertedLeads} {language === 'en' ? 'of' : 'de'} {totalLeads}{' '}
                  {language === 'en' ? 'leads' : 'leads'}
                </p>
              </div>
              <div className="flex-1 h-24 bg-slate-100 rounded-lg flex items-end justify-center">
                <div
                  className="bg-green-600 rounded-t-lg transition-all"
                  style={{
                    width: '100%',
                    height: `${Math.min(conversionRate as any, 100)}%`,
                  }}
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              {language === 'en' ? 'Lead Pipeline' : 'Pipeline de leads'}
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">
                    {language === 'en' ? 'New' : 'Nouveau'}
                  </span>
                  <span className="font-medium">{totalLeads - viewedLeads}</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600"
                    style={{
                      width: `${totalLeads > 0 ? ((totalLeads - viewedLeads) / totalLeads) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">
                    {language === 'en' ? 'Contacted' : 'Contacté'}
                  </span>
                  <span className="font-medium">{contactedLeads}</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-600"
                    style={{
                      width: `${totalLeads > 0 ? (contactedLeads / totalLeads) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">
                    {language === 'en' ? 'Converted' : 'Converti'}
                  </span>
                  <span className="font-medium">{convertedLeads}</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-600"
                    style={{
                      width: `${totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Subscription Usage */}
        {subscription && (
          <Card className="p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              {language === 'en' ? 'Subscription Usage' : 'Utilisation de l\'abonnement'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-slate-600 mb-2">
                  {language === 'en' ? 'Current Plan' : 'Plan actuel'}
                </p>
                <p className="text-2xl font-bold text-slate-900 capitalize">
                  {subscription.tier || 'Free'}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-2">
                  {language === 'en' ? 'Status' : 'Statut'}
                </p>
                <p className="text-2xl font-bold text-green-600">
                  {subscription.status === 'active'
                    ? language === 'en'
                      ? 'Active'
                      : 'Actif'
                    : subscription.status}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-2">
                  {language === 'en' ? 'Leads This Month' : 'Leads ce mois'}
                </p>
                <p className="text-2xl font-bold text-slate-900">{totalLeads}</p>
              </div>
            </div>

            {subscription.currentPeriodEnd && (
              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-600">
                  {language === 'en' ? 'Renews on' : 'Renouvelle le'}{' '}
                  {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                </p>
              </div>
            )}
          </Card>
        )}

        {/* Tips */}
        <Card className="p-6 bg-blue-50 border-blue-200 mt-8">
          <h3 className="text-lg font-bold text-blue-900 mb-4">
            {language === 'en' ? 'Tips to Improve Conversion' : 'Conseils pour améliorer la conversion'}
          </h3>
          <ul className="space-y-2 text-blue-800">
            <li>
              • {language === 'en'
                ? 'Contact leads within 24 hours for best results'
                : 'Contactez les leads dans les 24 heures pour de meilleurs résultats'}
            </li>
            <li>
              • {language === 'en'
                ? 'Personalize your outreach messages'
                : 'Personnalisez vos messages de sensibilisation'}
            </li>
            <li>
              • {language === 'en'
                ? 'Follow up with leads multiple times'
                : 'Suivez plusieurs fois avec les leads'}
            </li>
            <li>
              • {language === 'en'
                ? 'Track which search criteria generate the best leads'
                : 'Suivez les critères de recherche qui génèrent les meilleurs leads'}
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
