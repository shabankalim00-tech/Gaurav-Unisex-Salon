import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  MessageCircle, 
  AlertCircle,
  FileText,
  LayoutGrid,
  Check,
  ChevronRight,
  Phone,
  ArrowRight
} from 'lucide-react';
import { 
  SERVICES, 
  SERVICE_CATEGORIES, 
  LADIES_MENU_CARDS, 
  MENS_MENU_CARDS,
  SALON_INFO, 
  FAQS 
} from '../data/salonData';
import ServiceCard from '../components/ServiceCard';
import BookingModal from '../components/BookingModal';

export default function Services() {
  const [gender, setGender] = useState('ladies'); // 'ladies' | 'mens'
  const [viewMode, setViewMode] = useState('menuCards'); // 'menuCards' | 'cards'
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalService, setModalService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookClick = (service) => {
    setModalService(service);
    setIsModalOpen(true);
  };

  const handleItemWhatsApp = (itemName, price) => {
    const menuLabel = gender === 'ladies' ? "Ladies Menu" : "Gentlemen's Menu";
    const text = encodeURIComponent(
      `Hi Gaurav Unisex Salon, I would like to book an appointment for *${itemName}* (₹${price}) from the *${menuLabel}*. Please let me know available slots.`
    );
    window.open(`https://wa.me/${SALON_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  // Active dataset depending on selected gender
  const currentMenuCards = gender === 'ladies' ? LADIES_MENU_CARDS : MENS_MENU_CARDS;
  const alternateMenuCards = gender === 'ladies' ? MENS_MENU_CARDS : LADIES_MENU_CARDS;

  // Filter helper for Rate Card Arch-cards based on search query
  const filterCards = (cards) => cards.map(card => {
    if (!searchQuery.trim()) return card;
    const filteredGroups = card.groups.map(group => {
      const filteredItems = group.items.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        group.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...group, items: filteredItems };
    }).filter(group => group.items.length > 0);

    return { ...card, groups: filteredGroups };
  }).filter(card => card.groups.length > 0);

  const filteredMenuCards = filterCards(currentMenuCards);
  const alternateMatches = filterCards(alternateMenuCards);
  const alternateMatchesCount = alternateMatches.reduce(
    (acc, c) => acc + c.groups.reduce((gAcc, g) => gAcc + g.items.length, 0), 0
  );

  // Filter featured cards for viewMode === 'cards'
  const filteredFeaturedServices = SERVICES.filter(service => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (service.features && service.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  const totalServicesInActive = currentMenuCards.reduce(
    (acc, c) => acc + c.groups.reduce((gAcc, g) => gAcc + g.items.length, 0), 0
  );

  return (
    <div className="bg-[#FAF9F6] text-[#333338] space-y-16 pb-24">
      
      {/* 1. High-Impact Photographic Header Banner (Adapts to Active Gender) */}
      <section className="relative py-24 sm:py-32 text-center overflow-hidden flex items-center justify-center border-b border-[#E2DFD8]">
        {/* Full-width Rich Background Image - Clearly Visible */}
        <img 
          key={gender}
          src={
            gender === 'ladies'
              ? "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=85"
              : "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1920&q=85"
          }
          alt={gender === 'ladies' ? "Luxury Ladies Salon Services" : "Distinguished Gentlemen's Grooming"} 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-opacity duration-700"
        />
        {/* Balanced Cinematic Tint: Photo is sharp and visible, text pops cleanly */}
        <div className="absolute inset-0 bg-black/40 backdrop-brightness-[0.9] bg-gradient-to-b from-black/55 via-black/30 to-black/65" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10 text-white">
          
          {/* Subheading / Category Tag */}
          <div className="inline-flex items-center gap-2 text-xs text-[#F1CD63] font-semibold uppercase tracking-[0.25em] drop-shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {gender === 'ladies' 
                ? "Ladies Exclusive Salon Menu (9 Rate Cards)" 
                : "Gentlemen's Exclusive Grooming Tariff (7 Rate Cards)"}
            </span>
          </div>

          {/* Luxury Headline */}
          <h1 className="text-4xl sm:text-6xl font-serif text-white font-light tracking-wide drop-shadow-xl">
            {gender === 'ladies' ? "Ladies Services & Tariff" : "Gentlemen's Services & Tariff"}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-base text-white/95 max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-md">
            {gender === 'ladies'
              ? "Official rate cards featuring bespoke haircuts, dimensional color, nanoplastia, hydra facials, Rica waxing, and luxury manicure-pedicure rituals."
              : "Official rate cards featuring precision haircuts, clean shaves, beard maintain, head & body massage, Casmara cleanups, D-Tan, and executive spa rituals."}
          </p>

          {/* Elevated Gender Switcher Tabs in Hero */}
          <div className="pt-3 flex items-center justify-center">
            <div className="inline-flex p-1.5 bg-black/55 backdrop-blur-md rounded-full border border-white/20 shadow-2xl">
              <button
                onClick={() => setGender('ladies')}
                className={`flex items-center gap-2 px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                  gender === 'ladies'
                    ? 'bg-[#B89248] text-white shadow-lg scale-105'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <span>👩 Ladies Menu (9 Cards)</span>
              </button>
              <button
                onClick={() => setGender('mens')}
                className={`flex items-center gap-2 px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                  gender === 'mens'
                    ? 'bg-[#B89248] text-white shadow-lg scale-105'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <span>👨 Gentlemen's Menu (7 Cards)</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Controls Bar: View Mode Switcher + Quick Gender Switcher + Live Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-white p-3 sm:p-4 rounded-xl border border-[#E2DFD8] shadow-sm">
          
          {/* Left: Gender Selection Pills */}
          <div className="flex items-center gap-2 w-full lg:w-auto">
            <span className="text-[11px] font-semibold tracking-wider uppercase text-[#737373] hidden sm:inline mr-1">
              Department:
            </span>
            <div className="flex items-center gap-1.5 bg-[#FAF9F6] p-1.5 rounded-lg border border-[#E2DFD8] w-full sm:w-auto">
              <button
                onClick={() => setGender('ladies')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold tracking-wider uppercase transition-all ${
                  gender === 'ladies'
                    ? 'bg-[#B89248] text-white shadow-xs'
                    : 'text-[#55555C] hover:text-[#1E1E22]'
                }`}
              >
                <span>👩 Ladies (9 Cards)</span>
              </button>
              <button
                onClick={() => setGender('mens')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold tracking-wider uppercase transition-all ${
                  gender === 'mens'
                    ? 'bg-[#B89248] text-white shadow-xs'
                    : 'text-[#55555C] hover:text-[#1E1E22]'
                }`}
              >
                <span>👨 Gentlemen's (7 Cards)</span>
              </button>
            </div>
          </div>

          {/* Center: View Mode Toggle */}
          <div className="flex items-center gap-1.5 bg-[#FAF9F6] p-1.5 rounded-lg border border-[#E2DFD8] w-full lg:w-auto">
            <button
              onClick={() => setViewMode('menuCards')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs font-semibold tracking-wider uppercase transition-all ${
                viewMode === 'menuCards'
                  ? 'bg-[#1E1E22] text-white shadow-xs'
                  : 'text-[#55555C] hover:text-[#1E1E22]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Rate Cards (Arch Design)</span>
            </button>

            <button
              onClick={() => setViewMode('cards')}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs font-semibold tracking-wider uppercase transition-all ${
                viewMode === 'cards'
                  ? 'bg-[#1E1E22] text-white shadow-xs'
                  : 'text-[#55555C] hover:text-[#1E1E22]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Signature Rituals</span>
            </button>
          </div>

          {/* Right: Live Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#B89248]" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                gender === 'ladies'
                  ? "Search ladies treatments (e.g. Haircut, Nanoplastia, Rica, Hydra)..."
                  : "Search men's grooming (e.g. Hair Cut, Shave, Casmara, Massage)..."
              }
              className="w-full bg-[#FAF9F6] border border-[#DDD9D0] rounded-lg pl-10 pr-4 py-2.5 text-xs text-[#1E1E22] placeholder-[#888890] focus:outline-none focus:border-[#B89248] font-sans"
            />
          </div>

        </div>

        {/* Quick Help Note */}
        <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-[#737373] px-2">
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-[#B89248]" />
            <span>
              Prices are genuine client salon rates. Chemical treatments &amp; styling vary according to hair length.
            </span>
          </span>
          <span className="font-medium text-[#1E1E22]">
            {gender === 'ladies' ? 'Ladies Tariff' : "Gentlemen's Tariff"}: {currentMenuCards.length} Cards · {totalServicesInActive}+ Services Listed
          </span>
        </div>

      </section>

      {/* ==========================================================
          VIEW MODE 1: OFFICIAL RATE CARD ARCH-DESIGN
          (Directly matches the arch-shaped menu cards from client!)
      ========================================================== */}
      {viewMode === 'menuCards' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMenuCards.map((card) => (
              <div 
                key={card.id}
                className="bg-white rounded-t-[90px] rounded-b-2xl border border-[#E2DFD8] shadow-sm hover:shadow-xl hover:border-[#B89248]/60 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Subtle Arch Outline Border Accent */}
                <div className="absolute top-2 inset-x-4 h-24 rounded-t-[80px] border-t-2 border-dashed border-[#F1CD63]/30 pointer-events-none" />

                <div>
                  {/* Card Header: Official Gold Logo Monogram */}
                  <div className="flex flex-col items-center text-center pt-2 pb-5 border-b border-[#EBE8E1]">
                    <div className="w-14 h-14 rounded-full border-2 border-[#F1CD63] overflow-hidden bg-[#737373] shadow-md mb-2 flex items-center justify-center p-0.5">
                      <img 
                        src="/logo.png" 
                        alt="Gaurav Logo" 
                        className="w-full h-full object-cover scale-105"
                      />
                    </div>
                    <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#B89248] font-sans">
                      GAURAV UNISEX SALON
                    </span>
                    <h3 className="font-serif text-base text-[#1E1E22] font-semibold tracking-wide mt-1">
                      {card.cardTitle}
                    </h3>
                  </div>

                  {/* Groups inside this Card */}
                  <div className="py-4 space-y-6">
                    {card.groups.map((group, gIdx) => (
                      <div key={gIdx} className="space-y-3">
                        {/* Group Title in Gold Serif */}
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif text-sm tracking-[0.16em] uppercase text-[#B89248] font-bold">
                            {group.title}
                          </h4>
                          <span className="flex-1 h-px bg-[#EBE8E1]" />
                        </div>

                        {/* Service Item Rows with Dotted Leader */}
                        <ul className="space-y-2 text-xs">
                          {group.items.map((item, iIdx) => (
                            <li 
                              key={iIdx}
                              onClick={() => handleItemWhatsApp(item.name, item.price)}
                              className="group/item flex items-baseline justify-between gap-2 py-1 px-1 rounded-sm hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                              title={`Click to book ${item.name} via WhatsApp`}
                            >
                              {/* Item Name */}
                              <span className="text-[#333338] group-hover/item:text-[#B89248] transition-colors font-medium flex items-center gap-1.5">
                                {item.isFeatured && (
                                  <Sparkles className="w-3 h-3 text-[#B89248] shrink-0" />
                                )}
                                <span>{item.name}</span>
                              </span>

                              {/* Dotted Leader */}
                              <span className="flex-1 border-b border-dotted border-[#DDD9D0] mx-1" />

                              {/* Price */}
                              <span className="font-serif font-bold text-[#1E1E22] shrink-0 text-sm group-hover/item:text-[#B89248] transition-colors">
                                ₹{item.price}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Quick WhatsApp Callout */}
                <div className="pt-4 border-t border-[#EBE8E1] flex items-center justify-between text-[11px] text-[#737373]">
                  <span>Click any service to book</span>
                  <button
                    onClick={() => handleItemWhatsApp(card.cardTitle, 'Tariff')}
                    className="inline-flex items-center gap-1 text-[#B89248] hover:text-[#1E1E22] font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Inquire</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Empty search results state with smart cross-tab switcher */}
          {filteredMenuCards.length === 0 && (
            <div className="py-20 text-center text-[#737373] space-y-4">
              <p className="text-sm">
                No services found matching "<span className="text-[#1E1E22] font-semibold">{searchQuery}</span>" in {gender === 'ladies' ? "Ladies Menu" : "Gentlemen's Menu"}.
              </p>
              
              {alternateMatchesCount > 0 ? (
                <div className="pt-2">
                  <button 
                    onClick={() => setGender(gender === 'ladies' ? 'mens' : 'ladies')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B89248] text-white text-xs font-semibold uppercase tracking-wider shadow-md hover:bg-[#1E1E22] transition-colors"
                  >
                    <span>Found {alternateMatchesCount} matching in {gender === 'ladies' ? "Gentlemen's Menu" : "Ladies Menu"} → Switch Menu</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-xs text-[#B89248] font-semibold underline"
                >
                  Clear Search
                </button>
              )}
            </div>
          )}

        </section>
      )}

      {/* ==========================================================
          VIEW MODE 2: FEATURED PACKAGES & VISUAL SERVICE CARDS
      ========================================================== */}
      {viewMode === 'cards' && (
        <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 space-y-8">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#B89248] text-white shadow-sm'
                    : 'bg-white text-[#55555C] hover:text-[#1E1E22] border border-[#DDD9D0]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFeaturedServices.length > 0 ? (
              filteredFeaturedServices.map((service) => (
                <ServiceCard 
                  key={service.id} 
                  service={service} 
                  onBookClick={handleBookClick} 
                />
              ))
            ) : (
              <div className="col-span-full py-16 text-center text-[#737373]">
                <p className="text-sm">No treatments found matching "{searchQuery}".</p>
                <button 
                  onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                  className="mt-3 text-xs text-[#B89248] font-semibold underline"
                >
                  Reset Search Filters
                </button>
              </div>
            )}
          </div>

        </section>
      )}

      {/* 3. Personalized Hair & Skin Diagnostic Banner */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="bg-[#B89248] text-white rounded-sm p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-serif text-2xl font-light tracking-wide text-white">
              Need personalized advice for your hair or skin?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-sans">
              Send our master stylist or aesthetician photos on WhatsApp for a complimentary diagnostic, texture recommendation, and personalized quote.
            </p>
          </div>
          <a
            href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Gaurav%20Unisex%20Salon,%20I'd%20like%20a%20consultation%20regarding%20services.`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 rounded-full bg-white text-[#B89248] hover:bg-[#1E1E22] hover:text-white transition-all text-xs font-semibold uppercase tracking-widest shrink-0 flex items-center gap-2 shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* 4. Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-6 sm:px-10">
        <div className="text-center space-y-3 mb-10">
          <h2 className="font-serif text-3xl text-[#1E1E22] font-normal tracking-wide">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-[#737373]">Everything you need to know about our services, pricing, and appointments.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="bg-white border border-[#E2DFD8] p-6 rounded-sm shadow-sm text-left space-y-2">
              <h4 className="font-serif text-base text-[#1E1E22] font-semibold">{faq.question}</h4>
              <p className="text-xs text-[#55555C] leading-relaxed font-sans">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pop-up Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        preselectedService={modalService} 
      />

    </div>
  );
}
