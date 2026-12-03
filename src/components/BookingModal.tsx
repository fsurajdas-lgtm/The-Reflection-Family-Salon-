import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, MessageCircle, Phone, X } from 'lucide-react';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type SalonContactConfig,
} from '../data/salonData';

interface BookingModalProps {
  isOpen: boolean;
  initialService: string;
  contactConfig: SalonContactConfig;
  onClose: () => void;
  onRequestEditContact: () => void;
}

export function BookingModal({
  isOpen,
  initialService,
  contactConfig,
  onClose,
  onRequestEditContact,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || 'Balayage');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Morning (10:00 AM – 1:00 PM)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [summary, setSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const telUrl = buildTelUrl(contactConfig.phone);
  const hasWhatsApp = Boolean((contactConfig.whatsapp || contactConfig.phone).replace(/\D/g, ''));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid mobile number.');
      return;
    }

    const message = [
      'Hello The Reflection Family Salon,',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Selected Service: ${service}`,
      date ? `Preferred Date: ${date}` : null,
      `Time Preference: ${timeSlot}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSummary(message);

    const waLink = buildWhatsAppUrl(contactConfig.whatsapp || contactConfig.phone, message);
    if (waLink) {
      window.open(waLink, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async () => {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-sm border border-[#D4AF37]/35 bg-[#121215] p-6 text-[#F8F4EC] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
              The Reflection Family Salon
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-serif text-3xl font-semibold text-[#F8F4EC]"
            >
              Book Your Appointment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#F8F4EC]/80 transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="modal-service"
              className="block text-xs font-semibold tracking-wider uppercase text-[#F8F4EC]/80"
            >
              Selected Service
            </label>
            <select
              id="modal-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#19191E] px-3.5 py-2.5 text-sm text-[#F8F4EC] focus:border-[#D4AF37] focus:outline-none"
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <optgroup key={cat.id} label={cat.label}>
                  {SALON_SERVICES.filter((s) => s.categoryId === cat.id).map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} — {item.priceDisplay}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-semibold tracking-wider uppercase text-[#F8F4EC]/80"
              >
                Your Name
              </label>
              <input
                id="modal-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#19191E] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-xs font-semibold tracking-wider uppercase text-[#F8F4EC]/80"
              >
                Mobile Number
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Contact number"
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#19191E] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-date"
                className="block text-xs font-semibold tracking-wider uppercase text-[#F8F4EC]/80"
              >
                Preferred Date
              </label>
              <input
                id="modal-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#19191E] px-3.5 py-2.5 text-sm text-[#F8F4EC] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-time"
                className="block text-xs font-semibold tracking-wider uppercase text-[#F8F4EC]/80"
              >
                Time Window
              </label>
              <select
                id="modal-time"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#19191E] px-3.5 py-2.5 text-sm text-[#F8F4EC] focus:border-[#D4AF37] focus:outline-none"
              >
                <option value="Morning (10:00 AM – 1:00 PM)">Morning (10 AM – 1 PM)</option>
                <option value="Afternoon (1:00 PM – 5:00 PM)">Afternoon (1 PM – 5 PM)</option>
                <option value="Evening (5:00 PM – 8:00 PM)">Evening (5 PM – 8 PM)</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-notes"
              className="block text-xs font-semibold tracking-wider uppercase text-[#F8F4EC]/80"
            >
              Notes (Optional)
            </label>
            <textarea
              id="modal-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Hair length, skin sensitivity, or occasion details"
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#19191E] px-3.5 py-2.5 text-sm text-[#F8F4EC] placeholder:text-[#F8F4EC]/35 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="submit"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#0B0B0C] transition-colors hover:bg-[#E7CC72] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{hasWhatsApp ? 'Send via WhatsApp' : 'Generate Booking Request'}</span>
            </button>

            {telUrl && (
              <a
                href={telUrl}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/20 px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#F8F4EC] transition-colors hover:border-[#D4AF37] hover:text-[#E7CC72]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call</span>
              </a>
            )}
          </div>
        </form>

        {summary && (
          <div className="mt-5 rounded-sm border border-[#D4AF37]/35 bg-[#18181D] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#E7CC72]">
                Booking Request Summary
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-2.5 py-1 text-xs text-[#F8F4EC] hover:border-[#D4AF37] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F8F4EC]/80">
              {summary}
            </pre>
            {!hasWhatsApp && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestEditContact();
                }}
                className="mt-3 text-xs font-medium text-[#E7CC72] underline underline-offset-4 cursor-pointer"
              >
                Add salon WhatsApp number in Contact section
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
