import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Eye, Box, Sparkles } from 'lucide-react';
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

interface HeroBannerSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  category: ArtCategory;
  roomImage: string;
  isDarkTheme: boolean;
  frameHex: string;
  artPlacementClass: string;
  artworks: { id: string; aspectClass: string }[];
}

const HERO_SLIDES: HeroBannerSlide[] = [
  {
    id: 'slide-written-art',
    eyebrow: 'The Written Art · Made to Be Felt',
    headline: 'Sacred 24K Gold Calligraphy in Sculpted Relief.',
    subline:
      'Hand-troweled gypsum strokes gilded with genuine Italian gold leaf, hung ready for dramatic modern interiors.',
    ctaLabel: 'Shop Calligraphy',
    category: 'calligraphy',
    roomImage: '/assets/rooms/room_blank_charcoal_salon_1797372228184.jpg',
    isDarkTheme: true,
    frameHex: '#C9A86A',
    artPlacementClass: 'left-[35%] sm:left-[44%] md:left-[50%] right-[12%] top-[13%] flex items-center justify-center gap-4 sm:gap-6',
    artworks: [
      { id: 'pc-usri-yusra-obsidian', aspectClass: 'w-28 sm:w-40 lg:w-48 aspect-[4/5]' },
      { id: 'pc-fabi-ayyi-ar-rahman', aspectClass: 'w-28 sm:w-40 lg:w-48 aspect-[4/5]' },
    ],
  },
  {
    id: 'slide-botanical',
    eyebrow: 'Botanical Plasters · 3D Florals',
    headline: 'Tactile Magnolia & Sculpted Ivory Blooms.',
    subline:
      'Every petal is sculpted individually with marble-dust paste on 380 GSM Belgian linen so natural daylight illuminates depth.',
    ctaLabel: 'Explore Botanical',
    category: 'botanical',
    roomImage: '/assets/rooms/room_blank_parisian_wall_1797372227749.jpg',
    isDarkTheme: false,
    frameHex: '#221712',
    artPlacementClass: 'left-[36%] sm:left-[45%] right-[10%] top-[12%] flex items-center justify-center gap-4 sm:gap-5',
    artworks: [
      { id: 'pc-gilded-magnolia-gold-frame', aspectClass: 'w-26 sm:w-36 lg:w-44 aspect-[4/5]' },
      { id: 'pc-champagne-sage-foliage', aspectClass: 'w-26 sm:w-36 lg:w-44 aspect-[4/5]' },
      { id: 'pc-calla-lily-gold', aspectClass: 'hidden md:block w-26 sm:w-36 lg:w-44 aspect-[4/5]' },
    ],
  },
  {
    id: 'slide-living-linen',
    eyebrow: 'Rare Texture · Palette Knife Statements',
    headline: 'Quiet Luxury Framed for Living Spaces.',
    subline:
      'Curated neutral arches, terracotta dunes, and serene impasto waves tailored in custom widths and 7 architectural finishes.',
    ctaLabel: 'View Textured Art',
    category: 'textured',
    roomImage: '/assets/rooms/room_blank_living_linen_1797372225404.jpg',
    isDarkTheme: false,
    frameHex: '#8C6239',
    artPlacementClass: 'left-[36%] sm:left-[46%] right-[12%] top-[15%] flex items-center justify-center gap-4 sm:gap-6',
    artworks: [
      { id: 'pc-golden-ocean-waves', aspectClass: 'w-32 sm:w-44 lg:w-52 aspect-[4/5]' },
      { id: 'pc-sahara-dune-waves', aspectClass: 'w-28 sm:w-40 lg:w-44 aspect-[4/5]' },
    ],
  },
  {
    id: 'slide-bespoke-dining',
    eyebrow: 'Custom Commissions · Tailored Dimensions',
    headline: 'Made by Hand. Matched to Your Exact Wall.',
    subline:
      'Preview any painting directly on your own room photograph, customize the frame profile, or commission a bespoke heirloom dimension.',
    ctaLabel: 'Explore All 49 Works',
    category: 'all',
    roomImage: '/assets/rooms/room_blank_dining_walnut_1797372225490.jpg',
    isDarkTheme: false,
    frameHex: '#C9A86A',
    artPlacementClass: 'left-[42%] sm:left-[48%] right-[11%] top-[13%] flex items-center justify-center gap-4',
    artworks: [
      { id: 'pc-allahumma-barik-olive-relief', aspectClass: 'w-32 sm:w-44 lg:w-52 aspect-[4/5]' },
      { id: 'pc-iqra-ginkgo-walnut', aspectClass: 'hidden sm:block w-28 sm:w-36 lg:w-44 aspect-[4/5]' },
    ],
  },
];

export const Hero: React.FC<HeroProps> = ({
  products,
  onExploreGallery,
  onSelectCategory,
  onOpenVisualizer,
  onOpenCustomStudio,
  onSelectProduct,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const slide = HERO_SLIDES[activeSlide];
  const primaryProduct = catalogProducts.find((p) => p.id === slide.artworks[0].id) || catalogProducts[0];

  const handlePrimaryCta = () => {
    if (onSelectCategory) {
      onSelectCategory(slide.category);
    }
    onExploreGallery();
  };

  return (
    <section
      className="relative bg-[#1E140F] border-b border-[#D9B8A0]/60 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Width Architectural Campaign Banner Carousel */}
      <div className="relative h-[560px] sm:h-[620px] lg:h-[670px] w-full overflow-hidden">
        {HERO_SLIDES.map((s, idx) => {
          const isCurrent = idx === activeSlide;
          return (
            <div
              key={s.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Designer Interior Room Photography */}
              <img
                src={resolveAssetUrl(s.roomImage)}
                alt={s.headline}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              {/* Curated Framed Artworks Installed Directly Inside Room Perspective */}
              <div className={`hidden sm:flex absolute ${s.artPlacementClass} pointer-events-auto`}>
                {s.artworks.map((artSpec) => {
                  const prod = catalogProducts.find((p) => p.id === artSpec.id) || catalogProducts[0];
                  return (
                    <button
                      key={artSpec.id}
                      type="button"
                      onClick={() => onSelectProduct(prod)}
                      title={`Inspect ${prod.title}`}
                      className={`group relative ${artSpec.aspectClass} p-[5px] sm:p-[7px] transition-transform duration-500 hover:scale-[1.03] cursor-pointer`}
                      style={{
                        backgroundColor: s.frameHex,
                        boxShadow: '0 22px 42px -10px rgba(15, 9, 5, 0.55), 0 4px 12px rgba(0, 0, 0, 0.25)',
                      }}
                    >
                      <div className="w-full h-full bg-[#FAF7F2] p-0.5 overflow-hidden">
                        <img
                          src={resolveAssetUrl(prod.image)}
                          alt={prod.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Balanced Editorial Contrast Scrim */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 pointer-events-none ${
                  s.isDarkTheme
                    ? 'bg-gradient-to-r from-[#160E0A]/92 via-[#160E0A]/68 to-transparent sm:w-[70%]'
                    : 'bg-gradient-to-r from-[#F6F1EA]/95 via-[#F6F1EA]/78 to-transparent sm:w-[68%]'
                }`}
              />
            </div>
          );
        })}

        {/* Foreground Campaign Typography & Dual Action Controls */}
        <div className="relative z-20 h-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col justify-center">
          <div className="max-w-lg space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#C9A86A]">
                {slide.eyebrow}
              </span>
            </div>

            <h1
              className={`font-serif text-[36px] sm:text-[46px] lg:text-[56px] font-normal leading-[1.06] tracking-tight text-balance transition-colors duration-300 ${
                slide.isDarkTheme ? 'text-[#FAF7F2]' : 'text-[#2B1A12]'
              }`}
            >
              {slide.headline}
            </h1>

            <p
              className={`text-sm sm:text-[15px] font-light leading-relaxed max-w-md transition-colors duration-300 ${
                slide.isDarkTheme ? 'text-[#F5E6D8]/85' : 'text-[#3D2B22]/85'
              }`}
            >
              {slide.subline}
            </p>

            {/* Primary Campaign Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={handlePrimaryCta}
                className="px-6 py-3.5 bg-[#E8A08A] hover:bg-[#d88972] text-white text-xs font-semibold tracking-wide rounded-xl transition-all flex items-center gap-2.5 cursor-pointer shadow-lg group whitespace-nowrap"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onOpenVisualizer(primaryProduct)}
                className={`px-5 py-3.5 text-xs font-semibold tracking-wide rounded-xl transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap border ${
                  slide.isDarkTheme
                    ? 'bg-[#2B1A12]/80 hover:bg-[#2B1A12] text-[#FAF7F2] border-[#C9A86A]/60'
                    : 'bg-[#FAF7F2] hover:bg-white text-[#2B1A12] border-[#D9B8A0]'
                }`}
              >
                <Eye className="w-4 h-4 text-[#E8A08A]" />
                <span>Try on Your Wall</span>
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('studio-3d');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-4 py-3.5 text-xs font-semibold tracking-wide rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap border ${
                  slide.isDarkTheme
                    ? 'bg-transparent hover:bg-white/10 text-[#F5E6D8] border-white/25'
                    : 'bg-transparent hover:bg-[#2B1A12]/5 text-[#2B1A12] border-[#2B1A12]/25'
                }`}
              >
                <Box className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>3D WebGL View</span>
              </button>
            </div>

            {/* Quiet Commission Shortcut */}
            <div className="pt-1">
              <button
                onClick={onOpenCustomStudio}
                className={`inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4 decoration-[#C9A86A] cursor-pointer transition-colors ${
                  slide.isDarkTheme ? 'text-[#F5E6D8]/90 hover:text-[#E8A08A]' : 'text-[#3D2B22] hover:text-[#E8A08A]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Book Custom Size &amp; Verse Commission</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slide Arrows & Bottom Architectural Indicator Bar */}
        <div className="absolute bottom-5 inset-x-0 z-20">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
            {/* Clickable Named Banner Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSlide(idx)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                    activeSlide === idx
                      ? 'bg-[#2B1A12] text-white border-[#C9A86A]'
                      : slide.isDarkTheme
                      ? 'bg-black/40 text-white/80 border-white/20 hover:bg-black/65'
                      : 'bg-[#FAF7F2]/90 text-[#2B1A12] border-[#D9B8A0] hover:bg-white'
                  }`}
                >
                  0{idx + 1} · {s.eyebrow.split('·')[0].trim()}
                </button>
              ))}
            </div>

            {/* Prev / Next Carousel Controls */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                onClick={() => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                aria-label="Previous campaign banner"
                className="p-2 rounded-full bg-[#FAF7F2]/92 hover:bg-white text-[#2B1A12] border border-[#D9B8A0] shadow-md cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next campaign banner"
                className="p-2 rounded-full bg-[#FAF7F2]/92 hover:bg-white text-[#2B1A12] border border-[#D9B8A0] shadow-md cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Kaghaz-Inspired 4-Promise Signature Strip */}
      <div className="bg-[#2B1A12] text-[#F5E6D8] border-t border-[#C9A86A]/35">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C9A86A]">
              Made by Hand
            </div>
            <div className="text-[#FAF7F2]/85 font-light">
              Every impasto ridge and gilded stroke sculpted individually in studio.
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C9A86A]">
              One of a Kind
            </div>
            <div className="text-[#FAF7F2]/85 font-light">
              380 GSM Belgian linen &amp; genuine 24K Italian gold leaf finishes.
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C9A86A]">
              Signed Authenticity
            </div>
            <div className="text-[#FAF7F2]/85 font-light">
              Delivered with signed Certificate of Authenticity by artist HK.
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C9A86A]">
              Thoughtfully Crated
            </div>
            <div className="text-[#FAF7F2]/85 font-light">
              Custom reinforced wooden crating for safe domestic &amp; global transit.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
