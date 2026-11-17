import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  MessageCircle, 
  Phone, 
  Scissors, 
  Sparkles, 
  Wind, 
  Droplet, 
  Hand, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle2,
  Play,
  Film
} from 'lucide-react';
import { SALON_INFO, SALON_REELS } from '../data/salonData';
import BookingModal from '../components/BookingModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  // Calendar State for Section 6
  const [selectedDay, setSelectedDay] = useState(15);
  const [selectedTime, setSelectedTime] = useState('11:30 AM');
  const [currentMonth, setCurrentMonth] = useState('November 2026');

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const timeSlots = ['10:30 AM', '12:00 PM', '02:30 PM', '04:30 PM', '06:30 PM'];

  // 6 Iconic Services: Top 3 for Women, Bottom 3 for Men (matching official rate cards)
  const editorialServices = [
    // --- TOP 3: WOMEN (Exact names & rates from Ladies Rate Cards) ---
    {
      id: 'gaurav-haircut',
      gender: 'women',
      tag: "Women",
      title: "GAURAV'S HAIRCUT",
      subtitle: 'Architectural face-framing cut, wash & signature blow dry finish',
      icon: Scissors,
      price: '₹600'
    },
    {
      id: 'highlights-full-global',
      gender: 'women',
      tag: "Women",
      title: 'HIGHLIGHTS (FULL GLOBAL)',
      subtitle: 'Full-head dimensional foil highlights, root melt & gloss toner',
      icon: Sparkles,
      price: '₹5,500'
    },
    {
      id: 'nanoplastia',
      gender: 'women',
      tag: "Women",
      title: 'NANOPLASTIA',
      subtitle: 'Organic amino-acid deep fiber restructuring & mirror gloss',
      icon: ShieldCheck,
      price: '₹10,000'
    },
    // --- BOTTOM 3: MEN (Exact names & rates from Men's Rate Cards) ---
    {
      id: 'mens-adv-haircut',
      gender: 'men',
      tag: "Men",
      title: 'ADV. HAIR CUT',
      subtitle: 'Precision scissor fade, razor beard sculpting & hot towel finish',
      icon: Scissors,
      price: '₹500'
    },
    {
      id: 'mens-beard-maintain',
      gender: 'men',
      tag: "Men",
      title: 'BEARD MAINTAIN',
      subtitle: 'Beard sculpting, razor cheek line-up, trim & hydration',
      icon: Sparkles,
      price: '₹150'
    },
    {
      id: 'mens-body-massage-60',
      gender: 'men',
      tag: "Men",
      title: 'FULL BODY MASSAGE (60 MIN)',
      subtitle: 'Holistic deep-tissue destress therapy with warm olive & almond oils',
      icon: Wind,
      price: '₹2,000'
    }
  ];

  // 6 Real Client Video Transformations for Portfolio Gallery
  const portfolioItems = [
    {
      id: 'reel-1',
      title: "Gaurav's Signature Haircut",
      category: 'Styling & Haircut',
      image: '/reels/reel-1-thumb.jpg'
    },
    {
      id: 'reel-5',
      title: 'Sunset Copper Mirror Gloss',
      category: 'Hair Color',
      image: '/reels/reel-5-thumb.jpg'
    },
    {
      id: 'reel-3',
      title: 'Curtain Layers & Blowout',
      category: 'Styling & Blow Dry',
      image: '/reels/reel-3-thumb.jpg'
    },
    {
      id: 'reel-4',
      title: 'Honey Balayage & Silk Waves',
      category: 'Hair Color',
      image: '/reels/reel-4-thumb.jpg'
    },
    {
      id: 'reel-6',
      title: 'Wild Orchid Color Melt',
      category: 'Hair Color',
      image: '/reels/reel-6-thumb.jpg'
    },
    {
      id: 'reel-7',
      title: 'Gaurav Unisex Salon Makeover',
      category: 'Styling & Cut',
      image: '/reels/reel-7-thumb.jpg'
    }
  ];

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCalendarWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Gaurav Unisex Salon, I would like to reserve an appointment on ${selectedDay} ${currentMonth} at ${selectedTime}. Please confirm availability.`
    );
    window.open(`https://wa.me/${SALON_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#FAF9F6] text-[#333338] selection:bg-[#B89248] selection:text-white">
      
      {/* ========================================================
          SECTION 1: HERO (Full-Width Edge-to-Edge Unisex Styling)
          Full-width hero with professional male stylist at work
      ======================================================== */}
      <section className="relative w-full h-[85vh] min-h-[600px] sm:min-h-[720px] flex items-center justify-center overflow-hidden">
        
        {/* Full-bleed Edge-to-Edge Background Image (Male Stylist / Unisex Salon Artistry) */}
        <img 
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=85" 
          alt="Master Stylist Precision Hair Artistry at Gaurav Unisex Salon" 
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Soft Warm Cinematic Vignette Overlay (Warm & Luminous, Not Dark) */}
        <div className="absolute inset-0 bg-black/35 backdrop-brightness-[0.92] bg-gradient-to-b from-black/45 via-black/20 to-black/55" />

        {/* Centered Editorial Brand Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 flex flex-col items-center justify-center text-center">
          
          {/* Subheading / Category Tag */}
          <span className="text-[10.5px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#F1CD63] mb-3 drop-shadow-md">
            ✦ Bespoke Haute Coiffure &amp; Unisex Grooming ✦
          </span>

          {/* Luxury Editorial Statement Headline */}
          <h1 className="font-serif font-light text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-[0.16em] uppercase drop-shadow-xl leading-tight">
            THE ART OF HAIR
          </h1>
          <span className="font-serif font-light text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white/95 tracking-[0.18em] uppercase drop-shadow-lg mt-1 sm:mt-2">
            &amp; ARCHITECTURE
          </span>

          {/* Subtitle in Italic Serif */}
          <p className="font-serif italic font-normal text-white/90 text-lg sm:text-2xl md:text-3xl tracking-wider mt-4 sm:mt-5 drop-shadow-md">
            Elevated Styling &amp; Aesthetic Wellness for Women &amp; Men
          </p>

          {/* Quick Action Button */}
          <div className="mt-8 sm:mt-10">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-white hover:bg-[#B89248] text-[#1E1E22] hover:text-white text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase px-8 sm:px-10 py-3.5 sm:py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Book Appointment
            </button>
          </div>

        </div>

      </section>


      {/* ========================================================
          SECTION 2: OUR PHILOSOPHY (Matching Reference)
          Clean cream background, 2 columns: model left, text right
      ======================================================== */}
      <section className="w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Portrait Photo of Salon Owner Gaurav */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden shadow-xl border border-[#E2DFD8] group">
              <img 
                src="/gaurav-owner.jpg" 
                alt="Gaurav Verma - Founder & Creative Director" 
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-white text-left">
                <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#F1CD63] block">Founder &amp; Creative Director</span>
                <h4 className="font-serif text-lg tracking-wide text-white font-medium">Gaurav Verma</h4>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Text */}
          <div className="max-w-md space-y-6 text-left">
            
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E22] font-normal tracking-wide">
              Our Philosophy
            </h2>

            <p className="text-xs sm:text-sm text-[#55555C] leading-relaxed font-sans">
              At Gaurav Unisex Salon, hair and aesthetics are treated as an intimate form of personal architecture. We do not believe in mass-produced trends; instead, every cut, contour, and dimensional balayage is sculpted to harmonize effortlessly with your bone structure, skin undertones, and daily rhythm.
            </p>

            <p className="text-xs sm:text-sm text-[#55555C] leading-relaxed font-sans">
              We exclusively curate the world’s most prestigious hair wellness and color systems — from Kérastase Paris rituals to Olaplex bond restorers and ammonia-free French color palettes — ensuring that breathtaking aesthetic beauty is never achieved at the expense of hair vitality.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-block border border-[#737373] text-[#1E1E22] hover:bg-[#1E1E22] hover:text-white hover:border-[#1E1E22] text-xs tracking-[0.2em] font-medium uppercase px-7 py-3 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          SECTION 3: SERVICES (Matching Reference Colored Band)
          Warm Gold Solid Section with 6 Minimalist Outline Cards
      ======================================================== */}
      <section className="w-full py-20 sm:py-24 px-6 sm:px-10 lg:px-16 bg-[#B89248] text-white">
        <div className="max-w-6xl mx-auto text-center">
          
          {/* Section Heading */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.16em] text-white uppercase mb-14">
            Services
          </h2>

          {/* 3x2 Grid of Outline Cards matching reference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {editorialServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  onClick={() => handleServiceClick(service)}
                  className="service-outline-card p-8 flex flex-col items-center justify-between text-center min-h-[220px] cursor-pointer group"
                >
                  {/* Minimalist Line Icon */}
                  <div className="w-12 h-12 flex items-center justify-center mb-4 text-white/90 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7 stroke-[1.25]" />
                  </div>

                  {/* Tag: Women / Men */}
                  <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-white/75 mb-1.5">
                    {service.tag}
                  </span>

                  {/* Title */}
                  <h3 className="font-serif text-lg tracking-wider text-white font-normal uppercase mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[11.5px] text-white/80 leading-relaxed font-sans mb-4">
                    {service.subtitle}
                  </p>

                  {/* Price Tag & CTA */}
                  <span className="text-[11px] tracking-widest uppercase font-sans font-medium text-white/90 border-t border-white/20 pt-2 w-full">
                    {service.price}
                  </span>
                </div>
              );
            })}
          </div>

          {/* View Full Menu Button */}
          <div className="mt-12">
            <Link
              to="/services"
              className="inline-block border border-white text-white hover:bg-white hover:text-[#B89248] text-xs font-semibold tracking-[0.2em] uppercase px-8 py-3.5 transition-all duration-300"
            >
              Explore Full Service Menu
            </Link>
          </div>

        </div>
      </section>


      {/* ========================================================
          SECTION 4: PORTFOLIO GALLERY (Matching Reference)
          Clean cream background with 3x2 Grid of 6 Hairstyle Photos
      ======================================================== */}
      <section className="w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto text-center">
          
          {/* Section Heading */}
          <div className="space-y-2 mb-12">
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#B89248] block">
              ✦ Real In-Salon Client Transformations ✦
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E22] font-normal tracking-wide uppercase">
              Portfolio Gallery
            </h2>
          </div>

          {/* 3x2 Grid of 6 Real Video Reels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item) => (
              <Link 
                to="/gallery"
                key={item.id}
                className="group relative aspect-[9/14] sm:aspect-[3/4] overflow-hidden bg-[#ECE8E1] border border-[#E2DFD8] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer block rounded-md"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] tracking-wider uppercase font-semibold text-[#F1CD63] border border-white/10 flex items-center gap-1">
                    <Film className="w-3 h-3" />
                    <span>{item.category}</span>
                  </span>
                </div>

                {/* Center Play Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-[#F1CD63] text-[#F1CD63] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#B89248] group-hover:text-white transition-all duration-300">
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </div>
                </div>
                
                {/* Subtle Editorial Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-5 text-left">
                  <span className="text-[10px] tracking-[0.25em] text-[#F1CD63] uppercase font-sans font-semibold">
                    Watch Reel &bull; Gaurav Salon
                  </span>
                  <h4 className="font-serif text-white text-base tracking-wide mt-1">
                    {item.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>

          {/* Gallery Link */}
          <div className="mt-12">
            <Link
              to="/gallery"
              className="inline-block border border-[#737373] text-[#1E1E22] hover:bg-[#1E1E22] hover:text-white hover:border-[#1E1E22] text-xs tracking-[0.2em] font-medium uppercase px-8 py-3.5 transition-all duration-300"
            >
              Watch All Video Reels ({SALON_REELS.length})
            </Link>
          </div>

        </div>
      </section>


      {/* ========================================================
          SECTION 5: MEET THE STYLIST (Matching Reference)
          Soft muted grey tint, 2 columns: stylist left, bio right
      ======================================================== */}
      <section className="w-full py-20 sm:py-28 px-6 sm:px-10 lg:px-16 bg-[#F2EFEB]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Stylist Portrait */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden shadow-lg border border-[#DDD9D0]">
              <img 
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80" 
                alt="Master Stylist Gaurav" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Right Column: Bio Copy */}
          <div className="max-w-md space-y-6 text-left">
            
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E22] font-normal tracking-wide">
              Meet the Stylist
            </h2>

            <p className="text-xs sm:text-sm text-[#55555C] leading-relaxed font-sans">
              With over 12 years of runway styling, high-fashion editorial credentials, and advanced master certifications from London and Paris academies, founder Gaurav leads a collective of distinguished artisans.
            </p>

            <p className="text-xs sm:text-sm text-[#55555C] leading-relaxed font-sans">
              His signature methodology blends French freehand balayage with precision structural cutting, ensuring every client leaves with hair that moves with effortless poise, intense shine, and timeless grace.
            </p>

            <div className="pt-2">
              <button
                onClick={() => setIsModalOpen(true)}
                className="border border-[#737373] text-[#1E1E22] hover:bg-[#1E1E22] hover:text-white hover:border-[#1E1E22] text-xs tracking-[0.2em] font-medium uppercase px-7 py-3 transition-all duration-300"
              >
                Book with Stylist
              </button>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          SECTION 6: BOOK AN APPOINTMENT (Matching Reference Band)
          Warm Gold Solid Band with Left Text & Right Interactive Calendar
      ======================================================== */}
      <section className="w-full py-20 sm:py-24 px-6 sm:px-10 lg:px-16 bg-[#B89248] text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Booking CTAs */}
          <div className="space-y-6 text-left">
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-white">
              Book an Appointment
            </h2>

            <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-sans max-w-lg">
              Reserve your bespoke session with our master stylists. Select your preferred date and time slot from the calendar, or connect directly with our salon team on WhatsApp for immediate appointments.
            </p>

            <div className="space-y-3 pt-2 text-xs text-white/90">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-white shrink-0" />
                <span>Open Everyday: 10:00 AM – 09:00 PM</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white shrink-0" />
                <span>Front Desk: {SALON_INFO.phone}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleCalendarWhatsApp}
                className="bg-white text-[#B89248] hover:bg-[#1E1E22] hover:text-white font-semibold text-xs tracking-widest uppercase px-7 py-3.5 rounded-full shadow-md transition-all duration-300 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Reserve via WhatsApp</span>
              </button>

              <button
                onClick={() => setIsModalOpen(true)}
                className="border border-white text-white hover:bg-white hover:text-[#B89248] font-medium text-xs tracking-widest uppercase px-6 py-3.5 rounded-full transition-all duration-300"
              >
                Online Form
              </button>
            </div>

          </div>

          {/* Right Column: Interactive Editorial Calendar matching reference */}
          <div className="bg-white/10 backdrop-blur-md border border-white/30 p-6 sm:p-8 rounded-sm text-white shadow-xl max-w-md mx-auto w-full">
            
            {/* Calendar Header with Navigation */}
            <div className="flex items-center justify-between pb-4 border-b border-white/20">
              <span className="font-serif text-base tracking-wider uppercase font-medium">
                {currentMonth}
              </span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentMonth('October 2026')}
                  className="p-1 rounded-full hover:bg-white/20 transition"
                  aria-label="Previous month"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setCurrentMonth('November 2026')}
                  className="p-1 rounded-full hover:bg-white/20 transition"
                  aria-label="Next month"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekday Names */}
            <div className="grid grid-cols-7 gap-1 text-center py-3 text-[11px] font-sans font-medium text-white/80 uppercase tracking-wider">
              {weekDays.map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-sans">
              {daysInMonth.map((day) => {
                const isSelected = selectedDay === day;
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`aspect-square flex items-center justify-center rounded-sm transition-all text-[12px] ${
                      isSelected
                        ? 'bg-white text-[#B89248] font-bold shadow-md scale-105'
                        : 'hover:bg-white/20 text-white/90'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Time Slot Picker */}
            <div className="mt-5 pt-4 border-t border-white/20">
              <span className="text-[10px] tracking-widest uppercase font-sans font-semibold text-white/80 block mb-2 text-left">
                Select Preferred Slot:
              </span>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={`py-1.5 px-2 rounded-sm text-[11px] font-medium transition ${
                      selectedTime === slot
                        ? 'bg-white text-[#B89248] font-bold'
                        : 'bg-white/10 hover:bg-white/20 text-white'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Summary & Confirm Button */}
            <div className="mt-5">
              <button
                onClick={handleCalendarWhatsApp}
                className="w-full bg-white hover:bg-[#1E1E22] text-[#B89248] hover:text-white font-semibold text-xs tracking-widest uppercase py-3 rounded-sm shadow-md transition-all duration-300"
              >
                Confirm: {selectedDay} Nov • {selectedTime}
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Pop-up Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedService(null);
        }}
        preselectedService={selectedService}
      />

    </div>
  );
}
