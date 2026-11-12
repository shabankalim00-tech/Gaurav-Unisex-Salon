import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  Coffee 
} from 'lucide-react';
import { SALON_INFO, SERVICES, STYLISTS } from '../data/salonData';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceId: SERVICES[0]?.id || '',
    stylist: 'Any Available Master Stylist',
    date: '',
    timeSlot: 'Morning (10:30 AM - 01:00 PM)',
    notes: ''
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const selectedService = SERVICES.find(s => s.id === formData.serviceId) || SERVICES[0];

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please provide your full name and phone number.");
      return;
    }

    const text = `*✨ Gaurav Unisex Salon Appointment Booking ✨*%0A%0A` +
      `*Client:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      (formData.email ? `*Email:* ${formData.email}%0A` : '') +
      `*Service:* ${selectedService?.title} (${selectedService?.startingPrice})%0A` +
      `*Stylist:* ${formData.stylist}%0A` +
      `*Date:* ${formData.date || 'Earliest Slot'}%0A` +
      `*Slot:* ${formData.timeSlot}%0A` +
      (formData.notes ? `*Notes:* ${formData.notes}%0A` : '') +
      `%0A_Sent via gauravunisexsalon.com_`;

    window.open(`https://wa.me/${SALON_INFO.whatsappNumber}?text=${text}`, '_blank');
    setBookingConfirmed(true);
  };

  return (
    <div className="bg-[#FAF9F6] text-[#333338] space-y-16 pb-24">
      
      {/* 1. High-Impact Photographic Header Banner (Clear & Rich) */}
      <section className="relative py-28 sm:py-36 text-center overflow-hidden flex items-center justify-center border-b border-[#E2DFD8]">
        {/* Full-width Rich Background Image - Clearly Visible */}
        <img 
          src="https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=1920&q=85" 
          alt="VIP Salon Experience" 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        {/* Balanced Cinematic Tint: Photo is sharp and visible, text pops cleanly */}
        <div className="absolute inset-0 bg-black/40 backdrop-brightness-[0.9] bg-gradient-to-b from-black/55 via-black/30 to-black/65" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-white">
          <div className="inline-flex items-center gap-2 text-xs text-[#F1CD63] font-semibold uppercase tracking-[0.25em] drop-shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quick Appointment Booking</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif text-white font-light tracking-wide drop-shadow-xl">
            Book an Appointment
          </h1>
          <p className="text-xs sm:text-base text-white/95 max-w-xl mx-auto font-sans leading-relaxed drop-shadow-md">
            Reserve your chair with our master artists. Confirm in seconds directly via WhatsApp or phone call.
          </p>
        </div>
      </section>

      {/* 2. Main Booking Wizard Form */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10">
        
        {bookingConfirmed ? (
          <div className="bg-white border border-[#E2DFD8] rounded-sm p-10 text-center space-y-6 shadow-sm">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#B89248]/15 border border-[#B89248]/40 flex items-center justify-center text-[#B89248]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl text-[#1E1E22]">Reservation Request Dispatched</h2>
            <p className="text-xs sm:text-sm text-[#55555C] max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-semibold text-[#B89248]">{formData.name}</span>. Your request for <span className="font-semibold text-[#1E1E22]">{selectedService?.title}</span> has been transmitted. Our desk manager will verify chair availability and reply promptly.
            </p>
            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => setBookingConfirmed(false)}
                className="px-6 py-2.5 rounded-full border border-[#DDD9D0] text-xs font-semibold uppercase tracking-wider text-[#55555C] hover:text-[#1E1E22]"
              >
                Book Another Appointment
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Form Column */}
            <div className="lg:col-span-2 bg-white border border-[#E2DFD8] p-8 sm:p-10 rounded-sm shadow-sm text-left">
              <h3 className="font-serif text-2xl text-[#1E1E22] mb-6">Client Details & Appointment Preferences</h3>
              
              <form onSubmit={handleWhatsAppBooking} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1.5">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1.5">Select Service</label>
                  <select
                    value={formData.serviceId}
                    onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title} ({s.startingPrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1.5">Preferred Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1.5">Time Slot</label>
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                    >
                      <option>Morning (10:30 AM - 01:00 PM)</option>
                      <option>Afternoon (01:00 PM - 04:00 PM)</option>
                      <option>Evening (04:00 PM - 07:00 PM)</option>
                      <option>Late Evening (07:00 PM - 09:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1E1E22] mb-1.5">Special Requests or Hair History</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Previous chemical treatments, allergies, or reference styling photos..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#DDD9D0] rounded-sm text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#B89248] hover:bg-[#1E1E22] text-white font-semibold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm via WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Summary & Salon Perks Column */}
            <div className="space-y-6 text-left">
              <div className="bg-[#F2EFEB] border border-[#DDD9D0] p-6 rounded-sm space-y-4">
                <h4 className="font-serif text-lg text-[#1E1E22] font-semibold">Treatment Summary</h4>
                <div className="space-y-2 text-xs text-[#55555C]">
                  <p><span className="font-medium text-[#1E1E22]">Treatment:</span> {selectedService?.title}</p>
                  <p><span className="font-medium text-[#1E1E22]">Duration:</span> {selectedService?.duration}</p>
                  <p><span className="font-medium text-[#1E1E22]">Starting Price:</span> <span className="text-[#B89248] font-bold text-sm">{selectedService?.startingPrice}</span></p>
                </div>
              </div>

              <div className="bg-white border border-[#E2DFD8] p-6 rounded-sm space-y-4">
                <h4 className="font-serif text-lg text-[#1E1E22] font-semibold">VIP Salon Amenities</h4>
                <div className="space-y-3 text-xs text-[#55555C]">
                  <div className="flex items-center gap-2.5">
                    <Coffee className="w-4 h-4 text-[#B89248] shrink-0" />
                    <span>Complimentary artisan espresso & green teas</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#B89248] shrink-0" />
                    <span>Autoclaved, single-use sanitary grade tools</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#B89248] shrink-0" />
                    <span>Complimentary 15-min scalp diagnostic</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </section>

    </div>
  );
}
