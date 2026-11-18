import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle, Heart } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function Footer() {
  return (
    <footer className="bg-[#1E1E22] text-[#D1CFCA] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border-2 border-[#B89248] overflow-hidden flex items-center justify-center bg-[#737373]">
                <img src="/logo.png" alt="Gaurav Unisex Salon" className="w-full h-full object-cover scale-105" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg text-white tracking-[0.18em]">
                  GAURAV
                </h3>
                <p className="text-[10px] tracking-[0.25em] text-[#B89248] uppercase font-sans font-medium">
                  UNISEX SALON
                </p>
              </div>
            </div>
            <p className="text-xs text-[#9E9EA4] leading-relaxed font-sans">
              A bespoke luxury grooming haven where couture hair styling, advanced aesthetic wellness, and personalized transformations converge.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-zinc-300 hover:text-[#B89248] hover:border-[#B89248] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-zinc-300 hover:text-[#B89248] hover:border-[#B89248] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href={`https://wa.me/${SALON_INFO.whatsappNumber}`} 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-[#F1CD63] hover:text-white hover:border-[#F1CD63] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-[0.22em] text-[#B89248] font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A8A8AF]">
              <li><Link to="/" className="hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition">Our Philosophy</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Curated Services</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition">Portfolio Lookbook</Link></li>
              <li><Link to="/booking" className="hover:text-white transition">Book Appointment</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact & Location</Link></li>
            </ul>
          </div>

          {/* Column 3: Hours & Amenities */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-[0.22em] text-[#B89248] font-semibold">
              Salon Hours
            </h4>
            <div className="space-y-2 text-xs text-[#A8A8AF]">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#B89248] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Monday – Sunday</p>
                  <p className="text-[11px] text-[#888890]">10:00 AM – 08:00 PM</p>
                </div>
              </div>
              <p className="pt-2 text-[11px] text-[#888890] leading-relaxed">
                Prior appointment recommended for chemical rituals, balayage, and bridal makeovers.
              </p>
            </div>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-[0.22em] text-[#B89248] font-semibold">
              Visit Us
            </h4>
            <div className="space-y-2.5 text-xs text-[#A8A8AF]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B89248] shrink-0 mt-0.5" />
                <span>{SALON_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B89248] shrink-0" />
                <a href={`tel:${SALON_INFO.phone}`} className="hover:text-white transition">
                  {SALON_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B89248] shrink-0" />
                <a href={`mailto:${SALON_INFO.email}`} className="hover:text-white transition">
                  {SALON_INFO.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-[#737373]">
          <p>© {new Date().getFullYear()} {SALON_INFO.name}. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Crafted for <span className="text-[#B89248] font-medium">Gaurav Unisex Salon</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
