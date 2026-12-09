import type { ActivityCardId, GalleryPhotoId, NavSectionId } from '../data/siteInfo';

export type ActiveLanguage = 'en' | 'hi' | 'mr' | 'bn' | 'ta' | 'te' | 'gu' | 'kn';

export type FutureLanguage = 'ml' | 'pa' | 'or' | 'as' | 'ur' | 'sa';

export type AnyLanguage = ActiveLanguage | FutureLanguage;

export type Language = ActiveLanguage;

export interface LanguageConfig<TCode extends AnyLanguage = AnyLanguage> {
  code: TCode;
  hreflang: string;
  ogLocale: string;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  enabled: boolean;
}

export interface TranslationDictionary {
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    brand: string;
    languageLabel: string;
    selectLanguageAria: string;
    primaryNavAria: string;
    mobileNavAria: string;
    links: Record<NavSectionId, string>;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    invocation: string;
    kicker: string;
    title: string;
    subtitle: string;
    description: string;
    mantraDevanagari: string;
    mantraMeaning: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    imageCaption: string;
    metrics: Array<{
      value: string;
      label: string;
    }>;
  };
  about: {
    kicker: string;
    heading: string;
    introParagraphs: [string, string];
    buildingAlt: string;
    buildingCaption: string;
    campusAlt: string;
    campusCaption: string;
    atAGlanceTitle: string;
    atAGlance: Array<{
      label: string;
      value: string;
    }>;
    visionMissionTitle: string;
    pillars: Array<{
      title: string;
      body: string;
    }>;
    objectivesTitle: string;
    objectives: string[];
    messagesTitle: string;
    messages: Array<{
      role: string;
      name: string;
      quote: string;
    }>;
    tabsAriaLabel: string;
    tabs: {
      curriculum: string;
      faculty: string;
      admissions: string;
    };
    curriculum: {
      intro: string;
      phases: Array<{
        stage: string;
        focus: string;
      }>;
      complementaryTitle: string;
      complementary: Array<{
        title: string;
        detail: string;
      }>;
    };
    faculty: {
      intro: string;
      teachersTitle: string;
      qualificationLabel: string;
      subjectLabel: string;
      members: Array<{
        name: string;
        role: string;
        qualification?: string;
        subjects: string;
      }>;
      routineTitle: string;
      routine: Array<{
        time: string;
        activity: string;
      }>;
    };
    admissions: {
      eligibilityTitle: string;
      eligibility: string[];
      processTitle: string;
      process: Array<{
        step: string;
        title: string;
        detail: string;
      }>;
      feesTitle: string;
      fees: Array<{
        item: string;
        amount: string;
      }>;
      facilitiesTitle: string;
      facilitiesNote: string;
    };
  };
  activities: {
    kicker: string;
    heading: string;
    subtitle: string;
    filterAriaLabel: string;
    filters: Record<'all' | 'vedic' | 'gaushala' | 'festivals', string>;
    cards: Record<
      ActivityCardId,
      {
        meta: string;
        title: string;
        description: string;
      }
    >;
    gaushalaCallout: {
      title: string;
      facts: Array<{
        label: string;
        value: string;
      }>;
    };
  };
  annadan: {
    kicker: string;
    heading: string;
    subheading: string;
    lead: string;
    appealBody: string;
    highlights: Array<{
      title: string;
      detail: string;
    }>;
    imageCaption: string;
    hostelCaption: string;
    ctaCard: {
      kicker: string;
      title: string;
      description: string;
      buttonLabel: string;
      helperNote: string;
    };
    bankTitle: string;
    bankFields: {
      holder: string;
      accountNumber: string;
      ifsc: string;
      branch: string;
      copy: string;
      copied: string;
    };
  };
  gallery: {
    kicker: string;
    heading: string;
    filterAriaLabel: string;
    closeLightboxAria: string;
    prevPhotoAria: string;
    nextPhotoAria: string;
    filters: Record<'all' | 'campus' | 'classes' | 'gaushala' | 'festivals', string>;
    photos: Record<
      GalleryPhotoId,
      {
        title: string;
        caption: string;
      }
    >;
  };
  contact: {
    kicker: string;
    heading: string;
    boardTitle: string;
    board: Array<{
      name: string;
      role: string;
    }>;
    detailsTitle: string;
    addressLabel: string;
    address: string;
    primaryPhoneLabel: string;
    alternativePhoneLabel: string;
    emailLabel: string;
    whatsappBtn: string;
    mapTitle: string;
    mapCaption: string;
    openMaps: string;
    form: {
      title: string;
      subtitle: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      subjectLabel: string;
      subjectOptions: Array<{
        value: string;
        label: string;
      }>;
      messageLabel: string;
      messagePlaceholder: string;
      verificationLabel: string;
      verificationHint: string;
      refreshChallenge: string;
      referenceLabel: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errors: {
        INVALID_NAME: string;
        INVALID_EMAIL: string;
        INVALID_PHONE: string;
        INVALID_SUBJECT: string;
        INVALID_MESSAGE: string;
        INVALID_CHALLENGE: string;
        RATE_LIMITED: string;
        GENERIC: string;
        UNEXPECTED_HTTP: string;
      };
    };
  };
  footer: {
    subtitle: string;
    sectionsTitle: string;
    directContactTitle: string;
    emailLabel: string;
    academicYearLabel: string;
    shloka: string;
    shlokaMeaning: string;
    copyright: string;
  };
}
