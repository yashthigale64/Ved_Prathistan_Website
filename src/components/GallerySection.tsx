import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_MEDIA } from '../data/siteInfo';
import { useI18n } from '../i18n/context';

type GalleryFilter = 'all' | 'campus' | 'classes' | 'gaushala' | 'festivals';

const GALLERY_FILTER_KEYS: readonly GalleryFilter[] = [
  'all',
  'campus',
  'classes',
  'gaushala',
  'festivals',
];

export function GallerySection() {
  const { t } = useI18n();
  const { gallery } = t;
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'all'
      ? GALLERY_MEDIA
      : GALLERY_MEDIA.filter((p) => p.category === filter);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  return (
    <section id="gallery" className="py-16 lg:py-20 bg-[#FFF8E7] border-b border-[#D4AF37]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#D97706]">
              {gallery.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#6D1D24] text-balance">
              {gallery.heading}
            </h2>
          </div>

          <div
            role="group"
            aria-label={gallery.filterAriaLabel}
            className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-[#F5EBCD] border border-[#D4AF37]/40 self-start lg:self-auto"
          >
            {GALLERY_FILTER_KEYS.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFilter(key);
                    setActiveIndex(null);
                  }}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#6D1D24] text-white shadow-xs'
                      : 'text-[#35251D] hover:text-[#6D1D24]'
                  }`}
                >
                  {gallery.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photo Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visiblePhotos.map((photo, idx) => {
            const photoText = gallery.photos[photo.id];
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group text-left rounded-xl bg-white border border-[#D4AF37]/45 p-2 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-[#F5EBCD]">
                  <img
                    src={photo.src}
                    alt={photoText.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#35251D]/0 group-hover:bg-[#35251D]/25 transition-colors flex items-center justify-center"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 text-[#6D1D24] shadow">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <div className="px-2 pt-2.5 pb-1">
                  <h3 className="text-sm font-semibold text-[#6D1D24] line-clamp-1">
                    {photoText.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#35251D]/75 line-clamp-2">
                    {photoText.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={gallery.photos[activePhoto.id].title}
          className="fixed inset-0 z-50 bg-[#1B110D]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-xl bg-white border border-[#D4AF37]/50 p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D4AF37]/30">
              <div className="min-w-0">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#6D1D24] truncate">
                  {gallery.photos[activePhoto.id].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#35251D]/80 truncate">
                  {gallery.photos[activePhoto.id].caption}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-medium text-[#35251D]/70 tabular-nums">
                  {activeIndex + 1} / {visiblePhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label={gallery.closeLightboxAria}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FFF8E7] border border-[#D4AF37]/40 text-[#6D1D24] hover:bg-[#F5EBCD] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative mt-3 bg-[#FFF8E7] rounded-lg overflow-hidden flex items-center justify-center max-h-[70vh]">
              <img
                src={activePhoto.src}
                alt={gallery.photos[activePhoto.id].title}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    aria-label={gallery.prevPhotoAria}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#6D1D24] shadow flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % visiblePhotos.length)
                    }
                    aria-label={gallery.nextPhotoAria}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#6D1D24] shadow flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
