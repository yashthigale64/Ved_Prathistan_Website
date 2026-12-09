import { useState } from 'react';
import { Check, Copy, ExternalLink, HeartHandshake } from 'lucide-react';
import { SITE_INFO } from '../data/siteInfo';
import { useI18n } from '../i18n/context';

export function AnnadanSection() {
  const { t } = useI18n();
  const { annadan } = t;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  return (
    <section
      id="annadan"
      className="py-16 lg:py-24 bg-white border-b border-[#D4AF37]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#D97706]">
            {annadan.kicker}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#6D1D24] leading-tight text-balance">
            {annadan.heading}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg font-medium text-[#35251D]/85">
            {annadan.subheading}
          </p>
        </div>

        {/* Main 2-Column Editorial Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Authentic Photographs from Prospectus PDF */}
          <div className="lg:col-span-6 space-y-6">
            <figure className="rounded-xl overflow-hidden border border-[#D4AF37]/45 bg-[#FFF8E7] p-2.5 shadow-xs">
              <div className="rounded-lg overflow-hidden bg-[#F5EBCD] aspect-[4/3]">
                <img
                  src="/images/org/bhojanalaya-annadan.jpg"
                  alt={annadan.imageCaption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-xs sm:text-sm font-medium text-[#35251D]/85 leading-relaxed">
                {annadan.imageCaption}
              </figcaption>
            </figure>

            <figure className="rounded-xl overflow-hidden border border-[#D4AF37]/40 bg-[#FFF8E7] p-2.5 shadow-xs">
              <div className="rounded-lg overflow-hidden bg-[#F5EBCD] aspect-[16/10]">
                <img
                  src="/images/org/hostel-chhatravas.jpg"
                  alt={annadan.hostelCaption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 text-xs sm:text-sm font-medium text-[#35251D]/85 leading-relaxed">
                {annadan.hostelCaption}
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Annadan Seva Narrative, Google Form CTA & Trust Bank Details */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-4">
              <p className="text-base sm:text-lg font-medium text-[#35251D] leading-relaxed">
                {annadan.lead}
              </p>
              <p className="text-base text-[#35251D]/85 leading-relaxed">
                {annadan.appealBody}
              </p>
            </div>

            {/* Clean Unboxed Key Aspects */}
            <dl className="divide-y divide-[#D4AF37]/30 border-y border-[#D4AF37]/30">
              {annadan.highlights.map((item, idx) => (
                <div key={idx} className="py-3.5">
                  <dt className="font-display text-base font-bold text-[#6D1D24]">
                    {item.title}
                  </dt>
                  <dd className="mt-1 text-sm text-[#35251D]/80 leading-relaxed">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Primary Google Form CTA Block */}
            <div className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/60 p-6 sm:p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D97706]">
                {annadan.ctaCard.kicker}
              </p>
              <div className="mt-2 flex items-center gap-2.5 text-[#6D1D24]">
                <HeartHandshake className="w-6 h-6 text-[#D97706] shrink-0" />
                <h3 className="font-display text-2xl font-bold leading-snug">
                  {annadan.ctaCard.title}
                </h3>
              </div>
              <p className="mt-3 text-sm sm:text-base text-[#35251D]/85 leading-relaxed">
                {annadan.ctaCard.description}
              </p>

              <div className="mt-6">
                <a
                  href={SITE_INFO.annadanFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-lg bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white text-base font-semibold shadow-sm hover:shadow-md transform transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1D24]"
                >
                  <span>{annadan.ctaCard.buttonLabel}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 text-xs text-[#35251D]/70 leading-relaxed">
                {annadan.ctaCard.helperNote}
              </p>
            </div>

            {/* Official Trust Bank Details from PDF Page 12 */}
            <div className="rounded-xl bg-[#FFF8E7] border border-[#D4AF37]/45 p-6">
              <h3 className="font-display text-lg font-bold text-[#6D1D24] mb-4">
                {annadan.bankTitle}
              </h3>
              <dl className="divide-y divide-[#D4AF37]/30 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#35251D]/75">{annadan.bankFields.holder}</dt>
                  <dd className="font-semibold text-[#35251D] text-right">
                    {SITE_INFO.bank.holder}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#35251D]/75">{annadan.bankFields.accountNumber}</dt>
                  <dd className="flex items-center gap-2 font-semibold text-[#6D1D24] tabular-nums">
                    <span>{SITE_INFO.bank.accountNumber}</span>
                    <button
                      type="button"
                      onClick={() => void handleCopy('acc', SITE_INFO.bank.accountNumber)}
                      aria-label={annadan.bankFields.copy}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded border border-[#D4AF37]/50 bg-white hover:bg-[#F5EBCD] text-[#6D1D24] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedKey === 'acc' ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>{annadan.bankFields.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{annadan.bankFields.copy}</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#35251D]/75">{annadan.bankFields.ifsc}</dt>
                  <dd className="flex items-center gap-2 font-semibold text-[#6D1D24] tabular-nums">
                    <span>{SITE_INFO.bank.ifsc}</span>
                    <button
                      type="button"
                      onClick={() => void handleCopy('ifsc', SITE_INFO.bank.ifsc)}
                      aria-label={annadan.bankFields.copy}
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded border border-[#D4AF37]/50 bg-white hover:bg-[#F5EBCD] text-[#6D1D24] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedKey === 'ifsc' ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>{annadan.bankFields.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{annadan.bankFields.copy}</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>
                <div className="py-2.5 flex items-start justify-between gap-4">
                  <dt className="text-[#35251D]/75 shrink-0">{annadan.bankFields.branch}</dt>
                  <dd className="font-medium text-[#35251D] text-right">
                    {SITE_INFO.bank.branch}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
