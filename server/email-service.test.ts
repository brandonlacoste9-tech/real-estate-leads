import { describe, it, expect } from 'vitest';
import { generateNewLeadEmail, generateWelcomeEmail } from './email-service';

describe('email-service', () => {
  describe('generateNewLeadEmail', () => {
    it('should generate English new lead email', () => {
      const email = generateNewLeadEmail({
        realtorName: 'John Doe',
        realtorEmail: 'john@example.com',
        leadCount: 3,
        leads: [
          {
            address: '123 Main St',
            city: 'Toronto',
            province: 'ON',
            price: 500000,
            bedrooms: 3,
            bathrooms: 2,
            matchScore: 95,
          },
        ],
        language: 'en',
      });

      expect(email.subject).toContain('3 New Real Estate Leads');
      expect(email.html).toContain('123 Main St');
      expect(email.html).toContain('Toronto');
      expect(email.html).toContain('500,000');
      expect(email.text).toContain('123 Main St');
    });

    it('should generate French new lead email', () => {
      const email = generateNewLeadEmail({
        realtorName: 'Jean Dupont',
        realtorEmail: 'jean@example.com',
        leadCount: 2,
        leads: [
          {
            address: '456 Rue St-Laurent',
            city: 'Montreal',
            province: 'QC',
            price: 450000,
            bedrooms: 2,
            bathrooms: 1,
            matchScore: 88,
          },
        ],
        language: 'fr',
      });

      expect(email.subject).toContain('2 nouveaux leads');
      expect(email.html).toContain('456 Rue St-Laurent');
      expect(email.html).toContain('Montreal');
      expect(email.text).toContain('456 Rue St-Laurent');
    });

    it('should include all lead details', () => {
      const email = generateNewLeadEmail({
        realtorName: 'Test User',
        realtorEmail: 'test@example.com',
        leadCount: 1,
        leads: [
          {
            address: '789 Test Ave',
            city: 'Vancouver',
            province: 'BC',
            price: 750000,
            bedrooms: 4,
            bathrooms: 3,
            matchScore: 92,
          },
        ],
        language: 'en',
      });

      expect(email.html).toContain('789 Test Ave');
      expect(email.html).toContain('Vancouver');
      expect(email.html).toContain('750,000');
      expect(email.html).toContain('92%');
    });

    it('should handle multiple leads', () => {
      const email = generateNewLeadEmail({
        realtorName: 'Multi Lead User',
        realtorEmail: 'multi@example.com',
        leadCount: 5,
        leads: [
          {
            address: 'Address 1',
            city: 'City 1',
            province: 'ON',
            price: 100000,
            bedrooms: 1,
            bathrooms: 1,
            matchScore: 80,
          },
          {
            address: 'Address 2',
            city: 'City 2',
            province: 'QC',
            price: 200000,
            bedrooms: 2,
            bathrooms: 1,
            matchScore: 85,
          },
        ],
        language: 'en',
      });

      expect(email.html).toContain('Address 1');
      expect(email.html).toContain('Address 2');
      expect(email.html).toContain('City 1');
      expect(email.html).toContain('City 2');
    });
  });

  describe('generateWelcomeEmail', () => {
    it('should generate English welcome email for basic tier', () => {
      const email = generateWelcomeEmail('John Doe', 'john@example.com', 'basic', 'en');

      expect(email.subject).toContain('Welcome to RealtyLeads');
      expect(email.html).toContain('John Doe');
      expect(email.html).toContain('10 leads per month');
      expect(email.text).toContain('Welcome to RealtyLeads');
    });

    it('should generate French welcome email for pro tier', () => {
      const email = generateWelcomeEmail('Jean Dupont', 'jean@example.com', 'pro', 'fr');

      expect(email.subject).toContain('Bienvenue sur RealtyLeads');
      expect(email.html).toContain('Jean Dupont');
      expect(email.html).toContain('100 leads par mois');
      expect(email.text).toContain('Bienvenue sur RealtyLeads');
    });

    it('should include correct features for enterprise tier', () => {
      const email = generateWelcomeEmail('Enterprise User', 'enterprise@example.com', 'enterprise', 'en');

      expect(email.html).toContain('Unlimited leads');
      expect(email.html).toContain('API access');
    });

    it('should include call-to-action link', () => {
      const email = generateWelcomeEmail('Test User', 'test@example.com', 'basic', 'en');

      expect(email.html).toContain('realtyLeads.manus.space/wizard');
      expect(email.text).toContain('realtyLeads.manus.space/wizard');
    });

    it('should have proper HTML structure', () => {
      const email = generateWelcomeEmail('Test', 'test@example.com', 'basic', 'en');

      expect(email.html).toContain('<!DOCTYPE html>');
      expect(email.html).toContain('</html>');
      expect(email.html).toContain('<style>');
    });
  });
});
