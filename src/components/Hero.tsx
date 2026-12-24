import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react';
import { ArtCategory, Currency, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';

interface HeroProps {
  currency: Currency;
  products?: Product[];
  onExploreGallery: () => void;
  onSelectCategory?: (category: ArtCategory) => void;
  onOpenVisualizer: (product?: Product) => void;
  onOpenCustomStudio: () => void;
  onOpenArtAdvisor: () => void;
  onSelectProduct: (product: Product) => void;
}

const STUDIO_REEL = [
  { src: '/assets/atelier/atelier_moody_canvas_stage.jpg', label: 'Gallery Stage' },
  { src: '/assets/atelier/hero_luxury_salon_gold.jpg', label: 'Gold Salon' },
  { src: '/assets/atelier/film_step_plaster_sculpt.jpg', label: 'Sculpting Relief' },
];

/**
 * Exact Dark Obsidian Lumen Artspace Hero matching the reference video:
 * - Moody dark textured gallery canvas wall fading seamlessly to pure #000000
 * - Subtle looping dark atelier background reel with crisp contrast
 * - Giant full-color uncropped centerpiece masterpiece hanging down from top center
 * - Muted monochrome left & right floating detail thumbnails (bloom full color on hover!)
 * - Monumental edge-to-edge white serif "Heritage In Art" spanning full viewport width
 */
export const Hero: React.FC<HeroProps> = ({
  products,
  onExploreGallery,
  onSelectProduct,
}) => {
  const catalog = products && products.length > 0 ? products : PRODUCTS;
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % STUDIO_REEL.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [playing]);

  const heroArt = useMemo(() => {
    const byId = (id: string, fallbackIdx: number) =>
      catalog.find((p) => p.id === id) || catalog[fallbackIdx % catalog.length];
    return {
      center: byId('pc-allahu-akbar-terracotta', 0),
      leftThumb: byId('pc-usri-yusra-obsidian', 1),
      rightTop: byId('pc-golden-ocean-waves', 2),
      rightLow: byId('pc-cream-magnolia-cluster', 3),
    };
  }, [catalog]);

  return (
    <section className="relative min-h-[100svh] w-full bg-black text-[#F4EFE6] overflow-hidden flex flex-col justify-between pt-16 sm:pt-[74px]">
      {/* Subtle Dark Atmospheric Studio Reel Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <AnimatePresence mode="sync">
          <motion.div
            key={STUDIO_REEL[sceneIdx].src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img
              src={resolveAssetUrl(STUDIO_REEL[sceneIdx].src)}
              alt=""
              className={`w-full h-full object-cover object-center opacity-[0.26] brightness-[0.7] contrast-[1.18] ${
                playing ? 'animate-ken-slow' : ''
              }`}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_34%,rgba(26,22,18,0.18)_0%,rgba(0,0,0,0.72)_62%,rgba(0,0,0,0.98)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black" />
      </div>

      {/* Upper 3-Column Museum Composition */}
      <div className="relative z-10 max-w-[1480px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-2 sm:pt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
        {/* Left Column: Intro Copy + ↗ Visit Gallery + Muted Monochrome Floating Thumb */}
        <div className="lg:col-span-3 flex flex-col items-start justify-between space-y-6 lg:space-y-12 pt-4 lg:pt-8">
          <div className="space-y-4 max-w-[235px]">
            <p className="text-[11px] leading-relaxed text-[#F4EFE6]/72 font-light">
              Hand-sculpted plaster reliefs, sacred calligraphy, and 24K gold leaf connecting
              timeless heritage with contemporary spaces.
            </p>
            <button
              type="button"
              onClick={onExploreGallery}
              className="group inline-flex items-center gap-2.5 cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full border border-[#F4EFE6]/35 group-hover:bg-[#D6B86C] group-hover:border-[#D6B86C] group-hover:text-[#14100C] flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
              <span className="text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#F4EFE6]/90 group-hover:text-[#D6B86C] transition-colors">
                Visit Gallery
              </span>
            </button>
          </div>

          <motion.button
            type="button"
            onClick={() => onSelectProduct(heroArt.leftThumb)}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="hidden lg:block group cursor-pointer ml-4 transition-transform duration-500 hover:-translate-y-1"
            aria-label={`Inspect ${heroArt.leftThumb.title}`}
          >
            <div className="w-[156px] h-[112px] bg-[#0B0A09] border border-white/10 group-hover:border-[#D6B86C]/60 flex items-center justify-center p-1.5 shadow-[0_24px_48px_rgba(0,0,0,0.85)] transition-colors">
              <img
                src={resolveAssetUrl(heroArt.leftThumb.image)}
                alt={heroArt.leftThumb.title}
                className="max-w-full max-h-full w-auto h-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.button>
        </div>

        {/* Center Column: HUGE Full-Color Masterpiece Hanging Straight Down from Top Center */}
        <div className="lg:col-span-6 flex justify-center items-start">
          <motion.button
            type="button"
            onClick={() => onSelectProduct(heroArt.center)}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="group relative cursor-pointer focus-visible:outline-none"
            aria-label={`Inspect ${heroArt.center.title}`}
          >
            <div className="relative bg-[#110E0C] border border-white/14 p-1.5 sm:p-2 shadow-[0_40px_110px_rgba(0,0,0,0.95),0_0_90px_rgba(214,184,108,0.08)]">
              <div className="w-[270px] sm:w-[340px] lg:w-[390px] h-[300px] sm:h-[385px] lg:h-[435px] bg-[#080706] flex items-center justify-center overflow-hidden">
                <img
                  src={resolveAssetUrl(heroArt.center.image)}
                  alt={heroArt.center.title}
                  className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.button>
        </div>

        {/* Right Column: Two Staggered Monochrome Thumbs (color on hover) + Scroll ↓ */}
        <div className="hidden lg:flex lg:col-span-3 flex-col items-end justify-between space-y-10 pt-8">
          <div className="relative w-full h-[235px]">
            <motion.button
              type="button"
              onClick={() => onSelectProduct(heroArt.rightTop)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.28 }}
              className="group absolute top-0 right-16 cursor-pointer hover:z-20 transition-transform duration-500 hover:-translate-y-1"
              aria-label={`Inspect ${heroArt.rightTop.title}`}
            >
              <div className="w-[106px] h-[116px] bg-[#0B0A09] border border-white/10 group-hover:border-[#D6B86C]/60 flex items-center justify-center p-1 shadow-[0_20px_42px_rgba(0,0,0,0.85)] transition-colors">
                <img
                  src={resolveAssetUrl(heroArt.rightTop.image)}
                  alt={heroArt.rightTop.title}
                  className="max-w-full max-h-full w-auto h-auto object-contain grayscale opacity-55 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => onSelectProduct(heroArt.rightLow)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.36 }}
              className="group absolute bottom-0 right-0 cursor-pointer hover:z-20 transition-transform duration-500 hover:-translate-y-1"
              aria-label={`Inspect ${heroArt.rightLow.title}`}
            >
              <div className="w-[118px] h-[128px] bg-[#0B0A09] border border-white/10 group-hover:border-[#D6B86C]/60 flex items-center justify-center p-1 shadow-[0_22px_46px_rgba(0,0,0,0.85)] transition-colors">
                <img
                  src={resolveAssetUrl(heroArt.rightLow.image)}
                  alt={heroArt.rightLow.title}
                  className="max-w-full max-h-full w-auto h-auto object-contain grayscale opacity-55 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.button>
          </div>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('about');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-[#F4EFE6]/72 hover:text-[#D6B86C] transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Giant Edge-to-Edge White Serif "Heritage In Art" + Subtle Reel Controls */}
      <div className="relative z-10 w-full px-3 sm:px-6 lg:px-8 pt-2 pb-4 overflow-hidden -mt-6 sm:-mt-12 lg:-mt-16">
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[clamp(3.3rem,13.6vw,13rem)] font-light leading-[0.82] tracking-[-0.035em] text-[#F4EFE6] text-center whitespace-nowrap select-none drop-shadow-[0_14px_40px_rgba(0,0,0,0.85)]"
        >
          Heritage <span className="italic font-light">In</span> Art
        </motion.h1>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.18em] text-[#F4EFE6]/60">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause ambient reel' : 'Play ambient reel'}
              className="w-6 h-6 rounded-full border border-white/25 hover:border-[#D6B86C] hover:text-[#D6B86C] flex items-center justify-center cursor-pointer transition-colors"
            >
              {playing ? <Pause className="w-2.5 h-2.5" /> : <Play className="w-2.5 h-2.5 ml-0.5" />}
            </button>
            <div className="flex items-center gap-3">
              {STUDIO_REEL.map((scene, idx) => (
                <button
                  key={scene.src}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className={`cursor-pointer transition-colors ${
                    idx === sceneIdx
                      ? 'text-[#F4EFE6] border-b border-[#D6B86C]'
                      : 'text-[#F4EFE6]/45 hover:text-[#F4EFE6] hidden sm:inline'
                  }`}
                >
                  0{idx + 1} · {scene.label}
                </button>
              ))}
            </div>
          </div>
          <span className="hidden sm:inline text-[#F4EFE6]/55">
            Peachy Canvas by HK · {catalog.length} Originals
          </span>
        </div>
      </div>
    </section>
  );
};
