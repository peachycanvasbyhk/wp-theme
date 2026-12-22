import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Play, Pause, ArrowDown } from 'lucide-react';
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

interface LumenSlide {
  id: string;
  index: string;
  label: string;
  eyebrow: string;
  titleLine1: string;
  titleItalic: string;
  subtitle: string;
  ctaLabel: string;
  category: ArtCategory;
  image: string;
  productId: string;
  kenClass: string;
}

const LUMEN_SLIDES: LumenSlide[] = [
  {
    id: 'lumen-1',
    index: '01',
    label: 'Sculpted Relief',
    eyebrow: 'Peachy Canvas Atelier · Original Works by HK',
    titleLine1: 'Quiet Heritage.',
    titleItalic: 'Crafted in Relief.',
    subtitle:
      'A personal curation of hand-sculpted plaster calligraphy, 24K Italian gold leaf, and tactile linen canvases made to hold the light of a room.',
    ctaLabel: 'Enter Gallery',
    category: 'all',
    image: '/assets/atelier/film_step_plaster_sculpt.jpg',
    productId: 'pc-usri-yusra-obsidian',
    kenClass: 'animate-ken-slow',
  },
  {
    id: 'lumen-2',
    index: '02',
    label: '24K Gold Leaf',
    eyebrow: 'The Written Art · Sacred Calligraphy',
    titleLine1: 'Luminous Script.',
    titleItalic: 'Gilded by Hand.',
    subtitle:
      'Timeless Arabic verses raised in mineral gypsum and burnished gently with genuine Italian gold leaf flakes for serene modern sanctuaries.',
    ctaLabel: 'Shop Calligraphy',
    category: 'calligraphy',
    image: '/assets/atelier/film_step_gold_leaf.jpg',
    productId: 'pc-fabi-ayyi-ar-rahman',
    kenClass: 'animate-ken-zoom-out',
  },
  {
    id: 'lumen-3',
    index: '03',
    label: 'The Exhibition',
    eyebrow: 'Botanical Plasters & Coastal Impasto',
    titleLine1: 'Living Texture.',
    titleItalic: 'Enduring Calm.',
    subtitle:
      'Delicate sculpted magnolias and serene mineral waves sealed in archival satin varnish, signed by HK, and custom-crated for worldwide delivery.',
    ctaLabel: 'Explore Works',
    category: 'botanical',
    image: '/assets/atelier/film_step_varnish_finish.jpg',
    productId: 'pc-gilded-magnolia-gold-frame',
    kenClass: 'animate-ken-pan-right',
  },
];

const SLIDE_DURATION_MS = 8500;

export const Hero: React.FC<HeroProps> = ({
  products,
  onExploreGallery,
  onSelectCategory,
  onOpenVisualizer,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const slide = LUMEN_SLIDES[activeSlide];
  const featuredProduct =
    catalogProducts.find((p) => p.id === slide.productId) || catalogProducts[0];

  useEffect(() => {
    if (!isPlaying) return;
    const tickMs = 60;
    const step = (tickMs / SLIDE_DURATION_MS) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveSlide((s) => (s + 1) % LUMEN_SLIDES.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [activeSlide, isPlaying]);

  // Feather-light ambient floating golden dust motes (60fps mobile-safe)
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

    const motes = Array.from({ length: isMobile ? 16 : 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.7 + Math.random() * 1.9,
      vx: 0.08 + Math.random() * 0.25,
      vy: -0.2 + Math.random() * 0.28,
      alpha: 0.14 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        if (isPlaying) {
          m.x += m.vx;
          m.y += m.vy + Math.sin(t * 0.0008 + m.phase) * 0.08;
        }
        if (m.x > canvas.width + 8) m.x = -8;
        if (m.y > canvas.height + 8) m.y = -8;
        if (m.y < -8) m.y = canvas.height + 8;

        const twinkle = 0.5 + 0.5 * Math.sin(t * 0.0022 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(218, 186, 118, ${m.alpha * twinkle})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [isPlaying]);

  const selectSlide = (idx: number) => {
    setActiveSlide(idx);
    setProgress(0);
  };

  const handleEnterGallery = () => {
    if (onSelectCategory) onSelectCategory(slide.category);
    onExploreGallery();
  };

  const scrollToJourney = () => {
    const el = document.getElementById('our-journey');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#0D0B0A] text-[#F4EFE8] overflow-hidden">
      {/* Full-Viewport Museum Entrance Stage */}
      <div className="relative min-h-[86svh] sm:min-h-[92svh] lg:min-h-[calc(100svh-96px)] max-h-[980px] w-full flex flex-col justify-between overflow-hidden">
        {/* 3 Cross-Fading Atmospheric Background Film Scenes */}
        {LUMEN_SLIDES.map((s, idx) => {
          const isCurrent = idx === activeSlide;
          return (
            <div
              key={s.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1200 ease-out ${
                isCurrent ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                key={`${s.id}-${isCurrent ? 'play' : 'idle'}`}
                src={resolveAssetUrl(s.image)}
                alt={`${s.titleLine1} ${s.titleItalic}`}
                className={`w-full h-full object-cover object-center ${
                  isCurrent ? s.kenClass : ''
                }`}
                style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}

        {/* Subtle Floating Gold Dust Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Deep Lumen Gallery Radial Vignette & Vertical Scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0D0B0A]/58 z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A] via-transparent to-[#0D0B0A]/70 z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 film-grain-overlay opacity-45 z-10 pointer-events-none"
        />

        {/* Top Breathing Space */}
        <div className="h-14 sm:h-16 relative z-20 shrink-0" />

        {/* Centered Monumental Museum Title (Lumen Artspace Signature) */}
        <div className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] font-medium text-[#C9A86A]">
                {slide.eyebrow}
              </p>

              <h1 className="font-serif text-[46px] sm:text-[72px] lg:text-[90px] font-light leading-[0.98] tracking-[-0.025em] text-[#F4EFE8] text-balance">
                <span className="block">{slide.titleLine1}</span>
                <span className="block italic text-[#EED9C4] font-light">{slide.titleItalic}</span>
              </h1>

              <p className="text-xs sm:text-[15px] text-[#F4EFE8]/78 font-light leading-relaxed max-w-xl mx-auto">
                {slide.subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 pt-3">
                <button
                  type="button"
                  onClick={handleEnterGallery}
                  className="px-8 py-3.5 bg-[#F4EFE8] hover:bg-[#E8A08A] text-[#0D0B0A] text-xs font-semibold uppercase tracking-[0.2em] transition-colors inline-flex items-center gap-2.5 cursor-pointer"
                >
                  <span>{slide.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenVisualizer(featuredProduct)}
                  className="text-xs uppercase tracking-[0.2em] font-medium text-[#F4EFE8]/88 hover:text-[#C9A86A] underline underline-offset-8 decoration-[#C9A86A]/65 transition-colors cursor-pointer"
                >
                  Try on Your Wall
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimalist Bottom Exhibition Bar (Chapters + Scroll Cue + Pause) */}
        <div className="relative z-20 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-10 pb-8 pt-10">
          <div className="border-t border-white/15 pt-4 flex items-center justify-between gap-6">
            {/* 3 Hairline Slide Progress Selectors */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 flex-1 max-w-md">
              {LUMEN_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectSlide(idx)}
                    className="text-left space-y-1.5 cursor-pointer group focus-visible:outline-none"
                  >
                    <div className="h-[1px] w-full bg-white/22 overflow-hidden">
                      <div
                        className="h-full bg-[#C9A86A] transition-[width] duration-75 ease-linear"
                        style={{
                          width: isActive ? `${progress}%` : idx < activeSlide ? '100%' : '0%',
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase whitespace-nowrap">
                      <span
                        className={`font-mono tabular-nums ${
                          isActive ? 'text-[#C9A86A]' : 'text-white/40 group-hover:text-white/75'
                        }`}
                      >
                        {s.index}
                      </span>
                      <span
                        className={`hidden sm:inline ${
                          isActive ? 'text-[#F4EFE8]' : 'text-white/45 group-hover:text-white/80'
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Controls: Quiet Scroll Cue + Play/Pause */}
            <div className="flex items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={scrollToJourney}
                className="hidden md:inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#F4EFE8]/70 hover:text-[#C9A86A] transition-colors cursor-pointer"
              >
                <span>Our Journey</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause background scenes' : 'Play background scenes'}
                className="w-9 h-9 border border-white/22 hover:border-[#C9A86A] text-[#F4EFE8] flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A] ml-0.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
