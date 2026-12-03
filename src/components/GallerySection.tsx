import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/salonData';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="bg-[#F8F4EC] py-20 text-[#1A1714] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1A1714]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A18]">
              Salon Gallery
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1A1714] sm:text-4xl lg:text-5xl text-balance">
              Inside our studio, craft &amp; beauty transformations.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4A433B]">
            Explore our modern salon interiors, dimensional haircuts and styling, restorative hair
            treatments, serene facial suites, and bridal transformations.
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={`group relative overflow-hidden rounded-sm border border-[#1A1714]/12 bg-[#0B0B0C] ${item.aspectClass}`}
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`View ${item.title} photograph in full screen`}
                className="relative block h-full w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <SafeImage
                  src={item.imageSrc}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/25 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E7CC72]">
                      {item.theme}
                    </p>
                    <figcaption className="mt-1 font-serif text-2xl font-semibold text-[#F8F4EC]">
                      {item.title}
                    </figcaption>
                    <p className="mt-1 max-w-md text-xs leading-relaxed text-[#F8F4EC]/75">
                      {item.caption}
                    </p>
                  </div>

                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-[#0B0B0C]/60 text-[#F8F4EC] transition-colors group-hover:border-[#D4AF37] group-hover:text-[#E7CC72] sm:inline-flex">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/92 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-sm border border-[#D4AF37]/30 bg-[#111114]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37]">
                  {selectedItem.theme}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#F8F4EC]">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F8F4EC] transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[72vh] overflow-hidden bg-[#0B0B0C]">
              <SafeImage
                src={selectedItem.imageSrc}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.title}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
            <p className="border-t border-white/10 px-5 py-3 text-sm text-[#F8F4EC]/75">
              {selectedItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
