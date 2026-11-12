import React, { useState } from 'react';
import { Sparkles, Instagram } from 'lucide-react';
import { TRANSFORMATIONS } from '../data/salonData';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import BookingModal from '../components/BookingModal';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['all', 'Hair Color', 'Hair Treatment', "Men's Grooming", 'Couture Styling'];

  const filteredItems = filter === 'all' 
    ? TRANSFORMATIONS 
    : TRANSFORMATIONS.filter(t => t.category === filter);

  return (
    <div className="bg-[#FAF9F6] text-[#333338] space-y-16 pb-24">
      
      {/* 1. High-Impact Photographic Header Banner (Clear & Rich) */}
      <section className="relative py-28 sm:py-36 text-center overflow-hidden flex items-center justify-center border-b border-[#E2DFD8]">
        {/* Full-width Rich Background Image - Clearly Visible */}
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=85" 
          alt="Luxury Salon Transformations" 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        {/* Balanced Cinematic Tint: Photo is sharp and visible, text pops cleanly */}
        <div className="absolute inset-0 bg-black/40 backdrop-brightness-[0.9] bg-gradient-to-b from-black/55 via-black/30 to-black/65" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-white">
          <div className="inline-flex items-center gap-2 text-xs text-[#F1CD63] font-semibold uppercase tracking-[0.25em] drop-shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Transformations Lookbook</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif text-white font-light tracking-wide drop-shadow-xl">
            Couture Transformations
          </h1>
          <p className="text-xs sm:text-base text-white/95 max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-md">
            Real clients, authentic hair architecture. Toggle between Side-by-Side and Drag Slider views to examine the dimensional nuance, fiber restoration, and precision fade lines.
          </p>
        </div>
      </section>

      {/* 2. Filter Pills */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-center gap-2.5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-300 ${
                filter === cat
                  ? 'bg-[#B89248] text-white shadow-sm font-semibold'
                  : 'bg-white text-[#55555C] hover:text-[#1E1E22] border border-[#DDD9D0]'
              }`}
            >
              {cat === 'all' ? 'All Transformations' : cat}
            </button>
          ))}
        </div>

        {/* Before / After Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 pt-10">
          {filteredItems.map((item) => (
            <BeforeAfterSlider
              key={item.id}
              beforeImg={item.beforeImg}
              afterImg={item.afterImg}
              title={item.title}
              category={item.category}
              stylist={item.stylist}
              description={item.description}
              beforeNote={item.beforeNote}
              afterNote={item.afterNote}
              highlights={item.highlights}
            />
          ))}
        </div>

        {/* Booking CTA Callout */}
        <div className="mt-16 text-center">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#B89248] hover:bg-[#1E1E22] text-white font-semibold text-xs tracking-widest uppercase px-9 py-4 rounded-full transition-all duration-300 shadow-md"
          >
            Reserve Your Bespoke Transformation
          </button>
        </div>
      </section>

      {/* Pop-up Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </div>
  );
}
