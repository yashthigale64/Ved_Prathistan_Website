import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { NAV_SECTION_IDS } from '../data/siteInfo';
import { useI18n } from '../i18n/context';
import { ACTIVE_LANGUAGES } from '../i18n/languages';
import type { ActiveLanguage } from '../i18n/types';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const { lang, langConfig, setLang, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const handleSelectLanguage = (nextLang: ActiveLanguage) => {
    setLang(nextLang);
    setLangMenuOpen(false);
  };

  useEffect(() => {
    if (!langMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFF8E7]/95 backdrop-blur-md border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 xl:gap-6">
        {/* Zone 1: Brand Crest & Single-Line Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2 shrink-0 min-w-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded"
        >
          <img
            src="/images/org/logo-crest.png"
            alt={t.nav.brand}
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto object-contain shrink-0"
          />
          <span className="font-display font-bold text-sm sm:text-base xl:text-lg tracking-tight text-[#6D1D24] whitespace-nowrap truncate max-w-[175px] sm:max-w-none">
            {t.nav.brand}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label={t.nav.primaryNavAria}
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-[#35251D]"
        >
          {NAV_SECTION_IDS.map((id) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706] rounded ${
                  isActive
                    ? 'text-[#6D1D24] font-semibold'
                    : 'text-[#35251D]/85 hover:text-[#6D1D24]'
                }`}
              >
                {t.nav.links[id]}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#D97706] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Multi-Language Dropdown + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div ref={dropdownRef} className="relative">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={t.nav.selectLanguageAria}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#F5EBCD] hover:bg-[#EFE0B5] border border-[#D4AF37]/50 text-xs sm:text-[13px] text-[#35251D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
            >
              <Globe className="w-4 h-4 text-[#6D1D24] shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline text-[#35251D]/75 font-medium">
                {t.nav.languageLabel}:
              </span>
              <span className="font-semibold text-[#6D1D24]">{langConfig.nativeName}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#6D1D24] transition-transform duration-150 shrink-0 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={t.nav.selectLanguageAria}
                className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-[#D4AF37]/55 shadow-xl py-1.5 z-50"
              >
                <div className="px-3 py-1.5 border-b border-[#D4AF37]/25 text-[11px] font-semibold uppercase tracking-wider text-[#6D1D24]/75">
                  {t.nav.languageLabel}
                </div>
                <div className="max-h-[70vh] overflow-y-auto py-1">
                  {ACTIVE_LANGUAGES.map((item) => {
                    const isSelected = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelectLanguage(item.code)}
                        className={`w-full px-3 py-2 text-left flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FFF8E7] text-[#6D1D24] font-semibold'
                            : 'text-[#35251D] hover:bg-[#FFF8E7]/70 hover:text-[#6D1D24]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="font-semibold truncate">{item.nativeName}</span>
                          {item.englishName !== item.nativeName && (
                            <span className="text-xs text-[#35251D]/60 truncate">
                              ({item.englishName})
                            </span>
                          )}
                        </span>
                        {isSelected && (
                          <Check className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <a
            href="#annadan"
            className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 text-xs font-semibold text-white bg-[#D97706] hover:bg-[#B45309] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1D24]"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D4AF37]/40 bg-white/70 text-[#6D1D24] hover:bg-white transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFF8E7] border-t border-[#D4AF37]/30 px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label={t.nav.mobileNavAria}>
            {NAV_SECTION_IDS.map((id) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={handleNavClick}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#6D1D24]/10 text-[#6D1D24] font-semibold'
                      : 'text-[#35251D] hover:bg-[#F5EBCD]/60'
                  }`}
                >
                  {t.nav.links[id]}
                </a>
              );
            })}
            <a
              href="#annadan"
              onClick={handleNavClick}
              className="mt-2 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-[#D97706] hover:bg-[#B45309] rounded-lg transition-colors"
            >
              {t.nav.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
