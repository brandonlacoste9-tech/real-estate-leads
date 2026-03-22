import { useState } from 'react';
import { useTranslation } from '@/hooks/useTranslation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { User, Mail, Phone, MapPin, Building2, LogOut } from 'lucide-react';

export default function Profile() {
  const { t, language } = useTranslation();
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    company: '',
    city: '',
    province: '',
  });

  const { data: subscription } = trpc.subscriptions.getCurrent.useQuery();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    // TODO: Implement profile update mutation
    toast.success(language === 'en' ? 'Profile updated' : 'Profil mis à jour');
    setIsEditing(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
    toast.success(language === 'en' ? 'Logged out' : 'Déconnecté');
  };

  const getTierLabel = (tier: string | null | undefined) => {
    if (!tier) return 'Free';
    const tierMap: Record<string, string> = {
      basic: 'Basic',
      pro: 'Pro',
      enterprise: 'Enterprise',
    };
    return tierMap[tier] || 'Free';
  };

  const getTierColor = (tier: string | null | undefined) => {
    switch (tier) {
      case 'basic':
        return 'bg-blue-100 text-blue-800';
      case 'pro':
        return 'bg-purple-100 text-purple-800';
      case 'enterprise':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">{t('profile.title')}</h1>
          <Button
            onClick={() => navigate('/dashboard')}
            variant="outline"
          >
            ← {language === 'en' ? 'Back to Dashboard' : 'Retour au tableau de bord'}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card className="p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-1">{user?.name}</h2>
              <p className="text-slate-600 text-sm mb-4">{user?.email}</p>
              {subscription && (
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getTierColor(subscription.tier)}`}>
                  {getTierLabel(subscription.tier)}
                </div>
              )}
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="font-semibold text-slate-900 mb-4">
                {language === 'en' ? 'Quick Actions' : 'Actions rapides'}
              </h3>
              <div className="space-y-2">
                <Button
                  onClick={() => navigate('/dashboard')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  {language === 'en' ? 'View Leads' : 'Voir les leads'}
                </Button>
                <Button
                  onClick={() => navigate('/pricing')}
                  variant="outline"
                  className="w-full justify-start"
                >
                  {language === 'en' ? 'Upgrade Plan' : 'Améliorer le plan'}
                </Button>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="w-full justify-start text-red-600 hover:text-red-700"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {language === 'en' ? 'Logout' : 'Déconnexion'}
                </Button>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">
                  {language === 'en' ? 'Personal Information' : 'Informations personnelles'}
                </h3>
                <Button
                  onClick={() => setIsEditing(!isEditing)}
                  variant={isEditing ? 'default' : 'outline'}
                >
                  {isEditing ? t('common.cancel') : t('common.edit')}
                </Button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {language === 'en' ? 'Full Name' : 'Nom complet'}
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="flex items-center gap-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {language === 'en' ? 'Email' : 'E-mail'}
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {language === 'en' ? 'Phone' : 'Téléphone'}
                    </label>
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {language === 'en' ? 'Company' : 'Entreprise'}
                    </label>
                    <Input
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      placeholder="Your Real Estate Company"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {language === 'en' ? 'City' : 'Ville'}
                    </label>
                    <Input
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      {language === 'en' ? 'Province' : 'Province'}
                    </label>
                    <select
                      name="province"
                      value={formData.province}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md disabled:bg-slate-100"
                    >
                      <option value="">
                        {language === 'en' ? 'Select Province' : 'Sélectionner une province'}
                      </option>
                      <option value="ON">Ontario</option>
                      <option value="QC">Quebec</option>
                    </select>
                  </div>
                </div>

                {isEditing && (
                  <Button
                    onClick={handleSaveProfile}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {language === 'en' ? 'Save Changes' : 'Enregistrer les modifications'}
                  </Button>
                )}
              </div>
            </Card>

            {/* Subscription Information */}
            {subscription && (
              <Card className="p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-6">
                  {language === 'en' ? 'Subscription' : 'Abonnement'}
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-slate-600">
                        {language === 'en' ? 'Current Plan' : 'Plan actuel'}
                      </p>
                      <p className="text-lg font-semibold text-slate-900">
                        {getTierLabel(subscription.tier || undefined)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">
                        {language === 'en' ? 'Status' : 'Statut'}
                      </p>
                      <p className="text-lg font-semibold text-green-600">
                        {subscription.status === 'active'
                          ? language === 'en'
                            ? 'Active'
                            : 'Actif'
                          : subscription.status}
                      </p>
                    </div>
                  </div>

                  {subscription.currentPeriodStart && subscription.currentPeriodEnd && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-600">
                          {language === 'en' ? 'Period Start' : 'Début de la période'}
                        </p>
                        <p className="text-slate-900">
                          {new Date(subscription.currentPeriodStart).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">
                          {language === 'en' ? 'Period End' : 'Fin de la période'}
                        </p>
                        <p className="text-slate-900">
                          {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-200 flex gap-2">
                    <Button
                      onClick={() => navigate('/pricing')}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      {language === 'en' ? 'Change Plan' : 'Changer de plan'}
                    </Button>
                    <Button
                      onClick={() => {
                        toast.info(language === 'en' ? 'Cancel feature coming soon' : 'Fonction d\'annulation à venir');
                      }}
                      variant="outline"
                      className="flex-1"
                    >
                      {language === 'en' ? 'Cancel' : 'Annuler'}
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {/* Account Settings */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-6">
                {language === 'en' ? 'Account Settings' : 'Paramètres du compte'}
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="font-medium text-slate-900">
                      {language === 'en' ? 'Email Notifications' : 'Notifications par e-mail'}
                    </p>
                    <p className="text-sm text-slate-600">
                      {language === 'en'
                        ? 'Receive updates about new leads'
                        : 'Recevoir des mises à jour sur les nouveaux leads'}
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="font-medium text-slate-900">
                      {language === 'en' ? 'Weekly Report' : 'Rapport hebdomadaire'}
                    </p>
                    <p className="text-sm text-slate-600">
                      {language === 'en'
                        ? 'Get a summary of your activity'
                        : 'Obtenir un résumé de votre activité'}
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
