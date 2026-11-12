import React, { useState, useRef } from 'react';
import { Sparkles, MoveHorizontal, Columns2, Sliders, CheckCircle2 } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function BeforeAfterSlider({ 
  beforeImg, 
  afterImg, 
  title, 
  category, 
  stylist, 
  description,
  beforeNote,
  afterNote,
  highlights = []
}) {
  const [viewMode, setViewMode] = useState('sideBySide'); // 'sideBySide' | 'slider'
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=Hi%20Gaurav%20Unisex%20Salon,%20I%20am%20interested%20in%20a%20transformation%20similar%20to%20*${encodeURIComponent(title)}*.`;

  return (
    <div className="bg-white rounded-sm border border-[#E2DFD8] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 text-left flex flex-col group">
      
      {/* Top Header Strip with View Mode Switcher */}
      <div className="p-4 sm:p-5 border-b border-[#EBE8E1] flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F6]">
        <div>
          <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#B89248] block">
            {category}
          </span>
          <h3 className="font-serif text-lg text-[#1E1E22] font-semibold tracking-wide mt-0.5">
            {title}
          </h3>
          <p className="text-[11px] text-[#737373] mt-0.5 font-sans">
            By {stylist}
          </p>
        </div>

        {/* View Mode Toggle (Side-by-Side vs Slider) */}
        <div className="flex items-center gap-1 bg-[#ECE9E2] p-1 rounded-full text-[11px]">
          <button
            onClick={() => setViewMode('sideBySide')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all ${
              viewMode === 'sideBySide'
                ? 'bg-white text-[#1E1E22] font-semibold shadow-xs'
                : 'text-[#737373] hover:text-[#1E1E22]'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5 text-[#B89248]" />
            <span>Side-by-Side</span>
          </button>
          <button
            onClick={() => setViewMode('slider')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all ${
              viewMode === 'slider'
                ? 'bg-white text-[#1E1E22] font-semibold shadow-xs'
                : 'text-[#737373] hover:text-[#1E1E22]'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 text-[#B89248]" />
            <span>Drag Slider</span>
          </button>
        </div>
      </div>

      {/* Main Image Display Area */}
      {viewMode === 'sideBySide' ? (
        /* ================= SIDE-BY-SIDE MODE ================= */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E2DFD8] relative">
          
          {/* BEFORE COLUMN */}
          <div className="relative aspect-[4/5] overflow-hidden bg-[#FAF9F6] group/before">
            <img 
              src={beforeImg} 
              alt={`Before: ${title}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover/before:scale-105" 
            />
            {/* Tag */}
            <div className="absolute top-3.5 left-3.5 bg-black/80 backdrop-blur-xs text-white px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest shadow-md">
              BEFORE
            </div>
            {/* Condition Note */}
            {beforeNote && (
              <div className="absolute bottom-3 inset-x-3 bg-black/75 backdrop-blur-xs text-white text-[11px] px-3 py-2 rounded-sm leading-tight font-sans">
                {beforeNote}
              </div>
            )}
          </div>

          {/* AFTER COLUMN */}
          <div className="relative aspect-[4/5] overflow-hidden bg-[#FAF9F6] group/after">
            <img 
              src={afterImg} 
              alt={`After: ${title}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover/after:scale-105" 
            />
            {/* Tag */}
            <div className="absolute top-3.5 right-3.5 bg-[#B89248] text-white px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-white" />
              <span>AFTER</span>
            </div>
            {/* Result Note */}
            {afterNote && (
              <div className="absolute bottom-3 inset-x-3 bg-[#B89248]/95 backdrop-blur-xs text-white text-[11px] px-3 py-2 rounded-sm leading-tight font-sans font-medium">
                {afterNote}
              </div>
            )}
          </div>

        </div>
      ) : (
        /* ================= INTERACTIVE DRAG SLIDER MODE ================= */
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden select-none cursor-ew-resize bg-[#FAF9F6]"
        >
          {/* "After" Image (Background) */}
          <img 
            src={afterImg} 
            alt={`After: ${title}`}
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="absolute top-3.5 right-3.5 z-20 bg-[#B89248] text-white px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest shadow-md">
            AFTER
          </div>

          {/* "Before" Image (Clipped Overlay) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <img 
              src={beforeImg} 
              alt={`Before: ${title}`}
              className="absolute inset-0 w-full h-full object-cover max-w-none"
              style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
            />
            <div className="absolute top-3.5 left-3.5 z-20 bg-black/80 text-white px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest shadow-md">
              BEFORE
            </div>
          </div>

          {/* Glowing Vertical Divider Line */}
          <div 
            className="absolute top-0 bottom-0 z-30 w-[2px] bg-white shadow-xl"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#B89248] text-white flex items-center justify-center shadow-lg border-2 border-white">
              <MoveHorizontal className="w-4 h-4 font-bold" />
            </div>
          </div>
        </div>
      )}

      {/* Card Body & Details */}
      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
        
        <p className="text-xs text-[#55555C] leading-relaxed font-sans">
          {description}
        </p>

        {/* Treatment Highlights */}
        {highlights && highlights.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1 border-t border-[#EBE8E1]">
            {highlights.map((h, i) => (
              <span 
                key={i} 
                className="inline-flex items-center gap-1 text-[10.5px] px-2.5 py-1 rounded-full bg-[#F2EFEB] text-[#1E1E22] font-medium"
              >
                <CheckCircle2 className="w-3 h-3 text-[#B89248]" />
                <span>{h}</span>
              </span>
            ))}
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-block text-center py-2.5 rounded-sm bg-[#B89248] hover:bg-[#1E1E22] text-white font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-xs"
          >
            Reserve Similar Transformation
          </a>
        </div>

      </div>

    </div>
  );
}
