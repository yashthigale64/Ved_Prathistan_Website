import { ArrowRight, Sparkles } from 'lucide-react';
import { useI18n } from '../i18n/context';

export function HeroSection() {
  const { t } = useI18n();
  const { hero } = t;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FFF8E7] border-b border-[#D4AF37]/35"
    >
      {/* Subtle architectural top maroon-gold band */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#6D1D24] via-[#D4AF37] to-[#6D1D24]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Introduction */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-devanagari text-sm font-semibold text-[#D97706] mb-2">
                {hero.invocation}
              </p>

              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#6D1D24]/80 mb-3">
                {hero.kicker}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#6D1D24] leading-[1.16] text-balance">
                {hero.title}
              </h1>

              <p className="mt-3 text-base sm:text-lg font-semibold text-[#35251D]">
                {hero.subtitle}
              </p>

              <p className="mt-4 text-base text-[#35251D]/85 leading-relaxed max-w-2xl">
                {hero.description}
              </p>

              {/* Shanti Mantra Box */}
              <div className="mt-6 p-4 sm:p-5 rounded-xl bg-white border border-[#D4AF37]/45 shadow-xs">
                <p className="font-devanagari text-sm sm:text-base font-medium text-[#6D1D24] leading-relaxed">
                  {hero.mantraDevanagari}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#35251D]/75 leading-relaxed">
                  {hero.mantraMeaning}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#annadan"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1D24]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#activities"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-[#F5EBCD]/60 text-[#6D1D24] border border-[#6D1D24]/25 text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <span>{hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right Authentic Prospectus Photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="relative flex-1 flex flex-col rounded-xl overflow-hidden bg-white border border-[#D4AF37]/50 p-2 shadow-sm">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] rounded-lg overflow-hidden bg-[#F5EBCD]">
                <img
                  src="/images/org/hero-group.jpg"
                  alt={hero.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#35251D]/65 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-white">
                  <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium leading-snug drop-shadow">
                    {hero.imageCaption}
                  </span>
                </div>
              </div>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Summary Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {hero.metrics.map((m, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-white border border-[#D4AF37]/35 px-5 py-4"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#6D1D24] tabular-nums">
                {m.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-[#35251D]/80">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
