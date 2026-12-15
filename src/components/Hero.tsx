import React, { useMemo, useState } from 'react';
import { Sparkles, ArrowRight, Eye, Box } from 'lucide-react';
import { Currency, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';
import { WebGLAtelierStage, WebGLShowcaseItem } from './WebGLAtelierStage';

interface HeroProps {
  currency: Currency;
  onExploreGallery: () => void;
  onOpenVisualizer: (product?: Product) => void;
  onOpenCustomStudio: () => void;
  onOpenArtAdvisor: () => void;
  onSelectProduct: (product: Product) => void;
}

const HERO_SHOWCASE_DEFS = [
  { shortLabel: 'Ayat-ul-Kursi Gold', id: 'pc-ayatul-kursi-gold' },
  { shortLabel: 'Usri Yusra Noir', id: 'pc-usri-yusra-obsidian' },
  { shortLabel: 'Allahumma Barik', id: 'pc-allahumma-barik-olive-relief' },
  { shortLabel: 'Gilded Magnolia', id: 'pc-gilded-magnolia-gold-frame' },
  { shortLabel: 'Ocean Waves', id: 'pc-golden-ocean-waves' },
];

export const Hero: React.FC<HeroProps> = ({
  currency,
  onExploreGallery,
  onOpenVisualizer,
  onOpenCustomStudio,
  onOpenArtAdvisor,
  onSelectProduct,
}) => {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  const showcaseItems: WebGLShowcaseItem[] = useMemo(
    () =>
      HERO_SHOWCASE_DEFS.map((def) => ({
        shortLabel: def.shortLabel,
        product: PRODUCTS.find((p) => p.id === def.id) || PRODUCTS[0],
      })),
    []
  );

  const activeItem = showcaseItems[activeHeroIndex] || showcaseItems[0];

  return (
    <section className="relative overflow-hidden pt-5 pb-14 lg:pt-8 lg:pb-20 bg-[#F2EDE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Editorial Split with Monumental 3D WebGL Atelier Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Calligraphic Identity & Atelier Story */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-semibold text-[#E8A08A]">
              <Box className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>3D WebGL Calligraphy &amp; Relief Atelier</span>
            </div>

            <div className="space-y-1.5">
              <div
                className="text-3xl sm:text-4xl text-[#2B1A12] leading-none"
                style={{ fontFamily: "'Allura', cursive" }}
              >
                Peachy Canvas <span className="text-sm tracking-[4px] uppercase font-serif font-light text-[#C9A86A] ml-1">by HK</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl xl:text-[46px] font-normal leading-[1.08] text-[#2B1A12] tracking-tight text-balance">
                Tactile Sacred Calligraphy &amp; Sculpted Wall Art in Interactive 3D.
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#3D2B22]/85 font-light leading-relaxed max-w-lg">
              Inspect 24K gold leaf highlights, hand-carved gypsum plaster ridges, and sleek minimal framing under live studio lighting—then preview any canvas flat against your own room wall.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onExploreGallery}
                className="px-5 py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md group"
              >
                <span>Explore Curated Gallery</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onOpenVisualizer(activeItem.product)}
                className="px-5 py-3.5 bg-[#F5E6D8] hover:bg-[#ebd9c8] text-[#2B1A12] text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#D9B8A0]"
              >
                <Eye className="w-4 h-4 text-[#E8A08A]" />
                <span>View on Your Wall</span>
              </button>
            </div>

            {/* Interactive Advisor & Custom Commission Links */}
            <div className="flex flex-wrap items-center gap-3.5 pt-0.5">
              <button
                onClick={onOpenArtAdvisor}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A86A] hover:text-[#9e7c1a] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="underline underline-offset-4 decoration-[#C9A86A]">
                  1-Min Room Space Matcher
                </span>
              </button>

              <span className="text-[#D9B8A0]">·</span>

              <button
                onClick={onOpenCustomStudio}
                className="text-xs font-semibold text-[#3D2B22] hover:text-[#E8A08A] transition-colors cursor-pointer"
              >
                Commission Custom Art with HK
              </button>
            </div>

            {/* Official Signature Studio Seal Card */}
            <div className="pt-4 border-t border-[#D9B8A0]/50 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#C9A86A]/80 bg-white shrink-0 shadow-sm">
                  <img
                    src={resolveAssetUrl('/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp')}
                    alt="Peachy Canvas by HK Studio Seal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#2B1A12]">100% Hand-Sculpted Originals</div>
                  <div className="text-[11px] text-[#3D2B22]/75">380 GSM Belgian Linen · Insured Shipping</div>
                </div>
              </div>

              <div className="hidden sm:block text-right text-[11px] text-[#A88874] font-medium">
                <div>Click wings in 3D</div>
                <div>to swap pieces</div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Three.js WebGL 3D Gallery Stage */}
          <div className="lg:col-span-7 relative">
            <WebGLAtelierStage
              items={showcaseItems}
              activeIndex={activeHeroIndex}
              onSelectIndex={setActiveHeroIndex}
              onInspectProduct={onSelectProduct}
              onOpenVisualizer={(prod) => onOpenVisualizer(prod)}
              currency={currency}
            />
          </div>
        </div>

        {/* Full-width 4-Column Proof & Craftsmanship Strip */}
        <div className="mt-14 lg:mt-16 pt-7 border-t border-[#D9B8A0]/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-[#3D2B22]">
          <div className="space-y-1">
            <div className="text-xs font-bold tracking-wider uppercase text-[#E8A08A]">Tactile Depth</div>
            <div className="text-sm font-semibold text-[#2B1A12]">3D Impasto &amp; Plaster Relief</div>
            <div className="text-xs text-[#3D2B22]/70">Sculpted knife brushwork with deep lightplay</div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-bold tracking-wider uppercase text-[#E8A08A]">Authentic Gilding</div>
            <div className="text-sm font-semibold text-[#2B1A12]">24K Italian Gold Leaf</div>
            <div className="text-xs text-[#3D2B22]/70">Hand-applied flakes that shimmer under natural light</div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-bold tracking-wider uppercase text-[#E8A08A]">Museum Substrate</div>
            <div className="text-sm font-semibold text-[#2B1A12]">380 GSM Belgian Linen</div>
            <div className="text-xs text-[#3D2B22]/70">Stretched on kiln-dried warp-resistant pine bars</div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-bold tracking-wider uppercase text-[#E8A08A]">Safe Arrival</div>
            <div className="text-sm font-semibold text-[#2B1A12]">Reinforced Wooden Crating</div>
            <div className="text-xs text-[#3D2B22]/70">100% insured delivery across Pakistan &amp; worldwide</div>
          </div>
        </div>
      </div>
    </section>
  );
};
