/**
 * Internationalization (i18n) utilities for English/French bilingual support
 * Supports Quebec and Ontario markets
 */

export type Language = 'en' | 'fr';

export const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.pricing': 'Pricing',
    'nav.dashboard': 'Dashboard',
    'nav.logout': 'Logout',
    'nav.login': 'Login',

    // Hero Section
    'hero.title': 'Navigate the Ontario & Quebec Real Estate Markets with Confidence',
    'hero.subtitle': 'Expert local guidance for buying, selling, or renting your next property',
    'hero.cta.buy': "I'm looking to Buy/Rent",
    'hero.cta.sell': 'I want to Sell',

    // Lead Capture Wizard
    'wizard.title': 'Find Your Perfect Property',
    'wizard.step1.title': 'What are you looking for?',
    'wizard.step1.buy': 'Buying',
    'wizard.step1.rent': 'Renting',
    'wizard.step1.sell': 'Selling',
    'wizard.step2.title': 'Which province?',
    'wizard.step2.ontario': 'Ontario',
    'wizard.step2.quebec': 'Quebec',
    'wizard.step3.title': 'Where are you looking?',
    'wizard.step3.placeholder': 'Enter city or region',
    'wizard.step4.title': 'Property type',
    'wizard.step4.house': 'House',
    'wizard.step4.condo': 'Condo',
    'wizard.step4.townhouse': 'Townhouse',
    'wizard.step5.title': 'Budget range',
    'wizard.step5.min': 'Minimum price',
    'wizard.step5.max': 'Maximum price',
    'wizard.step6.title': 'Timeline',
    'wizard.step6.urgent': 'Urgent (within 1 month)',
    'wizard.step6.short': '1-3 months',
    'wizard.step6.medium': '3-6 months',
    'wizard.step6.flexible': 'Flexible',
    'wizard.step7.title': 'Your contact information',
    'wizard.step7.name': 'Full name',
    'wizard.step7.email': 'Email address',
    'wizard.step7.phone': 'Phone number',
    'wizard.submit': 'Find Leads',
    'wizard.back': 'Back',
    'wizard.next': 'Next',

    // Dashboard
    'dashboard.title': 'Your Leads',
    'dashboard.filters': 'Filters',
    'dashboard.search': 'Search leads',
    'dashboard.export': 'Export CSV',
    'dashboard.new': 'New',
    'dashboard.viewed': 'Viewed',
    'dashboard.contacted': 'Contacted',
    'dashboard.converted': 'Converted',
    'dashboard.archived': 'Archived',
    'dashboard.noLeads': 'No leads found',
    'dashboard.price': 'Price',
    'dashboard.bedrooms': 'Bedrooms',
    'dashboard.bathrooms': 'Bathrooms',
    'dashboard.address': 'Address',
    'dashboard.city': 'City',
    'dashboard.province': 'Province',
    'dashboard.status': 'Status',
    'dashboard.actions': 'Actions',
    'dashboard.view': 'View',
    'dashboard.markContacted': 'Mark as Contacted',
    'dashboard.markConverted': 'Mark as Converted',
    'dashboard.archive': 'Archive',

    // Pricing
    'pricing.title': 'Simple, Transparent Pricing',
    'pricing.subtitle': 'Choose the plan that fits your needs',
    'pricing.basic': 'Basic',
    'pricing.pro': 'Pro',
    'pricing.enterprise': 'Enterprise',
    'pricing.basicPrice': '$49/month',
    'pricing.proPrice': '$199/month',
    'pricing.enterprisePrice': 'Custom',
    'pricing.leads10': '10 leads/month',
    'pricing.leads100': '100 leads/month',
    'pricing.leadsUnlimited': 'Unlimited leads',
    'pricing.searches1': '1 saved search',
    'pricing.searches5': '5 saved searches',
    'pricing.searchesUnlimited': 'Unlimited searches',
    'pricing.emailNotifications': 'Email notifications',
    'pricing.realtimeNotifications': 'Real-time notifications',
    'pricing.csvExport': 'CSV export',
    'pricing.apiAccess': 'API access',
    'pricing.support': 'Email support',
    'pricing.prioritySupport': 'Priority support',
    'pricing.cta': 'Get Started',

    // Profile
    'profile.title': 'My Profile',
    'profile.name': 'Full Name',
    'profile.email': 'Email',
    'profile.phone': 'Phone',
    'profile.company': 'Company',
    'profile.license': 'Real Estate License',
    'profile.province': 'Province',
    'profile.language': 'Preferred Language',
    'profile.save': 'Save Changes',
    'profile.subscription': 'Subscription',
    'profile.currentPlan': 'Current Plan',
    'profile.upgrade': 'Upgrade',
    'profile.downgrade': 'Downgrade',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.close': 'Close',
    'common.language': 'Language',
    'common.english': 'English',
    'common.french': 'Français',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.features': 'Fonctionnalités',
    'nav.pricing': 'Tarification',
    'nav.dashboard': 'Tableau de bord',
    'nav.logout': 'Déconnexion',
    'nav.login': 'Connexion',

    // Hero Section
    'hero.title': 'Naviguez les marchés immobiliers de l\'Ontario et du Québec en toute confiance',
    'hero.subtitle': 'Orientation d\'experts locaux pour acheter, vendre ou louer votre prochaine propriété',
    'hero.cta.buy': 'Je cherche à Acheter/Louer',
    'hero.cta.sell': 'Je veux Vendre',

    // Lead Capture Wizard
    'wizard.title': 'Trouvez votre propriété idéale',
    'wizard.step1.title': 'Que cherchez-vous?',
    'wizard.step1.buy': 'Achat',
    'wizard.step1.rent': 'Location',
    'wizard.step1.sell': 'Vente',
    'wizard.step2.title': 'Quelle province?',
    'wizard.step2.ontario': 'Ontario',
    'wizard.step2.quebec': 'Québec',
    'wizard.step3.title': 'Où cherchez-vous?',
    'wizard.step3.placeholder': 'Entrez la ville ou la région',
    'wizard.step4.title': 'Type de propriété',
    'wizard.step4.house': 'Maison',
    'wizard.step4.condo': 'Condo',
    'wizard.step4.townhouse': 'Maison de ville',
    'wizard.step5.title': 'Budget',
    'wizard.step5.min': 'Prix minimum',
    'wizard.step5.max': 'Prix maximum',
    'wizard.step6.title': 'Délai',
    'wizard.step6.urgent': 'Urgent (dans 1 mois)',
    'wizard.step6.short': '1-3 mois',
    'wizard.step6.medium': '3-6 mois',
    'wizard.step6.flexible': 'Flexible',
    'wizard.step7.title': 'Vos coordonnées',
    'wizard.step7.name': 'Nom complet',
    'wizard.step7.email': 'Adresse e-mail',
    'wizard.step7.phone': 'Numéro de téléphone',
    'wizard.submit': 'Trouver des leads',
    'wizard.back': 'Retour',
    'wizard.next': 'Suivant',

    // Dashboard
    'dashboard.title': 'Vos leads',
    'dashboard.filters': 'Filtres',
    'dashboard.search': 'Rechercher des leads',
    'dashboard.export': 'Exporter CSV',
    'dashboard.new': 'Nouveau',
    'dashboard.viewed': 'Consulté',
    'dashboard.contacted': 'Contacté',
    'dashboard.converted': 'Converti',
    'dashboard.archived': 'Archivé',
    'dashboard.noLeads': 'Aucun lead trouvé',
    'dashboard.price': 'Prix',
    'dashboard.bedrooms': 'Chambres',
    'dashboard.bathrooms': 'Salles de bain',
    'dashboard.address': 'Adresse',
    'dashboard.city': 'Ville',
    'dashboard.province': 'Province',
    'dashboard.status': 'Statut',
    'dashboard.actions': 'Actions',
    'dashboard.view': 'Afficher',
    'dashboard.markContacted': 'Marquer comme contacté',
    'dashboard.markConverted': 'Marquer comme converti',
    'dashboard.archive': 'Archiver',

    // Pricing
    'pricing.title': 'Tarification simple et transparente',
    'pricing.subtitle': 'Choisissez le plan qui vous convient',
    'pricing.basic': 'Basique',
    'pricing.pro': 'Pro',
    'pricing.enterprise': 'Entreprise',
    'pricing.basicPrice': '49 $/mois',
    'pricing.proPrice': '199 $/mois',
    'pricing.enterprisePrice': 'Sur devis',
    'pricing.leads10': '10 leads/mois',
    'pricing.leads100': '100 leads/mois',
    'pricing.leadsUnlimited': 'Leads illimités',
    'pricing.searches1': '1 recherche sauvegardée',
    'pricing.searches5': '5 recherches sauvegardées',
    'pricing.searchesUnlimited': 'Recherches illimitées',
    'pricing.emailNotifications': 'Notifications par e-mail',
    'pricing.realtimeNotifications': 'Notifications en temps réel',
    'pricing.csvExport': 'Export CSV',
    'pricing.apiAccess': 'Accès API',
    'pricing.support': 'Support par e-mail',
    'pricing.prioritySupport': 'Support prioritaire',
    'pricing.cta': 'Commencer',

    // Profile
    'profile.title': 'Mon profil',
    'profile.name': 'Nom complet',
    'profile.email': 'E-mail',
    'profile.phone': 'Téléphone',
    'profile.company': 'Entreprise',
    'profile.license': 'Permis immobilier',
    'profile.province': 'Province',
    'profile.language': 'Langue préférée',
    'profile.save': 'Enregistrer les modifications',
    'profile.subscription': 'Abonnement',
    'profile.currentPlan': 'Plan actuel',
    'profile.upgrade': 'Améliorer',
    'profile.downgrade': 'Rétrograder',

    // Common
    'common.loading': 'Chargement...',
    'common.error': 'Une erreur s\'est produite',
    'common.success': 'Succès',
    'common.cancel': 'Annuler',
    'common.save': 'Enregistrer',
    'common.delete': 'Supprimer',
    'common.edit': 'Modifier',
    'common.close': 'Fermer',
    'common.language': 'Langue',
    'common.english': 'English',
    'common.french': 'Français',
  },
} as const;

/**
 * Get translation for a key
 */
export function t(key: keyof typeof translations.en, language: Language = 'en'): string {
  const trans = translations[language];
  return trans[key as keyof typeof trans] || key;
}

/**
 * Detect user's preferred language from browser settings
 */
export function detectLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  const browserLang = navigator.language.split('-')[0];
  return browserLang === 'fr' ? 'fr' : 'en';
}

/**
 * Get language name in the specified language
 */
export function getLanguageName(lang: Language, displayLang: Language = lang): string {
  return lang === 'en'
    ? t('common.english', displayLang)
    : t('common.french', displayLang);
}
