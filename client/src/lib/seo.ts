/**
 * SEO Metadata and Optimization Utilities
 * Bilingual support for English and French
 */

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
  canonicalUrl: string;
  hreflang: Array<{ lang: string; href: string }>;
}

/**
 * Generate SEO metadata for different pages
 */
export function generateSEOMetadata(
  page: string,
  language: 'en' | 'fr',
  customData?: Record<string, any>
): SEOMetadata {
  const baseUrl = 'https://realtyLeads.manus.space';
  const isEnglish = language === 'en';

  const metadata: Record<string, Record<string, any>> = {
    home: {
      en: {
        title: 'RealtyLeads - Real Estate Lead Generation for Ontario & Quebec',
        description:
          'Find qualified real estate leads in Ontario and Quebec. Automated lead generation for realtors using advanced scraping technology.',
        keywords: [
          'real estate leads',
          'lead generation',
          'Ontario',
          'Quebec',
          'realtor',
          'property leads',
          'real estate marketing',
        ],
        ogTitle: 'RealtyLeads - Real Estate Lead Generation',
        ogDescription: 'Find qualified real estate leads in Ontario and Quebec',
        ogImage: `${baseUrl}/og-image.png`,
        ogUrl: baseUrl,
      },
      fr: {
        title: 'RealtyLeads - Génération de leads immobiliers pour l\'Ontario et le Québec',
        description:
          'Trouvez des leads immobiliers qualifiés en Ontario et au Québec. Génération automatique de leads pour les agents immobiliers.',
        keywords: [
          'leads immobiliers',
          'génération de leads',
          'Ontario',
          'Québec',
          'agent immobilier',
          'leads de propriété',
          'marketing immobilier',
        ],
        ogTitle: 'RealtyLeads - Génération de leads immobiliers',
        ogDescription: 'Trouvez des leads immobiliers qualifiés en Ontario et au Québec',
        ogImage: `${baseUrl}/og-image-fr.png`,
        ogUrl: baseUrl,
      },
    },
    pricing: {
      en: {
        title: 'Pricing Plans - RealtyLeads',
        description:
          'Choose the perfect plan for your real estate business. Basic, Pro, and Enterprise tiers available.',
        keywords: ['pricing', 'plans', 'subscription', 'real estate', 'lead generation'],
        ogTitle: 'Pricing Plans - RealtyLeads',
        ogDescription: 'Choose the perfect plan for your real estate business',
        ogImage: `${baseUrl}/og-pricing.png`,
        ogUrl: `${baseUrl}/pricing`,
      },
      fr: {
        title: 'Plans de tarification - RealtyLeads',
        description:
          'Choisissez le plan parfait pour votre entreprise immobilière. Plans Basic, Pro et Enterprise disponibles.',
        keywords: ['tarification', 'plans', 'abonnement', 'immobilier', 'génération de leads'],
        ogTitle: 'Plans de tarification - RealtyLeads',
        ogDescription: 'Choisissez le plan parfait pour votre entreprise immobilière',
        ogImage: `${baseUrl}/og-pricing-fr.png`,
        ogUrl: `${baseUrl}/pricing`,
      },
    },
    dashboard: {
      en: {
        title: 'Dashboard - RealtyLeads',
        description: 'Manage your real estate leads and subscriptions.',
        keywords: ['dashboard', 'leads', 'management'],
        ogTitle: 'Dashboard - RealtyLeads',
        ogDescription: 'Manage your real estate leads and subscriptions',
        ogImage: `${baseUrl}/og-dashboard.png`,
        ogUrl: `${baseUrl}/dashboard`,
      },
      fr: {
        title: 'Tableau de bord - RealtyLeads',
        description: 'Gérez vos leads immobiliers et vos abonnements.',
        keywords: ['tableau de bord', 'leads', 'gestion'],
        ogTitle: 'Tableau de bord - RealtyLeads',
        ogDescription: 'Gérez vos leads immobiliers et vos abonnements',
        ogImage: `${baseUrl}/og-dashboard-fr.png`,
        ogUrl: `${baseUrl}/dashboard`,
      },
    },
  };

  const pageMetadata = metadata[page]?.[language] || metadata.home?.[language];

  return {
    title: pageMetadata.title,
    description: pageMetadata.description,
    keywords: pageMetadata.keywords,
    ogTitle: pageMetadata.ogTitle,
    ogDescription: pageMetadata.ogDescription,
    ogImage: pageMetadata.ogImage,
    ogUrl: pageMetadata.ogUrl,
    canonicalUrl: pageMetadata.ogUrl,
    hreflang: [
      { lang: 'en', href: `${baseUrl}${language === 'en' ? '' : '?lang=en'}` },
      { lang: 'fr', href: `${baseUrl}${language === 'fr' ? '' : '?lang=fr'}` },
      { lang: 'x-default', href: baseUrl },
    ],
  };
}

/**
 * Update document head with SEO metadata
 */
export function updateSEOMetadata(metadata: SEOMetadata): void {
  // Update title
  document.title = metadata.title;

  // Update or create meta tags
  updateMetaTag('description', metadata.description);
  updateMetaTag('keywords', metadata.keywords.join(', '));

  // Open Graph tags
  updateMetaTag('og:title', metadata.ogTitle, 'property');
  updateMetaTag('og:description', metadata.ogDescription, 'property');
  updateMetaTag('og:image', metadata.ogImage, 'property');
  updateMetaTag('og:url', metadata.ogUrl, 'property');
  updateMetaTag('og:type', 'website', 'property');

  // Canonical URL
  updateCanonicalLink(metadata.canonicalUrl);

  // hreflang tags
  updateHrefLangLinks(metadata.hreflang);
}

/**
 * Update or create a meta tag
 */
function updateMetaTag(
  name: string,
  content: string,
  type: 'name' | 'property' = 'name'
): void {
  let tag = document.querySelector(`meta[${type}="${name}"]`) as HTMLMetaElement | null;

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(type, name);
    document.head.appendChild(tag);
  }

  tag.content = content;
}

/**
 * Update canonical link
 */
function updateCanonicalLink(url: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }

  link.href = url;
}

/**
 * Update hreflang links
 */
function updateHrefLangLinks(
  hreflangs: Array<{ lang: string; href: string }>
): void {
  // Remove existing hreflang links
  document.querySelectorAll('link[rel="alternate"]').forEach((link) => link.remove());

  // Add new hreflang links
  hreflangs.forEach(({ lang, href }) => {
    const link = document.createElement('link');
    link.rel = 'alternate';
    (link as any).hreflang = lang;
    link.href = href;
    document.head.appendChild(link);
  });
}

/**
 * Generate structured data (JSON-LD)
 */
export function generateStructuredData(type: 'Organization' | 'LocalBusiness', language: 'en' | 'fr'): string {
  const baseUrl = 'https://realtyLeads.manus.space';

  const organizationData = {
    '@context': 'https://schema.org',
    '@type': type,
    name: 'RealtyLeads',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    description: language === 'en'
      ? 'Real estate lead generation platform for Ontario and Quebec'
      : 'Plateforme de génération de leads immobiliers pour l\'Ontario et le Québec',
    sameAs: [
      'https://twitter.com/realtyLeads',
      'https://facebook.com/realtyLeads',
      'https://linkedin.com/company/realtyLeads',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'support@realtyLeads.com',
    },
  };

  if (type === 'LocalBusiness') {
    (organizationData as any).areaServed = ['Ontario', 'Quebec'];
    (organizationData as any).priceRange = '$$';
  }

  return JSON.stringify(organizationData);
}
