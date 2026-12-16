import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, MoveHorizontal, Brush, Compass } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface TextureRevealProps {
  onOpenCustomStudio?: () => void;
  onOpenVisualizer?: () => void;
}

export const TextureReveal: React.FC<TextureRevealProps> = ({
  onOpenCustomStudio,
  onOpenVisualizer,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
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
    <section id="craft" className="py-16 lg:py-24 bg-[#FAF7F2] relative overflow-hidden border-y border-[#D9B8A0]/50">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Atelier Transformation Story + Bespoke CTA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E8A08A]">
              Atelier Technique · Before &amp; After
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1A12] leading-tight text-balance">
              From Wet Gypsum Relief to Finished 24K Gold Leaf.
            </h2>
            <p className="text-sm text-[#3D2B22]/80 font-light leading-relaxed">
              Every piece starts with heavy marble-dust plaster sculpted by palette knife on 380 GSM Belgian linen, then finished with hand-applied Italian gold leaf and matte anti-UV archival varnish.
            </p>

            {/* Clean inline material spec specs (zero decorative pills) */}
            <div className="pt-2 space-y-2.5 border-t border-[#D9B8A0]/50 text-xs text-[#3D2B22]">
              <div className="flex items-center justify-between py-1 border-b border-[#D9B8A0]/30">
                <span className="font-semibold text-[#2B1A12]">Relief Compound</span>
                <span className="text-[#3D2B22]/75">Gypsum &amp; Marble Quartz Paste</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-[#D9B8A0]/30">
                <span className="font-semibold text-[#2B1A12]">Gilding Leaf</span>
                <span className="text-[#3D2B22]/75">Genuine 24K Gold Flakes</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="font-semibold text-[#2B1A12]">Transit Protection</span>
                <span className="text-[#3D2B22]/75">Custom Wooden Crate &amp; Insurance</span>
              </div>
            </div>

            {/* Integrated Bespoke Commission Actions */}
            {(onOpenCustomStudio || onOpenVisualizer) && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {onOpenCustomStudio && (
                  <button
                    onClick={onOpenCustomStudio}
                    className="px-5 py-3 bg-[#2B1A12] hover:bg-[#3D2B22] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center gap-2 shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                    <span>Commission Custom Size</span>
                  </button>
                )}
                {onOpenVisualizer && (
                  <button
                    onClick={onOpenVisualizer}
                    className="px-5 py-3 bg-[#F5E6D8] hover:bg-[#ebd9c8] border border-[#D9B8A0] text-[#2B1A12] text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Compass className="w-3.5 h-3.5 text-[#E8A08A]" />
                    <span>Launch Wall Simulator</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: Interactive Before/After Split Viewer */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onMouseDown={() => {
                isDragging.current = true;
              }}
              onMouseUp={() => {
                isDragging.current = false;
              }}
              onMouseLeave={() => {
                isDragging.current = false;
              }}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative aspect-16/10 rounded-2xl overflow-hidden shadow-xl border border-[#C9A86A]/45 bg-[#2B1A12] select-none cursor-ew-resize group"
            >
              {/* Base Layer: Work in Progress */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                <img
                  src={resolveAssetUrl('/assets/aistudio/1000100476_8dae2520.jpg')}
                  alt="Work in progress sculpting 3D impasto plaster with palette knife"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-[#2B1A12]/90 text-white text-[11px] px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 border border-white/15">
                  <Brush className="w-3.5 h-3.5 text-[#E8A08A]" />
                  <span>Before · Wet Impasto Sculpting</span>
                </div>
              </div>

              {/* Top Layer: Completed Razor-Sharp Framed Masterpiece */}
              <div
                className="absolute inset-0 overflow-hidden bg-[#FAF7F2]"
                style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
              >
                <img
                  src={resolveAssetUrl('/assets/clean/pc-usri-yusra-obsidian.jpg')}
                  alt="Completed 24K gold leaf calligraphy masterpiece"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 right-4 bg-[#C9A86A] text-[#2B1A12] text-[11px] px-3 py-1.5 rounded-lg font-bold shadow-md flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#2B1A12]" />
                  <span>After · 24K Gold Leaf Finish</span>
                </div>
              </div>

              {/* Divider Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-xl cursor-ew-resize z-20 flex items-center justify-center -translate-x-1/2"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="w-9 h-9 rounded-full bg-[#2B1A12] border-2 border-[#C9A86A] shadow-xl flex items-center justify-center text-[#F5E6D8] transition-transform group-hover:scale-110">
                  <MoveHorizontal className="w-4 h-4 text-[#E8A08A]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
