import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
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

interface HeroChapter {
  id: string;
  index: string;
  tabLabel: string;
  kicker: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  category: ArtCategory;
  backdropImage: string;
  kenClass: string;
  productId: string;
  frameColor: string;
  frameBorderHighlight: string;
  plateCaption: string;
}

const HERO_CHAPTERS: HeroChapter[] = [
  {
    id: 'salon',
    index: '01',
    tabLabel: 'The Salon',
    kicker: 'Hand-Sculpted Relief · 24K Italian Gold Leaf',
    headline: 'Art shaped by hand to live with your light.',
    subline:
      'Monumental plaster calligraphy and textured linen canvases crafted individually in our atelier, delivered framed and ready to hang.',
    ctaLabel: 'Explore Collection',
    category: 'all',
    backdropImage: '/assets/atelier/hero_luxury_salon_gold.jpg',
    kenClass: 'animate-ken-slow',
    productId: 'pc-usri-yusra-obsidian',
    frameColor: '#B8924E',
    frameBorderHighlight: '#E6CA8E',
    plateCaption: 'Plate 01 · Usri Yusra Obsidian · 30" × 40"',
  },
  {
    id: 'sculpting',
    index: '02',
    tabLabel: 'Sculpting',
    kicker: 'Marble-Dust Gypsum · Palette Knife Relief',
    headline: 'Every ridge carries the artist’s steady hand.',
    subline:
      'Layered mineral impasto waves built with steel palette knives on 380 GSM Belgian linen so natural daylight sculpts shifting shadows.',
    ctaLabel: 'Shop Textured Art',
    category: 'textured',
    backdropImage: '/assets/atelier/film_step_plaster_sculpt.jpg',
    kenClass: 'animate-ken-pan-right',
    productId: 'pc-golden-ocean-waves',
    frameColor: '#6D4A2E',
    frameBorderHighlight: '#B0845C',
    plateCaption: 'Plate 02 · Golden Ocean Waves · 30" × 40"',
  },
  {
    id: 'gilding',
    index: '03',
    tabLabel: 'Gold Leaf',
    kicker: 'The Written Art · Sacred Calligraphy',
    headline: 'Timeless verses gilded in genuine gold leaf.',
    subline:
      'Raised Thuluth and minimalist Arabic calligraphy burnished with delicate Italian gold leaf flakes for calm, unmistakable presence.',
    ctaLabel: 'Shop Calligraphy',
    category: 'calligraphy',
    backdropImage: '/assets/atelier/film_step_gold_leaf.jpg',
    kenClass: 'animate-ken-zoom-out',
    productId: 'pc-fabi-ayyi-ar-rahman',
    frameColor: '#1E1510',
    frameBorderHighlight: '#524034',
    plateCaption: 'Plate 03 · Surah Ar-Rahman Relief · 36" × 48"',
  },
  {
    id: 'botanical',
    index: '04',
    tabLabel: 'The Atelier',
    kicker: 'Botanical Plasters · Quiet Luxury',
    headline: 'Sculpted ivory blooms framed for serene rooms.',
    subline:
      'Delicate hand-formed magnolias, olive branches, and matte architectural frames proportioned for living rooms, majlis walls, and suites.',
    ctaLabel: 'Shop Botanical',
    category: 'botanical',
    backdropImage: '/assets/atelier/atelier_moody_canvas_stage.jpg',
    kenClass: 'animate-ken-pan-left',
    productId: 'pc-gilded-magnolia-gold-frame',
    frameColor: '#C9A86A',
    frameBorderHighlight: '#EBD39D',
    plateCaption: 'Plate 04 · Gilded Magnolia Relief · 30" × 40"',
  },
];

const SLIDE_DURATION_MS = 7000;

export const Hero: React.FC<HeroProps> = ({
  products,
  onExploreGallery,
  onSelectCategory,
  onOpenVisualizer,
  onSelectProduct,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 40 });
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;
    setProgress(0);
    const tickMs = 70;
    const step = (tickMs / SLIDE_DURATION_MS) * 100;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveSlide((s) => (s + 1) % HERO_CHAPTERS.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);
    return () => window.clearInterval(interval);
  }, [activeSlide, isPaused]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 10,
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 40 });

  const chapter = HERO_CHAPTERS[activeSlide];
  const featuredProduct =
    catalogProducts.find((p) => p.id === chapter.productId) || catalogProducts[0];

  const handlePrimaryCta = () => {
    if (onSelectCategory) onSelectCategory(chapter.category);
    onExploreGallery();
  };

  const scrollToAtelierFilm = () => {
    const el = document.getElementById('atelier-film');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const goToSlide = (idx: number) => {
    setActiveSlide(idx);
    setProgress(0);
  };

  return (
    <section
      className="relative bg-[#140D0A] text-[#FAF7F2] border-b border-[#C9A86A]/35 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        resetTilt();
      }}
    >
      {/* Full-Viewport Cinematic Architectural Stage */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        className="relative min-h-[600px] sm:min-h-[660px] lg:h-[calc(100vh-102px)] lg:min-h-[660px] lg:max-h-[820px] w-full overflow-hidden flex flex-col justify-between"
      >
        {/* Cross-fading Full-Bleed Cinema Photographs with Slow Ken Burns */}
        {HERO_CHAPTERS.map((s, idx) => {
          const isCurrent = idx === activeSlide;
          return (
            <div
              key={s.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isCurrent ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                key={`${s.id}-${isCurrent ? 'on' : 'off'}`}
                src={resolveAssetUrl(s.backdropImage)}
                alt={s.headline}
                className={`w-full h-full object-cover object-center ${
                  isCurrent ? s.kenClass : ''
                }`}
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}

        {/* Measured Cinema Contrast Scrims + Subtle Film Grain */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#120B08]/92 via-[#120B08]/64 to-[#120B08]/28 z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#120B08]/90 via-transparent to-[#120B08]/35 z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 film-grain-overlay opacity-55 z-10 pointer-events-none"
        />

        {/* Top Spacer for Visual Balance */}
        <div className="h-8 sm:h-10 relative z-20 shrink-0" />

        {/* Central Asymmetric Editorial Split: Typography Left · Floating Framed Masterpiece Right */}
        <div className="relative z-20 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Clean Museum Typography */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] font-medium text-[#C9A86A]">
              {chapter.kicker}
            </p>

            <h1 className="font-serif text-[40px] sm:text-[56px] lg:text-[68px] font-normal leading-[1.03] tracking-[-0.02em] text-[#FAF7F2] max-w-2xl text-balance">
              {chapter.headline}
            </h1>

            <p className="text-sm sm:text-[15px] text-[#F5E6D8]/82 font-light leading-relaxed max-w-lg">
              {chapter.subline}
            </p>

            {/* Primary + Watch-Artist-Paint Dual Actions (Clean & Restrained) */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handlePrimaryCta}
                className="px-7 py-3.5 bg-[#E8A08A] hover:bg-[#d88972] text-[#1A0F0A] text-xs font-semibold tracking-wide transition-colors flex items-center gap-2.5 cursor-pointer shadow-lg group whitespace-nowrap shrink-0"
              >
                <span>{chapter.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={scrollToAtelierFilm}
                className="px-5 py-3.5 bg-[#FAF7F2]/8 hover:bg-[#FAF7F2]/16 border border-[#C9A86A]/55 text-[#FAF7F2] text-xs font-medium tracking-wide transition-colors flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 text-[#C9A86A] fill-[#C9A86A]" />
                <span>Watch Artist Paint</span>
              </button>

              <button
                onClick={() => onOpenVisualizer(featuredProduct)}
                className="text-xs font-medium text-[#F5E6D8]/85 hover:text-[#E8A08A] underline underline-offset-8 decoration-[#C9A86A]/65 transition-colors cursor-pointer whitespace-nowrap"
              >
                Try on Your Wall
              </button>
            </div>
          </div>

          {/* Right: Interactive 3D Parallax Floating Museum Artwork Specimen */}
          <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-center pr-2">
            <div
              className="relative group"
              style={{
                perspective: '1200px',
              }}
            >
              <button
                type="button"
                onClick={() => onSelectProduct(featuredProduct)}
                aria-label={`Inspect ${featuredProduct.title}`}
                className="relative block cursor-pointer text-left transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Realistic Sculpted Architectural Frame */}
                <div
                  className="relative p-[11px] w-[300px] xl:w-[340px] aspect-[4/5] transition-shadow duration-500"
                  style={{
                    background: `linear-gradient(145deg, ${chapter.frameBorderHighlight} 0%, ${chapter.frameColor} 45%, #1A110C 100%)`,
                    boxShadow:
                      '0 38px 70px -18px rgba(0, 0, 0, 0.78), 0 12px 28px -8px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.28)',
                  }}
                >
                  {/* Warm Recessed Gallery Mat */}
                  <div className="relative w-full h-full bg-[#F5EFE6] p-2.5 overflow-hidden shadow-inner">
                    <img
                      src={resolveAssetUrl(featuredProduct.image)}
                      alt={featuredProduct.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />

                    {/* Cursor-driven soft gallery spotlight sheen */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-50 group-hover:opacity-75"
                      style={{
                        background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 244, 220, 0.28) 0%, transparent 58%)`,
                      }}
                    />

                    {/* Periodic ambient light sweep across varnish */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-light-sweep pointer-events-none"
                    />
                  </div>
                </div>

                {/* Unboxed Museum Plate Caption */}
                <div className="mt-4 flex items-center justify-between gap-4 text-[11px] text-[#F5E6D8]/80 font-light tracking-wide">
                  <span className="truncate">{chapter.plateCaption}</span>
                  <span className="text-[#C9A86A] font-medium whitespace-nowrap group-hover:underline underline-offset-4">
                    Inspect →
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Hairline Chapter Progress Bar */}
        <div className="relative z-20 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-7 pt-6">
          <div className="flex items-end justify-between gap-6 border-t border-white/15 pt-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 flex-1">
              {HERO_CHAPTERS.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className="group text-left space-y-2 cursor-pointer focus-visible:outline-none"
                  >
                    {/* Hairline live progress track */}
                    <div className="h-[2px] w-full bg-white/18 overflow-hidden">
                      <div
                        className="h-full bg-[#C9A86A] transition-[width] duration-75 ease-linear"
                        style={{
                          width: isActive ? `${progress}%` : idx < activeSlide ? '100%' : '0%',
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[11px] whitespace-nowrap">
                      <span
                        className={`font-mono tabular-nums ${
                          isActive ? 'text-[#C9A86A]' : 'text-white/45 group-hover:text-white/75'
                        }`}
                      >
                        {s.index}
                      </span>
                      <span
                        className={`transition-colors ${
                          isActive
                            ? 'text-[#FAF7F2] font-medium'
                            : 'text-white/55 group-hover:text-white/85'
                        }`}
                      >
                        {s.tabLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  goToSlide((activeSlide - 1 + HERO_CHAPTERS.length) % HERO_CHAPTERS.length)
                }
                aria-label="Previous chapter"
                className="w-9 h-9 border border-white/25 hover:border-[#C9A86A] text-[#FAF7F2] hover:text-[#C9A86A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goToSlide((activeSlide + 1) % HERO_CHAPTERS.length)}
                aria-label="Next chapter"
                className="w-9 h-9 border border-white/25 hover:border-[#C9A86A] text-[#FAF7F2] hover:text-[#C9A86A] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Clean 4-Column Espresso Atelier Promise Strip */}
      <div className="bg-[#23150E] text-[#F5E6D8] border-t border-[#C9A86A]/25">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div className="space-y-0.5">
            <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A86A]">
              Made by Hand
            </div>
            <div className="text-[#FAF7F2]/80 font-light">
              Every impasto ridge sculpted live in our studio with steel palette knives.
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A86A]">
              One of a Kind
            </div>
            <div className="text-[#FAF7F2]/80 font-light">
              380 GSM Belgian linen &amp; genuine 24K Italian gold leaf finishes.
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A86A]">
              Signed Authenticity
            </div>
            <div className="text-[#FAF7F2]/80 font-light">
              Delivered with a numbered Certificate of Authenticity signed by HK.
            </div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A86A]">
              Thoughtfully Crated
            </div>
            <div className="text-[#FAF7F2]/80 font-light">
              Reinforced custom wooden crating with insured domestic &amp; global transit.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
