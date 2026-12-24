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
 * Rich, high-visibility Light-Mode Video Sections 2 & 3:
 * - "A (Journey) Through Time" over sunlit Parisian plaster molding gallery wall
 * - "Impressions Of Heritage" over vivid, crisp 10-artwork gallery collage wall
 * - "TIMELESS MASTERPIECES" over warm gold-leaf studio texture backdrop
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
      lowerWide: byId('pc-allahumma-barik-olive-relief', 2),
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
    ];
    return preferred.map((id, i) => byId(id, i));
  }, [products]);

  const scrollToStage = () => {
    const el = document.getElementById('gallery-stage');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* SECTION 2: A (Journey) Through Time over Sunlit Parisian Molding Wall */}
      <section
        id="about"
        className="relative bg-[#F6F1E8] text-[#1C1714] py-24 sm:py-32 lg:py-40 border-b border-[#E0D6C6] overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src={resolveAssetUrl('/assets/rooms/room_blank_parisian_wall_1797372227749.jpg')}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-center opacity-[0.42] contrast-[1.04]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/72 via-[#F7F2E9]/45 to-[#FAF8F4]/80" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 lg:space-y-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              <h2 className="font-serif text-[clamp(3rem,6.8vw,6rem)] font-light leading-[0.94] tracking-[-0.03em] text-[#1C1714] [text-shadow:0_2px_20px_rgba(255,255,255,0.7)]">
                <span className="block">
                  A <span className="italic font-light text-[#8D6C34]">(Journey)</span>
                </span>
                <span className="block">Through Time</span>
              </h2>

              <div className="max-w-md space-y-6 lg:ml-14 bg-white/80 backdrop-blur-md p-6 border border-white shadow-[0_18px_42px_-24px_rgba(28,23,20,0.2)]">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#3B322B]">
                  Step into a serene world where sacred tradition meets tactile artistry. Every
                  canvas by Peachy Canvas by HK reveals hand-sculpted plaster reliefs, archival
                  Belgian linen, and 24K Italian gold leaf crafted to endure across generations.
                </p>

                <button
                  type="button"
                  onClick={onExploreGallery}
                  className="group inline-flex items-center gap-3 cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-full border border-[#1C1714]/35 bg-white group-hover:bg-[#1C1714] group-hover:border-[#1C1714] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1C1714] group-hover:text-[#9E7F47] transition-colors">
                    Explore Collection
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Staggered Right Vertical Artwork Plate (100% Uncropped) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(journeyArt.rightHero)}
                className="group bg-white p-4 sm:p-5 border border-white shadow-[0_30px_68px_-24px_rgba(28,23,20,0.34)] transition-all hover:-translate-y-1 cursor-pointer text-left"
              >
                <div className="w-[240px] sm:w-[290px] h-[300px] sm:h-[360px] bg-[#FAF8F4] flex items-center justify-center p-2">
                  <img
                    src={resolveAssetUrl(journeyArt.rightHero.image)}
                    alt={journeyArt.rightHero.title}
                    loading="lazy"
                    className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.03] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="pt-3 flex items-baseline justify-between gap-2 text-[11px] text-[#6E6359]">
                  <span className="font-serif text-sm text-[#1C1714] truncate">
                    {journeyArt.rightHero.title}
                  </span>
                  <span className="shrink-0 tabular-nums">{journeyArt.rightHero.dimensions}</span>
                </div>
              </button>
            </motion.div>
          </div>

          {/* Lower Staggered Floating Pair */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <motion.button
              type="button"
              onClick={() => onSelectProduct(journeyArt.lowerLeft)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-4 group bg-white p-3.5 border border-white shadow-[0_26px_58px_-24px_rgba(28,23,20,0.3)] hover:-translate-y-1 transition-all cursor-pointer text-left"
            >
              <div className="h-[260px] sm:h-[300px] bg-[#FAF8F4] flex items-center justify-center p-2">
                <img
                  src={resolveAssetUrl(journeyArt.lowerLeft.image)}
                  alt={journeyArt.lowerLeft.title}
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.03] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-2.5 text-[11px] font-serif text-sm text-[#1C1714] truncate">
                {journeyArt.lowerLeft.title}
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => onSelectProduct(journeyArt.lowerWide)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="md:col-span-7 md:col-start-6 md:mt-14 group bg-white p-4 border border-white shadow-[0_28px_62px_-24px_rgba(28,23,20,0.32)] hover:-translate-y-1 transition-all cursor-pointer text-left"
            >
              <div className="h-[220px] sm:h-[290px] flex items-center justify-center bg-white p-2">
                <img
                  src={resolveAssetUrl(journeyArt.lowerWide.image)}
                  alt={journeyArt.lowerWide.title}
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-3 flex items-baseline justify-between gap-2 text-[11px] text-[#6E6359]">
                <span className="font-serif text-base text-[#1C1714] truncate">
                  {journeyArt.lowerWide.title}
                </span>
                <span className="shrink-0 tabular-nums">{journeyArt.lowerWide.dimensions}</span>
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* SECTION 3: Impressions Of Heritage — Vivid, Visible 10-Artwork Collage Wall */}
      <section className="relative bg-[#F5EFE5] text-[#1C1714] overflow-hidden border-b border-[#E0D6C6]">
        <div className="relative min-h-[82svh] flex items-center justify-center py-24 px-5 sm:px-8">
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 p-3 sm:p-5 opacity-95"
          >
            {collageArt.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="bg-white border border-white shadow-[0_14px_32px_-16px_rgba(28,23,20,0.22)] flex items-center justify-center p-2.5 overflow-hidden"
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

          {/* Focused center halo ONLY behind text — outer paintings stay vivid and crystal clear! */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.92)_0%,rgba(250,248,244,0.72)_34%,rgba(250,248,244,0.18)_70%,rgba(250,248,244,0.3)_100%)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center space-y-4 max-w-4xl mx-auto px-6 py-8 sm:py-10"
          >
            <p className="font-script text-3xl sm:text-4xl text-[#8D6C34]">Peachy Canvas</p>
            <h2 className="font-serif text-[clamp(3.2rem,8.5vw,7.4rem)] font-light leading-[0.9] tracking-[-0.03em] text-[#1C1714] [text-shadow:0_2px_24px_rgba(255,255,255,0.95)]">
              <span className="block">Impressions</span>
              <span className="block italic text-[#8D6C34]">Of Heritage</span>
            </h2>
            <div className="pt-3 inline-flex items-center gap-4 text-[11px] font-medium tracking-[0.34em] uppercase text-[#2F2721]">
              <span>P</span>
              <span className="w-12 h-[1px] bg-[#9E7F47]" aria-hidden="true" />
              <span className="text-[#8D6C34]">✦</span>
              <span className="w-12 h-[1px] bg-[#9E7F47]" aria-hidden="true" />
              <span>C</span>
            </div>
          </motion.div>
        </div>

        {/* Monumental TIMELESS MASTERPIECES Band over Warm Atelier Gold Texture */}
        <div className="relative border-t border-[#E0D6C6] py-24 sm:py-32 px-5 sm:px-8 text-center space-y-6 overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <img
              src={resolveAssetUrl('/assets/atelier/film_step_gold_leaf.jpg')}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover object-center opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/78 via-[#FAF8F4]/60 to-[#FAF8F4]/86" />
          </div>

          <div className="relative z-10 space-y-6">
            <h3 className="font-serif text-[clamp(2.8rem,7.8vw,6.8rem)] font-light uppercase leading-[0.92] tracking-[-0.025em] text-[#1C1714] [text-shadow:0_2px_20px_rgba(255,255,255,0.85)]">
              <span className="block">Timeless</span>
              <span className="block text-[#8D6C34]">Masterpieces</span>
            </h3>
            <p className="text-sm sm:text-[15px] text-[#2F2721] max-w-md mx-auto leading-relaxed font-medium">
              Each piece exhibited at Peachy Canvas by HK embodies both visual quietude and the
              living depth of hand-troweled relief art.
            </p>
            <button
              type="button"
              onClick={scrollToStage}
              className="pt-2 inline-flex flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C1714] hover:text-[#8D6C34] transition-colors cursor-pointer"
            >
              <span>Our Collection</span>
              <ArrowDown className="w-4 h-4 text-[#8D6C34]" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
