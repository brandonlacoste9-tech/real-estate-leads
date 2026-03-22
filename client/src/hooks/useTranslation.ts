import { useLanguage } from '@/contexts/LanguageContext';
import { t, translations } from '@/lib/i18n';

/**
 * Hook to use translations in components
 * Usage: const { t } = useTranslation();
 *        <h1>{t('hero.title')}</h1>
 */
export function useTranslation() {
  const { language } = useLanguage();

  return {
    t: (key: keyof typeof translations.en) => t(key, language),
    language,
  };
}
