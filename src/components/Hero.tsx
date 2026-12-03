import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { SALON_IMAGES, SALON_RATING } from '../data/salonData';

interface HeroProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0B0B0C] pt-16"
    >
      {/* Full-Screen Salon Background */}
      <div className="absolute inset-0">
        <img
          src={SALON_IMAGES.hero}
          alt="Luxury interior of The Reflection Family Salon featuring arched backlit mirrors and velvet styling chairs"
          referrerPolicy="no-referrer"
          loading="eager"
          className="h-full w-full object-cover object-left sm:object-center"
        />
        {/* Measured multi-stop scrim ensuring >4.5:1 contrast & softening right architectural wall */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#0B0B0C]/75 to-[#09090B]/92"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/55"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.2em] uppercase text-[#E7CC72]"
          >
            <span>Beauty Parlour</span>
            <span aria-hidden="true" className="text-[#D4AF37]/60">
              ·
            </span>
            <span className="tabular-nums">
              {SALON_RATING.score}/{SALON_RATING.outOf} Google Rating ({SALON_RATING.reviewCount}{' '}
              Reviews)
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[1.06] tracking-tight text-[#F8F4EC] text-balance"
          >
            Your Beauty, Our Reflection.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#F8F4EC]/85 sm:text-lg"
          >
            Discover the perfect blend of beauty, style and professional care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold tracking-wider uppercase text-[#0B0B0C] transition-all duration-150 hover:bg-[#E7CC72] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7CC72]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </button>

            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#F8F4EC]/35 bg-[#0B0B0C]/40 px-7 py-3.5 text-sm font-semibold tracking-wider uppercase text-[#F8F4EC] backdrop-blur-sm transition-all duration-150 hover:border-[#D4AF37] hover:text-[#E7CC72] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Subtle Bottom Hairline & Editorial Anchor */}
        <div className="mt-16 border-t border-white/15 pt-8 sm:mt-20">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4AF37]">
                Signature Speciality
              </p>
              <p className="mt-1.5 font-serif text-xl text-[#F8F4EC]">
                Balayage &amp; Hair Therapies
              </p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4AF37]">
                Bridal &amp; Occasion
              </p>
              <p className="mt-1.5 font-serif text-xl text-[#F8F4EC]">
                Bespoke Pre-Bridal &amp; Makeup
              </p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4AF37]">
                Community Trust
              </p>
              <p className="mt-1.5 font-serif text-xl text-[#F8F4EC] tabular-nums">
                4.9/5 Rated · 232 Google Reviews
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
