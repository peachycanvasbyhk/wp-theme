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
  { shortLabel: 'Al-Hamdulillah 24K', id: 'pc-ayatul-kursi-gold' },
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
    <section className="relative bg-[#1E1510] text-[#FAF7F2] overflow-hidden border-b border-[#C9A86A]/35">
      {/* Full-Bleed Spatial Exhibition Stage */}
      <div className="relative lg:min-h-[690px] flex flex-col lg:block">
        {/* Protective Left Directional Gradient Scrim on Desktop (Zero backdrop-blur over WebGL) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#18100C]/95 via-[#18100C]/75 to-transparent pointer-events-none z-10"
        />

        {/* Editorial Content Overlay */}
        <div className="relative z-20 lg:pointer-events-none max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 lg:pt-14 lg:pb-32 w-full">
          <div className="lg:max-w-[44%] lg:pointer-events-auto space-y-5">
            <div className="flex items-center gap-2 text-[11px] tracking-[0.26em] uppercase font-semibold text-[#E8A08A]">
              <Box className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Spatial 3D Atelier · Interactive WebGL Exhibition</span>
            </div>

            <div className="space-y-2">
              <div
                className="text-3xl sm:text-4xl text-[#F5E6D8] leading-none"
                style={{ fontFamily: "'Allura', cursive" }}
              >
                Peachy Canvas{' '}
                <span className="text-xs sm:text-sm tracking-[4px] uppercase font-serif font-light text-[#C9A86A] ml-1.5">
                  by HK
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl xl:text-[50px] font-normal leading-[1.05] text-[#FAF7F2] tracking-tight text-balance">
                Sacred Calligraphy &amp; Sculpted Relief in 24K Gold.
              </h1>
            </div>

            <p className="text-sm sm:text-[15px] text-[#F5E6D8]/85 font-light leading-relaxed max-w-md">
              Orbit each museum-framed canvas in live directional light, inspect 3D plaster ridges and Italian gold leaf, or preview any work directly on your own room wall.
            </p>

            {/* Primary & Secondary Call-to-Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onExploreGallery}
                className="px-6 py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg group"
              >
                <span>Explore 48 Curated Works</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onOpenVisualizer(activeItem.product)}
                className="px-5 py-3.5 bg-[#2B1A12] hover:bg-[#3A241A] text-[#FAF7F2] text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#C9A86A]/65 shadow-md"
              >
                <Eye className="w-4 h-4 text-[#E8A08A]" />
                <span>View on Your Wall</span>
              </button>
            </div>

            {/* Interactive Matcher & Bespoke Commission Links */}
            <div className="flex flex-wrap items-center gap-3.5 pt-0.5">
              <button
                onClick={onOpenArtAdvisor}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A86A] hover:text-[#f2d08e] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="underline underline-offset-4 decoration-[#C9A86A]/70">
                  1-Min Room Space Matcher
                </span>
              </button>

              <span className="text-[#C9A86A]/40">·</span>

              <button
                onClick={onOpenCustomStudio}
                className="text-xs font-semibold text-[#F5E6D8] hover:text-[#E8A08A] transition-colors cursor-pointer"
              >
                Commission Bespoke Art with HK
              </button>
            </div>

            {/* Official Signature Studio Seal Lockup */}
            <div className="pt-4 border-t border-[#C9A86A]/25 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden border border-[#C9A86A]/85 bg-white shrink-0 shadow-sm">
                  <img
                    src={resolveAssetUrl('/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp')}
                    alt="Peachy Canvas by HK Studio Seal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#FAF7F2]">
                    100% Hand-Sculpted Originals
                  </div>
                  <div className="text-[11px] text-[#D9B8A0]/85">
                    380 GSM Belgian Linen · Reinforced Wood Crating
                  </div>
                </div>
              </div>

              <div className="hidden sm:block lg:hidden xl:block text-right text-[11px] text-[#C9A86A]/90 font-medium">
                <div>Click wings in 3D</div>
                <div>to swap pieces</div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Three.js WebGL Stage: stacked clean on mobile, full-bleed across entire hero on desktop */}
        <div className="relative h-[470px] sm:h-[520px] lg:h-full lg:min-h-[690px] lg:absolute lg:inset-0 w-full z-0">
          <WebGLAtelierStage
            items={showcaseItems}
            activeIndex={activeHeroIndex}
            onSelectIndex={setActiveHeroIndex}
            onInspectProduct={onSelectProduct}
            onOpenVisualizer={(prod) => onOpenVisualizer(prod)}
            currency={currency}
            fullBleedHero={true}
          />
        </div>
      </div>

      {/* Full-width 4-Column Craftsmanship Proof Strip on Warm Off-White */}
      <div className="bg-[#F2EDE7] text-[#3D2B22] border-t border-[#D9B8A0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8A08A]">Tactile Depth</div>
            <div className="text-sm font-semibold text-[#2B1A12]">3D Impasto &amp; Plaster Relief</div>
            <div className="text-xs text-[#3D2B22]/75">Sculpted knife brushwork with crisp architectural shadow</div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8A08A]">Authentic Gilding</div>
            <div className="text-sm font-semibold text-[#2B1A12]">24K Italian Gold Leaf</div>
            <div className="text-xs text-[#3D2B22]/75">Hand-applied flakes that catch warm natural light</div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8A08A]">Museum Substrate</div>
            <div className="text-sm font-semibold text-[#2B1A12]">380 GSM Belgian Linen</div>
            <div className="text-xs text-[#3D2B22]/75">Stretched tight on kiln-dried warp-resistant pine bars</div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8A08A]">Safe Arrival</div>
            <div className="text-sm font-semibold text-[#2B1A12]">Reinforced Wooden Crating</div>
            <div className="text-xs text-[#3D2B22]/75">Insured studio delivery across Pakistan &amp; worldwide</div>
          </div>
        </div>
      </div>
    </section>
  );
};
