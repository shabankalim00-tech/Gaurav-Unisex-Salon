import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Menu, 
  X, 
  MessageCircle,
  Calendar
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import BookingModal from './BookingModal';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'PHILOSOPHY', path: '/about' },
    { name: 'SERVICES', path: '/services' },
    { name: 'PORTFOLIO', path: '/gallery' },
    { name: 'BOOKING', path: '/booking' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-50 w-full transition-all duration-300">
        
        {/* Top Minimalist Editorial Info Strip */}
        <div className="bg-[#1E1E22] text-[#E5E3DF] text-[11px] py-2 px-4 border-b border-white/10 tracking-widest uppercase">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
            
            <div className="flex items-center gap-4 flex-wrap justify-center text-[10.5px]">
              <span className="flex items-center gap-1.5 text-zinc-300">
                <MapPin className="w-3 h-3 text-[#F1CD63]" />
                <span>Sector 6 Dwarka, New Delhi</span>
              </span>
              <span className="hidden sm:inline text-zinc-600">•</span>
              <span className="flex items-center gap-1.5 text-zinc-300">
                <Clock className="w-3 h-3 text-[#F1CD63]" />
                <span>Daily: 10:00 AM – 8:00 PM</span>
              </span>
            </div>

            <div className="flex items-center gap-5 text-[10.5px]">
              <a 
                href={`tel:${SALON_INFO.phone}`} 
                className="flex items-center gap-1.5 text-zinc-300 hover:text-[#F1CD63] transition"
              >
                <Phone className="w-3 h-3 text-[#F1CD63]" />
                <span>{SALON_INFO.phone}</span>
              </a>
              <span className="text-zinc-600">•</span>
              <a 
                href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Gaurav%20Unisex%20Salon,%20I'd%20like%20to%20reserve%20an%20appointment`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#F1CD63] hover:text-white transition font-semibold"
              >
                <MessageCircle className="w-3 h-3" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

          </div>
        </div>

        {/* Main Editorial Navbar */}
        <nav 
          className={`w-full transition-all duration-300 ${
            isScrolled 
              ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E2DFD8] shadow-sm py-3.5' 
              : 'bg-[#FAF9F6]/90 backdrop-blur-sm border-b border-[#EBE8E1] py-4'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            
            {/* Logo Monogram & Editorial Branding */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#B89248] overflow-hidden flex items-center justify-center bg-[#737373] shadow-sm group-hover:scale-105 transition-all duration-300 shrink-0">
                <img 
                  src="/logo.png" 
                  alt="Gaurav Unisex Salon Monogram" 
                  className="w-full h-full object-cover scale-105"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <span className="hidden text-white font-serif font-bold text-xs">GUS</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-base sm:text-lg tracking-[0.2em] text-[#1E1E22] group-hover:text-[#B89248] transition-colors leading-tight">
                  GAURAV
                </span>
                <span className="text-[9px] tracking-[0.28em] text-[#737373] uppercase font-sans font-medium">
                  UNISEX SALON
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-xs tracking-[0.22em] font-medium transition-all duration-200 relative py-1 ${
                      active 
                        ? 'text-[#B89248] font-semibold' 
                        : 'text-[#333338] hover:text-[#B89248]'
                    }`}
                  >
                    {link.name}
                    {active && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#B89248]" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA Button (Outline Pill matching reference) */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="border border-[#1E1E22] hover:bg-[#1E1E22] hover:text-white text-[#1E1E22] text-xs font-medium tracking-[0.18em] uppercase px-5 py-2.5 rounded-full transition-all duration-300 flex items-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>BOOK NOW</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => setIsModalOpen(true)}
                className="border border-[#1E1E22] text-[#1E1E22] text-[10px] font-medium tracking-wider uppercase px-3 py-1.5 rounded-full"
              >
                BOOK
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-[#1E1E22] hover:text-[#B89248] transition"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>

          {/* Mobile Drawer Menu */}
          {isOpen && (
            <div className="lg:hidden bg-[#FAF9F6] border-b border-[#E2DFD8] px-6 pt-4 pb-6 space-y-3 shadow-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 text-xs tracking-[0.2em] font-medium transition ${
                    isActive(link.path) 
                      ? 'text-[#B89248] font-semibold' 
                      : 'text-[#333338] hover:text-[#B89248]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-[#E2DFD8]">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="w-full bg-[#B89248] text-white py-3 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#1E1E22] transition-colors"
                >
                  Reserve Appointment
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Pop-up Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
