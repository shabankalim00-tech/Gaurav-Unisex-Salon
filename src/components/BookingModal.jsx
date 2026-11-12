import React, { useState } from 'react';
import { X, Calendar, Clock, User, Phone, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { SALON_INFO, SERVICES } from '../data/salonData';

export default function BookingModal({ isOpen, onClose, preselectedService = null }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceId: preselectedService ? preselectedService.id : (SERVICES[0]?.id || ''),
    date: '',
    timeSlot: 'Morning (10:30 AM - 01:00 PM)',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentService = SERVICES.find(s => s.id === formData.serviceId) || preselectedService || SERVICES[0];

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please provide your name and phone number.");
      return;
    }

    const message = `*✨ Gaurav Unisex Salon Appointment Request ✨*%0A%0A` +
      `*Client Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Service:* ${currentService?.title || 'Bespoke Consultation'}%0A` +
      `*Preferred Date:* ${formData.date || 'Earliest Available'}%0A` +
      `*Preferred Slot:* ${formData.timeSlot}%0A` +
      (formData.notes ? `*Notes:* ${formData.notes}%0A` : '') +
      `%0A_Sent via gauravunisexsalon.com_`;

    window.open(`https://wa.me/${SALON_INFO.whatsappNumber}?text=${message}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#FAF9F6] border border-[#E2DFD8] rounded-xl shadow-2xl overflow-hidden p-6 sm:p-8 text-[#1E1E22]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#737373] hover:text-[#1E1E22] p-2 rounded-full hover:bg-black/5 transition"
          aria-label="Close booking modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#B89248]/15 border border-[#B89248]/50 flex items-center justify-center text-[#B89248]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif text-[#1E1E22] tracking-wide">
              Reservation Dispatched
            </h3>
            <p className="text-sm text-[#55555C] max-w-md mx-auto font-sans leading-relaxed">
              Thank you, <span className="text-[#B89248] font-semibold">{formData.name}</span>. Our team is verifying chair availability for <span className="font-semibold text-[#1E1E22]">{currentService?.title}</span> and will confirm your slot shortly via WhatsApp / Call.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => { setSubmitted(false); onClose(); }}
                className="px-6 py-2.5 rounded-full bg-black/5 text-[#55555C] hover:text-[#1E1E22] border border-[#E2DFD8] text-xs font-semibold uppercase tracking-wider transition"
              >
                Close Window
              </button>
              <a
                href={`tel:${SALON_INFO.phone}`}
                className="px-6 py-2.5 rounded-full bg-[#B89248] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#1E1E22] transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Salon Desk</span>
              </a>
            </div>
          </div>
        ) : (
          <div>
            <div className="space-y-1.5 mb-6 text-left">
              <div className="inline-flex items-center gap-2 text-[11px] text-[#B89248] font-semibold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Gaurav Unisex Salon Appointment</span>
              </div>
              <h2 className="text-2xl font-serif text-[#1E1E22] tracking-wide">
                Book an Appointment
              </h2>
              <p className="text-xs text-[#737373] font-sans">
                Experience bespoke hair styling and aesthetic wellness.
              </p>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-4 text-left">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-medium text-[#1E1E22] uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Radhika Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#DDD9D0] rounded-lg text-sm text-[#1E1E22] placeholder:text-[#99999F] focus:outline-none focus:border-[#B89248] transition"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-medium text-[#1E1E22] uppercase tracking-wider mb-1.5">
                  Phone / WhatsApp Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#DDD9D0] rounded-lg text-sm text-[#1E1E22] placeholder:text-[#99999F] focus:outline-none focus:border-[#B89248] transition"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="block text-xs font-medium text-[#1E1E22] uppercase tracking-wider mb-1.5">
                  Select Treatment / Service
                </label>
                <select
                  value={formData.serviceId}
                  onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#DDD9D0] rounded-lg text-sm text-[#1E1E22] focus:outline-none focus:border-[#B89248] transition"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.startingPrice})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#1E1E22] uppercase tracking-wider mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2.5 bg-white border border-[#DDD9D0] rounded-lg text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248] transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1E1E22] uppercase tracking-wider mb-1.5">
                    Time Slot
                  </label>
                  <select
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full px-3 py-2.5 bg-white border border-[#DDD9D0] rounded-lg text-xs text-[#1E1E22] focus:outline-none focus:border-[#B89248] transition"
                  >
                    <option>Morning (10:30 AM - 01:00 PM)</option>
                    <option>Afternoon (01:00 PM - 04:00 PM)</option>
                    <option>Evening (04:00 PM - 07:00 PM)</option>
                    <option>Late Evening (07:00 PM - 09:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 space-y-2">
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
        )}

      </div>
    </div>
  );
}
