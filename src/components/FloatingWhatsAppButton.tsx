import { SITE_INFO } from '../data/siteInfo';
import { useI18n } from '../i18n/context';

export function FloatingWhatsAppButton() {
  const { t } = useI18n();
  const label = t.contact.whatsappBtn;

  return (
    <a
      href={SITE_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (+91 ${SITE_INFO.phone})`}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center gap-2.5 min-h-[48px] px-3.5 sm:px-5 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold shadow-lg hover:shadow-xl border border-[#D4AF37]/45 transform transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="w-5 h-5 shrink-0"
      >
        <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.97 9.97 0 0 0 4.95 1.31h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.57 2 12.04 2Zm5.83 14.23c-.25.7-1.44 1.34-2 1.42-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
      </svg>
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
