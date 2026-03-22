/**
 * Email Service for RealtyLeads
 * Handles bilingual email notifications for leads and system events
 */

interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

interface NewLeadEmailData {
  realtorName: string;
  realtorEmail: string;
  leadCount: number;
  leads: Array<{
    address: string;
    city: string;
    province: string;
    price: number;
    bedrooms: number;
    bathrooms: number;
    matchScore: number;
  }>;
  language: 'en' | 'fr';
}

/**
 * Generate new lead notification email
 */
export function generateNewLeadEmail(data: NewLeadEmailData): EmailTemplate {
  const isEnglish = data.language === 'en';

  const subject = isEnglish
    ? `${data.leadCount} New Real Estate Leads Found!`
    : `${data.leadCount} nouveaux leads immobiliers trouvés!`;

  const leadsHtml = data.leads
    .map(
      (lead) => `
    <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; margin-bottom: 12px;">
      <h4 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #1f2937;">
        ${lead.address}
      </h4>
      <p style="margin: 0 0 4px 0; color: #6b7280; font-size: 14px;">
        ${lead.city}, ${lead.province}
      </p>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px;">
        <div>
          <span style="color: #6b7280; font-size: 12px;">
            ${isEnglish ? 'Price' : 'Prix'}
          </span>
          <p style="margin: 4px 0 0 0; font-weight: 600; color: #1f2937;">
            $${lead.price.toLocaleString()}
          </p>
        </div>
        <div>
          <span style="color: #6b7280; font-size: 12px;">
            ${isEnglish ? 'Bedrooms' : 'Chambres'} • ${isEnglish ? 'Bathrooms' : 'Salles de bain'}
          </span>
          <p style="margin: 4px 0 0 0; font-weight: 600; color: #1f2937;">
            ${lead.bedrooms} • ${lead.bathrooms}
          </p>
        </div>
      </div>
      <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #f3f4f6;">
        <span style="background-color: #dbeafe; color: #1e40af; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">
          ${isEnglish ? 'Match' : 'Correspondance'}: ${lead.matchScore}%
        </span>
      </div>
    </div>
  `
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #1f2937; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2563eb; color: white; padding: 24px; border-radius: 8px; margin-bottom: 24px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { margin-bottom: 24px; }
        .footer { color: #6b7280; font-size: 12px; text-align: center; margin-top: 24px; padding-top: 24px; border-top: 1px solid #e5e7eb; }
        .cta-button { display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; margin-top: 16px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${isEnglish ? '🏠 New Leads Found!' : '🏠 Nouveaux leads trouvés!'}</h1>
          <p style="margin: 8px 0 0 0; font-size: 16px; opacity: 0.9;">
            ${isEnglish ? `${data.leadCount} new properties match your criteria` : `${data.leadCount} nouvelles propriétés correspondent à vos critères`}
          </p>
        </div>

        <div class="content">
          <p style="margin-top: 0;">
            ${isEnglish ? `Hi ${data.realtorName},` : `Bonjour ${data.realtorName},`}
          </p>
          <p>
            ${isEnglish
              ? `We found ${data.leadCount} new real estate leads that match your search criteria. Check them out below:`
              : `Nous avons trouvé ${data.leadCount} nouveaux leads immobiliers qui correspondent à vos critères de recherche. Consultez-les ci-dessous:`}
          </p>

          <div style="margin-top: 24px;">
            ${leadsHtml}
          </div>

          <a href="https://realtyLeads.manus.space/dashboard" class="cta-button">
            ${isEnglish ? 'View All Leads' : 'Voir tous les leads'}
          </a>
        </div>

        <div class="footer">
          <p style="margin: 0;">
            ${isEnglish ? 'RealtyLeads - Real Estate Lead Generation' : 'RealtyLeads - Génération de leads immobiliers'}
          </p>
          <p style="margin: 8px 0 0 0;">
            ${isEnglish ? 'You received this email because you subscribed to lead notifications.' : 'Vous avez reçu cet e-mail parce que vous êtes abonné aux notifications de leads.'}
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
${isEnglish ? '🏠 New Leads Found!' : '🏠 Nouveaux leads trouvés!'}

${isEnglish ? `Hi ${data.realtorName},` : `Bonjour ${data.realtorName},`}

${isEnglish
  ? `We found ${data.leadCount} new real estate leads that match your search criteria:`
  : `Nous avons trouvé ${data.leadCount} nouveaux leads immobiliers qui correspondent à vos critères de recherche:`}

${data.leads
  .map(
    (lead) => `
${lead.address}
${lead.city}, ${lead.province}
${isEnglish ? 'Price' : 'Prix'}: $${lead.price.toLocaleString()}
${isEnglish ? 'Bedrooms' : 'Chambres'}: ${lead.bedrooms} | ${isEnglish ? 'Bathrooms' : 'Salles de bain'}: ${lead.bathrooms}
${isEnglish ? 'Match' : 'Correspondance'}: ${lead.matchScore}%
`
  )
  .join('\n---\n')}

${isEnglish ? 'View all leads: https://realtyLeads.manus.space/dashboard' : 'Voir tous les leads: https://realtyLeads.manus.space/dashboard'}

---
RealtyLeads - ${isEnglish ? 'Real Estate Lead Generation' : 'Génération de leads immobiliers'}
  `;

  return { subject, html, text };
}

/**
 * Generate welcome email for new subscribers
 */
export function generateWelcomeEmail(
  realtorName: string,
  realtorEmail: string,
  tier: string,
  language: 'en' | 'fr'
): EmailTemplate {
  const isEnglish = language === 'en';

  const subject = isEnglish
    ? 'Welcome to RealtyLeads!'
    : 'Bienvenue sur RealtyLeads!';

  const tierFeatures: Record<string, { en: string[]; fr: string[] }> = {
    basic: {
      en: ['10 leads per month', 'Email notifications', 'CSV export'],
      fr: ['10 leads par mois', 'Notifications par e-mail', 'Export CSV'],
    },
    pro: {
      en: ['100 leads per month', 'Real-time notifications', 'CSV export', 'Priority support'],
      fr: ['100 leads par mois', 'Notifications en temps réel', 'Export CSV', 'Support prioritaire'],
    },
    enterprise: {
      en: ['Unlimited leads', 'Real-time notifications', 'API access', 'Priority support'],
      fr: ['Leads illimités', 'Notifications en temps réel', 'Accès API', 'Support prioritaire'],
    },
  };

  const features = tierFeatures[tier] || tierFeatures.basic;
  const featuresList = isEnglish ? features.en : features.fr;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #1f2937; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2563eb; color: white; padding: 24px; border-radius: 8px; margin-bottom: 24px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .feature-list { list-style: none; padding: 0; margin: 16px 0; }
        .feature-list li { padding: 8px 0; padding-left: 24px; position: relative; }
        .feature-list li:before { content: "✓"; position: absolute; left: 0; color: #10b981; font-weight: bold; }
        .cta-button { display: inline-block; background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; margin-top: 16px; }
        .footer { color: #6b7280; font-size: 12px; text-align: center; margin-top: 24px; padding-top: 24px; border-top: 1px solid #e5e7eb; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${isEnglish ? 'Welcome to RealtyLeads!' : 'Bienvenue sur RealtyLeads!'}</h1>
        </div>

        <div class="content">
          <p style="margin-top: 0;">
            ${isEnglish ? `Hi ${realtorName},` : `Bonjour ${realtorName},`}
          </p>
          <p>
            ${isEnglish
              ? 'Thank you for signing up! Your subscription is now active and you can start finding real estate leads.'
              : 'Merci de vous être inscrit! Votre abonnement est maintenant actif et vous pouvez commencer à trouver des leads immobiliers.'}
          </p>

          <h3>${isEnglish ? 'Your Plan Includes:' : 'Votre plan comprend:'}</h3>
          <ul class="feature-list">
            ${featuresList.map((feature) => `<li>${feature}</li>`).join('')}
          </ul>

          <p>
            ${isEnglish
              ? 'Get started by creating your first search:'
              : 'Commencez par créer votre première recherche:'}
          </p>

          <a href="https://realtyLeads.manus.space/wizard" class="cta-button">
            ${isEnglish ? 'Create First Search' : 'Créer la première recherche'}
          </a>
        </div>

        <div class="footer">
          <p style="margin: 0;">
            ${isEnglish ? 'RealtyLeads - Real Estate Lead Generation' : 'RealtyLeads - Génération de leads immobiliers'}
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
${isEnglish ? 'Welcome to RealtyLeads!' : 'Bienvenue sur RealtyLeads!'}

${isEnglish ? `Hi ${realtorName},` : `Bonjour ${realtorName},`}

${isEnglish
  ? 'Thank you for signing up! Your subscription is now active and you can start finding real estate leads.'
  : 'Merci de vous être inscrit! Votre abonnement est maintenant actif et vous pouvez commencer à trouver des leads immobiliers.'}

${isEnglish ? 'Your Plan Includes:' : 'Votre plan comprend:'}
${featuresList.map((f) => `• ${f}`).join('\n')}

${isEnglish
  ? 'Get started: https://realtyLeads.manus.space/wizard'
  : 'Commencez: https://realtyLeads.manus.space/wizard'}

---
RealtyLeads - ${isEnglish ? 'Real Estate Lead Generation' : 'Génération de leads immobiliers'}
  `;

  return { subject, html, text };
}

/**
 * Send email (placeholder - would integrate with email service like SendGrid, Mailgun, etc.)
 */
export async function sendEmail(
  to: string,
  subject: string,
  html: string,
  text: string
): Promise<boolean> {
  try {
    // TODO: Integrate with email service provider
    // For now, just log the email
    console.log(`[Email] To: ${to}`);
    console.log(`[Email] Subject: ${subject}`);
    console.log(`[Email] HTML: ${html.substring(0, 100)}...`);

    // In production, this would call SendGrid, Mailgun, or similar
    // Example with SendGrid:
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // await sgMail.send({ to, from: 'noreply@realtyLeads.com', subject, html, text });

    return true;
  } catch (error) {
    console.error('[Email] Error sending email:', error);
    return false;
  }
}
