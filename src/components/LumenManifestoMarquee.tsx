import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { resolveAssetUrl } from '../utils/assets';

interface LumenManifestoMarqueeProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const MARQUEE_WORDS = [
  'Sacred Calligraphy',
  'Sculpted Plaster',
  '24K Gold Leaf',
  'Belgian Linen',
  'Botanical Relief',
  'Original Works by HK',
];

/**
 * Light-mode Lumen Artspace monumental manifesto prose + edge-to-edge uncropped artwork strip
 * + giant outlined/solid serif marquee moving in opposite direction.
 */
export const LumenManifestoMarquee: React.FC<LumenManifestoMarqueeProps> = ({
  products,
  onSelectProduct,
}) => {
  const showcaseRow = useMemo(() => {
    const picked = products.slice(0, 10);
    return [...picked, ...picked];
  }, [products]);

  return (
    <section
      id="about"
      className="bg-white text-[#1C1714] py-24 lg:py-36 overflow-hidden border-t border-[#E7E0D7]"
    >
      {/* Monumental Centered Editorial Manifesto */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 text-center space-y-8 mb-20 lg:mb-28">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="text-[11px] uppercase tracking-[0.28em] text-[#9E7F47] font-medium"
        >
          About the Gallery
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[clamp(1.9rem,3.9vw,3.4rem)] font-light leading-[1.24] tracking-[-0.015em] text-[#1C1714] text-balance"
        >
          Born from a deep appreciation for{' '}
          <span className="italic text-[#9E7F47]">sacred script</span> and tactile plasterwork,
          Peachy Canvas bridges timeless craftsmanship with calm modern interiors — shaping every
          original slowly by hand on{' '}
          <span className="italic text-[#9E7F47]">Belgian linen</span> and illuminating it with
          genuine 24K Italian gold leaf.
        </motion.h2>
      </div>

      {/* Edge-to-Edge Infinite Artwork Exhibition Strip — 100% Uncropped (object-contain) */}
      <div className="relative mb-12 lg:mb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10"
        />

        <div className="animate-marquee-slow items-end gap-5 sm:gap-7 px-4">
          {showcaseRow.map((product, idx) => (
            <button
              key={`${product.id}-${idx}`}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group relative shrink-0 w-[235px] sm:w-[275px] text-left cursor-pointer focus-visible:outline-none"
            >
              <div className="w-full h-[270px] sm:h-[310px] bg-[#FAF8F4] border border-[#E7E0D7] group-hover:border-[#9E7F47]/65 transition-colors flex items-center justify-center p-4">
                <img
                  src={resolveAssetUrl(product.image)}
                  alt={product.title}
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-3 flex items-baseline justify-between gap-3">
                <span className="font-serif text-base text-[#1C1714] group-hover:text-[#9E7F47] transition-colors truncate">
                  {product.title}
                </span>
                <span className="text-[10px] text-[#6E6359] shrink-0 tabular-nums">
                  {product.dimensions}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Counter-Scrolling Giant Outlined & Espresso Editorial Serif Marquee */}
      <div className="border-y border-[#E7E0D7] py-6 sm:py-8 overflow-hidden bg-[#FAF8F4]/55">
        <div className="animate-marquee-reverse items-center">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="mx-8 sm:mx-12 font-serif text-4xl sm:text-6xl lg:text-7xl font-light whitespace-nowrap inline-flex items-center gap-8 sm:gap-12"
            >
              <span className={idx % 2 === 0 ? 'text-[#1C1714]' : 'lumen-stroke-text italic'}>
                {word}
              </span>
              <span aria-hidden="true" className="text-[#9E7F47] text-2xl sm:text-3xl font-light">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
