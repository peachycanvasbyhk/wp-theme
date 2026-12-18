import React, { useRef, useState } from 'react';
import { ArrowRight, Play, Eye } from 'lucide-react';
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

interface GalleryMood {
  id: string;
  label: string;
  category: ArtCategory;
  swatchHex: string;
  archPhoto: string;
  mainArtworkId: string;
  secondaryArtworkId: string;
  frameMain: string;
  frameHighlight: string;
  frameSecondary: string;
  captionMain: string;
  captionSub: string;
}

const GALLERY_MOODS: GalleryMood[] = [
  {
    id: 'obsidian-gold',
    label: 'Obsidian & 24K Gold',
    category: 'calligraphy',
    swatchHex: '#B8924E',
    archPhoto: '/assets/atelier/hero_luxury_salon_gold.jpg',
    mainArtworkId: 'pc-usri-yusra-obsidian',
    secondaryArtworkId: 'pc-fabi-ayyi-ar-rahman',
    frameMain: '#B8924E',
    frameHighlight: '#E6CA8E',
    frameSecondary: '#1E1510',
    captionMain: 'Usri Yusra Obsidian',
    captionSub: '30" × 40" · Raised Gold Leaf',
  },
  {
    id: 'ivory-botanical',
    label: 'Ivory Botanicals',
    category: 'botanical',
    swatchHex: '#D8C7B2',
    archPhoto: '/assets/rooms/room_blank_parisian_wall_1797372227749.jpg',
    mainArtworkId: 'pc-gilded-magnolia-gold-frame',
    secondaryArtworkId: 'pc-champagne-sage-foliage',
    frameMain: '#2D211A',
    frameHighlight: '#614D40',
    frameSecondary: '#C9A86A',
    captionMain: 'Gilded Magnolia Relief',
    captionSub: '30" × 40" · Hand-Sculpted Floral',
  },
  {
    id: 'sand-impasto',
    label: 'Warm Sand & Oceans',
    category: 'textured',
    swatchHex: '#C28A70',
    archPhoto: '/assets/rooms/room_blank_living_linen_1797372225404.jpg',
    mainArtworkId: 'pc-golden-ocean-waves',
    secondaryArtworkId: 'pc-sahara-dune-waves',
    frameMain: '#7E5738',
    frameHighlight: '#BA916A',
    frameSecondary: '#D8C3A8',
    captionMain: 'Golden Ocean Waves',
    captionSub: '30" × 40" · Mineral Impasto',
  },
];

export const Hero: React.FC<HeroProps> = ({
  products,
  onExploreGallery,
  onSelectCategory,
  onOpenVisualizer,
  onSelectProduct,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;
  const [activeMoodIdx, setActiveMoodIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 45, gy: 35 });
  const showcaseRef = useRef<HTMLDivElement>(null);

  const mood = GALLERY_MOODS[activeMoodIdx];
  const mainArt = catalogProducts.find((p) => p.id === mood.mainArtworkId) || catalogProducts[0];
  const secondaryArt =
    catalogProducts.find((p) => p.id === mood.secondaryArtworkId) ||
    catalogProducts[1] ||
    catalogProducts[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!showcaseRef.current) return;
    const rect = showcaseRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 6,
      ry: (nx - 0.5) * 8,
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 45, gy: 35 });

  const handleShopMood = () => {
    if (onSelectCategory) onSelectCategory(mood.category);
    onExploreGallery();
  };

  const scrollToFilm = () => {
    const el = document.getElementById('atelier-film');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#FAF7F2] text-[#2B1A12] border-b border-[#D9B8A0]/60 overflow-hidden">
      {/* Bright Sunlit Asymmetric Editorial Composition */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-14 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Spacious Museum Editorial Typography */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] font-semibold text-[#A88252]">
              Peachy Canvas Atelier · Handcrafted in Studio
            </p>

            <h1 className="font-serif text-[44px] sm:text-[56px] xl:text-[66px] font-normal leading-[1.02] tracking-[-0.02em] text-[#2B1A12] text-balance">
              Quiet luxury carved in plaster &amp; gold.
            </h1>

            <p className="text-[15px] text-[#3D2B22]/80 font-light leading-relaxed max-w-md">
              Original textured calligraphy, sculpted botanical florals, and serene impasto
              canvases framed to order for calm, modern homes.
            </p>

            {/* Primary CTA + Clean Film & Visualizer Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleShopMood}
                className="px-7 py-3.5 bg-[#2B1A12] hover:bg-[#3D2B22] text-[#FAF7F2] text-xs font-semibold tracking-wide transition-colors flex items-center gap-2.5 cursor-pointer shadow-md group whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4 text-[#E8A08A] transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={scrollToFilm}
                className="px-5 py-3.5 bg-[#F2EDE7] hover:bg-[#E8DFD3] border border-[#D9B8A0] text-[#2B1A12] text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 text-[#C9A86A] fill-[#C9A86A]" />
                <span>Watch Artist Paint</span>
              </button>
            </div>

            {/* Interactive Curated Palette Mood Switcher */}
            <div className="pt-6 mt-2 border-t border-[#D9B8A0]/55 space-y-3">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#8A7060]">
                <span>Switch Exhibition Mood</span>
                <button
                  type="button"
                  onClick={() => onOpenVisualizer(mainArt)}
                  className="normal-case tracking-normal font-medium text-[#2B1A12] hover:text-[#E8A08A] inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#C9A86A]" />
                  <span>Try on Your Wall</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {GALLERY_MOODS.map((m, idx) => {
                  const isActive = idx === activeMoodIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMoodIdx(idx)}
                      className={`px-3 py-2 text-xs transition-colors flex items-center gap-2 cursor-pointer border whitespace-nowrap ${
                        isActive
                          ? 'bg-[#2B1A12] text-[#FAF7F2] border-[#2B1A12]'
                          : 'bg-white/75 hover:bg-white text-[#3D2B22] border-[#D9B8A0]/70'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: m.swatchHex }}
                      />
                      <span className="font-medium">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Minimal Studio Credibility Row */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#3D2B22]/70">
              <span>
                <strong className="font-semibold text-[#2B1A12] tabular-nums">49</strong> Originals
              </span>
              <span aria-hidden="true" className="text-[#C9A86A]">
                ·
              </span>
              <span>380 GSM Belgian Linen</span>
              <span aria-hidden="true" className="text-[#C9A86A]">
                ·
              </span>
              <span>Signed by HK</span>
            </div>
          </div>

          {/* RIGHT COLUMN: Staggered Arched Gallery Window + Overlapping Framed Artworks */}
          <div
            ref={showcaseRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            className="lg:col-span-7 relative min-h-[430px] sm:min-h-[520px] lg:min-h-[560px] flex items-center justify-center"
            style={{ perspective: '1400px' }}
          >
            {/* Architectural Arched Interior Photo (Sunlit, Zero Dark Scrim Clutter) */}
            <div className="relative w-full sm:w-[82%] lg:w-[78%] lg:ml-auto h-[380px] sm:h-[490px] lg:h-[540px] rounded-t-full overflow-hidden border border-[#D9B8A0]/70 shadow-xl bg-[#EAE2D7]">
              <img
                key={mood.archPhoto}
                src={resolveAssetUrl(mood.archPhoto)}
                alt={mood.label}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#2B1A12]/25 via-transparent to-transparent pointer-events-none"
              />
            </div>

            {/* Overlapping Primary Framed Masterpiece (Lower-Left Floating Plinth) */}
            <button
              type="button"
              onClick={() => onSelectProduct(mainArt)}
              aria-label={`Inspect ${mainArt.title}`}
              className="hidden sm:block absolute left-0 lg:left-2 bottom-4 lg:bottom-8 z-20 text-left cursor-pointer group transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                className="p-[9px] w-[210px] lg:w-[250px] aspect-[4/5] transition-shadow duration-500"
                style={{
                  background: `linear-gradient(145deg, ${mood.frameHighlight} 0%, ${mood.frameMain} 50%, #1F150F 100%)`,
                  boxShadow:
                    '0 32px 60px -16px rgba(43, 26, 18, 0.42), 0 8px 20px -6px rgba(43, 26, 18, 0.22)',
                }}
              >
                <div className="relative w-full h-full bg-[#FAF7F2] p-2 overflow-hidden">
                  <img
                    src={resolveAssetUrl(mainArt.image)}
                    alt={mainArt.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none opacity-40 group-hover:opacity-65 transition-opacity"
                    style={{
                      background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,248,230,0.35) 0%, transparent 60%)`,
                    }}
                  />
                </div>
              </div>
              <div className="mt-2.5 bg-[#FAF7F2]/95 border border-[#D9B8A0]/75 px-3 py-1.5 backdrop-blur-sm flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[#2B1A12] truncate">
                    {mood.captionMain}
                  </div>
                  <div className="text-[10px] text-[#3D2B22]/70 truncate">{mood.captionSub}</div>
                </div>
                <span className="text-[#C9A86A] text-xs font-semibold shrink-0">→</span>
              </div>
            </button>

            {/* Offset Secondary Framed Companion Plate (Top-Right Accent) */}
            <button
              type="button"
              onClick={() => onSelectProduct(secondaryArt)}
              aria-label={`Inspect ${secondaryArt.title}`}
              className="hidden xl:block absolute right-0 top-6 z-20 cursor-pointer group transition-transform duration-500 hover:-translate-y-1.5"
              style={{
                transform: `rotateX(${tilt.rx * 0.6}deg) rotateY(${tilt.ry * 0.6}deg)`,
              }}
            >
              <div
                className="p-[6px] w-[142px] aspect-[4/5]"
                style={{
                  backgroundColor: mood.frameSecondary,
                  boxShadow: '0 22px 42px -12px rgba(43, 26, 18, 0.36)',
                }}
              >
                <div className="w-full h-full bg-[#FAF7F2] p-1.5 overflow-hidden">
                  <img
                    src={resolveAssetUrl(secondaryArt.image)}
                    alt={secondaryArt.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Soft Linen 4-Promise Strip (Distinct from Dark Espresso Film Section Below!) */}
      <div className="bg-[#EFE8DF] border-t border-[#D9B8A0]/60">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#9E7541]">
              Made by Hand
            </div>
            <div className="text-[#3D2B22]/80 font-light">
              Sculpted individually with palette knives and natural mineral paste.
            </div>
          </div>
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#9E7541]">
              One of a Kind
            </div>
            <div className="text-[#3D2B22]/80 font-light">
              380 GSM Belgian linen &amp; genuine 24K Italian gold leaf.
            </div>
          </div>
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#9E7541]">
              Signed Authenticity
            </div>
            <div className="text-[#3D2B22]/80 font-light">
              Every piece arrives with an artist-signed Certificate of Authenticity.
            </div>
          </div>
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#9E7541]">
              Thoughtfully Crated
            </div>
            <div className="text-[#3D2B22]/80 font-light">
              Custom reinforced wooden crating for safe global &amp; local delivery.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
