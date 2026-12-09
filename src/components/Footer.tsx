import { Mail, MessageCircle, Phone } from 'lucide-react';
import { NAV_SECTION_IDS, SITE_INFO } from '../data/siteInfo';
import { useI18n } from '../i18n/context';

export function Footer() {
  const { t } = useI18n();
  const { nav, footer, contact } = t;

  return (
    <footer className="bg-[#6D1D24] text-[#FFF8E7] border-t-4 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/org/logo-crest.png"
                alt={nav.brand}
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain bg-white/95 rounded-lg p-1"
              />
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {nav.brand}
                </h2>
                <p className="text-xs text-[#FFF8E7]/80">
                  {footer.subtitle}
                </p>
              </div>
            </div>
            <p className="font-devanagari text-sm text-[#D4AF37] leading-relaxed pt-2">
              {footer.shloka}
            </p>
            <p className="text-xs text-[#FFF8E7]/80 leading-relaxed">
              {footer.shlokaMeaning}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] mb-3">
              {footer.sectionsTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              {NAV_SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-[#FFF8E7]/85 hover:text-white transition-colors"
                  >
                    {nav.links[id]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] mb-3">
              {footer.directContactTitle}
            </h3>
            <p className="text-sm text-[#FFF8E7]/85">
              {contact.address}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <a
                href={`tel:+91${SITE_INFO.phone}`}
                className="inline-flex items-center gap-1.5 text-[#FFF8E7] hover:text-[#D4AF37] tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_INFO.phone}</span>
              </a>
              <a
                href={`tel:+91${SITE_INFO.secondaryPhone}`}
                className="inline-flex items-center gap-1.5 text-[#FFF8E7] hover:text-[#D4AF37] tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>{SITE_INFO.secondaryPhone}</span>
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FFF8E7] hover:text-[#D4AF37]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-[#FFF8E7] hover:text-[#D4AF37]"
              >
                <Mail className="w-4 h-4" />
                <span>{footer.emailLabel}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#FFF8E7]/15 text-xs text-[#FFF8E7]/75 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>{footer.copyright}</p>
          <p className="tabular-nums">{footer.academicYearLabel}</p>
        </div>
      </div>
    </footer>
  );
}
