import type { ActiveLanguage, AnyLanguage, FutureLanguage, LanguageConfig } from './types';

export const DEFAULT_LANGUAGE: ActiveLanguage = 'en';
export const LANGUAGE_STORAGE_KEY = 'sop_preferred_lang';

export const ACTIVE_LANGUAGES: readonly LanguageConfig<ActiveLanguage>[] = [
  {
    code: 'en',
    hreflang: 'en',
    ogLocale: 'en_IN',
    nativeName: 'English',
    englishName: 'English',
    dir: 'ltr',
    enabled: true,
  },
  {
    code: 'hi',
    hreflang: 'hi',
    ogLocale: 'hi_IN',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    dir: 'ltr',
    enabled: true,
  },
  {
    code: 'mr',
    hreflang: 'mr',
    ogLocale: 'mr_IN',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    dir: 'ltr',
    enabled: true,
  },
  {
    code: 'bn',
    hreflang: 'bn',
    ogLocale: 'bn_IN',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    dir: 'ltr',
    enabled: true,
  },
  {
    code: 'ta',
    hreflang: 'ta',
    ogLocale: 'ta_IN',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    dir: 'ltr',
    enabled: true,
  },
  {
    code: 'te',
    hreflang: 'te',
    ogLocale: 'te_IN',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    dir: 'ltr',
    enabled: true,
  },
  {
    code: 'gu',
    hreflang: 'gu',
    ogLocale: 'gu_IN',
    nativeName: 'ગુજરાતી',
    englishName: 'Gujarati',
    dir: 'ltr',
    enabled: true,
  },
  {
    code: 'kn',
    hreflang: 'kn',
    ogLocale: 'kn_IN',
    nativeName: 'ಕನ್ನಡ',
    englishName: 'Kannada',
    dir: 'ltr',
    enabled: true,
  },
] as const;

/**
 * Future-ready language registry so additional Indian languages
 * (Malayalam, Punjabi, Odia, Assamese, Urdu, Sanskrit) can be enabled
 * simply by adding a locale module and toggling `enabled: true`.
 */
export const FUTURE_LANGUAGES: readonly LanguageConfig<FutureLanguage>[] = [
  {
    code: 'ml',
    hreflang: 'ml',
    ogLocale: 'ml_IN',
    nativeName: 'മലയാളം',
    englishName: 'Malayalam',
    dir: 'ltr',
    enabled: false,
  },
  {
    code: 'pa',
    hreflang: 'pa',
    ogLocale: 'pa_IN',
    nativeName: 'ਪੰਜਾਬੀ',
    englishName: 'Punjabi',
    dir: 'ltr',
    enabled: false,
  },
  {
    code: 'or',
    hreflang: 'or',
    ogLocale: 'or_IN',
    nativeName: 'ଓଡ଼ିଆ',
    englishName: 'Odia',
    dir: 'ltr',
    enabled: false,
  },
  {
    code: 'as',
    hreflang: 'as',
    ogLocale: 'as_IN',
    nativeName: 'অসমীয়া',
    englishName: 'Assamese',
    dir: 'ltr',
    enabled: false,
  },
  {
    code: 'ur',
    hreflang: 'ur',
    ogLocale: 'ur_IN',
    nativeName: 'اردو',
    englishName: 'Urdu',
    dir: 'rtl',
    enabled: false,
  },
  {
    code: 'sa',
    hreflang: 'sa',
    ogLocale: 'sa_IN',
    nativeName: 'संस्कृतम्',
    englishName: 'Sanskrit',
    dir: 'ltr',
    enabled: false,
  },
] as const;

export const ALL_LANGUAGES: readonly LanguageConfig[] = [
  ...ACTIVE_LANGUAGES,
  ...FUTURE_LANGUAGES,
];

const ACTIVE_CODE_SET = new Set<string>(ACTIVE_LANGUAGES.map((l) => l.code));

export function isActiveLanguage(code: unknown): code is ActiveLanguage {
  return typeof code === 'string' && ACTIVE_CODE_SET.has(code);
}

export function getLanguageConfig(code: AnyLanguage): LanguageConfig {
  return (
    ALL_LANGUAGES.find((item) => item.code === code) ??
    ACTIVE_LANGUAGES[0]
  );
}

export function getInitialLanguage(): ActiveLanguage {
  if (typeof window === 'undefined') {
    return DEFAULT_LANGUAGE;
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (isActiveLanguage(urlLang)) {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, urlLang);
      return urlLang;
    }

    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isActiveLanguage(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage/URL access errors gracefully
  }

  return DEFAULT_LANGUAGE;
}

export function persistLanguage(lang: ActiveLanguage): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }

  try {
    const url = new URL(window.location.href);
    if (lang === DEFAULT_LANGUAGE) {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', lang);
    }
    window.history.replaceState(null, '', url.toString());
  } catch {
    // Ignore history API errors gracefully
  }
}
