import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Scissors, 
  Award, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  Heart, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function About() {
  return (
    <div className="bg-[#FAF9F6] text-[#333338] space-y-24 pb-24">
      
      {/* 1. High-Impact Photographic Header Banner (Clear & Rich) */}
      <section className="relative py-28 sm:py-36 text-center overflow-hidden flex items-center justify-center border-b border-[#E2DFD8]">
        {/* Full-width Rich Background Image - Clearly Visible */}
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=85" 
          alt="Luxury Salon Interior Atmosphere" 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        {/* Balanced Cinematic Tint: Photo is sharp and visible, text pops cleanly */}
        <div className="absolute inset-0 bg-black/40 backdrop-brightness-[0.9] bg-gradient-to-b from-black/55 via-black/30 to-black/65" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10 text-white">
          <div className="inline-flex items-center gap-2 text-xs text-[#F1CD63] font-semibold uppercase tracking-[0.25em] drop-shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Heritage &amp; Craftsmanship</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif text-white font-light tracking-wide drop-shadow-xl">
            Our Philosophy
          </h1>

          <p className="text-xs sm:text-base text-white/95 max-w-2xl mx-auto leading-relaxed font-sans drop-shadow-md">
            Founded with the conviction that bespoke hair and skincare should feel neither intimidating nor formulaic — but an intimate, transformative ritual of self-expression for both women and men.
          </p>
        </div>
      </section>

      {/* 2. Story & Founder Profile */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          
          {/* Left: Founder Portrait (Salon Owner Gaurav Salodiya) */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden shadow-xl border border-[#E2DFD8] group">
              <img 
                src="/gaurav-owner.jpg" 
                alt="Gaurav Salodiya - Founder & Creative Director" 
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 text-white text-left">
                <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#F1CD63] block">Founder &amp; Master Artist</span>
                <h4 className="font-serif text-lg tracking-wide text-white font-medium">Gaurav Salodiya</h4>
              </div>
            </div>
          </div>

          {/* Right: Story Text */}
          <div className="space-y-6 text-left">
            <span className="text-xs text-[#B89248] uppercase tracking-[0.25em] font-semibold flex items-center gap-2">
              <Scissors className="w-3.5 h-3.5" />
              <span>Founder's Perspective</span>
            </span>

            <h2 className="text-3xl sm:text-4xl font-serif text-[#1E1E22] font-normal tracking-wide leading-tight">
              "Every silhouette of hair has an architectural essence waiting to be unveiled."
            </h2>

            <p className="text-xs sm:text-sm text-[#55555C] leading-relaxed font-sans">
              When Gaurav established Gaurav Unisex Salon over a decade ago, the mission was clear: create an editorial haven where both women and men receive the highest caliber of precision cutting, tailored balayage, and clinical skincare wellness.
            </p>
            <p className="text-xs sm:text-sm text-[#55555C] leading-relaxed font-sans">
              We eliminated the chaotic rush of commercial parlours and replaced it with private diagnostic consultations, hospital-grade hygiene, and a soothing aesthetic grounded in refined grey, crisp white, and warm gold tones.
            </p>

            <div className="p-5 rounded-sm bg-[#F2EFEB] border border-[#DDD9D0] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-[#B89248] flex items-center justify-center bg-white text-[#B89248]">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-serif text-[#1E1E22] font-semibold tracking-wide">Paris & London Certified</h4>
                <p className="text-xs text-[#737373]">Trained in advanced French Balayage and precision shears</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. The 4 Brand Pillars */}
      <section className="bg-[#B89248] py-20 text-white px-6 sm:px-10">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wider uppercase">
            The Pillars of Our Artistry
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            
            <div className="service-outline-card p-6">
              <Sparkles className="w-6 h-6 text-white mb-4" />
              <h3 className="font-serif text-base tracking-wide text-white uppercase mb-2">Bespoke Diagnostics</h3>
              <p className="text-xs text-white/80 leading-relaxed font-sans">Every appointment commences with a 15-minute diagnostic examining scalp health, hair elasticity, and facial proportions.</p>
            </div>

            <div className="service-outline-card p-6">
              <ShieldCheck className="w-6 h-6 text-white mb-4" />
              <h3 className="font-serif text-base tracking-wide text-white uppercase mb-2">Hospital-Grade Care</h3>
              <p className="text-xs text-white/80 leading-relaxed font-sans">Autoclaved instruments, single-use biodegradable capes, and rigorous medical-standard sanitation for complete peace of mind.</p>
            </div>

            <div className="service-outline-card p-6">
              <Scissors className="w-6 h-6 text-white mb-4" />
              <h3 className="font-serif text-base tracking-wide text-white uppercase mb-2">Pure Formulations</h3>
              <p className="text-xs text-white/80 leading-relaxed font-sans">Exclusively partnering with L'Oréal Professionnel, Kérastase Paris, and Olaplex to protect your hair's long-term vitality.</p>
            </div>

            <div className="service-outline-card p-6">
              <Users className="w-6 h-6 text-white mb-4" />
              <h3 className="font-serif text-base tracking-wide text-white uppercase mb-2">Unisex Excellence</h3>
              <p className="text-xs text-white/80 leading-relaxed font-sans">Dedicated master stylists specializing in women's couture transformations and men's executive beard and fade sculpting.</p>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Luxury Experience Invitation */}
      <section className="max-w-4xl mx-auto px-6 sm:px-10 text-center space-y-6 pt-6">
        <div className="inline-flex items-center gap-2 text-xs text-[#B89248] font-semibold uppercase tracking-[0.25em]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Private Chair Reservation</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E22] font-normal tracking-wide">
          Experience Bespoke Luxury
        </h2>
        <p className="text-xs sm:text-sm text-[#55555C] max-w-xl mx-auto font-sans leading-relaxed">
          Reserve your private chair for personalized hair diagnostics, dimensional French balayage, and restorative unisex wellness therapies.
        </p>
        <div className="pt-2">
          <Link
            to="/booking"
            className="inline-block bg-[#B89248] text-white hover:bg-[#1E1E22] text-xs font-semibold tracking-widest uppercase px-9 py-4 rounded-full transition-all duration-300 shadow-sm"
          >
            Reserve An Appointment
          </Link>
        </div>
      </section>

    </div>
  );
}
