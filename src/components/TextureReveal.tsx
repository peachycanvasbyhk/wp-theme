import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, MoveHorizontal, Brush, Palette, Award } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

export const TextureReveal: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50); // percentage
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="py-20 lg:py-26 bg-[#F2EDE7] relative overflow-hidden border-b border-[#D9B8A0]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E8A08A]">
            Atelier Transformation
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2B1A12] leading-tight">
            Before & After: Watch the Masterpiece Come to Life.
          </h2>
          <p className="text-xs sm:text-sm text-[#3D2B22]/80 font-light leading-relaxed max-w-xl mx-auto">
            Drag the slider to witness our atelier process: From hand-sculpting wet plaster impasto on the studio easel to the finished 24K Italian gold leaf and archival museum varnish.
          </p>
        </div>

        {/* Interactive Before/After Split Viewer */}
        <div 
          ref={containerRef}
          onMouseDown={() => { isDragging.current = true; }}
          onMouseUp={() => { isDragging.current = false; }}
          onMouseLeave={() => { isDragging.current = false; }}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative max-w-4xl mx-auto aspect-16/10 sm:aspect-16/9 rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C9A86A]/40 bg-stone-200 select-none cursor-ew-resize group"
        >
          {/* Base Layer: Work in Progress (کام چل رہا ہے) */}
          <div className="absolute inset-0 bg-stone-100 flex items-center justify-center overflow-hidden">
            <img
              src={resolveAssetUrl('/assets/aistudio/1000100476_8dae2520.jpg')}
              alt="Work in progress artist hand sculpting 3D impasto plaster with palette knife"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            {/* Label Left (Before: Work in Progress) */}
            <div className="absolute bottom-5 left-5 bg-[#2B1A12]/90 backdrop-blur-xs text-white text-xs px-3.5 py-1.5 rounded-full font-semibold tracking-wide flex items-center gap-2 border border-white/20 shadow-md">
              <Brush className="w-3.5 h-3.5 text-[#E8A08A]" />
              <span>BEFORE: Hand-Sculpting Impasto on Easel</span>
            </div>
          </div>

          {/* Top Layer: Completed Gilded Masterpiece (کام مکمل شاہکار) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
          >
            <img
              src={resolveAssetUrl('/src/assets/images/art_calligraphy_gold_leaf_1793871165429.jpg')}
              alt="Completed 24K gold leaf calligraphy masterpiece"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />

            {/* Label Right (After: Finished Masterpiece) */}
            <div className="absolute bottom-5 right-5 bg-[#C9A86A] text-[#2B1A12] text-xs px-4 py-1.5 rounded-full font-bold tracking-wide shadow-lg flex items-center gap-2 border border-white/40">
              <Sparkles className="w-4 h-4 text-[#2B1A12]" />
              <span>AFTER: Finished 24K Gold Leaf Masterpiece</span>
            </div>
          </div>

          {/* Divider Handle with Gold Touch */}
          <div 
            className="absolute top-0 bottom-0 w-1.5 bg-white shadow-2xl cursor-ew-resize z-20 flex items-center justify-center -translate-x-1/2"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="w-10 h-10 rounded-full bg-[#2B1A12] border-2 border-[#C9A86A] shadow-2xl flex items-center justify-center text-[#F5E6D8] transition-transform group-hover:scale-110">
              <MoveHorizontal className="w-5 h-5 text-[#E8A08A]" />
            </div>
          </div>

        </div>

        {/* Feature Badges under Slider */}
        <div className="max-w-3xl mx-auto mt-8 flex flex-wrap items-center justify-center gap-8 text-xs text-[#3D2B22] font-semibold">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E8A08A]" />
            <span>Heavy 3D Palette Knife Sculpting</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9A86A]" />
            <span>Pure 24K Gold Leaf Hand-Gilding</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#2B1A12]" />
            <span>Archival UV Sealing & White-Glove Crate</span>
          </div>
        </div>

      </div>
    </section>
  );
};
