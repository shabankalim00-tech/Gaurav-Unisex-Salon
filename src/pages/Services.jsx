import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  HelpCircle, 
  MessageCircle, 
  AlertCircle 
} from 'lucide-react';
import { SERVICES, SERVICE_CATEGORIES, SALON_INFO, FAQS } from '../data/salonData';
import ServiceCard from '../components/ServiceCard';
import BookingModal from '../components/BookingModal';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalService, setModalService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookClick = (service) => {
    setModalService(service);
    setIsModalOpen(true);
  };

  const filteredServices = SERVICES.filter(service => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (service.features && service.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#FAF9F6] text-[#333338] space-y-20 pb-24">
      
      {/* 1. High-Impact Photographic Header Banner (Clear & Rich) */}
      <section className="relative py-28 sm:py-36 text-center overflow-hidden flex items-center justify-center border-b border-[#E2DFD8]">
        {/* Full-width Rich Background Image - Clearly Visible */}
        <img 
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1920&q=85" 
          alt="Luxury Salon Hair Artistry" 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        {/* Balanced Cinematic Tint: Photo is sharp and visible, text pops cleanly */}
        <div className="absolute inset-0 bg-black/40 backdrop-brightness-[0.9] bg-gradient-to-b from-black/55 via-black/30 to-black/65" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-white">
          <div className="inline-flex items-center gap-2 text-xs text-[#F1CD63] font-semibold uppercase tracking-[0.25em] drop-shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Service Menu &amp; Pricing</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif text-white font-light tracking-wide drop-shadow-xl">
            Couture Hair &amp; Aesthetics
          </h1>
          <p className="text-xs sm:text-base text-white/95 max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-md">
            Explore our curated salon menu formulated with authentic international products and delivered by accredited master colorists and aesthetic specialists.
          </p>
        </div>
      </section>

      {/* 2. Filter & Search Controls */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 space-y-7">
        
        {/* Search Bar & Quick Note */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-[#B89248]" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search treatments (e.g. Balayage, Fade, Botox, Glow)..."
              className="w-full bg-white border border-[#DDD9D0] rounded-full pl-11 pr-5 py-3 text-xs text-[#1E1E22] placeholder-[#888890] focus:outline-none focus:border-[#B89248] shadow-sm font-sans"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-[#737373] font-sans">
            <AlertCircle className="w-4 h-4 text-[#B89248] shrink-0" />
            <span>Exact quote provided after personalized hair diagnostic</span>
          </div>
        </div>

        {/* Category Pills */}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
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

      {/* 3. Bespoke Consultation Callout */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="bg-[#B89248] text-white rounded-sm p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-serif text-2xl font-light tracking-wide text-white">
              Unsure which ritual suits your hair or skin?
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-sans">
              Send our senior master colorist photos of your current hair on WhatsApp for a complimentary diagnostic and preliminary estimate.
            </p>
          </div>
          <a
            href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Gaurav%20Unisex%20Salon,%20I'd%20like%20a%20hair/skin%20consultation.`}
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
          <p className="text-xs text-[#737373]">Everything you need to know before visiting our salon.</p>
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
