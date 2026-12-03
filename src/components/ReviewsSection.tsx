import { ExternalLink, Star } from 'lucide-react';
import { SALON_RATING } from '../data/salonData';

interface ReviewsSectionProps {
  googleMapsUrl: string;
  onPromptMapsSetup: () => void;
}

export function ReviewsSection({ googleMapsUrl, onPromptMapsSetup }: ReviewsSectionProps) {
  const hasMapsUrl = Boolean(googleMapsUrl.trim());

  return (
    <section id="reviews" className="bg-[#0B0B0C] py-20 text-[#F8F4EC] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-[#D4AF37]/30 bg-[#121215] p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Verified Google Score */}
            <div className="lg:col-span-5 lg:border-r lg:border-white/10 lg:pr-10">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
                Verified Google Rating
              </p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-serif text-6xl font-semibold tracking-tight text-[#F8F4EC] tabular-nums sm:text-7xl">
                  {SALON_RATING.score}
                </span>
                <span className="font-serif text-3xl text-[#F8F4EC]/55 tabular-nums">
                  /{SALON_RATING.outOf}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-1.5" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-4 text-base font-medium text-[#F8F4EC] tabular-nums">
                Based on {SALON_RATING.reviewCount} Google Reviews
              </p>
            </div>

            {/* Right: Editorial Proof Statement & Direct Google Link */}
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#F8F4EC] sm:text-4xl text-balance">
                Trusted by guests across hair styling, skincare &amp; bridal care.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F8F4EC]/75">
                Rather than publishing curated quotes, we invite you to read authentic guest
                feedback directly on our official Google Maps listing.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {hasMapsUrl ? (
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#0B0B0C] transition-colors hover:bg-[#E7CC72] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7CC72]"
                  >
                    <span>Read Google Reviews</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onPromptMapsSetup}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#0B0B0C] transition-colors hover:bg-[#E7CC72] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7CC72]"
                  >
                    <span>Read Google Reviews</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                {!hasMapsUrl && (
                  <p className="text-xs text-[#F8F4EC]/60">
                    Add your Google Maps listing URL in the Contact section below to link directly.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
