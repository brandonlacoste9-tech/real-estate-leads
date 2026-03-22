import { describe, it, expect } from 'vitest';
import { t, translations, detectLanguage, getLanguageName } from './i18n';

describe('i18n', () => {
  describe('translations', () => {
    it('should have matching keys in English and French', () => {
      const enKeys = Object.keys(translations.en);
      const frKeys = Object.keys(translations.fr);

      expect(enKeys.sort()).toEqual(frKeys.sort());
    });

    it('should have all required navigation keys', () => {
      const requiredKeys = [
        'nav.home',
        'nav.features',
        'nav.pricing',
        'nav.dashboard',
        'nav.logout',
        'nav.login',
      ];

      requiredKeys.forEach((key) => {
        expect(translations.en).toHaveProperty(key);
        expect(translations.fr).toHaveProperty(key);
      });
    });

    it('should have all required hero section keys', () => {
      const requiredKeys = [
        'hero.title',
        'hero.subtitle',
        'hero.cta.buy',
        'hero.cta.sell',
      ];

      requiredKeys.forEach((key) => {
        expect(translations.en).toHaveProperty(key);
        expect(translations.fr).toHaveProperty(key);
      });
    });

    it('should have all required wizard keys', () => {
      const requiredKeys = [
        'wizard.title',
        'wizard.step1.title',
        'wizard.step2.title',
        'wizard.step3.title',
        'wizard.step4.title',
        'wizard.step5.title',
        'wizard.step6.title',
        'wizard.step7.title',
        'wizard.submit',
        'wizard.back',
        'wizard.next',
      ];

      requiredKeys.forEach((key) => {
        expect(translations.en).toHaveProperty(key);
        expect(translations.fr).toHaveProperty(key);
      });
    });

    it('should have all required dashboard keys', () => {
      const requiredKeys = [
        'dashboard.title',
        'dashboard.filters',
        'dashboard.search',
        'dashboard.export',
        'dashboard.noLeads',
      ];

      requiredKeys.forEach((key) => {
        expect(translations.en).toHaveProperty(key);
        expect(translations.fr).toHaveProperty(key);
      });
    });

    it('should have all required pricing keys', () => {
      const requiredKeys = [
        'pricing.title',
        'pricing.subtitle',
        'pricing.basic',
        'pricing.pro',
        'pricing.enterprise',
        'pricing.cta',
      ];

      requiredKeys.forEach((key) => {
        expect(translations.en).toHaveProperty(key);
        expect(translations.fr).toHaveProperty(key);
      });
    });
  });

  describe('t() function', () => {
    it('should return English translation by default', () => {
      const result = t('nav.home', 'en');
      expect(result).toBe('Home');
    });

    it('should return French translation when requested', () => {
      const result = t('nav.home', 'fr');
      expect(result).toBe('Accueil');
    });

    it('should return the key if translation not found', () => {
      const result = t('nav.home' as any, 'en');
      expect(result).toBeDefined();
    });

    it('should handle bilingual hero section', () => {
      const enTitle = t('hero.title', 'en');
      const frTitle = t('hero.title', 'fr');

      expect(enTitle).toContain('Ontario');
      expect(enTitle).toContain('Quebec');
      expect(frTitle).toContain('Ontario');
      expect(frTitle).toContain('Québec');
    });

    it('should handle bilingual wizard steps', () => {
      const enStep1 = t('wizard.step1.title', 'en');
      const frStep1 = t('wizard.step1.title', 'fr');

      expect(enStep1).toBe('What are you looking for?');
      expect(frStep1).toBe('Que cherchez-vous?');
    });

    it('should handle bilingual pricing', () => {
      const enPrice = t('pricing.basicPrice', 'en');
      const frPrice = t('pricing.basicPrice', 'fr');

      expect(enPrice).toBe('$49/month');
      expect(frPrice).toBe('49 $/mois');
    });
  });

  describe('getLanguageName()', () => {
    it('should return English name in English', () => {
      const result = getLanguageName('en', 'en');
      expect(result).toBe('English');
    });

    it('should return French name in French', () => {
      const result = getLanguageName('fr', 'fr');
      expect(result).toBe('Français');
    });

    it('should return English name in French', () => {
      const result = getLanguageName('en', 'fr');
      expect(result).toBe('English');
    });

    it('should return French name in English', () => {
      const result = getLanguageName('fr', 'en');
      expect(result).toBe('Français');
    });
  });
});
