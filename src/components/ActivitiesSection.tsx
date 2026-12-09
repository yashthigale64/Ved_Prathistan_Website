import { useState } from 'react';
import { ACTIVITY_MEDIA } from '../data/siteInfo';
import { useI18n } from '../i18n/context';

type ActivityCategory = 'all' | 'vedic' | 'gaushala' | 'festivals';

const ACTIVITY_FILTER_KEYS: readonly ActivityCategory[] = [
  'all',
  'vedic',
  'gaushala',
  'festivals',
];

export function ActivitiesSection() {
  const { t } = useI18n();
  const { activities } = t;
  const [filter, setFilter] = useState<ActivityCategory>('all');

  const visibleCards =
    filter === 'all'
      ? ACTIVITY_MEDIA
      : ACTIVITY_MEDIA.filter((card) => card.category === filter);

  return (
    <section id="activities" className="py-16 lg:py-20 bg-[#FFF8E7] border-b border-[#D4AF37]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#D97706]">
              {activities.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#6D1D24] text-balance">
              {activities.heading}
            </h2>
            <p className="mt-3 text-base text-[#35251D]/85 leading-relaxed">
              {activities.subtitle}
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label={activities.filterAriaLabel}
            className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[#F5EBCD] border border-[#D4AF37]/40 self-start lg:self-auto"
          >
            {ACTIVITY_FILTER_KEYS.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#6D1D24] text-white shadow-xs'
                      : 'text-[#35251D] hover:text-[#6D1D24]'
                  }`}
                >
                  {activities.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Activity Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCards.map((item) => {
            const cardText = activities.cards[item.id];
            return (
              <article
                key={item.id}
                className="rounded-xl bg-white border border-[#D4AF37]/45 overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full bg-[#F5EBCD] overflow-hidden">
                  <img
                    src={item.image}
                    alt={cardText.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <p className="text-xs font-medium text-[#D97706]">
                    {cardText.meta}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#6D1D24] leading-snug">
                    {cardText.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#35251D]/85 leading-relaxed">
                    {cardText.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Gaushala At-a-Glance Strip */}
        <div className="mt-10 rounded-xl bg-white border border-[#D4AF37]/45 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-bold text-[#6D1D24]">
                {activities.gaushalaCallout.title}
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-8">
              {activities.gaushalaCallout.facts.map((fact, idx) => (
                <div key={idx}>
                  <div className="text-xs font-medium text-[#35251D]/70">
                    {fact.label}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#6D1D24] tabular-nums">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
