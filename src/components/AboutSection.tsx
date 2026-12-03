import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SALON_IMAGES, SALON_RATING, SALON_SERVICES, SERVICE_CATEGORIES } from '../data/salonData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function AboutSection({ onOpenBooking }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#F8F4EC] py-20 text-[#1A1714] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Salon Craft Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-sm border border-[#1A1714]/10 bg-[#EFE8DA]">
              <SafeImage
                src={SALON_IMAGES.about}
                alt="Travertine styling counter with champagne gold shears and botanical skincare bottles at The Reflection Family Salon"
                fallbackTitle="About Our Salon"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </motion.div>

          {/* Right Column: Editorial Introduction & Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6 lg:py-4"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A18]">
                About Our Salon
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1A1714] sm:text-4xl lg:text-[2.75rem] text-balance">
                Thoughtful beauty artistry tailored for every member of your family.
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#4A433B] sm:text-lg">
                Welcome to The Reflection Family Salon, your destination for professional hair
                styling, skin care and beauty treatments. We believe every individual deserves to
                look and feel their best.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#4A433B]">
                Every visit begins with an unhurried consultation—matching hair texture, skin tone,
                and lifestyle with proven salon-grade care inside a serene, modern atmosphere.
              </p>
            </div>

            <div className="mt-10">
              <div className="grid grid-cols-3 gap-6 border-y border-[#1A1714]/15 py-6">
                <div>
                  <p className="font-serif text-3xl font-semibold text-[#1A1714] tabular-nums sm:text-4xl">
                    {SALON_RATING.score}
                    <span className="text-lg font-normal text-[#6E655A]">
                      /{SALON_RATING.outOf}
                    </span>
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#6E655A]">Google Rating</p>
                </div>

                <div>
                  <p className="font-serif text-3xl font-semibold text-[#1A1714] tabular-nums sm:text-4xl">
                    {SALON_RATING.reviewCount}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#6E655A]">Google Reviews</p>
                </div>

                <div>
                  <p className="font-serif text-3xl font-semibold text-[#1A1714] tabular-nums sm:text-4xl">
                    {SALON_SERVICES.length}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#6E655A]">
                    Services · {SERVICE_CATEGORIES.length} Suites
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#1A1714] px-6 py-3 text-xs font-semibold tracking-wider uppercase text-[#F8F4EC] transition-colors duration-150 hover:bg-[#2F2A24] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1714]"
                >
                  <span>Schedule Your Visit</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                </button>

                <a
                  href="#reviews"
                  className="text-sm font-medium text-[#1A1714] underline decoration-[#D4AF37] decoration-1 underline-offset-4 transition-colors hover:text-[#8A6A18]"
                >
                  View verified rating
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
