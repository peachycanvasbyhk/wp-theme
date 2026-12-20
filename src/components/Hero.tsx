import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Pause, Eye, Sparkles } from 'lucide-react';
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

interface HeroVideoSlide {
  id: string;
  index: string;
  label: string;
  kicker: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  category: ArtCategory;
  sceneImage: string;
  productId: string;
  kenClass: string;
  particleTint: 'plaster' | 'gold' | 'sunlight';
}

const HERO_VIDEO_SLIDES: HeroVideoSlide[] = [
  {
    id: 'video-sculpting',
    index: '01',
    label: 'Sculpting Relief',
    kicker: 'Original Studio Craft · 380 GSM Belgian Linen',
    headline: 'Art sculpted by hand to breathe with your light.',
    subline:
      'Every textured canvas begins as wet marble-dust gypsum shaped live with steel palette knives—crafted to order and framed ready to hang.',
    ctaLabel: 'Shop Collection',
    category: 'all',
    sceneImage: '/assets/atelier/film_step_plaster_sculpt.jpg',
    productId: 'pc-golden-ocean-waves',
    kenClass: 'animate-ken-pan-right',
    particleTint: 'plaster',
  },
  {
    id: 'video-gold-leaf',
    index: '02',
    label: '24K Gold Leaf',
    kicker: 'Sacred Calligraphy · Italian Gold Leaf',
    headline: 'Timeless verses gilded in genuine 24K gold.',
    subline:
      'Raised Thuluth and modern Arabic script finished with delicate Italian gold leaf flakes that shimmer gently from dawn to dusk.',
    ctaLabel: 'Shop Calligraphy',
    category: 'calligraphy',
    sceneImage: '/assets/atelier/film_step_gold_leaf.jpg',
    productId: 'pc-usri-yusra-obsidian',
    kenClass: 'animate-ken-zoom-out',
    particleTint: 'gold',
  },
  {
    id: 'video-atelier-finish',
    index: '03',
    label: 'Final Varnish',
    kicker: 'Heirloom Finish · Insured Worldwide Crating',
    headline: 'Framed for calm, unforgettable interiors.',
    subline:
      'Sealed with anti-UV satin museum varnish, signed by artist HK, and custom-crated for safe doorstep delivery.',
    ctaLabel: 'Shop Botanical',
    category: 'botanical',
    sceneImage: '/assets/atelier/film_step_varnish_finish.jpg',
    productId: 'pc-gilded-magnolia-gold-frame',
    kenClass: 'animate-ken-pan-left',
    particleTint: 'sunlight',
  },
];

const SLIDE_DURATION_MS = 8000;

export const Hero: React.FC<HeroProps> = ({
  products,
  onExploreGallery,
  onSelectCategory,
  onOpenVisualizer,
  onOpenCustomStudio,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const slide = HERO_VIDEO_SLIDES[activeSlide];
  const featuredProduct =
    catalogProducts.find((p) => p.id === slide.productId) || catalogProducts[0];

  // Smooth auto-advancing film reel clock
  useEffect(() => {
    if (!isPlaying) return;
    const tickMs = 60;
    const step = (tickMs / SLIDE_DURATION_MS) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveSlide((s) => (s + 1) % HERO_VIDEO_SLIDES.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [activeSlide, isPlaying]);

  // Lightweight 60fps mobile-safe ambient light & gold-leaf particle layer (zero WebGL hang)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isMobile = window.innerWidth < 768;
    const resize = () => {
      canvas.width = canvas.clientWidth || window.innerWidth;
      canvas.height = canvas.clientHeight || window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = isMobile ? 22 : 48;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * (isMobile ? 2.0 : 2.6),
      vx: 0.14 + Math.random() * 0.42,
      vy: -0.28 + Math.random() * 0.4,
      alpha: 0.18 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const tint = HERO_VIDEO_SLIDES[activeSlide]?.particleTint;
      const baseColor =
        tint === 'gold'
          ? [235, 196, 108]
          : tint === 'plaster'
          ? [248, 240, 228]
          : [255, 224, 178];

      for (const p of particles) {
        if (isPlaying) {
          p.x += p.vx;
          p.y += p.vy + Math.sin(t * 0.0009 + p.phase) * 0.12;
        }
        if (p.x > canvas.width + 12) p.x = -12;
        if (p.y > canvas.height + 12) p.y = -12;
        if (p.y < -12) p.y = canvas.height + 12;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.0026 + p.phase);
        const a = Math.min(0.85, p.alpha * twinkle * (tint === 'gold' ? 1.25 : 0.8));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${a})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [activeSlide, isPlaying]);

  const handlePrimaryCta = () => {
    if (onSelectCategory) onSelectCategory(slide.category);
    onExploreGallery();
  };

  const selectSlide = (idx: number) => {
    setActiveSlide(idx);
    setProgress(0);
  };

  return (
    <section className="relative bg-[#120C09] text-[#FAF7F2] overflow-hidden">
      {/* Full-Page Video-Style Background Slideshow */}
      <div className="relative min-h-[82svh] sm:min-h-[88svh] lg:min-h-[calc(100svh-96px)] max-h-[960px] w-full flex flex-col justify-between overflow-hidden">
        {/* 3 Distinct Continuous Motion Background Films */}
        {HERO_VIDEO_SLIDES.map((s, idx) => {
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
                key={`${s.id}-${isCurrent ? 'active' : 'idle'}`}
                src={resolveAssetUrl(s.sceneImage)}
                alt={s.headline}
                className={`w-full h-full object-cover object-center ${
                  isCurrent ? s.kenClass : ''
                }`}
                style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}

        {/* Mobile-safe 60fps sunlit gold & dust particle layer */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Cinema Contrast Scrims + Subtle Film Grain */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F0906]/90 via-[#0F0906]/58 to-[#0F0906]/25 z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F0906]/92 via-transparent to-[#0F0906]/40 z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 film-grain-overlay opacity-50 z-10 pointer-events-none"
        />
        {/* Periodic warm sunlight shimmer sweep */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-44 bg-gradient-to-r from-transparent via-[#F6DFB0]/14 to-transparent animate-light-sweep z-10 pointer-events-none"
        />

        {/* Top Breathing Space */}
        <div className="h-10 sm:h-14 relative z-20 shrink-0" />

        {/* Foreground Content Overlay (Crisp, Editorial, Uncluttered) */}
        <div className="relative z-20 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] font-medium text-[#C9A86A]">
              {slide.kicker}
            </p>

            <h1 className="font-serif text-[42px] sm:text-[60px] lg:text-[74px] font-normal leading-[1.01] tracking-[-0.02em] text-[#FAF7F2] text-balance">
              {slide.headline}
            </h1>

            <p className="text-sm sm:text-[16px] text-[#F5E6D8]/86 font-light leading-relaxed max-w-xl">
              {slide.subline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="px-7 py-3.5 bg-[#E8A08A] hover:bg-[#d88972] text-[#1A0F0A] text-xs font-semibold tracking-wide transition-colors flex items-center gap-2.5 cursor-pointer shadow-xl group whitespace-nowrap"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onOpenVisualizer(featuredProduct)}
                className="px-6 py-3.5 bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 border border-white/30 text-[#FAF7F2] text-xs font-semibold tracking-wide transition-colors flex items-center gap-2 cursor-pointer backdrop-blur-sm whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Try on Your Wall</span>
              </button>

              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="text-xs font-medium text-[#F5E6D8]/90 hover:text-[#E8A08A] inline-flex items-center gap-1.5 underline underline-offset-8 decoration-[#C9A86A]/70 cursor-pointer transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Custom Commission</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 3-Video Film Timeline Strip + Play/Pause Control */}
        <div className="relative z-20 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-8 pt-12">
          <div className="flex items-end justify-between gap-6 border-t border-white/18 pt-4">
            <div className="grid grid-cols-3 gap-4 sm:gap-8 flex-1 max-w-2xl">
              {HERO_VIDEO_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectSlide(idx)}
                    className="group text-left space-y-2 cursor-pointer focus-visible:outline-none"
                  >
                    <div className="h-[2px] w-full bg-white/22 overflow-hidden">
                      <div
                        className="h-full bg-[#C9A86A] transition-[width] duration-75 ease-linear"
                        style={{
                          width: isActive ? `${progress}%` : idx < activeSlide ? '100%' : '0%',
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs whitespace-nowrap">
                      <span
                        className={`font-mono tabular-nums ${
                          isActive ? 'text-[#C9A86A]' : 'text-white/50 group-hover:text-white/80'
                        }`}
                      >
                        {s.index}
                      </span>
                      <span
                        className={`truncate transition-colors ${
                          isActive
                            ? 'text-[#FAF7F2] font-medium'
                            : 'text-white/60 group-hover:text-white/90'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
              className="w-10 h-10 bg-black/35 hover:bg-black/55 border border-white/25 hover:border-[#C9A86A] text-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer shrink-0 backdrop-blur-sm"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 fill-[#C9A86A] text-[#C9A86A] ml-0.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Slim Espresso Guarantee Ribbon */}
      <div className="bg-[#1F130D] text-[#F5E6D8] border-t border-[#C9A86A]/25">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-4 grid grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C9A86A] block">
              Handcrafted in Studio
            </span>
            <span className="text-[#FAF7F2]/75 font-light">Original palette-knife relief</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C9A86A] block">
              380 GSM Belgian Linen
            </span>
            <span className="text-[#FAF7F2]/75 font-light">Museum-grade archival canvas</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C9A86A] block">
              24K Italian Gold Leaf
            </span>
            <span className="text-[#FAF7F2]/75 font-light">Signed certificate by HK</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#C9A86A] block">
              Wooden-Crate Delivery
            </span>
            <span className="text-[#FAF7F2]/75 font-light">Insured local &amp; global transit</span>
          </div>
        </div>
      </div>
    </section>
  );
};
