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
  {
    src: '/assets/atelier/hero_luxury_salon_gold.jpg',
    label: 'Collector Salon',
  },
  {
    src: '/assets/atelier/film_step_plaster_sculpt.jpg',
    label: 'Sculpting Relief',
  },
  {
    src: '/assets/atelier/film_step_gold_leaf.jpg',
    label: '24K Gold Leaf',
  },
];

/**
 * Rich, vivid Light-Mode Lumen Artspace Hero:
 * - Full-bleed looping studio motion photography CLEARLY visible (zero washed-out white fade!)
 * - Crisp frosted museum cards for the centerpiece painting & floating side thumbnails
 * - Subtle scene switcher + pause/play controls
 * - Monumental edge-to-edge "Heritage In Art" wordmark over a soft light base veil for high contrast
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
    }, 5500);
    return () => window.clearInterval(id);
  }, [playing]);

  const heroArt = useMemo(() => {
    const byId = (id: string, fallbackIdx: number) =>
      catalog.find((p) => p.id === id) || catalog[fallbackIdx % catalog.length];
    return {
      center: byId('pc-gilded-magnolia-gold-frame', 0),
      leftThumb: byId('pc-usri-yusra-obsidian', 1),
      rightTop: byId('pc-golden-ocean-waves', 2),
      rightLow: byId('pc-cream-magnolia-cluster', 3),
    };
  }, [catalog]);

  return (
    <section className="relative min-h-[100svh] w-full bg-[#EFE9DF] text-[#1C1714] overflow-hidden flex flex-col justify-between pt-16 sm:pt-[78px]">
      {/* Vivid Full-Bleed Looping Studio Motion Background — Clearly Visible! */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <AnimatePresence mode="sync">
          <motion.div
            key={STUDIO_REEL[sceneIdx].src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img
              src={resolveAssetUrl(STUDIO_REEL[sceneIdx].src)}
              alt=""
              className={`w-full h-full object-cover object-center ${
                playing ? 'animate-ken-slow' : ''
              } brightness-[1.03] contrast-[1.04] saturate-[0.95]`}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>

        {/* Light architectural scrim: keeps studio view vividly visible while protecting text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/72 via-[#FAF8F4]/28 to-[#FAF8F4]/86" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F4]/68 via-transparent to-[#FAF8F4]/52" />
      </div>

      {/* Upper 3-Column Museum Composition */}
      <div className="relative z-10 max-w-[1480px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Frosted Intro Copy + Circular "Visit Gallery" + Floating Uncropped Left Plate */}
        <div className="lg:col-span-3 flex flex-col items-start justify-between space-y-6 lg:space-y-10">
          <div className="space-y-4 max-w-[260px] bg-white/78 backdrop-blur-md p-4 sm:p-5 border border-white/80 shadow-[0_14px_34px_-18px_rgba(28,23,20,0.22)]">
            <p className="text-[11.5px] leading-relaxed text-[#2F2721]">
              Hand-sculpted plaster reliefs, sacred calligraphy, and 24K gold leaf connecting
              timeless heritage with calm luxury interiors.
            </p>
            <button
              type="button"
              onClick={onExploreGallery}
              className="group inline-flex items-center gap-3 cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full border border-[#1C1714]/40 bg-white group-hover:bg-[#1C1714] group-hover:border-[#1C1714] group-hover:text-white flex items-center justify-center transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
              <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1C1714] group-hover:text-[#9E7F47] transition-colors">
                Visit Gallery
              </span>
            </button>
          </div>

          <motion.button
            type="button"
            onClick={() => onSelectProduct(heroArt.leftThumb)}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18 }}
            className="hidden lg:block group bg-white p-2 border border-white shadow-[0_22px_48px_-20px_rgba(28,23,20,0.34)] hover:-translate-y-1 transition-all cursor-pointer ml-4"
            aria-label={`Inspect ${heroArt.leftThumb.title}`}
          >
            <div className="w-[165px] h-[118px] bg-[#FAF8F4] flex items-center justify-center p-1.5">
              <img
                src={resolveAssetUrl(heroArt.leftThumb.image)}
                alt={heroArt.leftThumb.title}
                className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.button>
        </div>

        {/* Center Column: Monumental Featured Uncropped Artwork hanging straight down */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.button
            type="button"
            onClick={() => onSelectProduct(heroArt.center)}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="group bg-white p-2.5 sm:p-3.5 border border-white shadow-[0_36px_80px_-22px_rgba(28,23,20,0.42)] hover:shadow-[0_42px_92px_-20px_rgba(28,23,20,0.5)] transition-all cursor-pointer"
            aria-label={`Inspect ${heroArt.center.title}`}
          >
            <div className="w-[270px] sm:w-[355px] lg:w-[400px] h-[290px] sm:h-[365px] lg:h-[405px] bg-[#FAF8F4] flex items-center justify-center p-2">
              <img
                src={resolveAssetUrl(heroArt.center.image)}
                alt={heroArt.center.title}
                className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.button>
        </div>

        {/* Right Column: Staggered Pair of Crisp Full-Color Detail Plates + Scroll ↓ */}
        <div className="hidden lg:flex lg:col-span-3 flex-col items-end justify-between space-y-10 pt-4">
          <div className="relative w-full h-[225px]">
            <motion.button
              type="button"
              onClick={() => onSelectProduct(heroArt.rightTop)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="group absolute top-0 right-16 bg-white p-1.5 border border-white shadow-[0_18px_40px_-18px_rgba(28,23,20,0.34)] hover:z-20 hover:-translate-y-1 transition-all cursor-pointer"
              aria-label={`Inspect ${heroArt.rightTop.title}`}
            >
              <div className="w-[108px] h-[118px] bg-[#FAF8F4] flex items-center justify-center p-1">
                <img
                  src={resolveAssetUrl(heroArt.rightTop.image)}
                  alt={heroArt.rightTop.title}
                  className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => onSelectProduct(heroArt.rightLow)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="group absolute bottom-0 right-0 bg-white p-1.5 border border-white shadow-[0_20px_44px_-18px_rgba(28,23,20,0.38)] hover:z-20 hover:-translate-y-1 transition-all cursor-pointer"
              aria-label={`Inspect ${heroArt.rightLow.title}`}
            >
              <div className="w-[122px] h-[132px] bg-[#FAF8F4] flex items-center justify-center p-1">
                <img
                  src={resolveAssetUrl(heroArt.rightLow.image)}
                  alt={heroArt.rightLow.title}
                  className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-[1.04]"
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
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white text-[11px] font-medium uppercase tracking-[0.18em] text-[#1C1714] hover:text-[#9E7F47] transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Giant Edge-to-Edge Wordmark + Compact Reel Controls */}
      <div className="relative z-10 w-full px-3 sm:px-6 lg:px-10 pt-4 pb-4 overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[clamp(3.3rem,12.8vw,12rem)] font-light leading-[0.84] tracking-[-0.035em] text-[#1C1714] text-center whitespace-nowrap select-none [text-shadow:0_2px_28px_rgba(255,255,255,0.85)]"
        >
          Heritage <span className="italic font-light text-[#8D6C34]">In</span> Art
        </motion.h1>

        <div className="mt-4 pt-3 border-t border-[#1C1714]/15 flex items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.16em] text-[#2F2721]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause studio view' : 'Play studio view'}
              className="w-6 h-6 rounded-full bg-white/85 border border-[#1C1714]/25 flex items-center justify-center hover:border-[#9E7F47] cursor-pointer"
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
                      ? 'text-[#1C1714] font-semibold border-b border-[#9E7F47]'
                      : 'text-[#6E6359] hover:text-[#1C1714] hidden sm:inline'
                  }`}
                >
                  0{idx + 1} · {scene.label}
                </button>
              ))}
            </div>
          </div>
          <span className="hidden sm:inline font-medium text-[#574D45]">
            Peachy Canvas by HK · {catalog.length} Originals
          </span>
        </div>
      </div>
    </section>
  );
};
