import React from 'react';
import { Clock, Sparkles, Check, MessageCircle, Calendar } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function ServiceCard({ service, onBookClick }) {
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Gaurav%20Unisex%20Salon,%20I%20am%20interested%20in%20reserving%20*${encodeURIComponent(service.title)}*%20(${service.startingPrice}).`;

  return (
    <div className="bg-white rounded-sm border border-[#E2DFD8] overflow-hidden transition-all duration-300 hover:border-[#B89248] hover:shadow-lg flex flex-col group text-left">
      
      {/* Service Image */}
      <div className="relative h-60 w-full overflow-hidden bg-[#ECE8E1]">
        <img 
          src={service.image} 
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
        
        {/* Popular Tag in Gold */}
        {service.isPopular && (
          <div className="absolute top-3.5 right-3.5 bg-[#B89248] text-white font-semibold text-[10px] uppercase tracking-widest px-3 py-1 rounded-sm shadow-md flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 fill-white" />
            <span>Signature Choice</span>
          </div>
        )}

        {/* Duration Badge */}
        <div className="absolute bottom-3 left-3.5 bg-black/75 text-white text-[11px] px-3 py-1 rounded-sm flex items-center gap-1.5 font-medium tracking-wide">
          <Clock className="w-3 h-3 text-[#F1CD63]" />
          <span>{service.duration}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-lg font-medium tracking-wide text-[#1E1E22] group-hover:text-[#B89248] transition-colors">
              {service.title}
            </h3>
            <span className="text-[#B89248] font-bold text-base shrink-0 font-serif">
              {service.startingPrice}
            </span>
          </div>

          <p className="text-xs text-[#55555C] leading-relaxed font-sans">
            {service.subtitle}
          </p>

          {/* Included Features List */}
          {service.features && (
            <ul className="pt-3 space-y-2 border-t border-[#EBE8E1]">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-xs text-[#444449]">
                  <Check className="w-3.5 h-3.5 text-[#B89248] shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-[#EBE8E1] flex items-center gap-2.5">
          <button
            onClick={() => onBookClick(service)}
            className="flex-1 py-2.5 rounded-sm text-xs uppercase tracking-widest font-semibold text-white bg-[#B89248] hover:bg-[#1E1E22] transition shadow-sm flex items-center justify-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reserve Slot</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-sm border border-[#E2DFD8] text-[#737373] hover:text-[#B89248] hover:border-[#B89248] transition"
            aria-label={`Inquire about ${service.title} on WhatsApp`}
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>

    </div>
  );
}
