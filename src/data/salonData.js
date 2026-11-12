export const SALON_INFO = {
  name: "Gaurav Unisex Salon",
  tagline: "The Art of Bespoke Luxury Grooming & Transformations",
  shortBio: "Where high-fashion artistry meets personalized wellness. Recognized for trendsetting hair coloring, precision styling, rejuvenating skin therapies, and distinguished men's grooming.",
  phone: "+91 98112 34567",
  whatsappNumber: "919811234567",
  email: "appointments@gauravunisexsalon.com",
  address: "Shop 14-16, Luxury Galleria, Ground Floor, Central Avenue, New Delhi, India",
  hours: "Monday – Sunday: 10:00 AM – 09:00 PM",
  rating: 4.9,
  totalReviews: 850,
  yearsExperience: 12,
  clientsServed: "25,000+",
  brands: ["L'Oréal Professionnel", "Kérastase Paris", "Olaplex", "Dyson Pro", "Schwarzkopf", "O3+ Pro"]
};

export const SERVICE_CATEGORIES = [
  { id: "all", name: "All Services" },
  { id: "hair-color", name: "Hair Color & Balayage" },
  { id: "hair-styling", name: "Cuts & Treatments" },
  { id: "skin-facials", name: "Skin & Hydrafacials" },
  { id: "mens-grooming", name: "Men's Grooming" },
  { id: "bridal-makeup", name: "Bridal & Makeovers" },
  { id: "nails-spa", name: "Nails & Spa" }
];

export const SERVICES = [
  {
    id: "balayage-luxe",
    category: "hair-color",
    title: "Signature French Balayage",
    subtitle: "Custom freehand dimensional color with seamless blending and gloss finish",
    duration: "180 - 240 mins",
    startingPrice: "₹6,499",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80",
    features: ["Personalized color consultation", "Olaplex bond multiplier included", "Custom tone toning gloss", "Blow-dry & styling finish"]
  },
  {
    id: "global-color",
    category: "hair-color",
    title: "Global Hair Color & Gloss",
    subtitle: "Rich, multi-tonal root-to-tip ammonia-free color infusion",
    duration: "120 mins",
    startingPrice: "₹3,999",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    features: ["Ammonia-free scalp shield", "Color lock nourishing mask", "L'Oréal Pro / Schwarzkopf palette", "Mirror shine finish"]
  },
  {
    id: "keratin-botox",
    category: "hair-styling",
    title: "Nanoplastia & Hair Botox Therapy",
    subtitle: "Revolutionary deep fiber restructuring for intense frizz-control and mirror gloss",
    duration: "150 - 210 mins",
    startingPrice: "₹5,499",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
    features: ["Formaldehyde-free organic formula", "Lasts up to 5-6 months", "Deep amino acid reconstruction", "Post-treatment blowout"]
  },
  {
    id: "couture-haircut-women",
    category: "hair-styling",
    title: "Senior Stylist Haircut & Blowdry",
    subtitle: "Architectural face-framing cuts, texturizing, and signature blowout",
    duration: "60 mins",
    startingPrice: "₹1,499",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    features: ["Scalp diagnostic analysis", "Kérastase bespoke wash", "Tailored styling & styling tips"]
  },
  {
    id: "hydrafacial-glow",
    category: "skin-facials",
    title: "Vortex 7-Step Hydrafacial & Glow Peel",
    subtitle: "Medical-grade extraction, deep infusion, and LED phototherapy for instant glass skin",
    duration: "75 mins",
    startingPrice: "₹3,499",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    features: ["Hydro-dermabrasion deep cleanse", "Salicylic & Glycolic peel", "Hyaluronic acid antioxidant surge", "Cold hammer calming therapy"]
  },
  {
    id: "anti-pigmentation",
    category: "skin-facials",
    title: "O3+ Pro Radiance Brightening Facial",
    subtitle: "Targeted melanin-reduction and cell renewal for uneven skin tones",
    duration: "90 mins",
    startingPrice: "₹2,799",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1512290900672-1f55b9e078c1?auto=format&fit=crop&w=800&q=80",
    features: ["Double enzymatic exfoliation", "Pure Vitamin C micro-serum", "Rubberized alginate mask", "Shoulder & neck pressure-point massage"]
  },
  {
    id: "royal-shave-fade",
    category: "mens-grooming",
    title: "The Executive Groom: Precision Fade & Hot Towel Shave",
    subtitle: "Bespoke scissor work, razor-sharp fade, botanical facial compress, and beard sculpt",
    duration: "60 mins",
    startingPrice: "₹1,199",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80",
    features: ["Consultation & head-shape mapping", "Low/Mid/High drop fade", "Hot steam towel & essential oil prep", "Straight-razor finish & aftershave balm"]
  },
  {
    id: "beard-spa-color",
    category: "mens-grooming",
    title: "Beard Architecture & Gray Camouflage",
    subtitle: "Natural ammonia-free tone blending and deep nourishing beard butter steam",
    duration: "45 mins",
    startingPrice: "₹899",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
    features: ["Discreet 10-minute color blending", "Razor cheekbone line sculpting", "Cedarwood hot oil hydration", "Matte balm finish"]
  },
  {
    id: "bridal-couture-makeover",
    category: "bridal-makeup",
    title: "Signature Red Carpet / Bridal Makeover",
    subtitle: "Flawless HD airbrush makeup, couture hair sculpting, draping, and jewelry setting",
    duration: "180 mins",
    startingPrice: "₹14,999",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    features: ["Dior / Charlotte Tilbury / MAC products", "Lash extensions & 3D brow sculpting", "Hairstyling with floral/jewellery setting", "Dupatta & saree draping"]
  },
  {
    id: "gel-nail-extensions",
    category: "nails-spa",
    title: "Russian Gel Extensions & Chrome Art",
    subtitle: "Flawless cuticle alignment, sculpted gel overlays, and bespoke metallic chrome designs",
    duration: "90 mins",
    startingPrice: "₹2,199",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80",
    features: ["Dry diamond-drill Russian manicure", "Non-yellowing premium builder gel", "High-gloss chip-resistant top coat", "Nourishing cuticle oil massage"]
  }
];

// REAL, BELIEVABLE, AND BEAUTIFULLY MATCHED SALON TRANSFORMATIONS
export const TRANSFORMATIONS = [
  {
    id: "transform-1",
    title: "Brassy Orange to Dimensional Honey Blonde Balayage",
    category: "Hair Color",
    stylist: "Gaurav Verma (Master Colorist)",
    description: "Neutralized harsh uneven brassiness from home-box color with a multi-tonal French balayage melt and mirror-gloss Olaplex treatment.",
    beforeImg: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80",
    beforeNote: "Uneven orange brassiness & dry porous ends",
    afterNote: "Seamless honey balayage & Olaplex gloss",
    highlights: ["+95% Luminous Shine", "Zero Bleach Damage", "Ammonia-Free French Gloss"]
  },
  {
    id: "transform-2",
    title: "Severe Coarse Frizz to Liquid Glass Nanoplastia",
    category: "Hair Treatment",
    stylist: "Aarav Sharma (Texture Specialist)",
    description: "Infused chemical-damaged, frizzy, porous hair with amino-acid Nanoplastia, delivering complete alignment and mirror-reflection smoothness.",
    beforeImg: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
    beforeNote: "Coarse humidity frizz & unruly volume",
    afterNote: "Ultra-sleek liquid glass mirror reflection",
    highlights: ["5-Month Frizz Shield", "Formaldehyde-Free", "Natural Soft Movement"]
  },
  {
    id: "transform-3",
    title: "Overgrown Hair & Stubble to Executive Drop Fade",
    category: "Men's Grooming",
    stylist: "Kunal Mehra (Senior Barber)",
    description: "Re-architected an overgrown unkempt silhouette into a sharp low-drop skin fade with razor-sculpted cheek lines and botanical beard hydration.",
    beforeImg: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80",
    beforeNote: "Unshaped overgrown bulk & unkempt stubble",
    afterNote: "Low-drop taper fade & sharp razor lineup",
    highlights: ["Italian Shear Work", "Hot Towel Shave", "Custom Beard Contour"]
  },
  {
    id: "transform-4",
    title: "Limp Heavy Ends to Parisian French Bob & Curtain Fringe",
    category: "Couture Styling",
    stylist: "Gaurav Verma (Creative Director)",
    description: "Removed split ends and heavy dead weight to sculpt an airy French bob that contours the cheekbones and moves effortlessly.",
    beforeImg: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    beforeNote: "Flat lifeless length & split ends",
    afterNote: "Textured Parisian bob with face-framing fringe",
    highlights: ["Facial Proportion Mapping", "Weightless Volume", "Dyson Supersonic Finish"]
  }
];

export const STYLISTS = [
  {
    name: "Gaurav Verma",
    role: "Founder & Creative Hair Director",
    specialty: "Advanced Balayage, Color Correction & Editorial Cuts",
    experience: "14+ Years",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    bio: "Trained across London and Paris academies, Gaurav has styled runway models and celebrities, pioneering effortless dimensional color in Delhi NCR."
  },
  {
    name: "Meera Sen",
    role: "Head Makeup Artist & Aesthetician",
    specialty: "High-Definition Bridal, Glass Skin & Draping",
    experience: "10+ Years",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    bio: "Certified in contemporary bridal styling and dermocosmetics, known for creating breathable, flawless looks that photograph impeccably."
  },
  {
    name: "Kunal Mehra",
    role: "Master Barber & Men's Grooming Lead",
    specialty: "Skin Fades, Hot Towel Shaves & Beard Artistry",
    experience: "8+ Years",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    bio: "Master of classic Italian barbering techniques fused with modern street-style fades and tailored beard aesthetics."
  }
];

export const TESTIMONIALS = [
  {
    name: "Pooja Malhotra",
    service: "Balayage & Hair Botox",
    rating: 5,
    date: "1 week ago",
    comment: "Hands down the best balayage experience in Delhi! Gaurav took the time to understand exactly the ash-blonde shade I wanted without damaging my fine hair. The ambience with grey & gold decor feels so luxurious."
  },
  {
    name: "Rohan Kapoor",
    service: "Executive Haircut & Royal Shave",
    rating: 5,
    date: "2 weeks ago",
    comment: "Finding a salon that caters to both women and men with equal finesse is rare. The grooming lounge is top notch, sterile, and Kunal gave me the cleanest fade I've ever had."
  },
  {
    name: "Dr. Ananya Singhal",
    service: "Vortex Hydrafacial",
    rating: 5,
    date: "3 weeks ago",
    comment: "My skin felt instantly dewy and plump for days after the Hydrafacial. The staff are polite, professional, and use genuine sealed international serums."
  },
  {
    name: "Simran & Kabir Sethi",
    service: "Bridal & Groom Makeover Package",
    rating: 5,
    date: "Last month",
    comment: "They handled both our pre-wedding and wedding day looks. Everything was seamless, punctual, and we looked like a dream in our photographs. Highly recommended!"
  }
];

export const FAQS = [
  {
    question: "Do I need to book an appointment in advance?",
    answer: "While we welcome walk-in guests whenever chair availability permits, we strongly recommend booking at least 24 hours in advance — especially for Balayage, Chemical Treatments, and Weekend slots."
  },
  {
    question: "What brands of hair color and styling products do you use?",
    answer: "We strictly utilize genuine, dermatologist-tested international brands including L'Oréal Professionnel Serie Expert & Majirel, Kérastase Paris, Olaplex Bond Multipliers, and Dyson Professional tools."
  },
  {
    question: "Can I get a consultation before deciding on a hair color?",
    answer: "Yes, absolutely! We offer complimentary 15-minute hair and scalp diagnostic consultations where our master colorists evaluate your hair texture, undertones, and maintenance preferences."
  },
  {
    question: "Is Gaurav Unisex Salon suitable for both men and women?",
    answer: "Yes! We feature dedicated zones with specialized master artists: couture color and restorative spas for women, alongside an executive barbering and beard sculpting lounge for gentlemen."
  }
];
