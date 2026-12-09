import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ACTIVE_LANGUAGES,
  getInitialLanguage,
  getLanguageConfig,
  persistLanguage,
} from './languages';
import { getTranslations } from './locales';
import type { ActiveLanguage, LanguageConfig, TranslationDictionary } from './types';

interface I18nContextValue {
  lang: ActiveLanguage;
  langConfig: LanguageConfig;
  setLang: (next: ActiveLanguage) => void;
  t: TranslationDictionary;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function syncDocumentMetadata(lang: ActiveLanguage, t: TranslationDictionary): void {
  if (typeof document === 'undefined') return;

  const config = getLanguageConfig(lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = config.dir;
  document.title = t.seo.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', t.seo.description);
  setMeta('meta[property="og:title"]', t.seo.ogTitle);
  setMeta('meta[property="og:description"]', t.seo.ogDescription);
  setMeta('meta[property="og:locale"]', config.ogLocale);
  setMeta('meta[name="twitter:title"]', t.seo.ogTitle);
  setMeta('meta[name="twitter:description"]', t.seo.ogDescription);

  if (typeof window !== 'undefined') {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    const canonicalHref = lang === 'en' ? baseUrl : `${baseUrl}?lang=${lang}`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;

    // Upsert hreflang alternate tags aligned with full origin URL
    for (const item of ACTIVE_LANGUAGES) {
      let link = document.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${item.hreflang}"]`
      );
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = item.hreflang;
        document.head.appendChild(link);
      }
      link.href = `${baseUrl}?lang=${item.code}`;
    }
    let xDefault = document.querySelector<HTMLLinkElement>(
      'link[rel="alternate"][hreflang="x-default"]'
    );
    if (!xDefault) {
      xDefault = document.createElement('link');
      xDefault.rel = 'alternate';
      xDefault.hreflang = 'x-default';
      document.head.appendChild(xDefault);
    }
    xDefault.href = baseUrl;
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<ActiveLanguage>(() => getInitialLanguage());

  const t = useMemo(() => getTranslations(lang), [lang]);
  const langConfig = useMemo(() => getLanguageConfig(lang), [lang]);

  useEffect(() => {
    syncDocumentMetadata(lang, t);
  }, [lang, t]);

  const setLang = useCallback((next: ActiveLanguage) => {
    persistLanguage(next);
    setLangState(next);
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ lang, langConfig, setLang, t }),
    [lang, langConfig, setLang, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
