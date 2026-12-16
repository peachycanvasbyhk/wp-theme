import React, { useMemo, useState } from 'react';
import { Sparkles, ArrowRight, Eye, Box } from 'lucide-react';
import { Currency, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';
import { WebGLAtelierStage, WebGLShowcaseItem, LightingMoodId } from './WebGLAtelierStage';

interface HeroProps {
  currency: Currency;
  onExploreGallery: () => void;
  onOpenVisualizer: (product?: Product) => void;
  onOpenCustomStudio: () => void;
  onOpenArtAdvisor: () => void;
  onSelectProduct: (product: Product) => void;
}

const HERO_SHOWCASE_DEFS = [
  { shortLabel: 'Usri Yusra Gold', id: 'pc-usri-yusra-obsidian' },
  { shortLabel: 'Allahumma Barik', id: 'pc-allahumma-barik-olive-relief' },
  { shortLabel: 'Gilded Magnolia', id: 'pc-gilded-magnolia-gold-frame' },
  { shortLabel: 'Golden Waves', id: 'pc-golden-ocean-waves' },
  { shortLabel: 'Surah Ar-Rahman', id: 'pc-fabi-ayyi-ar-rahman' },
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
  const [stageMood, setStageMood] = useState<LightingMoodId>('daylight');

  const showcaseItems: WebGLShowcaseItem[] = useMemo(
    () =>
      HERO_SHOWCASE_DEFS.map((def) => ({
        shortLabel: def.shortLabel,
        product: PRODUCTS.find((p) => p.id === def.id) || PRODUCTS[0],
      })),
    []
  );

  const activeItem = showcaseItems[activeHeroIndex] || showcaseItems[0];
  const isLightStage = stageMood === 'daylight';

  return (
    <section
      className={`relative overflow-hidden border-b transition-colors duration-500 ${
        isLightStage
          ? 'bg-[#EFE8DE] text-[#2B1A12] border-[#D9B8A0]/60'
          : 'bg-[#1E1510] text-[#FAF7F2] border-[#C9A86A]/35'
      }`}
    >
      {/* Full-Bleed Architectural Spatial Exhibition Stage */}
      <div className="relative lg:min-h-[700px] flex flex-col lg:block">
        {/* Adaptive Left Directional Editorial Scrim (Zero backdrop-blur over WebGL) */}
        <div
          aria-hidden="true"
          className={`hidden lg:block absolute inset-y-0 left-0 w-[56%] pointer-events-none z-10 transition-opacity duration-500 ${
            isLightStage
              ? 'bg-gradient-to-r from-[#F2EDE7]/95 via-[#F2EDE7]/82 to-transparent'
              : 'bg-gradient-to-r from-[#18100C]/95 via-[#18100C]/78 to-transparent'
          }`}
        />

        {/* Editorial Flagship Typography + Interactive Masterpiece Strip */}
        <div className="relative z-20 lg:pointer-events-none max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 lg:pt-12 lg:pb-28 w-full">
          <div className="lg:max-w-[44%] lg:pointer-events-auto space-y-5">
            <div className="flex items-center gap-2 text-[11px] tracking-[0.26em] uppercase font-semibold text-[#E8A08A]">
              <Box className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Atelier Exhibition · Interactive WebGL</span>
            </div>

            <div className="space-y-1.5">
              <div
                className={`text-4xl sm:text-5xl leading-none ${
                  isLightStage ? 'text-[#2B1A12]' : 'text-[#F5E6D8]'
                }`}
                style={{ fontFamily: "'Allura', cursive" }}
              >
                Peachy Canvas{' '}
                <span className="text-xs sm:text-sm tracking-[4px] uppercase font-serif font-light text-[#C9A86A] ml-1.5">
                  by HK
                </span>
              </div>
              <h1
                className={`font-serif text-3xl sm:text-4xl xl:text-[50px] font-normal leading-[1.06] tracking-tight text-balance ${
                  isLightStage ? 'text-[#2B1A12]' : 'text-[#FAF7F2]'
                }`}
              >
                Hand-Sculpted Relief &amp; 24K Gold Canvas Art.
              </h1>
            </div>

            <p
              className={`text-sm sm:text-[15px] font-light leading-relaxed max-w-md ${
                isLightStage ? 'text-[#3D2B22]/85' : 'text-[#F5E6D8]/85'
              }`}
            >
              Select any frame finish and profile thickness in live 3D light, explore raised gypsum texture, or place any painting directly onto your own room wall.
            </p>

            {/* Quick Masterpiece Thumbnail Strip right inside Hero */}
            <div className="space-y-1.5 pt-0.5">
              <div
                className={`text-[10px] uppercase tracking-[0.2em] font-bold ${
                  isLightStage ? 'text-[#A88874]' : 'text-[#C9A86A]'
                }`}
              >
                Featured Originals ({HERO_SHOWCASE_DEFS.length}) — Tap to Exhibit in 3D
              </div>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {showcaseItems.map((item, idx) => (
                  <button
                    key={item.product.id}
                    onClick={() => setActiveHeroIndex(idx)}
                    title={item.product.title}
                    className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 bg-[#FAF7F2] p-0.5 ${
                      activeHeroIndex === idx
                        ? 'border-[#C9A86A] ring-2 ring-[#E8A08A] scale-105 shadow-md'
                        : 'border-[#D9B8A0]/60 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={resolveAssetUrl(item.product.image)}
                      alt={item.shortLabel}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Primary & Secondary Call-to-Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onExploreGallery}
                className="px-6 py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg group"
              >
                <span>Explore {PRODUCTS.length} Original Works</span>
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

            {/* Secondary Links */}
            <div className="flex flex-wrap items-center gap-3.5 pt-0.5">
              <button
                onClick={onOpenArtAdvisor}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isLightStage ? 'text-[#2B1A12] hover:text-[#E8A08A]' : 'text-[#C9A86A] hover:text-[#f2d08e]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span className="underline underline-offset-4 decoration-[#C9A86A]/70">
                  1-Min Room Space Matcher
                </span>
              </button>

              <span className="text-[#C9A86A]/60">·</span>

              <button
                onClick={onOpenCustomStudio}
                className={`text-xs font-semibold transition-colors cursor-pointer ${
                  isLightStage ? 'text-[#3D2B22] hover:text-[#E8A08A]' : 'text-[#F5E6D8] hover:text-[#E8A08A]'
                }`}
              >
                Commission Bespoke Art with HK
              </button>
            </div>
          </div>
        </div>

        {/* Full-Bleed Three.js Spatial Stage */}
        <div className="relative h-[470px] sm:h-[530px] lg:h-full lg:min-h-[700px] lg:absolute lg:inset-0 w-full z-0">
          <WebGLAtelierStage
            items={showcaseItems}
            activeIndex={activeHeroIndex}
            onSelectIndex={setActiveHeroIndex}
            onInspectProduct={onSelectProduct}
            onOpenVisualizer={(prod) => onOpenVisualizer(prod)}
            onLightingChange={setStageMood}
            currency={currency}
            fullBleedHero={true}
          />
        </div>
      </div>

      {/* Craftsmanship Strip */}
      <div className="bg-[#FAF7F2] text-[#3D2B22] border-t border-[#D9B8A0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8A08A]">Pure Original Art</div>
            <div className="text-sm font-semibold text-[#2B1A12]">3D Impasto &amp; Plaster Relief</div>
            <div className="text-xs text-[#3D2B22]/75">Hand-sculpted textures without printed shortcuts</div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8A08A]">Custom Framing</div>
            <div className="text-sm font-semibold text-[#2B1A12]">7 Frame Colors &amp; 4 Widths</div>
            <div className="text-xs text-[#3D2B22]/75">Slim 1.5cm to deep museum box frames</div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8A08A]">Museum Substrate</div>
            <div className="text-sm font-semibold text-[#2B1A12]">380 GSM Belgian Linen</div>
            <div className="text-xs text-[#3D2B22]/75">24K gold leaf gilded and sealed against UV</div>
          </div>

          <div className="space-y-0.5">
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#E8A08A]">Safe Arrival</div>
            <div className="text-sm font-semibold text-[#2B1A12]">Reinforced Wooden Crating</div>
            <div className="text-xs text-[#3D2B22]/75">Insured studio delivery nationwide &amp; abroad</div>
          </div>
        </div>
      </div>
    </section>
  );
};
