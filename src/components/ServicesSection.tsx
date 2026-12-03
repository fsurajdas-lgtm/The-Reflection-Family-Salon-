import { ArrowRight } from 'lucide-react';
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from '../data/salonData';

interface ServicesSectionProps {
  activeCategory: ServiceCategoryId | 'all';
  onSelectCategory: (category: ServiceCategoryId | 'all') => void;
  onBookService: (serviceName: string) => void;
}

export function ServicesSection({
  activeCategory,
  onSelectCategory,
  onBookService,
}: ServicesSectionProps) {
  const categoriesToDisplay =
    activeCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="services" className="bg-[#0B0B0C] py-20 text-[#F8F4EC] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              Our Services
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#F8F4EC] sm:text-4xl lg:text-5xl text-balance">
              Crafted care across hair, skin, grooming, bridal &amp; relaxation.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#F8F4EC]/70">
            Select a category below to explore all treatments, transparent consultation pricing, and
            instant appointment booking.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
              activeCategory === 'all'
                ? 'bg-[#D4AF37] text-[#0B0B0C]'
                : 'border border-white/15 bg-[#141417] text-[#F8F4EC]/80 hover:border-[#D4AF37]/50 hover:text-[#E7CC72]'
            }`}
          >
            All Services ({SALON_SERVICES.length})
          </button>

          {SERVICE_CATEGORIES.map((category) => {
            const count = SALON_SERVICES.filter((s) => s.categoryId === category.id).length;
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(category.id)}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                  isSelected
                    ? 'bg-[#D4AF37] text-[#0B0B0C]'
                    : 'border border-white/15 bg-[#141417] text-[#F8F4EC]/80 hover:border-[#D4AF37]/50 hover:text-[#E7CC72]'
                }`}
              >
                {category.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Categorized Service Cards */}
        <div className="mt-12 space-y-14">
          {categoriesToDisplay.map((category) => {
            const services = SALON_SERVICES.filter((s) => s.categoryId === category.id);
            return (
              <div key={category.id}>
                <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#F8F4EC] sm:text-3xl">
                      {category.label}
                    </h3>
                    <p className="mt-1 text-sm text-[#F8F4EC]/65">{category.subtitle}</p>
                  </div>
                  <span className="text-xs font-medium tracking-wider uppercase text-[#D4AF37]/80 tabular-nums">
                    {services.length} Treatments
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {services.map((service) => (
                    <article
                      key={service.id}
                      className={`group flex flex-col justify-between rounded-sm border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                        service.isFeaturedPrice
                          ? 'border-[#D4AF37]/55 bg-[#16140F]'
                          : 'border-white/10 bg-[#131316] hover:border-[#D4AF37]/40'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]/85">
                          {service.categoryLabel}
                        </p>
                        <h4 className="mt-2 font-serif text-2xl font-semibold text-[#F8F4EC]">
                          {service.name}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#F8F4EC]/70">
                          {service.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                        <div>
                          <p className="text-[11px] font-medium tracking-wider uppercase text-[#F8F4EC]/50">
                            Pricing
                          </p>
                          <p
                            className={`mt-0.5 text-sm font-semibold tabular-nums ${
                              service.isFeaturedPrice ? 'text-[#E7CC72]' : 'text-[#F8F4EC]/90'
                            }`}
                          >
                            {service.priceDisplay}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onBookService(service.name)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D4AF37]/50 bg-transparent px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#E7CC72] transition-colors duration-150 hover:bg-[#D4AF37] hover:text-[#0B0B0C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                        >
                          <span>Book Now</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
