import React, { useMemo, useState } from 'react';
import { ArrowRight, Eye } from 'lucide-react';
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
  { shortLabel: 'Usri Yusra', id: 'pc-usri-yusra-obsidian' },
  { shortLabel: 'Allahumma Barik', id: 'pc-allahumma-barik-olive-relief' },
  { shortLabel: 'Gilded Magnolia', id: 'pc-gilded-magnolia-gold-frame' },
  { shortLabel: 'Golden Waves', id: 'pc-golden-ocean-waves' },
];

export const Hero: React.FC<HeroProps> = ({
  currency,
  onExploreGallery,
  onOpenVisualizer,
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
  const activePrice =
    currency === 'PKR'
      ? `₨ ${activeItem.product.pricePKR.toLocaleString()}`
      : `$${activeItem.product.priceUSD} USD`;

  return (
    <section className="bg-[#F2EDE7] text-[#2B1A12] border-b border-[#D9B8A0]/55">
      {/* Architectural 12-Column Gallery Exhibition Split */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Column: Calm Editorial Narrative + Exhibition Selector */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-1">
          <div className="space-y-5">
            <p className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#C9A86A]">
              Peachy Canvas by HK · Atelier Exhibition
            </p>

            <h1 className="font-serif text-[38px] sm:text-[46px] xl:text-[54px] font-normal leading-[1.06] tracking-tight text-[#2B1A12] text-balance">
              Sculpted Relief &amp; 24K Gold Canvas Art.
            </h1>

            <p className="text-[15px] text-[#3D2B22]/80 font-light leading-relaxed max-w-md">
              Hand-troweled gypsum impasto and gilded calligraphy on Belgian linen. Test frame finishes in live 3D light or preview directly on your own room wall.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onExploreGallery}
                className="px-6 py-3.5 bg-[#2B1A12] hover:bg-[#3E271C] text-[#FAF7F2] text-xs font-semibold tracking-wide rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer shadow-sm group whitespace-nowrap"
              >
                <span>Explore {PRODUCTS.length} Originals</span>
                <ArrowRight className="w-4 h-4 text-[#E8A08A] group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onOpenVisualizer(activeItem.product)}
                className="px-5 py-3.5 bg-[#FAF7F2] hover:bg-white text-[#2B1A12] border border-[#D9B8A0] text-xs font-semibold tracking-wide rounded-xl transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Eye className="w-4 h-4 text-[#E8A08A]" />
                <span>Try on Your Wall</span>
              </button>
            </div>
          </div>

          {/* Quiet Curated Plinth Index */}
          <div className="pt-5 border-t border-[#D9B8A0]/60 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.2em] text-[10px] font-semibold text-[#A88874]">
                Featured on Plinth
              </span>
              <button
                onClick={() => onSelectProduct(activeItem.product)}
                className="text-xs font-semibold text-[#2B1A12] hover:text-[#E8A08A] underline underline-offset-4 decoration-[#C9A86A] cursor-pointer tabular-nums"
              >
                {activePrice} · View Details
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {showcaseItems.map((item, idx) => {
                const isSelected = activeHeroIndex === idx;
                return (
                  <button
                    key={item.product.id}
                    onClick={() => setActiveHeroIndex(idx)}
                    title={item.product.title}
                    className={`group text-left rounded-xl p-1.5 border transition-all cursor-pointer bg-[#FAF7F2] ${
                      isSelected
                        ? 'border-[#2B1A12] ring-1 ring-[#2B1A12]/15 shadow-xs'
                        : 'border-[#D9B8A0]/50 opacity-75 hover:opacity-100 hover:border-[#C9A86A]'
                    }`}
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-lg bg-[#EFE8DE] mb-1.5">
                      <img
                        src={resolveAssetUrl(item.product.image)}
                        alt={item.shortLabel}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-[10px] font-semibold text-[#2B1A12] truncate px-0.5">
                      0{idx + 1}. {item.shortLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Clean, Framed 3D Exhibition Stage */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 rounded-3xl overflow-hidden border border-[#D9B8A0]/70 shadow-xl bg-[#EDE5D9]">
            <WebGLAtelierStage
              items={showcaseItems}
              activeIndex={activeHeroIndex}
              onSelectIndex={setActiveHeroIndex}
              onInspectProduct={onSelectProduct}
              currency={currency}
              fullBleedHero={false}
            />
          </div>

          <div className="pt-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#3D2B22]/75">
            <span className="font-serif italic text-xs text-[#2B1A12]">
              Fig. 0{activeHeroIndex + 1} — {activeItem.product.title} · {activeItem.product.dimensions}
            </span>
            <span>Switch frame colors, widths, or angle live above</span>
          </div>
        </div>
      </div>

      {/* Slim Architectural Material Bar */}
      <div className="bg-[#FAF7F2] border-t border-[#D9B8A0]/45">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-[#3D2B22]/85">
          <span>380 GSM Belgian Linen</span>
          <span className="hidden sm:inline text-[#C9A86A]" aria-hidden="true">·</span>
          <span>24K Italian Gold Leaf</span>
          <span className="hidden sm:inline text-[#C9A86A]" aria-hidden="true">·</span>
          <span>7 Custom Frames &amp; 4 Widths</span>
          <span className="hidden sm:inline text-[#C9A86A]" aria-hidden="true">·</span>
          <span>Wooden-Crated Insured Delivery</span>
        </div>
      </div>
    </section>
  );
};
