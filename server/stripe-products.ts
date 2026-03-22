/**
 * Stripe Products and Pricing Configuration
 * These are the subscription tiers for RealtyLeads
 */

export const STRIPE_PRODUCTS = {
  BASIC: {
    name: 'Basic',
    description: '10 leads per month',
    priceUSD: 4900, // $49.00 in cents
    priceCAD: 6700, // $67.00 in cents (approximate)
    features: {
      leadsPerMonth: 10,
      savedSearches: 1,
      emailNotifications: true,
      csvExport: true,
      support: 'email',
    },
  },
  PRO: {
    name: 'Pro',
    description: '100 leads per month',
    priceUSD: 19900, // $199.00 in cents
    priceCAD: 27000, // $270.00 in cents (approximate)
    features: {
      leadsPerMonth: 100,
      savedSearches: 5,
      emailNotifications: true,
      realtimeNotifications: true,
      csvExport: true,
      support: 'priority',
    },
  },
  ENTERPRISE: {
    name: 'Enterprise',
    description: 'Unlimited leads',
    priceUSD: 0, // Custom pricing
    priceCAD: 0, // Custom pricing
    features: {
      leadsPerMonth: -1, // unlimited
      savedSearches: -1, // unlimited
      emailNotifications: true,
      realtimeNotifications: true,
      csvExport: true,
      apiAccess: true,
      support: 'priority',
    },
  },
};

export const SUBSCRIPTION_TIERS = {
  basic: 'basic',
  pro: 'pro',
  enterprise: 'enterprise',
} as const;

export type SubscriptionTier = keyof typeof SUBSCRIPTION_TIERS;

/**
 * Get product details by tier
 */
export function getProductByTier(tier: SubscriptionTier) {
  const tierKey = tier.toUpperCase() as keyof typeof STRIPE_PRODUCTS;
  return STRIPE_PRODUCTS[tierKey];
}

/**
 * Get all subscription tiers
 */
export function getAllTiers(): SubscriptionTier[] {
  return Object.values(SUBSCRIPTION_TIERS) as SubscriptionTier[];
}

/**
 * Check if user has access to a feature based on tier
 */
export function hasFeatureAccess(
  tier: SubscriptionTier,
  feature: keyof typeof STRIPE_PRODUCTS.BASIC.features
): boolean {
  const product = getProductByTier(tier);
  const features = product.features as Record<string, any>;
  return features[feature] === true || features[feature] === -1;
}

/**
 * Get lead limit for tier
 */
export function getLeadLimit(tier: SubscriptionTier): number {
  const product = getProductByTier(tier);
  return product.features.leadsPerMonth;
}

/**
 * Get saved search limit for tier
 */
export function getSavedSearchLimit(tier: SubscriptionTier): number {
  const product = getProductByTier(tier);
  return product.features.savedSearches;
}
