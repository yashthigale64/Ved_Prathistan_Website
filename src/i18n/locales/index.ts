import type { ActiveLanguage, TranslationDictionary } from '../types';
import { bn } from './bn';
import { en } from './en';
import { gu } from './gu';
import { hi } from './hi';
import { kn } from './kn';
import { mr } from './mr';
import { ta } from './ta';
import { te } from './te';

export const LOCALES: Record<ActiveLanguage, TranslationDictionary> = {
  en,
  hi,
  mr,
  bn,
  ta,
  te,
  gu,
  kn,
};

export function getTranslations(lang: ActiveLanguage): TranslationDictionary {
  return LOCALES[lang] ?? LOCALES.en;
}
