import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Currency, Product } from '../types';
import { resolveAssetUrl } from '../utils/assets';

interface LumenRoomSliderProps {
  products: Product[];
  currency: Currency;
  onSelectProduct: (product: Product) => void;
  onVisitGallery: () => void;
}

const SLIDE_IDS = [
  'pc-golden-ocean-waves',
  'pc-usri-yusra-obsidian',
  'pc-gilded-magnolia-gold-frame',
  'pc-usri-yusra-sage',
  'pc-calla-lily-gold',
  'pc-allahumma-barik-olive-relief',
  'pc-champagne-magnolia-gold',
  'pc-atlantic-foam-crest',
];

/**
 * Exact Iconic Lumen Artspace Gallery Floor Slider (Frames 7–9 of reference video):
 * - Deep moody charcoal architectural museum wall with subtle center spotlight
 * - Crisp warm travertine/stone perspective tiled gallery floor along bottom ~22%
 * - Single monumental uncropped masterpiece in thin matte charcoal frame above floor contact shadow
 * - Circular ← → buttons with signature solid warm gold #D6B86C fill on next/hover
 * - Oval hairline "Visit Gallery" pill with left-to-right gold wipe hover
 */
export const LumenRoomSlider: React.FC<LumenRoomSliderProps> = ({
  products,
  currency,
  onSelectProduct,
  onVisitGallery,
}) => {
  const slides = useMemo(() => {
    return SLIDE_IDS.map((id, i) => {
      return products.find((p) => p.id === id) || products[i % products.length];
    });
  }, [products]);

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const active = slides[index] || slides[0];

  const go = (delta: number) => {
    setDirection(delta >= 0 ? 1 : -1);
    setIndex((prev) => (prev + delta + slides.length) % slides.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const stage = document.getElementById('gallery-stage');
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4;
      if (!inView) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slides.length]);

  const formattedPrice =
    currency === 'USD' ? `$${active.priceUSD} USD` : `₨ ${active.pricePKR.toLocaleString()}`;

  return (
    <section
      id="gallery-stage"
      className="relative w-full min-h-[92svh] flex flex-col justify-between overflow-hidden bg-[#161616]"
    >
      {/* Moody Charcoal Gallery Wall Backdrop */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-[22%] overflow-hidden pointer-events-none">
        <img
          src={resolveAssetUrl('/assets/rooms/room_blank_charcoal_salon_1797372228184.jpg')}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-[0.42] brightness-[0.65] contrast-[1.08]"
          referrerPolicy="no-referrer"
        />
        {/* Subtle overhead gallery spotlight behind centered frame */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(244,239,230,0.12)_0%,rgba(22,22,24,0.68)_48%,rgba(10,10,11,0.95)_100%)]" />
      </div>

      {/* Crisp Warm Stone/Travertine Perspective Tiled Gallery Floor */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[22%] pointer-events-none border-t border-white/15 overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #52514E 0%, #6D6B66 44%, #4B4945 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,250,240,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,18,16,0.34) 1px, transparent 1px)',
            backgroundSize: '210px 56px',
            transform: 'perspective(360px) rotateX(60deg) scale(1.75)',
            transformOrigin: '50% 0%',
          }}
        />
        {/* Soft realistic contact shadow beneath the centered standing frame */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] max-w-[82%] h-14 bg-gradient-to-b from-black/72 to-transparent blur-md" />
      </div>

      {/* Top Centered Active Artwork Title + ↗ View Artwork */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-16 sm:pt-20 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32 }}
            className="space-y-2"
          >
            <h2 className="font-serif text-[clamp(1.85rem,3.8vw,2.9rem)] font-light text-[#F4EFE6] leading-tight">
              {active.title}
            </h2>
            <div className="flex items-center justify-center gap-4 text-[10.5px] uppercase tracking-[0.18em]">
              <button
                type="button"
                onClick={() => onSelectProduct(active)}
                className="group inline-flex items-center gap-2 text-[#F4EFE6]/82 hover:text-[#D6B86C] transition-colors cursor-pointer"
              >
                <span className="w-5 h-5 rounded-full border border-[#F4EFE6]/35 group-hover:bg-[#D6B86C] group-hover:border-[#D6B86C] group-hover:text-[#14100C] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-2.5 h-2.5" />
                </span>
                <span>View Artwork</span>
              </button>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="font-mono text-[#D6B86C] tabular-nums">{formattedPrice}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Single Monumental Uncropped Framed Masterpiece above the Tiled Floor */}
      <div className="relative z-10 flex-1 flex items-end justify-center px-6 pb-[8svh] sm:pb-[10svh] pt-6">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.button
            key={active.id}
            type="button"
            custom={direction}
            onClick={() => onSelectProduct(active)}
            initial={{ opacity: 0, x: direction * 68, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -68, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-[#121110] p-1 border-[8px] sm:border-[10px] border-[#1F1D1B] shadow-[0_38px_80px_-14px_rgba(0,0,0,0.92),0_16px_28px_-6px_rgba(0,0,0,0.65)] cursor-pointer transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-none"
            aria-label={`Open details for ${active.title}`}
          >
            <div className="flex items-center justify-center bg-[#0C0B0A]">
              <img
                src={resolveAssetUrl(active.image)}
                alt={active.title}
                className="max-h-[45svh] sm:max-h-[52svh] max-w-[80vw] sm:max-w-[540px] w-auto h-auto object-contain block"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.button>
        </AnimatePresence>
      </div>

      {/* Bottom Floor Bar: ← → Gold Active Arrows + Oval Gold-Wipe Visit Gallery Pill */}
      <div className="relative z-20 max-w-[1480px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous masterpiece"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#F4EFE6]/45 bg-black/25 hover:bg-[#D6B86C] hover:border-[#D6B86C] hover:text-[#14100C] text-[#F4EFE6] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next masterpiece"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D6B86C] bg-[#D6B86C] hover:bg-[#E4C982] text-[#14100C] flex items-center justify-center transition-colors cursor-pointer shadow-[0_6px_22px_rgba(214,184,108,0.3)]"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="ml-2 font-mono text-[10.5px] tracking-[0.18em] text-[#F4EFE6]/78 tabular-nums">
            0{index + 1} / 0{slides.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onVisitGallery}
          className="lumen-gold-wipe px-6 py-2.5 rounded-full border border-[#F4EFE6]/45 hover:border-[#D6B86C] bg-black/25 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#F4EFE6] hover:text-[#14100C] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Visit Gallery</span>
        </button>
      </div>
    </section>
  );
};
