import React, { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function WhatsAppWidget() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <aside aria-label="Quick contact" className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Friendly Chat Pill */}
      {showTooltip && (
        <div className="mb-2 bg-[#16161C]/95 backdrop-blur-xl border border-[#F1CD63]/40 text-white text-xs px-4 py-2.5 rounded-2xl shadow-2xl max-w-[220px] relative animate-bounce flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#F1CD63] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-[#F1CD63]">Need advice or a slot?</p>
            <p className="text-zinc-300 text-[11px] mt-0.5 font-light">Chat directly with our team!</p>
          </div>
          <button 
            onClick={() => setShowTooltip(false)}
            className="text-zinc-400 hover:text-white ml-1 p-0.5"
            aria-label="Dismiss chat tip"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating WhatsApp Action Button */}
      <a
        href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Gaurav%20Unisex%20Salon,%20I'd%20like%20to%20inquire%20about%20booking%20an%20appointment.`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-400 text-white shadow-2xl hover:scale-105 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping group-hover:opacity-100" />
        <MessageCircle className="w-7 h-7 relative z-10" />
      </a>
    </aside>
  );
}
