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
 * Iconic Lumen Artspace Gallery Floor Slider with a real architectural museum wall backdrop,
 * warm spotlighting, and crisp perspective limestone tiled floor underneath the standing masterpiece.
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
      className="relative w-full min-h-[92svh] flex flex-col justify-between overflow-hidden border-b border-[#D6CBB8] bg-[#EDE6D9]"
    >
      {/* Real Architectural Linen Salon Wall Backdrop (clearly visible with soft museum spotlight!) */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-[21%] overflow-hidden pointer-events-none">
        <img
          src={resolveAssetUrl('/assets/rooms/room_blank_living_linen_1797372225404.jpg')}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-70 scale-[1.02]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.68)_0%,rgba(243,236,225,0.48)_52%,rgba(220,210,194,0.65)_100%)]" />
      </div>

      {/* Crisp Perspective Tiled Limestone Museum Floor */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[21%] pointer-events-none border-t border-[#C8BBA6] overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #D9CEBC 0%, #E7DFD2 40%, #D2C6B3 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(28,23,20,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,23,20,0.16) 1px, transparent 1px)',
            backgroundSize: '180px 52px',
            transform: 'perspective(340px) rotateX(58deg) scale(1.7)',
            transformOrigin: '50% 0%',
          }}
        />
        {/* Ground contact shadow directly beneath centered framed artwork */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] max-w-[78%] h-14 bg-gradient-to-b from-[#1C1714]/28 to-transparent blur-md" />
      </div>

      {/* Top Centered Active Artwork Title + "↗ View Artwork" */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-16 sm:pt-20 text-center space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="space-y-2.5 inline-block bg-white/75 backdrop-blur-md px-7 py-4 border border-white/90 shadow-[0_14px_34px_-20px_rgba(28,23,20,0.22)]"
          >
            <h2 className="font-serif text-[clamp(1.9rem,4.4vw,3.2rem)] font-light text-[#1C1714] leading-tight">
              {active.title}
            </h2>
            <div className="flex items-center justify-center gap-5 text-[11px] uppercase tracking-[0.18em]">
              <button
                type="button"
                onClick={() => onSelectProduct(active)}
                className="group inline-flex items-center gap-2 text-[#1C1714] hover:text-[#9E7F47] transition-colors cursor-pointer font-semibold"
              >
                <span className="w-6 h-6 rounded-full border border-[#1C1714]/35 bg-white group-hover:bg-[#1C1714] group-hover:text-white flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
                <span>View Artwork</span>
              </button>
              <span aria-hidden="true" className="text-[#B8AC9B]">
                ·
              </span>
              <span className="font-mono text-[#8D6C34] font-semibold tabular-nums">
                {formattedPrice}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Center Single Monumental Framed Masterpiece Standing Above Gallery Floor */}
      <div className="relative z-10 flex-1 flex items-end justify-center px-6 pb-[7svh] sm:pb-[9svh] pt-6">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.button
            key={active.id}
            type="button"
            custom={direction}
            onClick={() => onSelectProduct(active)}
            initial={{ opacity: 0, x: direction * 64, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction * -64, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-white p-2.5 sm:p-3 border-[7px] sm:border-[10px] border-[#1E1815] shadow-[0_42px_74px_-22px_rgba(28,23,20,0.48),0_14px_26px_-8px_rgba(28,23,20,0.28)] cursor-pointer transition-transform duration-500 hover:-translate-y-1"
            aria-label={`Open details for ${active.title}`}
          >
            <div className="flex items-center justify-center bg-[#FAF8F4] p-2 sm:p-3">
              <img
                src={resolveAssetUrl(active.image)}
                alt={active.title}
                className="max-h-[43svh] sm:max-h-[50svh] max-w-[78vw] sm:max-w-[540px] w-auto h-auto object-contain block"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.button>
        </AnimatePresence>
      </div>

      {/* Bottom Floor Bar */}
      <div className="relative z-20 max-w-[1480px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous masterpiece"
            className="w-10 h-10 rounded-full bg-white border border-[#1C1714]/30 hover:bg-[#1C1714] hover:border-[#1C1714] hover:text-white text-[#1C1714] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next masterpiece"
            className="w-10 h-10 rounded-full bg-white border border-[#1C1714]/30 hover:bg-[#1C1714] hover:border-[#1C1714] hover:text-white text-[#1C1714] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="ml-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[#2F2721] tabular-nums bg-white/80 px-2.5 py-1 rounded-full">
            0{index + 1} / 0{slides.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onVisitGallery}
          className="px-6 py-2.5 rounded-full bg-white border border-[#1C1714]/35 hover:bg-[#1C1714] hover:border-[#1C1714] hover:text-white text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1714] transition-colors cursor-pointer whitespace-nowrap shadow-sm"
        >
          Visit Gallery
        </button>
      </div>
    </section>
  );
};
