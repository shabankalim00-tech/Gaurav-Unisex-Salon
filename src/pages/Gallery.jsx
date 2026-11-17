import React, { useState } from 'react';
import { 
  Sparkles, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  X, 
  MessageCircle, 
  Film,
  CheckCircle2
} from 'lucide-react';
import { 
  SALON_REELS, 
  SALON_INFO 
} from '../data/salonData';
import BookingModal from '../components/BookingModal';

export default function Gallery() {
  const [reelFilter, setReelFilter] = useState('all');
  const [activeModalReel, setActiveModalReel] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingService, setBookingService] = useState(null);

  // States for individual reel cards
  const [playingReelId, setPlayingReelId] = useState(null);
  const [isMuted, setIsMuted] = useState(true);

  const reelCategories = ['all', 'Hair Color', 'Styling & Haircut', 'Hair Treatment', 'Consultation & Cut', 'Styling & Blow Dry'];

  const filteredReels = reelFilter === 'all'
    ? SALON_REELS
    : SALON_REELS.filter(r => r.category.toLowerCase().includes(reelFilter.toLowerCase()));

  const handleWhatsAppInquiry = (reelTitle) => {
    const text = encodeURIComponent(
      `Hi Gaurav Unisex Salon, I loved the *${reelTitle}* transformation in your portfolio! I would like to book a similar appointment. Please share available slots.`
    );
    window.open(`https://wa.me/${SALON_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  const handleTogglePlay = (reelId) => {
    if (playingReelId === reelId) {
      setPlayingReelId(null);
    } else {
      setPlayingReelId(reelId);
    }
  };

  return (
    <div className="bg-[#FAF9F6] text-[#333338] space-y-12 sm:space-y-16 pb-24">
      
      {/* 1. High-Impact Photographic Header Banner */}
      <section className="relative py-24 sm:py-32 text-center overflow-hidden flex items-center justify-center border-b border-[#E2DFD8]">
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=85" 
          alt="Luxury Salon Portfolio Transformations" 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-black/45 backdrop-brightness-[0.9] bg-gradient-to-b from-black/60 via-black/35 to-black/70" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-white">
          <div className="inline-flex items-center gap-2 text-xs text-[#F1CD63] font-semibold uppercase tracking-[0.25em] drop-shadow-md">
            <Film className="w-3.5 h-3.5" />
            <span>Official Client Video Reels &amp; Lookbook</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif text-white font-light tracking-wide drop-shadow-xl">
            Couture Portfolio
          </h1>
          <p className="text-xs sm:text-base text-white/95 max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-md">
            Watch authentic in-salon video transformations, dimensional color reveals, and architectural haircut sessions crafted by master artist Gaurav.
          </p>
        </div>
      </section>

      {/* 2. Portfolio Authenticity Badge & Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-[#E2DFD8] shadow-sm">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#1E1E22]">
            <CheckCircle2 className="w-4 h-4 text-[#B89248]" />
            <span>100% Genuine In-Salon Video Reels by Gaurav Unisex Salon ({SALON_REELS.length})</span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-end">
            {reelCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setReelFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-300 ${
                  reelFilter === cat
                    ? 'bg-[#B89248] text-white shadow-sm font-semibold'
                    : 'bg-[#FAF9F6] text-[#55555C] hover:text-[#1E1E22] border border-[#DDD9D0]'
                }`}
              >
                {cat === 'all' ? 'All Video Reels' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Reels Grid (Vertical 9:16 Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredReels.map((reel) => {
            const isPlaying = playingReelId === reel.id;

            return (
              <div 
                key={reel.id}
                className="bg-white rounded-2xl border border-[#E2DFD8] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#B89248]/60 transition-all duration-300 flex flex-col group"
              >
                {/* 9:16 Video Player Card */}
                <div className="relative aspect-[9/16] bg-black overflow-hidden flex items-center justify-center">
                  
                  {/* HTML5 Video element */}
                  <video
                    src={reel.videoUrl}
                    poster={reel.posterUrl}
                    playsInline
                    loop
                    muted={isMuted}
                    autoPlay={isPlaying}
                    ref={(el) => {
                      if (el) {
                        if (isPlaying) {
                          el.play().catch(() => {});
                        } else {
                          el.pause();
                        }
                      }
                    }}
                    className="w-full h-full object-cover"
                  />

                  {/* Gradient Overlay for Readable Text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between text-white z-10">
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] tracking-wider uppercase font-semibold text-[#F1CD63] border border-white/10">
                      {reel.category}
                    </span>
                    
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsMuted(!isMuted);
                        }}
                        className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:text-[#F1CD63] transition"
                        title={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      </button>
                      <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono text-white/80">
                        {reel.duration}
                      </span>
                    </div>
                  </div>

                  {/* Center Play/Pause Trigger */}
                  <button
                    onClick={() => handleTogglePlay(reel.id)}
                    className={`absolute z-10 w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border border-[#F1CD63] text-[#F1CD63] flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#B89248] hover:text-white ${
                      isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100 scale-100'
                    }`}
                    aria-label={isPlaying ? "Pause Video" : "Play Video"}
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 fill-current" />
                    ) : (
                      <Play className="w-6 h-6 ml-0.5 fill-current" />
                    )}
                  </button>

                  {/* Bottom Metadata Inside Video */}
                  <div className="absolute bottom-3 inset-x-3 text-left text-white z-10 space-y-1">
                    <div className="flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase font-semibold text-[#F1CD63]">
                      <Sparkles className="w-3 h-3" />
                      <span>Gaurav Unisex Salon</span>
                    </div>
                    <h3 className="font-serif text-sm font-semibold text-white tracking-wide leading-snug line-clamp-2">
                      {reel.title}
                    </h3>
                  </div>

                </div>

                {/* Card Bottom Actions */}
                <div className="p-4 space-y-3 bg-white text-left flex-1 flex flex-col justify-between">
                  <p className="text-[11.5px] text-[#55555C] leading-relaxed line-clamp-2">
                    {reel.description}
                  </p>

                  <div className="pt-2 border-t border-[#EBE8E1] flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleWhatsAppInquiry(reel.title)}
                      className="flex-1 py-2 px-3 rounded-full bg-[#FAF9F6] border border-[#B89248]/50 hover:bg-[#B89248] hover:text-white text-[#B89248] text-[11px] font-semibold tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Book Look</span>
                    </button>

                    <button
                      onClick={() => setActiveModalReel(reel)}
                      className="p-2 rounded-full bg-[#FAF9F6] hover:bg-[#1E1E22] hover:text-white text-[#737373] transition-colors"
                      title="Watch in full player"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Global Booking Callout */}
      <section className="max-w-4xl mx-auto px-6 text-center pt-8">
        <div className="bg-[#B89248] text-white rounded-2xl p-8 sm:p-12 space-y-4 shadow-xl">
          <span className="text-xs tracking-[0.25em] uppercase font-semibold text-[#F1CD63]">
            ✦ Artisanal Transformations ✦
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-wide">
            Ready for your signature transformation?
          </h2>
          <p className="text-xs sm:text-sm text-white/90 max-w-xl mx-auto leading-relaxed">
            Consult directly with Founder &amp; Master Stylist Gaurav to curate a bespoke cut, dimensional color melt, or restorative hair therapy tailored to you.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-white hover:bg-[#1E1E22] text-[#B89248] hover:text-white font-semibold text-xs tracking-widest uppercase px-9 py-4 rounded-full transition-all duration-300 shadow-lg"
            >
              Reserve An Appointment
            </button>
          </div>
        </div>
      </section>

      {/* Expanded Video Reel Modal */}
      {activeModalReel && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveModalReel(null)}
        >
          <div 
            className="relative w-full max-w-md sm:max-w-lg bg-[#1E1E22] rounded-2xl overflow-hidden shadow-2xl border border-white/20 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModalReel(null)}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 text-white hover:text-[#F1CD63] border border-white/20 flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Player in Modal */}
            <div className="relative aspect-[9/16] max-h-[75vh] w-full bg-black mx-auto">
              <video
                src={activeModalReel.videoUrl}
                poster={activeModalReel.posterUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            {/* Modal Bottom Info & WhatsApp CTA */}
            <div className="p-5 space-y-3 bg-[#1E1E22] text-left border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#F1CD63]">
                  {activeModalReel.category}
                </span>
                <span className="text-xs text-white/60 font-mono">
                  Duration: {activeModalReel.duration}
                </span>
              </div>
              
              <h3 className="font-serif text-lg text-white font-medium">
                {activeModalReel.title}
              </h3>
              
              <p className="text-xs text-white/80 leading-relaxed font-sans">
                {activeModalReel.description}
              </p>

              <button
                onClick={() => {
                  handleWhatsAppInquiry(activeModalReel.title);
                  setActiveModalReel(null);
                }}
                className="w-full py-3 rounded-full bg-[#B89248] hover:bg-[#F1CD63] hover:text-[#1E1E22] text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md mt-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book This Look On WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pop-up Booking Modal */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        preselectedService={bookingService} 
      />

    </div>
  );
}
