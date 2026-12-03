import { ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  SALON_RATING,
  SERVICE_CATEGORIES,
  type SalonContactConfig,
  type ServiceCategoryId,
} from '../data/salonData';

interface FooterProps {
  contactConfig: SalonContactConfig;
  onSelectCategoryAndScroll: (category: ServiceCategoryId) => void;
  onPromptContactEdit: () => void;
}

export function Footer({
  contactConfig,
  onSelectCategoryAndScroll,
  onPromptContactEdit,
}: FooterProps) {
  const telUrl = buildTelUrl(contactConfig.phone);
  const waUrl = buildWhatsAppUrl(
    contactConfig.whatsapp || contactConfig.phone,
    'Hello The Reflection Family Salon, I would like to book an appointment.',
  );

  const instagramHref = contactConfig.instagramHandle
    ? contactConfig.instagramHandle.startsWith('http')
      ? contactConfig.instagramHandle
      : `https://instagram.com/${contactConfig.instagramHandle.replace(/^@/, '')}`
    : null;

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#09090B] text-[#F8F4EC]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="font-serif text-2xl font-semibold tracking-wide text-[#E7CC72]"
            >
              The Reflection Family Salon
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F4EC]/70">
              Your destination for professional hair styling, skin care, grooming, bridal artistry,
              and restorative beauty treatments.
            </p>
            <p className="mt-4 text-xs font-medium tracking-wider uppercase text-[#D4AF37] tabular-nums">
              {SALON_RATING.score}/{SALON_RATING.outOf} Google Rating · {SALON_RATING.reviewCount}{' '}
              Reviews
            </p>

            {/* Social & Direct Links */}
            <div className="mt-6 flex items-center gap-3">
              {instagramHref ? (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F8F4EC]/80 transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onPromptContactEdit}
                  aria-label="Configure Instagram link"
                  title="Configure Instagram link"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F8F4EC]/60 transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72] cursor-pointer"
                >
                  <Instagram className="h-4 w-4" />
                </button>
              )}

              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F8F4EC]/80 transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onPromptContactEdit}
                  aria-label="Configure WhatsApp number"
                  title="Configure WhatsApp number"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F8F4EC]/60 transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                </button>
              )}

              {contactConfig.googleMapsUrl ? (
                <a
                  href={contactConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps Location"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F8F4EC]/80 transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72]"
                >
                  <MapPin className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onPromptContactEdit}
                  aria-label="Configure Google Maps link"
                  title="Configure Google Maps link"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F8F4EC]/60 transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72] cursor-pointer"
                >
                  <MapPin className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F4EC]/75">
              <li>
                <a href="#about" className="transition-colors hover:text-[#E7CC72]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#E7CC72]">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="transition-colors hover:text-[#E7CC72]">
                  Price Guide
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#E7CC72]">
                  Salon Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-[#E7CC72]">
                  Google Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#E7CC72]">
                  Contact &amp; Booking
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F4EC]/75">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryAndScroll(category.id)}
                    className="text-left transition-colors hover:text-[#E7CC72] cursor-pointer"
                  >
                    {category.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
              Visit &amp; Hours
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#F8F4EC]/75">
              <p>
                {contactConfig.address || 'Address editable in Contact section'}
              </p>
              <p>
                {contactConfig.hours || 'Opening hours editable in Contact section'}
              </p>
              <div className="pt-1">
                {telUrl ? (
                  <a
                    href={telUrl}
                    className="inline-flex items-center gap-2 font-medium text-[#E7CC72] hover:underline tabular-nums"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{contactConfig.phone}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onPromptContactEdit}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#E7CC72] hover:underline cursor-pointer"
                  >
                    <span>Update Contact Details</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F8F4EC]/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} The Reflection Family Salon. All rights reserved.
          </p>
          <p>Beauty Parlour · Hair, Skin, Grooming &amp; Bridal Care</p>
        </div>
      </div>
    </footer>
  );
}
