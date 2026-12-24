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
 * Exact Dark Obsidian Sections 5 & 6 matching Frames 10, 11, 13 of the reference video:
 * - Monumental "PEACHY CANVAS" faint outline watermark + angled 3D perspective dark gallery collage
 *   sweeping behind giant thin "2026" numerals and centered white serif mission copy
 * - "Reflection ———— Of Art" header with horizontal staggered exhibition strip directly on #000000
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
      {/* SECTION 5A: Whisper Outlined PEACHY CANVAS Watermark on Pure Black */}
      <section className="relative bg-black text-[#F4EFE6] pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 text-center space-y-6 select-none">
          <div className="font-serif text-[clamp(2.8rem,9.2vw,8.6rem)] font-light uppercase leading-[0.88] tracking-[0.04em] lumen-stroke-text">
            <span className="block">Peachy</span>
            <span className="block">Canvas</span>
          </div>
          <div className="inline-flex items-center gap-4 text-[10px] tracking-[0.34em] uppercase text-[#F4EFE6]/45">
            <span>P</span>
            <span className="w-10 h-[1px] bg-white/20" aria-hidden="true" />
            <span className="text-[#D6B86C]">✦</span>
            <span className="w-10 h-[1px] bg-white/20" aria-hidden="true" />
            <span>C</span>
          </div>
        </div>
      </section>

      {/* SECTION 5B: Angled 3D Perspective Dark Gallery Collage + Giant "2026" Arch Mission Band */}
      <section className="relative bg-black text-[#F4EFE6] py-28 sm:py-36 lg:py-48 overflow-hidden">
        {/* Angled 3D Gallery Wall Collage receding smoothly into obsidian dark */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
        >
          <div
            className="grid grid-cols-3 sm:grid-cols-4 gap-5 w-[135vw] max-w-[1900px] opacity-[0.42]"
            style={{
              transform: 'perspective(1100px) rotateX(28deg) rotateZ(-22deg) scale(1.18)',
            }}
          >
            {bgTiles.map((p) => (
              <div
                key={p.id}
                className="aspect-square bg-[#0D0C0B] border-[4px] border-[#1F1C19] shadow-[0_24px_48px_rgba(0,0,0,0.85)] flex items-center justify-center p-2"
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
        </div>

        {/* Soft black radial mask blending top, bottom, and sides seamlessly into #000000 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,0,0,0.34)_0%,rgba(0,0,0,0.72)_56%,rgba(0,0,0,0.98)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent"
        />

        {/* Monumental Faint Outlined "2026" Year Numerals */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
        >
          <span className="font-serif text-[clamp(8rem,30vw,28rem)] font-light tracking-[-0.04em] lumen-stroke-text opacity-55 leading-none">
            2026
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="relative z-10 max-w-2xl mx-auto px-6 text-center space-y-5"
        >
          <p className="text-[10.5px] uppercase tracking-[0.3em] text-[#D6B86C]">Our Mission</p>
          <p className="font-serif text-2xl sm:text-3xl lg:text-[36px] font-light leading-[1.38] text-[#F4EFE6] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            To preserve and craft timeless relief art — inviting collectors to live with the quiet
            depth of sacred calligraphy, sculpted plaster, and 24K gold leaf in modern spaces.
          </p>
        </motion.div>
      </section>

      {/* SECTION 6: Reflection ———— Of Art Staggered Exhibition Strip */}
      <section className="relative bg-black text-[#F4EFE6] py-20 sm:py-28 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="flex items-center gap-5 sm:gap-8">
            <h2 className="font-serif text-[clamp(2.4rem,6vw,5.4rem)] font-light leading-none tracking-[-0.025em] text-[#F4EFE6] shrink-0">
              Reflection
            </h2>
            <div className="h-[1px] flex-1 bg-white/30" aria-hidden="true" />
            <span className="font-serif italic text-[clamp(2.4rem,6vw,5.4rem)] font-light leading-none tracking-[-0.02em] text-[#F4EFE6] shrink-0">
              Of Art
            </span>
          </div>

          <div className="flex items-start gap-8 sm:gap-12 overflow-x-auto no-scrollbar pb-6 pt-2 snap-x snap-mandatory -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
            {reflectionItems.map((product, idx) => {
              const offsetClass = idx % 2 === 1 ? 'mt-12 sm:mt-20' : 'mt-0';
              return (
                <button
                  key={`${product.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className={`snap-start shrink-0 w-[225px] sm:w-[270px] group text-left cursor-pointer space-y-3 focus-visible:outline-none ${offsetClass}`}
                >
                  <div className="w-full h-[245px] sm:h-[290px] bg-[#0A0908] border border-white/10 group-hover:border-[#D6B86C]/65 transition-colors flex items-center justify-center p-3">
                    <img
                      src={resolveAssetUrl(product.image)}
                      alt={product.title}
                      loading="lazy"
                      className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-0.5 px-0.5">
                    <h3 className="font-serif text-lg sm:text-xl font-light text-[#F4EFE6] group-hover:text-[#D6B86C] transition-colors truncate">
                      {product.title}
                    </h3>
                    <p className="text-[11px] text-[#A89F92]">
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
              className="group inline-flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#F4EFE6]/82 hover:text-[#D6B86C] border-b border-white/25 hover:border-[#D6B86C] pb-1 transition-colors cursor-pointer"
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
