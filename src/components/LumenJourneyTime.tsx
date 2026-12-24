import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Product } from '../types';
import { resolveAssetUrl } from '../utils/assets';

interface LumenJourneyTimeProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onExploreGallery: () => void;
}

/**
 * Pure-black dark museum editorial sequence matching Frames 3–6 & 14 of the reference video:
 * 1. "A (Journey) Through Time" with 3 staggered uncropped full-color floating works on #000000
 * 2. "Impressions Of Heritage" over a vivid 4x3 full-bleed mosaic of real paintings
 * 3. "TIMELESS MASTERPIECES" over moody dark heritage/atelier architecture fading to #000000
 */
export const LumenJourneyTime: React.FC<LumenJourneyTimeProps> = ({
  products,
  onSelectProduct,
  onExploreGallery,
}) => {
  const byId = (id: string, fallback: number) =>
    products.find((p) => p.id === id) || products[fallback % products.length];

  const journeyArt = useMemo(
    () => ({
      rightHero: byId('pc-allahu-akbar-terracotta', 0),
      lowerLeft: byId('pc-champagne-sage-foliage', 1),
      lowerCenter: byId('pc-usri-yusra-sage', 2),
    }),
    [products]
  );

  const collageArt = useMemo(() => {
    const preferred = [
      'pc-usri-yusra-sage',
      'pc-golden-ocean-waves',
      'pc-champagne-magnolia-gold',
      'pc-molten-gold-split',
      'pc-gilded-magnolia-gold-frame',
      'pc-calla-lily-gold',
      'pc-magnolia-sage-trim',
      'pc-atlantic-foam-crest',
      'pc-allahumma-barik-botanical-vein',
      'pc-usri-yusra-obsidian',
      'pc-allahu-akbar-terracotta',
      'pc-cream-magnolia-cluster',
    ];
    return preferred.map((id, i) => byId(id, i));
  }, [products]);

  const scrollToStage = () => {
    const el = document.getElementById('gallery-stage');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 2: A (Journey) Through Time — Pure Obsidian #000000 */}
      <section
        id="about"
        className="relative bg-black text-[#F4EFE6] py-24 sm:py-32 lg:py-44 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 lg:space-y-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-10"
            >
              <h2 className="font-serif text-[clamp(3rem,6.8vw,6.2rem)] font-light leading-[0.94] tracking-[-0.03em] text-[#F4EFE6]">
                <span className="block">
                  A <span className="italic font-light">(Journey)</span>
                </span>
                <span className="block italic font-light">Through Time</span>
              </h2>

              <div className="max-w-sm space-y-6 lg:ml-28">
                <p className="text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#F4EFE6]/72 font-light">
                  Step into a quiet world where sacred tradition meets contemporary artistry. Each
                  piece by Peachy Canvas by HK reveals hand-sculpted plaster reliefs, archival
                  Belgian linen, and 24K gold leaf crafted to endure across generations.
                </p>

                <button
                  type="button"
                  onClick={onExploreGallery}
                  className="group inline-flex items-center gap-3 cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-full border border-[#F4EFE6]/35 group-hover:bg-[#D6B86C] group-hover:border-[#D6B86C] group-hover:text-[#14100C] flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#F4EFE6]/85 group-hover:text-[#D6B86C] transition-colors">
                    Explore Collection
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Right Large Floating Full-Color Artwork (zero white card box!) */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(journeyArt.rightHero)}
                className="group cursor-pointer text-left focus-visible:outline-none"
                aria-label={`Inspect ${journeyArt.rightHero.title}`}
              >
                <div className="w-[250px] sm:w-[300px] lg:w-[330px] h-[310px] sm:h-[370px] lg:h-[400px] flex items-center justify-center overflow-hidden bg-[#080706] border border-white/10 group-hover:border-[#D6B86C]/60 transition-colors p-2">
                  <img
                    src={resolveAssetUrl(journeyArt.rightHero.image)}
                    alt={journeyArt.rightHero.title}
                    loading="lazy"
                    className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.04] transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="pt-2.5 flex items-baseline justify-between gap-2 text-[10.5px] text-[#A89F92]">
                  <span className="font-serif text-sm text-[#F4EFE6]/90 truncate">
                    {journeyArt.rightHero.title}
                  </span>
                  <span className="shrink-0 tabular-nums">{journeyArt.rightHero.dimensions}</span>
                </div>
              </button>
            </motion.div>
          </div>

          {/* Lower Staggered Floating Pair directly on Pure Black */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
            <motion.button
              type="button"
              onClick={() => onSelectProduct(journeyArt.lowerLeft)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-4 group cursor-pointer text-left"
              aria-label={`Inspect ${journeyArt.lowerLeft.title}`}
            >
              <div className="h-[250px] sm:h-[290px] bg-[#080706] border border-white/10 group-hover:border-[#D6B86C]/60 flex items-center justify-center p-2 transition-colors">
                <img
                  src={resolveAssetUrl(journeyArt.lowerLeft.image)}
                  alt={journeyArt.lowerLeft.title}
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.04] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-2 font-serif text-sm text-[#F4EFE6]/85 truncate">
                {journeyArt.lowerLeft.title}
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => onSelectProduct(journeyArt.lowerCenter)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.14 }}
              className="md:col-span-5 md:col-start-6 md:mt-20 group cursor-pointer text-left"
              aria-label={`Inspect ${journeyArt.lowerCenter.title}`}
            >
              <div className="h-[270px] sm:h-[330px] bg-[#080706] border border-white/10 group-hover:border-[#D6B86C]/60 flex items-center justify-center p-2 transition-colors">
                <img
                  src={resolveAssetUrl(journeyArt.lowerCenter.image)}
                  alt={journeyArt.lowerCenter.title}
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.04] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-2 flex items-baseline justify-between gap-2 text-[10.5px] text-[#A89F92]">
                <span className="font-serif text-sm text-[#F4EFE6]/85 truncate">
                  {journeyArt.lowerCenter.title}
                </span>
                <span className="shrink-0 tabular-nums">{journeyArt.lowerCenter.dimensions}</span>
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* SECTION 3: Impressions Of Heritage — Vivid 4x3 Full-Bleed Artwork Collage behind White Serif */}
      <section className="relative bg-black text-[#F4EFE6] overflow-hidden">
        <div className="relative min-h-[86svh] flex items-center justify-center py-28 px-5 sm:px-8">
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 p-2 sm:p-4 opacity-[0.82]"
          >
            {collageArt.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="bg-[#0B0A09] border border-white/8 flex items-center justify-center p-2 overflow-hidden"
              >
                <img
                  src={resolveAssetUrl(item.image)}
                  alt=""
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>

          {/* Subtle dark vignette preserving full vibrancy of paintings while keeping white serif razor crisp */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.62)_58%,rgba(0,0,0,0.92)_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center space-y-3 max-w-4xl mx-auto px-4"
          >
            <p className="font-script text-3xl sm:text-4xl text-[#F4EFE6]/95 drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              Peachy Canvas
            </p>
            <h2 className="font-serif text-[clamp(3.2rem,9vw,8rem)] font-light leading-[0.88] tracking-[-0.03em] text-white drop-shadow-[0_8px_36px_rgba(0,0,0,0.9)]">
              <span className="block">Impressions</span>
              <span className="block">
                <span className="italic font-light">Of</span> Heritage
              </span>
            </h2>
            <div className="pt-4 inline-flex items-center gap-4 text-[10.5px] font-medium tracking-[0.34em] uppercase text-[#F4EFE6]/90">
              <span>P</span>
              <span className="w-12 h-[1px] bg-[#F4EFE6]/45" aria-hidden="true" />
              <span className="text-[#D6B86C]">✦</span>
              <span className="w-12 h-[1px] bg-[#F4EFE6]/45" aria-hidden="true" />
              <span>C</span>
            </div>
          </motion.div>
        </div>

        {/* Monumental TIMELESS MASTERPIECES Band over Moody Monochrome/Sepia Atelier Backdrop */}
        <div className="relative py-28 sm:py-36 px-5 sm:px-8 text-center space-y-6 overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <img
              src={resolveAssetUrl('/assets/atelier/hero_luxury_salon_gold.jpg')}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover object-center opacity-[0.28] grayscale contrast-[1.22] brightness-[0.62]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/45 to-black" />
          </div>

          <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
            <h3 className="font-serif text-[clamp(2.9rem,8vw,7rem)] font-light uppercase leading-[0.9] tracking-[-0.025em] text-[#F4EFE6]">
              <span className="block">Timeless</span>
              <span className="block">Masterpieces</span>
            </h3>
            <p className="text-[12.5px] sm:text-sm text-[#F4EFE6]/72 max-w-md mx-auto leading-relaxed font-light">
              Each piece exhibited at Peachy Canvas by HK embodies both the visual allure and the
              quiet soul of hand-sculpted relief art.
            </p>
            <button
              type="button"
              onClick={scrollToStage}
              className="pt-3 inline-flex flex-col items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#F4EFE6]/82 hover:text-[#D6B86C] transition-colors cursor-pointer"
            >
              <span>Our Collection</span>
              <ArrowDown className="w-4 h-4 text-[#D6B86C]" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
