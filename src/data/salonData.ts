export type ServiceCategoryId =
  | 'hair'
  | 'skin'
  | 'waxing'
  | 'makeup'
  | 'nail';

export interface SalonService {
  id: string;
  name: string;
  categoryId: ServiceCategoryId;
  categoryLabel: string;
  priceDisplay: string;
  isFeaturedPrice?: boolean;
  summary: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  subtitle: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  theme: string;
  caption: string;
  imageSrc: string;
  alt: string;
  aspectClass: string;
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export interface SalonContactConfig {
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  googleMapsUrl: string;
  instagramHandle: string;
}

export const SALON_RATING = {
  score: '4.9',
  outOf: '5',
  reviewCount: 232,
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair',
    label: 'Hair Services',
    subtitle: 'Precision cuts, dimensional colour, and restorative hair therapies',
  },
  {
    id: 'skin',
    label: 'Skin & Beauty',
    subtitle: 'Targeted facials, de-tan rituals, and clinical skin nourishment',
  },
  {
    id: 'waxing',
    label: 'Waxing & Grooming',
    subtitle: 'Hygienic gentle waxing, brow sculpting, and precision grooming',
  },
  {
    id: 'makeup',
    label: 'Makeup & Bridal',
    subtitle: 'Red-carpet glamour, pre-bridal prep, and bespoke bridal artistry',
  },
  {
    id: 'nail',
    label: 'Nail & Relaxation',
    subtitle: 'Hand and foot care paired with restorative spa massages',
  },
];

export const SALON_SERVICES: SalonService[] = [
  // HAIR SERVICES
  {
    id: 'haircut',
    name: 'Haircut',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Tailored cut shaped to your face structure, hair texture, and daily styling preference.',
  },
  {
    id: 'hairstyling',
    name: 'Hairstyling',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Classic updos, soft waves, and occasion-ready silhouettes crafted to hold gracefully.',
  },
  {
    id: 'hair-spa',
    name: 'Hair Spa',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Deep-nourishing scalp and strand therapy to restore softness, moisture, and lustre.',
  },
  {
    id: 'hair-threading',
    name: 'Hair Threading',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Gentle facial and hairline threading performed with crisp hygiene and precision.',
  },
  {
    id: 'shampoo-conditioning',
    name: 'Shampoo & Conditioning',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Clarifying wash and salon-grade conditioning ritual for refreshed, tangle-free hair.',
  },
  {
    id: 'blow-dry',
    name: 'Blow Dry',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Volume-rich or sleek salon blowout finished for lasting bounce and shine.',
  },
  {
    id: 'hair-colouring',
    name: 'Hair Colouring',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Custom global colour, root touch-ups, and tonal blends matched to your skin tone.',
  },
  {
    id: 'balayage',
    name: 'Balayage',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Starting from ₹2,499',
    isFeaturedPrice: true,
    summary: 'Hand-painted dimensional colour blending effortlessly for sunlit movement and low-maintenance grow-out.',
  },
  {
    id: 'nanoplastia',
    name: 'Nanoplastia',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Advanced smoothing and frizz-control treatment leaving hair naturally straight and glossy.',
  },
  {
    id: 'botox-treatment',
    name: 'Botox Treatment',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Intensive protein and hydration repair to revive dry, damaged, or chemically treated strands.',
  },
  {
    id: 'permanent-hair-straightening',
    name: 'Permanent Hair Straightening',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Long-lasting sleek alignment engineered for smooth, manageable everyday hair.',
  },
  {
    id: 'rebonding',
    name: 'Rebonding',
    categoryId: 'hair',
    categoryLabel: 'Hair Services',
    priceDisplay: 'Contact for Price',
    summary: 'Structured thermal straightening treatment for polished, pin-straight uniformity.',
  },

  // SKIN & BEAUTY
  {
    id: 'facials',
    name: 'Facials',
    categoryId: 'skin',
    categoryLabel: 'Skin & Beauty',
    priceDisplay: 'Contact for Price',
    summary: 'Customised multi-step facial rituals designed to hydrate, brighten, and rejuvenate skin.',
  },
  {
    id: 'acne-treatments',
    name: 'Acne Treatments',
    categoryId: 'skin',
    categoryLabel: 'Skin & Beauty',
    priceDisplay: 'Contact for Price',
    summary: 'Soothing blemish-care sessions focused on clearing congestion and calming sensitive skin.',
  },
  {
    id: 'skin-care',
    name: 'Skin Care',
    categoryId: 'skin',
    categoryLabel: 'Skin & Beauty',
    priceDisplay: 'Contact for Price',
    summary: 'Barrier-supporting maintenance therapies tailored to your complexion and climate.',
  },
  {
    id: 'd-tan',
    name: 'D-Tan',
    categoryId: 'skin',
    categoryLabel: 'Skin & Beauty',
    priceDisplay: 'Contact for Price',
    summary: 'Gentle radiance pack to lift surface sun tan and restore an even, luminous tone.',
  },
  {
    id: 'tanning',
    name: 'Tanning',
    categoryId: 'skin',
    categoryLabel: 'Skin & Beauty',
    priceDisplay: 'Contact for Price',
    summary: 'Targeted sun-care and tone-balancing skin treatments for face and body.',
  },
  {
    id: 'cleanup',
    name: 'Cleanup',
    categoryId: 'skin',
    categoryLabel: 'Skin & Beauty',
    priceDisplay: 'Contact for Price',
    summary: 'Express deep-pore cleansing, gentle exfoliation, and steam extraction for fresh skin.',
  },

  // WAXING & GROOMING
  {
    id: 'body-waxing',
    name: 'Body Waxing',
    categoryId: 'waxing',
    categoryLabel: 'Waxing & Grooming',
    priceDisplay: 'Contact for Price',
    summary: 'Full-body smooth hair removal using gentle formulations and single-use hygiene standards.',
  },
  {
    id: 'brazilian-waxing',
    name: 'Brazilian Waxing',
    categoryId: 'waxing',
    categoryLabel: 'Waxing & Grooming',
    priceDisplay: 'Contact for Price',
    summary: 'Comfort-focused intimate waxing carried out privately with skin-soothing aftercare.',
  },
  {
    id: 'hand-waxing',
    name: 'Hand Waxing',
    categoryId: 'waxing',
    categoryLabel: 'Waxing & Grooming',
    priceDisplay: 'Contact for Price',
    summary: 'Quick, thorough arm waxing leaving skin soft, smooth, and irritation-free.',
  },
  {
    id: 'leg-waxing',
    name: 'Leg Waxing',
    categoryId: 'waxing',
    categoryLabel: 'Waxing & Grooming',
    priceDisplay: 'Contact for Price',
    summary: 'Half or full leg waxing finished with calming botanical lotion.',
  },
  {
    id: 'shaving',
    name: 'Shaving',
    categoryId: 'waxing',
    categoryLabel: 'Waxing & Grooming',
    priceDisplay: 'Contact for Price',
    summary: 'Clean, comfortable grooming shave with warm towel prep and soothing balm.',
  },
  {
    id: 'eyebrow-shaping',
    name: 'Eyebrow Shaping',
    categoryId: 'waxing',
    categoryLabel: 'Waxing & Grooming',
    priceDisplay: 'Contact for Price',
    summary: 'Balanced arch mapping and detailing designed to frame your natural features.',
  },
  {
    id: 'eyebrow-threading',
    name: 'Eyebrow Threading',
    categoryId: 'waxing',
    categoryLabel: 'Waxing & Grooming',
    priceDisplay: 'Contact for Price',
    summary: 'Precise, clean brow definition using delicate cotton-thread artistry.',
  },

  // MAKEUP & BRIDAL
  {
    id: 'makeup-services',
    name: 'Makeup Services',
    categoryId: 'makeup',
    categoryLabel: 'Makeup & Bridal',
    priceDisplay: 'Contact for Price',
    summary: 'Party, engagement, and editorial makeup crafted for seamless flash-ready radiance.',
  },
  {
    id: 'bridal-services',
    name: 'Bridal Services',
    categoryId: 'makeup',
    categoryLabel: 'Makeup & Bridal',
    priceDisplay: 'Contact for Price',
    summary: 'Complete wedding-day makeup, hair, and draping curated for timeless bridal elegance.',
  },
  {
    id: 'pre-bridal-services',
    name: 'Pre-Bridal Services',
    categoryId: 'makeup',
    categoryLabel: 'Makeup & Bridal',
    priceDisplay: 'Contact for Price',
    summary: 'Bespoke countdown skin, hair, and grooming rituals preparing you for wedding celebrations.',
  },

  // NAIL & RELAXATION
  {
    id: 'manicure',
    name: 'Manicure',
    categoryId: 'nail',
    categoryLabel: 'Nail & Relaxation',
    priceDisplay: 'Contact for Price',
    summary: 'Cuticle care, nail shaping, exfoliation, and polish for impeccably groomed hands.',
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    categoryId: 'nail',
    categoryLabel: 'Nail & Relaxation',
    priceDisplay: 'Contact for Price',
    summary: 'Soothing foot soak, heel smoothing, nail care, and massage for refreshed feet.',
  },
  {
    id: 'massage',
    name: 'Massage',
    categoryId: 'nail',
    categoryLabel: 'Nail & Relaxation',
    priceDisplay: 'Contact for Price',
    summary: 'Restorative head, neck, shoulder, or body relaxation therapy in a calm private suite.',
  },
];

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Professional Beauty Services',
    description:
      'Experienced stylists, skin specialists, and makeup artists delivering consistent precision across hair, skin, grooming, and bridal care.',
  },
  {
    number: '02',
    title: 'Hair & Skin Treatments',
    description:
      'From Balayage, Nanoplastia, and Botox hair therapy to targeted facials and acne care, every treatment is matched to your individual needs.',
  },
  {
    number: '03',
    title: 'Quality Products',
    description:
      'We work exclusively with trusted, salon-grade formulations and sanitized tools to protect hair health and skin comfort.',
  },
  {
    number: '04',
    title: 'Comfortable Salon Experience',
    description:
      'A calm, welcoming family environment thoughtfully designed so every member of your family feels relaxed and unhurried.',
  },
  {
    number: '05',
    title: 'Customer Satisfaction',
    description:
      'Trusted by our community with a 4.9/5 rating across 232 Google reviews built on attentive consultations and dependable results.',
  },
];

export const SALON_IMAGES = {
  hero: '/src/assets/images/hero_luxury_salon_1796300008769.jpg',
  about: '/src/assets/images/about_salon_craft_1796300009025.jpg',
  hairStyling: '/src/assets/images/gallery_hair_styling_1796300008825.jpg',
  hairTreatment: '/src/assets/images/gallery_hair_treatment_1796300010684.jpg',
  facialSkincare: '/src/assets/images/gallery_facial_skincare_1796300010753.jpg',
  bridalBeauty: '/src/assets/images/gallery_bridal_beauty_1796300011923.jpg',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'modern-salon-interiors',
    title: 'Modern Salon Interiors',
    theme: 'Salon Interiors',
    caption: 'Backlit arched mirrors, travertine styling stations, and serene ambient lighting.',
    imageSrc: SALON_IMAGES.hero,
    alt: 'Modern luxury interior of The Reflection Family Salon with arched mirrors and velvet styling chairs',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
  },
  {
    id: 'haircuts-and-hairstyling',
    title: 'Haircuts & Hairstyling',
    theme: 'Hair Colour & Styling',
    caption: 'Dimensional Balayage colour and soft signature waves finished for luminous movement.',
    imageSrc: SALON_IMAGES.hairStyling,
    alt: 'Dimensional caramel balayage and softly styled waves at The Reflection Family Salon',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'hair-treatments',
    title: 'Hair Treatments',
    theme: 'Hair Treatments',
    caption: 'Nanoplastia, Botox therapy, and nourishing Hair Spa rituals for mirror-like shine.',
    imageSrc: SALON_IMAGES.hairTreatment,
    alt: 'Client receiving a smoothing hair spa and nanoplastia treatment in a calm salon lounge',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'facial-and-skincare',
    title: 'Facial & Skincare',
    theme: 'Skin & Beauty',
    caption: 'Private facial and D-Tan suites focused on calm restoration and radiant skin.',
    imageSrc: SALON_IMAGES.facialSkincare,
    alt: 'Serene skincare and facial treatment ritual inside a warm cream treatment suite',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'beauty-transformations',
    title: 'Beauty Transformations',
    theme: 'Makeup & Bridal',
    caption: 'Timeless bridal and occasion makeup tailored to enhance natural Indian features.',
    imageSrc: SALON_IMAGES.bridalBeauty,
    alt: 'Radiant modern Indian bridal hair and makeup transformation portrait',
    aspectClass: 'md:col-span-2 aspect-[16/10] md:aspect-[4/3] lg:aspect-[16/10]',
  },
];

export const DEFAULT_CONTACT_CONFIG: SalonContactConfig = {
  phone: '',
  whatsapp: '',
  address: '',
  hours: '',
  googleMapsUrl: '',
  instagramHandle: '',
};

export const CONTACT_STORAGE_KEY = 'reflection_salon_contact_v1';

export function sanitizeDigits(input: string): string {
  return input.replace(/[^\d+]/g, '');
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string | null {
  const digitsOnly = whatsappNumber.replace(/\D/g, '');
  if (!digitsOnly) return null;
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phone: string): string | null {
  const cleaned = sanitizeDigits(phone);
  if (!cleaned) return null;
  return `tel:${cleaned}`;
}
