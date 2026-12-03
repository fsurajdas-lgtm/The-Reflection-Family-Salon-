import { ArrowRight } from 'lucide-react';
import { SALON_SERVICES, SERVICE_CATEGORIES } from '../data/salonData';

interface PricingSectionProps {
  onBookService: (serviceName: string) => void;
}

export function PricingSection({ onBookService }: PricingSectionProps) {
  const balayage = SALON_SERVICES.find((s) => s.id === 'balayage');

  return (
    <section id="pricing" className="bg-[#F8F4EC] py-20 text-[#1A1714] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Signature Balayage Spotlight */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A18]">
              Price Menu
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1A1714] sm:text-4xl lg:text-5xl text-balance">
              Transparent consultations tailored to your hair, skin &amp; occasion.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A433B]">
              Because hair length, density, skin requirements, and bridal customisations vary for
              every guest, our stylists provide personalised quotes before beginning any treatment.
            </p>
          </div>

          {balayage && (
            <div className="flex flex-col justify-between rounded-sm border border-[#D4AF37]/45 bg-[#0B0B0C] p-8 text-[#F8F4EC] lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7CC72]">
                  Featured Signature Pricing
                </p>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-serif text-3xl font-semibold text-[#F8F4EC]">
                    {balayage.name}
                  </h3>
                  <p className="font-serif text-2xl font-semibold text-[#E7CC72] tabular-nums">
                    {balayage.priceDisplay}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#F8F4EC]/75">
                  {balayage.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5">
                <span className="text-xs text-[#F8F4EC]/60">Hair Services · Custom Tonal Blend</span>
                <button
                  type="button"
                  onClick={() => onBookService(balayage.name)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#0B0B0C] transition-colors hover:bg-[#E7CC72] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7CC72]"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Full Service Price Ledger */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {SERVICE_CATEGORIES.map((category) => {
            const categoryServices = SALON_SERVICES.filter(
              (s) => s.categoryId === category.id,
            );
            return (
              <div
                key={category.id}
                className="rounded-sm border border-[#1A1714]/12 bg-[#EFE8DA]/55 p-6 sm:p-8"
              >
                <div className="flex items-baseline justify-between border-b border-[#1A1714]/15 pb-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#1A1714]">
                    {category.label}
                  </h3>
                  <span className="text-xs font-medium tracking-wider uppercase text-[#6E655A] tabular-nums">
                    {categoryServices.length} Services
                  </span>
                </div>

                <ul className="divide-y divide-[#1A1714]/10">
                  {categoryServices.map((service) => (
                    <li
                      key={service.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#1A1714]">{service.name}</p>
                        <p
                          className={`text-xs tabular-nums ${
                            service.isFeaturedPrice
                              ? 'font-semibold text-[#8A6A18]'
                              : 'text-[#6E655A]'
                          }`}
                        >
                          {service.priceDisplay}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onBookService(service.name)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border border-[#1A1714]/20 bg-transparent px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#1A1714] transition-colors hover:border-[#1A1714] hover:bg-[#1A1714] hover:text-[#F8F4EC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1714]"
                      >
                        <span>Book Now</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
