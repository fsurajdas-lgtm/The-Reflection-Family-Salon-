import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import {
  CONTACT_STORAGE_KEY,
  DEFAULT_CONTACT_CONFIG,
  type SalonContactConfig,
  type ServiceCategoryId,
} from './data/salonData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId | 'all'>('all');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('Balayage');
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [contactConfig, setContactConfig] = useState<SalonContactConfig>(() => {
    try {
      const saved = localStorage.getItem(CONTACT_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_CONTACT_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage access failures
    }
    return DEFAULT_CONTACT_CONFIG;
  });

  useEffect(() => {
    try {
      localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(contactConfig));
    } catch {
      // Ignore storage access failures
    }
  }, [contactConfig]);

  const handleOpenBooking = (serviceName?: string) => {
    setBookingService(serviceName || 'Balayage');
    setBookingOpen(true);
  };

  const handlePromptContactEdit = () => {
    setIsEditingContact(true);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategoryAndScroll = (category: ServiceCategoryId) => {
    setActiveCategory(category);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F8F4EC]">
      <Navbar onOpenBooking={handleOpenBooking} />

      <main>
        <Hero onOpenBooking={handleOpenBooking} />
        <AboutSection onOpenBooking={handleOpenBooking} />
        <ServicesSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onBookService={handleOpenBooking}
        />
        <PricingSection onBookService={handleOpenBooking} />
        <WhyChooseUs />
        <GallerySection />
        <ReviewsSection
          googleMapsUrl={contactConfig.googleMapsUrl}
          onPromptMapsSetup={handlePromptContactEdit}
        />
        <ContactSection
          contactConfig={contactConfig}
          onSaveContactConfig={setContactConfig}
          isEditingContact={isEditingContact}
          onToggleEditContact={setIsEditingContact}
        />
      </main>

      <Footer
        contactConfig={contactConfig}
        onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
        onPromptContactEdit={handlePromptContactEdit}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        contactConfig={contactConfig}
        onClose={() => setBookingOpen(false)}
        onRequestEditContact={handlePromptContactEdit}
      />
    </div>
  );
}
