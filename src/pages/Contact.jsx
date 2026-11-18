import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Send, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2, 
  Navigation,
  Mail
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function Contact() {
  const [inquiry, setInquiry] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Question',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF9F6] text-[#333338] space-y-20 pb-24">
      
      {/* 1. High-Impact Photographic Header Banner (Clear & Rich) */}
      <section className="relative py-28 sm:py-36 text-center overflow-hidden flex items-center justify-center border-b border-[#E2DFD8]">
        {/* Full-width Rich Background Image - Clearly Visible */}
        <img 
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1920&q=85" 
          alt="Luxury Salon Front Desk and Architecture" 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        {/* Balanced Cinematic Tint: Photo is sharp and visible, text pops cleanly */}
        <div className="absolute inset-0 bg-black/40 backdrop-brightness-[0.9] bg-gradient-to-b from-black/55 via-black/30 to-black/65" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-white">
          <div className="inline-flex items-center gap-2 text-xs text-[#F1CD63] font-semibold uppercase tracking-[0.25em] drop-shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visit Or Contact Us</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif text-white font-light tracking-wide drop-shadow-xl">
            Salon Location &amp; Contact
          </h1>
          <p className="text-xs sm:text-base text-white/95 max-w-2xl mx-auto font-sans leading-relaxed drop-shadow-md">
            Conveniently situated with dedicated valet parking and serene private consultation suites. Connect with our front desk for appointments or custom requests.
          </p>
        </div>
      </section>

      {/* 2. Google Business Trust Badge & Contact Cards Grid */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 space-y-6">
        
        {/* Google Maps Business Overview Pill */}
        <div className="bg-white rounded-2xl border border-[#E2DFD8] p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full bg-[#FAF9F6] border border-[#B89248]/30 flex items-center justify-center text-[#B89248] font-serif text-lg font-bold">
              G
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-serif text-lg font-semibold text-[#1E1E22]">
                  {SALON_INFO.name}
                </h2>
                <span className="text-[11px] text-[#737373] font-sans">
                  ({SALON_INFO.subname})
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#55555C] mt-0.5">
                <span className="font-semibold text-[#B89248] flex items-center gap-1">
                  ★ {SALON_INFO.rating}
                </span>
                <span className="text-[#888890]">({SALON_INFO.totalReviews} Google Reviews)</span>
                <span className="text-[#DDD9D0]">•</span>
                <span className="text-[#888890]">Hairdresser &amp; Unisex Grooming</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <a
              href={SALON_INFO.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-none px-4 py-2 rounded-full bg-[#FAF9F6] hover:bg-[#B89248] text-[#B89248] hover:text-white border border-[#B89248]/40 text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Directions</span>
            </a>
            <a
              href={`https://wa.me/${SALON_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-none px-4 py-2 rounded-full bg-[#B89248] text-white hover:bg-[#1E1E22] text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat Now</span>
            </a>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-2xl border border-[#E2DFD8] space-y-3 shadow-sm text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#B89248]/10 text-[#B89248] flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-sm uppercase tracking-wider font-semibold text-[#1E1E22]">Salon Address</h3>
              <p className="text-xs text-[#55555C] leading-relaxed font-sans">
                {SALON_INFO.address}
              </p>
            </div>
            <div className="pt-2 border-t border-[#F0ECE1] text-[11px] text-[#888890] space-y-0.5">
              <p className="font-medium text-[#1E1E22]">Landmark: Near Puffs &apos;N&apos; Cakes</p>
              <p>Plus Code: {SALON_INFO.plusCode}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E2DFD8] space-y-3 shadow-sm text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#B89248]/10 text-[#B89248] flex items-center justify-center font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-sm uppercase tracking-wider font-semibold text-[#1E1E22]">Phone &amp; Mobile</h3>
              <div className="text-xs text-[#55555C] leading-relaxed font-sans space-y-1">
                <p>
                  <a href={`tel:${SALON_INFO.phone}`} className="hover:text-[#B89248] transition font-semibold text-[#1E1E22] text-sm block">
                    {SALON_INFO.displayPhone}
                  </a>
                </p>
                <p className="text-[11px] text-[#737373]">
                  Alt: <a href={`tel:${SALON_INFO.altPhone}`} className="hover:text-[#B89248] transition">{SALON_INFO.altPhone}</a>
                </p>
              </div>
            </div>
            <div className="pt-2 border-t border-[#F0ECE1] text-[11px] text-[#888890]">
              Call directly for instant appointment bookings
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E2DFD8] space-y-3 shadow-sm text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#B89248]/10 text-[#B89248] flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-sm uppercase tracking-wider font-semibold text-[#1E1E22]">WhatsApp Desk</h3>
              <p className="text-xs text-[#55555C] leading-relaxed font-sans">
                <a 
                  href={`https://wa.me/${SALON_INFO.whatsappNumber}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[#B89248] font-semibold text-sm hover:underline block"
                >
                  +{SALON_INFO.whatsappNumber}
                </a>
              </p>
            </div>
            <div className="pt-2 border-t border-[#F0ECE1] text-[11px] text-[#888890]">
              Send hairstyle photos &amp; get instant quote
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E2DFD8] space-y-3 shadow-sm text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#B89248]/10 text-[#B89248] flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-sm uppercase tracking-wider font-semibold text-[#1E1E22]">Salon Hours</h3>
              <div className="text-xs text-[#55555C] leading-relaxed font-sans space-y-0.5">
                <p className="font-medium text-[#1E1E22]">Monday – Sunday</p>
                <p className="text-sm font-semibold text-[#B89248]">10:00 AM – 08:00 PM</p>
              </div>
            </div>
            <div className="pt-2 border-t border-[#F0ECE1] text-[11px] text-[#2E7D32] font-medium flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#2E7D32] inline-block animate-pulse"></span>
              <span>Open Daily • Closes 8:00 PM</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Inquiry Form & Google Map */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Inquiry Form */}
          <div className="bg-white border border-[#E2DFD8] p-8 sm:p-10 rounded-sm shadow-sm text-left space-y-6">
            <h3 className="font-serif text-2xl text-[#1E1E22]">Send an Inquiry</h3>
            
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#B89248] mx-auto" />
                <h4 className="font-serif text-xl text-[#1E1E22]">Message Received</h4>
                <p className="text-xs text-[#55555C]">Thank you for reaching out. Our salon team will connect with you within 2 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Roy"
                    value={inquiry.name}
                    onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={inquiry.phone}
                      onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={inquiry.email}
                      onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1">Message / Consultation Details</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us what services or questions you have..."
                    value={inquiry.message}
                    onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#B89248] hover:bg-[#1E1E22] text-white text-xs font-semibold tracking-widest uppercase transition-all duration-300 rounded-sm shadow-sm"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Interactive Map Embed */}
          <div className="space-y-4">
            <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-[#E2DFD8] shadow-sm relative">
              <iframe
                title="Gaurav Unisex Salon Location Map"
                src="https://maps.google.com/maps?q=Gaurav+Unisex+Salon+Sector+6+Dwarka+New+Delhi&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#737373] text-left">
              <p>
                Deep Plaza, Shop 102, Sector 6 Dwarka • Near Puffs &apos;N&apos; Cakes
              </p>
              <a 
                href={SALON_INFO.directionsUrl} 
                target="_blank" 
                rel="noreferrer"
                className="text-[#B89248] font-semibold hover:underline inline-flex items-center gap-1 shrink-0"
              >
                <span>Open in Google Maps</span>
                <Navigation className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
