import { useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
} from 'lucide-react';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type SalonContactConfig,
} from '../data/salonData';

interface ContactSectionProps {
  contactConfig: SalonContactConfig;
  onSaveContactConfig: (next: SalonContactConfig) => void;
  isEditingContact: boolean;
  onToggleEditContact: (editing: boolean) => void;
}

export function ContactSection({
  contactConfig,
  onSaveContactConfig,
  isEditingContact,
  onToggleEditContact,
}: ContactSectionProps) {
  const [draftConfig, setDraftConfig] = useState<SalonContactConfig>(contactConfig);
  const [savedNotice, setSavedNotice] = useState(false);

  // Quick appointment form state
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [selectedService, setSelectedService] = useState('Balayage');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (10:00 AM – 1:00 PM)');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const telUrl = buildTelUrl(contactConfig.phone);
  const generalWhatsAppUrl = buildWhatsAppUrl(
    contactConfig.whatsapp || contactConfig.phone,
    'Hello The Reflection Family Salon, I would like to enquire about booking an appointment.',
  );

  const handleOpenEditor = () => {
    setDraftConfig(contactConfig);
    onToggleEditContact(true);
    setSavedNotice(false);
  };

  const handleSaveConfig = (e: FormEvent) => {
    e.preventDefault();
    onSaveContactConfig({
      phone: draftConfig.phone.trim(),
      whatsapp: draftConfig.whatsapp.trim(),
      address: draftConfig.address.trim(),
      hours: draftConfig.hours.trim(),
      googleMapsUrl: draftConfig.googleMapsUrl.trim(),
      instagramHandle: draftConfig.instagramHandle.trim(),
    });
    onToggleEditContact(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3500);
  };

  const handleAppointmentSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!guestName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    const cleanPhone = guestPhone.replace(/\D/g, '');
    if (cleanPhone.length < 7) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }

    const summary = [
      'Hello The Reflection Family Salon,',
      `Name: ${guestName.trim()}`,
      `Phone: ${guestPhone.trim()}`,
      `Service: ${selectedService}`,
      preferredDate ? `Preferred Date: ${preferredDate}` : null,
      `Preferred Slot: ${preferredTime}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedSummary(summary);

    const waTarget = buildWhatsAppUrl(
      contactConfig.whatsapp || contactConfig.phone,
      summary,
    );
    if (waTarget) {
      window.open(waTarget, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F8F4EC] py-20 text-[#1A1714] lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#1A1714]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A6A18]">
              Contact &amp; Appointment
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1A1714] sm:text-4xl lg:text-5xl text-balance">
              Visit The Reflection Family Salon or reserve your chair.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2A5A3A]">
                <Check className="h-4 w-4" aria-hidden="true" />
                Salon details updated
              </span>
            )}
            <button
              type="button"
              onClick={() =>
                isEditingContact ? onToggleEditContact(false) : handleOpenEditor()
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#1A1714]/25 bg-white/70 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#1A1714] transition-colors hover:border-[#1A1714] hover:bg-white cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEditingContact ? 'Close Editor' : 'Edit Salon Info'}</span>
            </button>
          </div>
        </div>

        {/* Editable Contact Configuration Drawer */}
        {isEditingContact && (
          <form
            onSubmit={handleSaveConfig}
            className="mt-8 rounded-sm border border-[#D4AF37]/50 bg-[#0B0B0C] p-6 text-[#F8F4EC] sm:p-8"
          >
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#E7CC72]">
                  Customize Salon Contact Details
                </h3>
                <p className="mt-1 text-xs text-[#F8F4EC]/70">
                  Add your verified salon phone, WhatsApp, address, opening hours, and Google Maps
                  URL. Changes save locally in your browser.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label
                  htmlFor="cfg-phone"
                  className="block text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/80"
                >
                  Direct Call Number
                </label>
                <input
                  id="cfg-phone"
                  type="tel"
                  value={draftConfig.phone}
                  onChange={(e) => setDraftConfig({ ...draftConfig, phone: e.target.value })}
                  placeholder="Enter salon phone number"
                  className="mt-2 w-full rounded-sm border border-white/15 bg-[#141417] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-whatsapp"
                  className="block text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/80"
                >
                  WhatsApp Number (with country code)
                </label>
                <input
                  id="cfg-whatsapp"
                  type="tel"
                  value={draftConfig.whatsapp}
                  onChange={(e) => setDraftConfig({ ...draftConfig, whatsapp: e.target.value })}
                  placeholder="e.g. 91XXXXXXXXXX"
                  className="mt-2 w-full rounded-sm border border-white/15 bg-[#141417] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-hours"
                  className="block text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/80"
                >
                  Business Hours
                </label>
                <input
                  id="cfg-hours"
                  type="text"
                  value={draftConfig.hours}
                  onChange={(e) => setDraftConfig({ ...draftConfig, hours: e.target.value })}
                  placeholder="Enter opening days & hours"
                  className="mt-2 w-full rounded-sm border border-white/15 bg-[#141417] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
                <label
                  htmlFor="cfg-address"
                  className="block text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/80"
                >
                  Salon Address
                </label>
                <input
                  id="cfg-address"
                  type="text"
                  value={draftConfig.address}
                  onChange={(e) => setDraftConfig({ ...draftConfig, address: e.target.value })}
                  placeholder="Enter street address & landmark"
                  className="mt-2 w-full rounded-sm border border-white/15 bg-[#141417] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-maps"
                  className="block text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/80"
                >
                  Google Maps Listing URL
                </label>
                <input
                  id="cfg-maps"
                  type="url"
                  value={draftConfig.googleMapsUrl}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, googleMapsUrl: e.target.value })
                  }
                  placeholder="https://maps.google.com/..."
                  className="mt-2 w-full rounded-sm border border-white/15 bg-[#141417] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cfg-instagram"
                  className="block text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/80"
                >
                  Instagram URL or Handle
                </label>
                <input
                  id="cfg-instagram"
                  type="text"
                  value={draftConfig.instagramHandle}
                  onChange={(e) =>
                    setDraftConfig({ ...draftConfig, instagramHandle: e.target.value })
                  }
                  placeholder="@thereflectionfamilysalon"
                  className="mt-2 w-full rounded-sm border border-white/15 bg-[#141417] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => onToggleEditContact(false)}
                className="min-h-[40px] rounded-sm border border-white/20 px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#F8F4EC]/80 hover:border-white/40 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-sm bg-[#D4AF37] px-6 py-2 text-xs font-semibold tracking-wider uppercase text-[#0B0B0C] hover:bg-[#E7CC72] cursor-pointer"
              >
                Save Salon Details
              </button>
            </div>
          </form>
        )}

        {/* Main 2-Column Contact & Booking Layout */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Salon Details & Direct Action Buttons */}
          <div className="flex flex-col justify-between rounded-sm border border-[#1A1714]/15 bg-[#0B0B0C] p-8 text-[#F8F4EC] lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                The Reflection Family Salon
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#F8F4EC]">
                Salon Information
              </h3>

              <dl className="mt-8 space-y-6">
                <div className="flex items-start gap-3.5 border-b border-white/10 pb-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/55">
                      Location
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#F8F4EC]">
                      {contactConfig.address || (
                        <span className="text-[#F8F4EC]/55 italic">
                          [Editable Placeholder: Add salon street address &amp; landmark]
                        </span>
                      )}
                    </dd>
                    {contactConfig.googleMapsUrl ? (
                      <a
                        href={contactConfig.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#E7CC72] underline decoration-[#D4AF37]/50 underline-offset-4 hover:text-[#F8F4EC]"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={handleOpenEditor}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#E7CC72] underline decoration-[#D4AF37]/50 underline-offset-4 hover:text-[#F8F4EC] cursor-pointer"
                      >
                        <span>Add Google Maps Link</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-b border-white/10 pb-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/55">
                      Direct Phone
                    </dt>
                    <dd className="mt-1 text-sm text-[#F8F4EC] tabular-nums">
                      {contactConfig.phone || (
                        <span className="text-[#F8F4EC]/55 italic">
                          [Editable Placeholder: Add phone number]
                        </span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-wider uppercase text-[#F8F4EC]/55">
                      Business Hours
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#F8F4EC]">
                      {contactConfig.hours || (
                        <span className="text-[#F8F4EC]/55 italic">
                          [Editable Placeholder: Add daily opening hours]
                        </span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Direct WhatsApp & Call Actions */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {generalWhatsAppUrl ? (
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-4 py-3 text-xs font-semibold tracking-wider uppercase text-[#0B0B0C] transition-colors hover:bg-[#E7CC72] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleOpenEditor}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-4 py-3 text-xs font-semibold tracking-wider uppercase text-[#0B0B0C] transition-colors hover:bg-[#E7CC72] whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Set WhatsApp</span>
                </button>
              )}

              {telUrl ? (
                <a
                  href={telUrl}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/25 px-4 py-3 text-xs font-semibold tracking-wider uppercase text-[#F8F4EC] transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Salon</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleOpenEditor}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/25 px-4 py-3 text-xs font-semibold tracking-wider uppercase text-[#F8F4EC] transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72] whitespace-nowrap cursor-pointer"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Set Call Number</span>
                </button>
              )}
            </div>
          </div>

          {/* Right: Appointment Booking Form */}
          <div className="rounded-sm border border-[#1A1714]/15 bg-white p-8 shadow-sm lg:col-span-7">
            <h3 className="font-serif text-3xl font-semibold text-[#1A1714]">
              Request an Appointment
            </h3>
            <p className="mt-2 text-sm text-[#6E655A]">
              Choose your preferred treatment and timing.{' '}
              {contactConfig.whatsapp || contactConfig.phone
                ? 'Submitting opens WhatsApp directly with your booking details.'
                : 'Submitting generates a ready-to-send booking summary you can share with the salon.'}
            </p>

            <form onSubmit={handleAppointmentSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#1A1714]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-sm border border-[#1A1714]/20 bg-[#F8F4EC]/45 px-3.5 py-2.5 text-sm text-[#1A1714] placeholder:text-[#6E655A]/60 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#1A1714]"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="mt-2 w-full rounded-sm border border-[#1A1714]/20 bg-[#F8F4EC]/45 px-3.5 py-2.5 text-sm text-[#1A1714] placeholder:text-[#6E655A]/60 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#1A1714]"
                  >
                    Service
                  </label>
                  <select
                    id="contact-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-[#1A1714]/20 bg-[#F8F4EC]/45 px-3.5 py-2.5 text-sm text-[#1A1714] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <optgroup key={cat.id} label={cat.label}>
                        {SALON_SERVICES.filter((s) => s.categoryId === cat.id).map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name} ({s.priceDisplay})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-date"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#1A1714]"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="contact-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-[#1A1714]/20 bg-[#F8F4EC]/45 px-3.5 py-2.5 text-sm text-[#1A1714] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-time"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#1A1714]"
                  >
                    Time Window
                  </label>
                  <select
                    id="contact-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-[#1A1714]/20 bg-[#F8F4EC]/45 px-3.5 py-2.5 text-sm text-[#1A1714] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                  >
                    <option value="Morning (10:00 AM – 1:00 PM)">Morning (10 AM – 1 PM)</option>
                    <option value="Afternoon (1:00 PM – 5:00 PM)">Afternoon (1 PM – 5 PM)</option>
                    <option value="Evening (5:00 PM – 8:00 PM)">Evening (5 PM – 8 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block text-xs font-semibold tracking-wider uppercase text-[#1A1714]"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any stylist preference, bridal event date, or hair/skin notes"
                  className="mt-2 w-full rounded-sm border border-[#1A1714]/20 bg-[#F8F4EC]/45 px-3.5 py-2.5 text-sm text-[#1A1714] placeholder:text-[#6E655A]/60 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#0B0B0C] px-7 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#E7CC72] transition-colors hover:bg-[#1C1C20] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0C]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {contactConfig.whatsapp || contactConfig.phone
                    ? 'Book Appointment via WhatsApp'
                    : 'Prepare Appointment Request'}
                </span>
              </button>
            </form>

            {submittedSummary && (
              <div className="mt-6 rounded-sm border border-[#D4AF37]/40 bg-[#F8F4EC] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[#1A1714]">
                    Appointment Summary Prepared
                  </p>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#1A1714]/20 bg-white px-3 py-1.5 text-xs font-medium text-[#1A1714] hover:border-[#1A1714] cursor-pointer"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2A5A3A]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#4A433B]">
                  {submittedSummary}
                </pre>
                {!(contactConfig.whatsapp || contactConfig.phone) && (
                  <p className="mt-3 text-xs text-[#8A6A18]">
                    Add the salon&apos;s WhatsApp number via &ldquo;Edit Salon Info&rdquo; to launch
                    WhatsApp directly on submit.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
