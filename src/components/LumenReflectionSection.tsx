import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { resolveAssetUrl } from '../utils/assets';

interface LumenReflectionSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onExploreGallery: () => void;
}

/**
 * Rich Light-Mode Video Sections 5 & 6:
 * - Vivid visible studio collage glowing behind the giant "2026 / PEACHY CANVAS" arch mission band
 * - Warm travertine gallery wash behind "Reflection — Of Art" staggered horizontal strip
 */
export const LumenReflectionSection: React.FC<LumenReflectionSectionProps> = ({
  products,
  onSelectProduct,
  onExploreGallery,
}) => {
  const reflectionItems = useMemo(() => {
    const picked = [
      'pc-usri-yusra-sage',
      'pc-golden-ocean-waves',
      'pc-champagne-sage-foliage',
      'pc-gilded-magnolia-gold-frame',
      'pc-molten-gold-split',
      'pc-calla-lily-gold',
      'pc-atlantic-foam-crest',
      'pc-magnolia-sage-trim',
    ];
    return picked.map((id, i) => products.find((p) => p.id === id) || products[i % products.length]);
  }, [products]);

  const bgTiles = useMemo(() => products.slice(0, 12), [products]);

  return (
    <>
      {/* SECTION 5: Giant Watermark "2026" & Mission Arch Band over Vivid Gallery Collage */}
      <section className="relative bg-[#F3ECE0] text-[#1C1714] py-28 sm:py-36 lg:py-44 overflow-hidden border-b border-[#DDD3C3]">
        {/* Vivid Tiled Gallery Collage Backdrop (clearly visible!) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 p-4 opacity-58 scale-[1.03]"
        >
          {bgTiles.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-white shadow-[0_12px_28px_-14px_rgba(28,23,20,0.2)] flex items-center justify-center p-2"
            >
              <img
                src={resolveAssetUrl(p.image)}
                alt=""
                loading="lazy"
                className="max-w-full max-h-full w-auto h-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>

        {/* Focused light alabaster center veil so mission copy pops effortlessly */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.94)_0%,rgba(250,246,238,0.78)_44%,rgba(243,236,224,0.34)_82%)]"
        />

        {/* Curved Architectural Arch Framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 left-1/2 -translate-x-1/2 w-[90vw] max-w-[1060px] border-x border-[#9E7F47]/35 rounded-[50%/18%]"
        />

        {/* Giant Watermark Brand + Year */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none overflow-hidden"
        >
          <span className="font-serif text-[clamp(3.2rem,9vw,8rem)] font-light tracking-[0.06em] uppercase text-[#1C1714]/[0.07] leading-none">
            Peachy Canvas
          </span>
          <span className="font-serif text-[clamp(6.5rem,24vw,20rem)] font-light tracking-[-0.04em] text-[#1C1714]/[0.06] leading-[0.82] -mt-4">
            2026
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-2xl mx-auto px-6 text-center space-y-5"
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#8D6C34] font-semibold">
            Our Mission
          </p>
          <p className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-light leading-[1.4] text-[#1C1714]">
            To preserve and craft timeless relief art — inviting collectors to live with the quiet
            beauty of sacred calligraphy, sculpted plaster, and 24K gold leaf in contemporary spaces.
          </p>
          <div className="pt-2 inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-[#3B322B]">
            <span>P</span>
            <span className="w-8 h-[1px] bg-[#9E7F47]" aria-hidden="true" />
            <span className="text-[#8D6C34]">✦</span>
            <span className="w-8 h-[1px] bg-[#9E7F47]" aria-hidden="true" />
            <span>C</span>
          </div>
        </motion.div>
      </section>

      {/* SECTION 6: Reflection ———— Of Art over Warm Atelier Plaster Wash */}
      <section className="relative bg-[#FAF8F4] text-[#1C1714] py-24 sm:py-32 border-b border-[#E0D6C6] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src={resolveAssetUrl('/assets/atelier/film_step_plaster_sculpt.jpg')}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-center opacity-[0.22]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/78 via-[#FAF8F4]/58 to-[#FFFFFF]/88" />
        </div>

        <div className="relative z-10 max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="flex items-center gap-5 sm:gap-8">
            <h2 className="font-serif text-[clamp(2.4rem,6vw,5.2rem)] font-light leading-none tracking-[-0.025em] text-[#1C1714] shrink-0">
              Reflection
            </h2>
            <div className="h-[1px] flex-1 bg-[#1C1714]/28" aria-hidden="true" />
            <span className="font-serif italic text-[clamp(2.4rem,6vw,5.2rem)] font-light leading-none tracking-[-0.02em] text-[#8D6C34] shrink-0">
              Of Art
            </span>
          </div>

          <div className="flex items-start gap-7 sm:gap-10 overflow-x-auto no-scrollbar pb-6 pt-2 snap-x snap-mandatory -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            {reflectionItems.map((product, idx) => {
              const offsetClass = idx % 2 === 1 ? 'mt-12 sm:mt-20' : 'mt-0';
              return (
                <button
                  key={`${product.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className={`snap-start shrink-0 w-[230px] sm:w-[270px] group text-left cursor-pointer space-y-3 focus-visible:outline-none ${offsetClass}`}
                >
                  <div className="w-full h-[250px] sm:h-[295px] bg-white border border-white group-hover:border-[#9E7F47]/65 transition-colors flex items-center justify-center p-4 shadow-[0_22px_48px_-24px_rgba(28,23,20,0.28)]">
                    <img
                      src={resolveAssetUrl(product.image)}
                      alt={product.title}
                      loading="lazy"
                      className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-0.5 bg-white/70 backdrop-blur-xs px-2.5 py-1.5">
                    <h3 className="font-serif text-xl font-normal text-[#1C1714] group-hover:text-[#9E7F47] transition-colors truncate">
                      {product.title}
                    </h3>
                    <p className="text-[11px] text-[#5E544B]">
                      {product.categoryLabel} · {product.dimensions}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onExploreGallery}
              className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1714] hover:text-[#8D6C34] border-b border-[#1C1714]/35 hover:border-[#8D6C34] pb-1 transition-colors cursor-pointer"
            >
              <span>Browse Full {products.length}-Work Catalog</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
