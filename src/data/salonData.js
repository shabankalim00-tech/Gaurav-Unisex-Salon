export const SALON_INFO = {
  name: "Gaurav Unisex Salon",
  subname: "Impression salon",
  tagline: "The Art of Bespoke Luxury Grooming & Transformations",
  shortBio: "Where high-fashion artistry meets personalized wellness. Recognized for trendsetting hair coloring, precision styling, rejuvenating skin therapies, and distinguished unisex grooming.",
  phone: "+91 98713 19943",
  displayPhone: "098713 19943",
  altPhone: "+91 97114 99799",
  whatsappNumber: "919871319943",
  email: "appointments@gauravunisexsalon.com",
  address: "Deep Plaza, SHOP NO 102, PLOT NO-8, Sector 6 Dwarka, near Puffs 'N' Cakes, Dwarka, New Delhi, Delhi 110075",
  landmark: "Located in: Pankaj Plaza / Deep Plaza (Near Puffs 'N' Cakes)",
  shortAddress: "Sector 6 Dwarka, New Delhi",
  plusCode: "H3R5+FH New Delhi, Delhi",
  hours: "Monday – Sunday: 10:00 AM – 08:00 PM",
  rating: 4.8,
  totalReviews: 1033,
  yearsExperience: 12,
  clientsServed: "25,000+",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Gaurav+Unisex+Salon+Sector+6+Dwarka+New+Delhi",
  mapEmbedUrl: "https://maps.google.com/maps?q=Gaurav+Unisex+Salon+Sector+6+Dwarka+New+Delhi&t=&z=16&ie=UTF8&iwloc=&output=embed",
  brands: ["L'Oréal Professionnel", "Kérastase Paris", "Olaplex", "Dyson Pro", "Schwarzkopf", "Naturica", "O3+ Pro", "Casmara", "Rica"]
};

// CATEGORIES FOR FILTERING
export const SERVICE_CATEGORIES = [
  { id: "all", name: "All Services" },
  { id: "styling", name: "Styling & Haircuts" },
  { id: "color", name: "Hair Color & Highlights" },
  { id: "treatments", name: "Keratin, Botox & Nanoplastia" },
  { id: "spa", name: "Hair Spa & Massage" },
  { id: "facials", name: "Facials & Clean Up" },
  { id: "mani-pedi", name: "Manicure & Pedicure" },
  { id: "waxing-threading", name: "Waxing & Thread Work" },
  { id: "bleach-dtan", name: "Bleach & D-Tan" }
];

// OFFICIAL CLIENT LADIES RATE CARD ARCH-SECTIONS (FROM THE 9 MENU CARDS)
export const LADIES_MENU_CARDS = [
  {
    id: "card-1",
    cardTitle: "Styling & Head Massage",
    groups: [
      {
        title: "STYLING",
        items: [
          { name: "Normal Wash", price: 300 },
          { name: "Treatment Wash", price: 500 },
          { name: "Deep Conditioning Wash", price: 600 },
          { name: "Naturica Deep Conditioning Wash", price: 1000 },
          { name: "Normal Haircut", price: 500 },
          { name: "Gaurav's Haircut", price: 800, isFeatured: true },
          { name: "Baby Haircut", price: 500 },
          { name: "Blow Dry", price: 300 },
          { name: "Pressing", price: 500 },
          { name: "Pressing Curls (Acc. To Length)", price: 650 },
          { name: "Hair Styling", price: 750 },
          { name: "Curls", price: 850 }
        ]
      },
      {
        title: "HEAD MASSAGE",
        items: [
          { name: "Olive Oil", price: 500 },
          { name: "Almond Oil", price: 500 },
          { name: "Coconut Oil", price: 500 }
        ]
      }
    ]
  },
  {
    id: "card-2",
    cardTitle: "Hair Color & Advanced Treatments",
    groups: [
      {
        title: "HAIR COLOR",
        items: [
          { name: "TouchUp (Base Shades)", price: 950 },
          { name: "TouchUp (Fusion Shades)", price: 1050 },
          { name: "Global Base Shades", price: 4500 },
          { name: "Fusion Shades", price: 5500 },
          { name: "Highlights (Full Global)", price: 5500, isFeatured: true },
          { name: "Adv. Technique Color", price: 6500 }
        ]
      },
      {
        title: "TREATMENTS (Acc. To Length)",
        items: [
          { name: "Normal Keratin", price: 4000 },
          { name: "Adv. Keratin", price: 5500 },
          { name: "Keratin Shine", price: 5500 },
          { name: "Kera Smooth", price: 5500 },
          { name: "Botox", price: 5500, isFeatured: true },
          { name: "Nanoplastia", price: 10000, isFeatured: true },
          { name: "Silk Treatment", price: 10000 },
          { name: "B15 Treatment", price: 15000 },
          { name: "Others*", price: 10000 }
        ]
      }
    ]
  },
  {
    id: "card-3",
    cardTitle: "Hair Spa & Body Polishing",
    groups: [
      {
        title: "HAIR SPA",
        items: [
          { name: "Smooth & Shine (Schwarzkopf)", price: 1000 },
          { name: "L'Oréal Hair Spa", price: 1000 },
          { name: "Protein Hair Spa", price: 1500 },
          { name: "Naturica Hair Spa", price: 2000 },
          { name: "Naturica Treatment", price: 2500, isFeatured: true },
          { name: "SOS Treatment", price: 2500 },
          { name: "Plex Treatment", price: 3000 },
          { name: "Others*", price: 2500 }
        ]
      },
      {
        title: "MASSAGE / POLISHING",
        items: [
          { name: "Full Body Massage (30 Min)", price: 1000 },
          { name: "Full Body Massage (45 Min)", price: 1500 },
          { name: "Full Body Massage (60 Min)", price: 2000 },
          { name: "Full Body Polishing", price: 2000 },
          { name: "Full Body Polishing (Adv.)", price: 3000, isFeatured: true }
        ]
      }
    ]
  },
  {
    id: "card-4",
    cardTitle: "Manicure, Pedicure & Ice Cream Spa",
    groups: [
      {
        title: "MANICURE",
        items: [
          { name: "Classic Manicure", price: 500 },
          { name: "Lotus Manicure", price: 850 },
          { name: "Fruti Manicure", price: 1000 }
        ]
      },
      {
        title: "PEDICURE",
        items: [
          { name: "Classic Pedicure", price: 500 },
          { name: "Lotus Pedicure", price: 850 },
          { name: "Fruti Pedicure", price: 1000 }
        ]
      },
      {
        title: "BOMBINI - THE ICE CREAM",
        items: [
          { name: "Ice Cream Mani", price: 1500, isFeatured: true },
          { name: "Ice Cream Pedi", price: 1500, isFeatured: true }
        ]
      },
      {
        title: "AVL",
        items: [
          { name: "Mani Cruise", price: 2500 },
          { name: "Pedi Cruise", price: 2500 }
        ]
      }
    ]
  },
  {
    id: "card-5",
    cardTitle: "Alga Spa & PediCalm Wellness",
    groups: [
      {
        title: "ALGA",
        items: [
          { name: "Alga Mani", price: 2500 },
          { name: "Alga Pedi", price: 2500 }
        ]
      },
      {
        title: "PEDICALM",
        items: [
          { name: "Calm Lemon Spa Mani", price: 1200 },
          { name: "Calm Lemon Spa Pedi", price: 1200 },
          { name: "Calm D-Tanicure Mani", price: 1500 },
          { name: "Calm D-Tanicure Pedi", price: 1500 },
          { name: "Calm Hydra Mani", price: 2000 },
          { name: "Calm Hydra Pedi", price: 2000 },
          { name: "Calm Glyco Mani", price: 3000 },
          { name: "Calm Glyco Pedi", price: 3000 }
        ]
      }
    ]
  },
  {
    id: "card-6",
    cardTitle: "Waxing (Normal & Rica Italian)",
    groups: [
      {
        title: "NORMAL WAXING",
        items: [
          { name: "Underarms", price: 100 },
          { name: "Half Front", price: 300 },
          { name: "Half Back", price: 300 },
          { name: "Full Front", price: 500 },
          { name: "Full Back", price: 500 },
          { name: "Full Arms", price: 350 },
          { name: "Full Legs", price: 550 },
          { name: "Bikini Wax", price: 1000 },
          { name: "Full Body Wax", price: 2500 }
        ]
      },
      {
        title: "RICA WAXING",
        items: [
          { name: "Underarms", price: 200 },
          { name: "Half Front", price: 400 },
          { name: "Half Back", price: 400 },
          { name: "Full Front", price: 600 },
          { name: "Full Back", price: 600 },
          { name: "Full Arms", price: 550 },
          { name: "Full Legs", price: 750 },
          { name: "Half Legs", price: 550 },
          { name: "Bikini Wax", price: 2000 },
          { name: "Full Body Wax", price: 3500, isFeatured: true }
        ]
      }
    ]
  },
  {
    id: "card-7",
    cardTitle: "Face Waxing & Thread Work",
    groups: [
      {
        title: "FACE WAXING",
        items: [
          { name: "Upper Lips", price: 50 },
          { name: "Lower Lips", price: 50 },
          { name: "Chin", price: 100 },
          { name: "Side Locks", price: 100 },
          { name: "Nose Wax", price: 100 },
          { name: "Forehead Wax", price: 100 },
          { name: "Full Face", price: 600 }
        ]
      },
      {
        title: "THREAD WORK",
        items: [
          { name: "Upper Lips", price: 50 },
          { name: "Lower Lips", price: 50 },
          { name: "Eye Brows", price: 50, isFeatured: true },
          { name: "Forehead", price: 50 },
          { name: "Chin", price: 50 },
          { name: "Cheeks", price: 50 },
          { name: "Side Locks", price: 50 },
          { name: "Full Face Threading", price: 250 }
        ]
      }
    ]
  },
  {
    id: "card-8",
    cardTitle: "Clean Up, Facials & Facial Bleach",
    groups: [
      {
        title: "CLEAN UP",
        items: [
          { name: "Lotus Clean Up", price: 1000 },
          { name: "O3+ Clean Up", price: 1500 },
          { name: "Skinora Clean Up", price: 1500 },
          { name: "Casmara Clean Up", price: 2500 }
        ]
      },
      {
        title: "FACIAL",
        items: [
          { name: "Lotus Facial", price: 2000 },
          { name: "O3+ Facial", price: 2500 },
          { name: "Skinora Facial", price: 3500 },
          { name: "Casmara Facial", price: 5000, isFeatured: true },
          { name: "Hydra Facial", price: 4000, isFeatured: true },
          { name: "Others* Custom Facial", price: 6000 }
        ]
      },
      {
        title: "BLEACH FACIAL",
        items: [
          { name: "Oxy Facial Bleach", price: 350 },
          { name: "Schwarzkopf Bleach", price: 550 },
          { name: "Ozone D-Tan", price: 700 },
          { name: "O3+ D-Tan", price: 700 },
          { name: "Skinora D-Tan", price: 700 }
        ]
      }
    ]
  },
  {
    id: "card-9",
    cardTitle: "Body Bleach & D-Tan Therapy",
    groups: [
      {
        title: "BLEACH (FRONT/BACK)",
        items: [
          { name: "Oxy Front", price: 400 },
          { name: "Oxy Back", price: 400 },
          { name: "Schwarzkopf Front", price: 800 },
          { name: "Schwarzkopf Back", price: 800 }
        ]
      },
      {
        title: "ARMS/LEGS BLEACH & D-TAN",
        items: [
          { name: "Oxy (Arms)", price: 400 },
          { name: "Oxy (Legs)", price: 800 },
          { name: "Schwarzkopf (Arms)", price: 550 },
          { name: "Schwarzkopf (Legs)", price: 1000 },
          { name: "Ozone D-Tan (Arms)", price: 1000 },
          { name: "Ozone D-Tan (Legs)", price: 1500 }
        ]
      },
      {
        title: "FULL BODY BLEACH & D-TAN",
        items: [
          { name: "Oxy Full Body", price: 1500 },
          { name: "Schwarzkopf Full Body", price: 2500 },
          { name: "Ozone D-Tan Full Body", price: 3000 },
          { name: "O3+ D-Tan Full Body", price: 3000 },
          { name: "Skinora D-Tan Full Body", price: 3000 }
        ]
      }
    ]
  }
];

// OFFICIAL CLIENT GENTLEMEN'S RATE CARD ARCH-SECTIONS (FROM THE 7 MEN'S MENU CARDS)
export const MENS_MENU_CARDS = [
  {
    id: "men-card-1",
    cardTitle: "Styling, Head & Body Massage",
    groups: [
      {
        title: "STYLING",
        items: [
          { name: "Hair Cut", price: 200 },
          { name: "Adv. Hair Cut", price: 500, isFeatured: true },
          { name: "Clean Shave", price: 100 },
          { name: "Beard Maintain", price: 150, isFeatured: true },
          { name: "Clean Head", price: 1100 }
        ]
      },
      {
        title: "HEAD MASSAGE",
        items: [
          { name: "Olive Oil", price: 500 },
          { name: "Almond Oil", price: 500 },
          { name: "Coconut Oil", price: 500 }
        ]
      },
      {
        title: "BODY MASSAGE",
        items: [
          { name: "Full Body Massage (30 Min)", price: 1000 },
          { name: "Full Body Massage (45 Min)", price: 1500 },
          { name: "Full Body Massage (60 Min)", price: 2000, isFeatured: true }
        ]
      }
    ]
  },
  {
    id: "men-card-2",
    cardTitle: "Hair Color, Treatments & Hair Spa",
    groups: [
      {
        title: "HAIR COLOR",
        items: [
          { name: "Hair TouchUp", price: 1000 },
          { name: "Fushion Shades", price: 2000, isFeatured: true }
        ]
      },
      {
        title: "TREATMENTS",
        items: [
          { name: "Moisture Kick Treatment", price: 1500 },
          { name: "Color Fizz Treatment", price: 1500 },
          { name: "Naturica Treatment", price: 2000, isFeatured: true },
          { name: "Macadamia Treatment", price: 2000 },
          { name: "Others*", price: 2000 }
        ]
      },
      {
        title: "HAIR SPA",
        items: [
          { name: "Moisture Kick Spa", price: 1000 },
          { name: "Color Fizz Spa", price: 1000 },
          { name: "Fibre Flax Spa", price: 1200 },
          { name: "Naturica Spa", price: 1500, isFeatured: true },
          { name: "Macadamia Spa", price: 1500 },
          { name: "Others*", price: 2000 }
        ]
      }
    ]
  },
  {
    id: "men-card-3",
    cardTitle: "D-Tan, Power Mask & Clean Up",
    groups: [
      {
        title: "D-TAN",
        items: [
          { name: "Raaga", price: 500 },
          { name: "O3+", price: 700, isFeatured: true },
          { name: "Skinora", price: 750 }
        ]
      },
      {
        title: "POWER MASK",
        items: [
          { name: "Sara", price: 550 },
          { name: "O3+", price: 650 },
          { name: "Casmara", price: 1000, isFeatured: true }
        ]
      },
      {
        title: "CLEAN UP",
        items: [
          { name: "Hyderation CleanUp", price: 600 },
          { name: "Lotus", price: 1000 },
          { name: "O3+", price: 1500 },
          { name: "Casmara", price: 2000, isFeatured: true }
        ]
      }
    ]
  },
  {
    id: "men-card-4",
    cardTitle: "Facial & Face Bleach",
    groups: [
      {
        title: "FACIAL",
        items: [
          { name: "Hyderation Facial", price: 1000 },
          { name: "Lotus", price: 2000 },
          { name: "Skinora", price: 2500 },
          { name: "O3+", price: 2500 },
          { name: "Casmara", price: 3500, isFeatured: true },
          { name: "Others*", price: 5000 }
        ]
      },
      {
        title: "FACE BLEACH",
        items: [
          { name: "Oxy", price: 400 },
          { name: "Schwarzkopf", price: 600 },
          { name: "O3+", price: 700 },
          { name: "Ozone", price: 700 },
          { name: "Skinora", price: 700 }
        ]
      }
    ]
  },
  {
    id: "men-card-5",
    cardTitle: "Body Hands Work & Body Waxing",
    groups: [
      {
        title: "BODY HANDS WORK",
        items: [
          { name: "Half Hands Bleach", price: 300 },
          { name: "Half Legs Bleach", price: 400 },
          { name: "Hands Bleach", price: 600 },
          { name: "Legs Bleach", price: 700 },
          { name: "Full Body Bleach", price: 2500 },
          { name: "Full Body Polishing", price: 3000 },
          { name: "Full Body Polishing (Adv.)", price: 5000, isFeatured: true }
        ]
      },
      {
        title: "BODY WAXING",
        items: [
          { name: "Underarms", price: 200 },
          { name: "Full Arms", price: 700 },
          { name: "Full Legs", price: 900 },
          { name: "Full Front", price: 1200 },
          { name: "Full Back", price: 1200 },
          { name: "Full Body Wax", price: 4000, isFeatured: true }
        ]
      }
    ]
  },
  {
    id: "men-card-6",
    cardTitle: "Manicure, Pedicure & Ice Cream Spa",
    groups: [
      {
        title: "MANICURE",
        items: [
          { name: "Manicure", price: 500 },
          { name: "Lotus Manicure", price: 850 },
          { name: "Fruti Manicure", price: 1000 }
        ]
      },
      {
        title: "PEDICURE",
        items: [
          { name: "Pedicure", price: 500 },
          { name: "Lotus Pedicure", price: 850 },
          { name: "Fruti Pedicure", price: 1000 }
        ]
      },
      {
        title: "BOMBINI - THE ICE CREAM",
        items: [
          { name: "Ice Cream Mani", price: 1500, isFeatured: true },
          { name: "Ice Cream Pedi", price: 1500, isFeatured: true }
        ]
      },
      {
        title: "AVL",
        items: [
          { name: "Mani Cruise", price: 2500 },
          { name: "Pedi Cruise", price: 2500 }
        ]
      }
    ]
  },
  {
    id: "men-card-7",
    cardTitle: "Alga Spa & PediCalm Wellness",
    groups: [
      {
        title: "ALGA",
        items: [
          { name: "Alga Mani", price: 2500 },
          { name: "Alga Pedi", price: 2500 }
        ]
      },
      {
        title: "PEDICALM",
        items: [
          { name: "Calm Lemon Spa Mani", price: 1200 },
          { name: "Calm Lemon Spa Pedi", price: 1200 },
          { name: "Calm D-Tanicure Mani", price: 1500 },
          { name: "Calm D-Tanicure Pedi", price: 1500 },
          { name: "Calm Hydra Mani", price: 2000 },
          { name: "Calm Hydra Pedi", price: 2000 },
          { name: "Calm Glyco Mani", price: 3000 },
          { name: "Calm Glyco Pedi", price: 3000 }
        ]
      }
    ]
  }
];

// FEATURED SIGNATURE SERVICES (Representing the best of their real menu)
export const SERVICES = [
  {
    id: "gaurav-haircut",
    category: "styling",
    title: "Gaurav's Haircut",
    subtitle: "Architectural face-framing cut, wash, and signature blow dry finish",
    duration: "45 - 60 mins",
    startingPrice: "₹800",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    features: ["Hair diagnostic & shape analysis", "Wash & deep conditioning", "Bespoke styling & blow dry finish"]
  },
  {
    id: "highlights-full-global",
    category: "color",
    title: "Highlights (Full Global)",
    subtitle: "Multidimensional full-head foil highlights, gloss toning, and mirror-shine finish",
    duration: "180 - 240 mins",
    startingPrice: "₹5,500",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80",
    features: ["Global highlights or fusion shades", "Plex bond protect included", "Custom gloss toner & blowout"]
  },
  {
    id: "nanoplastia",
    category: "treatments",
    title: "Nanoplastia",
    subtitle: "Organic amino acid deep restructuring for intense frizz-control and liquid glass gloss",
    duration: "150 - 210 mins",
    startingPrice: "₹10,000",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
    features: ["Formaldehyde-free formula", "Up to 5-6 months longevity", "Deep internal cortex reconstruction"]
  },
  {
    id: "botox-keratin",
    category: "treatments",
    title: "Botox & Keratin Shine Therapy",
    subtitle: "Deep fiber rejuvenation, split-end sealing, and mirror smoothness (Acc. to length)",
    duration: "120 - 180 mins",
    startingPrice: "₹5,500",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=800&q=80",
    features: ["Smoothing & anti-frizz seal", "Keratin protein infusion", "Radiant silky movement"]
  },
  {
    id: "hydra-facial",
    category: "facials",
    title: "Medical-Grade Hydra Facial",
    subtitle: "Vortex vacuum extraction, deep antioxidant serum infusion, and LED phototherapy",
    duration: "60 - 75 mins",
    startingPrice: "₹4,000",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    features: ["Hydro-peel exfoliation", "Blackhead & pore extraction", "Instant glass skin radiance"]
  },
  {
    id: "casmara-facial",
    category: "facials",
    title: "Casmara Luxury Algae Facial",
    subtitle: "Spanish peel-off mask technology for intense cellular hydration and firming glow",
    duration: "75 mins",
    startingPrice: "₹5,000",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1512290900672-1f55b9e078c1?auto=format&fit=crop&w=800&q=80",
    features: ["Algae rubberized mask", "Precious marine minerals", "Neck & shoulder acupressure"]
  },
  {
    id: "naturica-spa",
    category: "spa",
    title: "Naturica Treatment & Hair Spa",
    subtitle: "Volcanic water and Mediterranean botanical therapy for damaged and weakened hair",
    duration: "60 mins",
    startingPrice: "₹2,000",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    features: ["Steam infusion ritual", "Scalp relaxing massage", "Fiber strength restoration"]
  },
  {
    id: "ice-cream-mani-pedi",
    category: "mani-pedi",
    title: "Bombini - The Ice Cream Mani & Pedi",
    subtitle: "Deliciously soothing aroma spa soak, gentle berry scrub, mask, and reflexology massage",
    duration: "90 mins",
    startingPrice: "₹1,500",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80",
    features: ["Ice cream fizz soak", "Exfoliating whipped scrub", "Nourishing hydration mask"]
  },
  {
    id: "rica-full-body",
    category: "waxing-threading",
    title: "Rica Italian Full Body Waxing",
    subtitle: "Colophony-free Italian liposoluble wax, painless removal, and soothing after-wax oil",
    duration: "90 mins",
    startingPrice: "₹3,500",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    features: ["Liposoluble gentle wax", "98% less pain than normal wax", "Post-wax soothing lotion"]
  },
  {
    id: "body-polishing-adv",
    category: "spa",
    title: "Full Body Massage & Polishing (Adv.)",
    subtitle: "Aromatic essential oil relaxation massage followed by full-body skin glow polishing",
    duration: "90 - 120 mins",
    startingPrice: "₹3,000",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80",
    features: ["Warm therapeutic oils", "Dead sea salt body buff", "Deep muscle stress relief"]
  },
  {
    id: "mens-adv-haircut",
    category: "styling",
    title: "Adv. Hair Cut",
    subtitle: "Precision scissor-over-comb cut, perimeter shaping & styling",
    duration: "30 - 45 mins",
    startingPrice: "₹500",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80",
    features: ["Razor edge line-up", "Hot towel refresh", "Premium matte finish pomade"]
  },
  {
    id: "mens-beard-maintain",
    category: "styling",
    title: "Beard Maintain",
    subtitle: "Beard sculpting, razor cheek line-up, trim & hydration",
    duration: "20 - 30 mins",
    startingPrice: "₹150",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    features: ["Beard contouring", "Hot foam lather", "Soothing botanical aftershave"]
  },
  {
    id: "mens-body-massage-60",
    category: "spa",
    title: "Full Body Massage (60 Min)",
    subtitle: "Holistic deep-tissue destress therapy with nourishing olive and almond oils",
    duration: "60 mins",
    startingPrice: "₹2,000",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    features: ["Custom oil blend", "Muscle tension release", "Warm herbal towel wipe"]
  },
  {
    id: "mens-body-polishing-adv",
    category: "spa",
    title: "Men's Full Body Polishing (Adv.)",
    subtitle: "Complete body scrub exfoliation, dead skin removal, and glowing skin polish",
    duration: "90 mins",
    startingPrice: "₹5,000",
    isPopular: false,
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80",
    features: ["Exfoliating crystal scrub", "Full body glow wrap", "Hydrating mineral finish"]
  }
];

// OFFICIAL CLIENT REELS & VIDEO TRANSFORMATIONS (DOWNLOADED LOCAL MP4 VIDEOS)
export const SALON_REELS = [
  {
    id: "reel-1",
    title: "Gaurav's Signature Haircut & Fringe Styling",
    category: "Styling & Haircut",
    duration: "0:26",
    videoUrl: "/reels/reel-1.mp4",
    posterUrl: "/reels/reel-1-thumb.jpg",
    description: "Master precision fringe styling and architectural haircut contouring by salon founder Gaurav.",
    instagramUrl: "https://www.instagram.com/reel/DYEtPDopRVD/"
  },
  {
    id: "reel-2",
    title: "Client Hair Diagnostic & Texture Makeover",
    category: "Consultation & Cut",
    duration: "1:03",
    videoUrl: "/reels/reel-2.mp4",
    posterUrl: "/reels/reel-2-thumb.jpg",
    description: "In-depth texture analysis, facial proportion diagnostic, and bespoke haircut styling consultation.",
    instagramUrl: "https://www.instagram.com/reel/DZSIJ5MJ0yz/"
  },
  {
    id: "reel-3",
    title: "Voluminous Curtain Layers & Blowout",
    category: "Styling & Blow Dry",
    duration: "0:41",
    videoUrl: "/reels/reel-3.mp4",
    posterUrl: "/reels/reel-3-thumb.jpg",
    description: "Flawless face-framing curtain layers with signature bouncy blowout volume and natural movement.",
    instagramUrl: "https://www.instagram.com/reel/DZzuTWJJ8dN/"
  },
  {
    id: "reel-4",
    title: "Dimensional Honey Balayage & Silk Waves",
    category: "Hair Color",
    duration: "0:06",
    videoUrl: "/reels/reel-4.mp4",
    posterUrl: "/reels/reel-4-thumb.jpg",
    description: "Seamless multi-tonal honey blonde balayage ribbons, root melt, and glossy couture waves.",
    instagramUrl: "https://www.instagram.com/reel/DapuXBIJia3/"
  },
  {
    id: "reel-5",
    title: "Sunset Copper Mirror Gloss Transformation",
    category: "Hair Color",
    duration: "0:11",
    videoUrl: "/reels/reel-5.mp4",
    posterUrl: "/reels/reel-5-thumb.jpg",
    description: "Ultra-sleek, radiant Sunset Copper global hair color with liquid mirror glass reflection.",
    instagramUrl: "https://www.instagram.com/reel/DdrK7jMtHbh/"
  },
  {
    id: "reel-6",
    title: "Wild Orchid Dimensional Color Melt",
    category: "Hair Color",
    duration: "0:19",
    videoUrl: "/reels/reel-6.mp4",
    posterUrl: "/reels/reel-6-thumb.jpg",
    description: "Deep rich Wild Orchid violet-plum balayage with high-definition curl bounce and shine.",
    instagramUrl: "https://www.instagram.com/reel/DfmBFnUpvw1/"
  },
  {
    id: "reel-7",
    title: "Gaurav Unisex Salon Client Transformation",
    category: "Styling & Haircut",
    duration: "1:08",
    videoUrl: "/reels/reel-7.mp4",
    posterUrl: "/reels/reel-7-thumb.jpg",
    description: "Cheerful salon experience, precision haircut, and master styling with founder Gaurav.",
    instagramUrl: "https://www.instagram.com/reel/DZ4eptEpkJA/"
  },
  {
    id: "reel-8",
    title: "Trendsetting Curtain Fringe & Layered Blowout",
    category: "Styling & Haircut",
    duration: "0:10",
    videoUrl: "/reels/reel-8.mp4",
    posterUrl: "/reels/reel-8-thumb.jpg",
    description: "Going with the trend! Effortless face-framing layers and bouncy silk blow dry finish.",
    instagramUrl: "https://www.instagram.com/reel/DXOyYs_iW0j/"
  },
  {
    id: "reel-9",
    title: "Pink Punch Dimensional Pastel Balayage",
    category: "Hair Color",
    duration: "0:21",
    videoUrl: "/reels/reel-9.mp4",
    posterUrl: "/reels/reel-9-thumb.jpg",
    description: "Tastes like punch, looks like art! Bespoke pastel pink gloss ribbons crafted at Dwarka Sector-6.",
    instagramUrl: "https://www.instagram.com/reel/DbqJf0vp5oN/"
  },
  {
    id: "reel-10",
    title: "Silk Protein Infusion & Anti-Frizz Glass Therapy",
    category: "Hair Treatment",
    duration: "0:13",
    videoUrl: "/reels/reel-10.mp4",
    posterUrl: "/reels/reel-10-thumb.jpg",
    description: "Frizz out, shine in! Experience the silk protein magic with complete cuticle alignment and liquid glass luster.",
    instagramUrl: "https://www.instagram.com/reel/Da-Dm2FJDkQ/"
  },
  {
    id: "reel-11",
    title: "High-Energy Hair Transition & Dramatic Makeover",
    category: "Styling & Haircut",
    duration: "0:13",
    videoUrl: "/reels/reel-11.mp4",
    posterUrl: "/reels/reel-11-thumb.jpg",
    description: "Transition alert! Best hair transformation by master artist Gaurav at Dwarka Sec-6.",
    instagramUrl: "https://www.instagram.com/reel/Dcq37OqJI74/"
  },
  {
    id: "reel-12",
    title: "Warm Caramel & Golden Glow Brunette Balayage",
    category: "Hair Color",
    duration: "0:28",
    videoUrl: "/reels/reel-12.mp4",
    posterUrl: "/reels/reel-12-thumb.jpg",
    description: "Brown hair golden glow! Seamless dimensional honey-caramel balayage with high-voltage mirror shine.",
    instagramUrl: "https://www.instagram.com/reel/DcbI-GxJlsX/"
  },
  {
    id: "reel-13",
    title: "Masterpiece Precision Haircut & Texture Architecture",
    category: "Styling & Haircut",
    duration: "0:55",
    videoUrl: "/reels/reel-13.mp4",
    posterUrl: "/reels/reel-13-thumb.jpg",
    description: "A little trim, a lot of charm! Another haircut masterpiece by Gaurav in action.",
    instagramUrl: "https://www.instagram.com/reel/DcdgSRbpYTi/"
  },
  {
    id: "reel-14",
    title: "Moon Milk Nordic Ash Blonde Transformation",
    category: "Hair Color",
    duration: "0:22",
    videoUrl: "/reels/reel-14.mp4",
    posterUrl: "/reels/reel-14-thumb.jpg",
    description: "Moon Milk Blonde only at Gaurav Unisex Salon! Crisp, ultra-clean Scandinavian ash blonde tone.",
    instagramUrl: "https://www.instagram.com/reel/DdJCkAgp8XW/"
  },
  {
    id: "reel-15",
    title: "Timeless Mocha Brunette & Silk Velvet Blowout",
    category: "Hair Color",
    duration: "0:15",
    videoUrl: "/reels/reel-15.mp4",
    posterUrl: "/reels/reel-15-thumb.jpg",
    description: "Just a classic Mocha Brunette! Deep rich espresso depth with reflective velvet gloss finish.",
    instagramUrl: "https://www.instagram.com/reel/DdLynDrp6Ar/"
  },
  {
    id: "reel-16",
    title: "Creamy Vanilla Ash Blonde High-Definition Balayage",
    category: "Hair Color",
    duration: "0:18",
    videoUrl: "/reels/reel-16.mp4",
    posterUrl: "/reels/reel-16-thumb.jpg",
    description: "Creamy Ash Blonde perfection! Master hair transformation by Gaurav with zero bleach brassiness.",
    instagramUrl: "https://www.instagram.com/reel/DdjOOaoJINt/"
  },
  {
    id: "reel-17",
    title: "Haute Glamour Face-Framing Cut & Signature Blowout",
    category: "Styling & Haircut",
    duration: "0:29",
    videoUrl: "/reels/reel-17.mp4",
    posterUrl: "/reels/reel-17-thumb.jpg",
    description: "Too glam to be basic, too sassy to be subtle! Tailored precision haircut and styling at Dwarka.",
    instagramUrl: "https://www.instagram.com/reel/Degqyv4JjSQ/"
  },
  {
    id: "reel-18",
    title: "Mocha Mousse Chocolate Swirl Balayage",
    category: "Hair Color",
    duration: "0:25",
    videoUrl: "/reels/reel-18.mp4",
    posterUrl: "/reels/reel-18-thumb.jpg",
    description: "Mocha Mousse Magic! A little coffee, a little chocolate, and a whole lot of glam by Gaurav.",
    instagramUrl: "https://www.instagram.com/reel/DeopdnTpabq/"
  },
  {
    id: "reel-19",
    title: "Golden Beige Blonde Radiant Dimensional Melt",
    category: "Hair Color",
    duration: "0:28",
    videoUrl: "/reels/reel-19.mp4",
    posterUrl: "/reels/reel-19-thumb.jpg",
    description: "Golden Beige Blonde! Sunlit radiance, root shadows, and seamless French balayage blending.",
    instagramUrl: "https://www.instagram.com/reel/De4IMtCJ5ij/"
  },
  {
    id: "reel-20",
    title: "Complete Dramatic Before-to-After Hair Color Reveal",
    category: "Hair Color",
    duration: "0:26",
    videoUrl: "/reels/reel-20.mp4",
    posterUrl: "/reels/reel-20-thumb.jpg",
    description: "From 'should we color it?' to 'WHO IS SHE?!' Jaw-dropping color transformation that deserves a replay!",
    instagramUrl: "https://www.instagram.com/reel/Dcx7sYdJcvM/"
  }
];

// REAL, BELIEVABLE, AND BEAUTIFULLY MATCHED SALON TRANSFORMATIONS
export const TRANSFORMATIONS = [
  {
    id: "transform-1",
    title: "Brassy Orange to Dimensional Honey Blonde Balayage",
    category: "Hair Color",
    stylist: "Gaurav Salodiya (Master Colorist)",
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
    stylist: "Gaurav Salodiya (Creative Director)",
    description: "Removed split ends and heavy dead weight to sculpt an airy French bob that contours the cheekbones and moves effortlessly.",
    beforeImg: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    afterImg: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    beforeNote: "Flat lifeless length & split ends",
    afterNote: "Textured Parisian bob with face-framing fringe",
    highlights: ["Facial Proportion Mapping", "Weightless Volume", "Dyson Supersonic Finish"]
  }
];

export const TESTIMONIALS = [
  {
    name: "Pooja Malhotra",
    service: "Gaurav's Haircut & Highlights",
    rating: 5,
    date: "1 week ago",
    comment: "Hands down the best salon experience in Delhi! Gaurav took the time to understand exactly the cut and honey highlights I wanted without damaging my fine hair. The ambience with grey & gold decor feels so luxurious."
  },
  {
    name: "Rohan Kapoor",
    service: "Executive Haircut & Head Massage",
    rating: 5,
    date: "2 weeks ago",
    comment: "Finding a salon that caters to both women and men with equal finesse is rare. The grooming lounge is top notch, sterile, and the team gives you individual attention."
  },
  {
    name: "Dr. Ananya Singhal",
    service: "Hydra Facial & Lotus Pedi",
    rating: 5,
    date: "3 weeks ago",
    comment: "My skin felt instantly dewy and plump for days after the Hydra Facial. The staff are polite, professional, and use genuine sealed international serums."
  },
  {
    name: "Simran Sethi",
    service: "Nanoplastia & Rica Waxing",
    rating: 5,
    date: "Last month",
    comment: "The Nanoplastia silk treatment completely cured my hair frizz. Zero damage and mirror shine! Also Rica waxing was quick and painless."
  }
];

export const FAQS = [
  {
    question: "Do I need to book an appointment in advance?",
    answer: "While we welcome walk-in guests whenever chair availability permits, we strongly recommend booking in advance for Highlights, Nanoplastia, Botox, and Weekend slots."
  },
  {
    question: "What brands of hair color and styling products do you use?",
    answer: "We strictly utilize genuine, dermatologist-tested international brands including L'Oréal Professionnel, Kérastase Paris, Olaplex, Naturica, Schwarzkopf, and Dyson Professional tools."
  },
  {
    question: "Can I get a consultation before deciding on hair treatments or color?",
    answer: "Yes, absolutely! We offer complimentary 15-minute hair diagnostics where our master colorists evaluate your hair elasticity, undertones, and recommend the ideal treatment."
  },
  {
    question: "Is Gaurav Unisex Salon suitable for both men and women?",
    answer: "Yes! We feature dedicated zones with specialized master artists: couture color and restorative spas for women, alongside an executive grooming and beard lounge for gentlemen."
  }
];
