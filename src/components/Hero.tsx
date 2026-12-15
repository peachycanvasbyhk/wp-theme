import React, { useState } from 'react';
import { Compass, Sparkles, ArrowRight, Award, Eye, Star } from 'lucide-react';
import { Currency, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';

interface HeroProps {
  currency: Currency;
  onExploreGallery: () => void;
  onOpenVisualizer: () => void;
  onOpenCustomStudio: () => void;
  onOpenArtAdvisor: () => void;
  onSelectProduct: (product: Product) => void;
}

export const Hero: React.FC<HeroProps> = ({
  currency,
  onExploreGallery,
  onOpenVisualizer,
  onOpenCustomStudio,
  onOpenArtAdvisor,
  onSelectProduct,
}) => {
  const heroShowcaseIds = [
    { title: 'Ayat-ul-Kursi Gold', id: 'pc-ayatul-kursi-gold' },
    { title: 'Gilded Magnolia 3D', id: 'pc-gilded-magnolia-gold-frame' },
    { title: 'Golden Ocean Waves', id: 'pc-golden-ocean-waves' },
    { title: 'Allahumma Barik', id: 'pc-allahumma-barik-olive-relief' },
  ];
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const selectedShowcase = heroShowcaseIds[activeHeroIndex] || heroShowcaseIds[0];
  const activeArtwork = PRODUCTS.find((p) => p.id === selectedShowcase.id) || PRODUCTS[0];

  const price = currency === 'PKR' ? activeArtwork.pricePKR : activeArtwork.priceUSD;

  return (
    <section className="relative overflow-hidden pt-6 pb-16 lg:pt-10 lg:pb-24 bg-[#F2EDE7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Brand Story & Call to Action */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Subtle natural text kicker */}
            <div className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase font-semibold text-[#E8A08A]">
              <span>Handcrafted Art Atelier</span>
              <span aria-hidden="true" className="text-[#C9A86A]">·</span>
              <span>Karachi & Worldwide</span>
            </div>

            {/* Editorial Display Headline with text-wrap: balance */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] text-[#2B1A12] tracking-tight text-balance">
              Bespoke Canvas Masterpieces Sculpted for Singular Spaces.
            </h1>

            {/* Body lead */}
            <p className="text-base sm:text-lg text-[#3D2B22]/85 font-light leading-relaxed max-w-xl">
              Elevate your home with museum-grade tactile art. From contemporary 3D raised Islamic calligraphy adorned in 24K gold leaf to organic plaster wave relief and commissioned heirloom oil portraits.
            </p>

            {/* Action Group with exact brand palette */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={onExploreGallery}
                className="px-6 py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md group"
              >
                <span>Explore Curated Gallery</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenVisualizer}
                className="px-6 py-3.5 bg-[#F5E6D8] hover:bg-[#ebd9c8] text-[#2B1A12] text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer border border-[#D9B8A0]"
              >
                <Eye className="w-4 h-4 text-[#E8A08A]" />
                <span>View on Your Wall</span>
              </button>
            </div>

            {/* Art Advisor interactive trigger */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={onOpenArtAdvisor}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A86A] hover:text-[#9e7c1a] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span className="underline underline-offset-4 decoration-[#C9A86A]">
                  Take the 1-Min Room Space Matcher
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

            {/* Interactive Switcher for Featured Artwork */}
            <div className="pt-4 border-t border-[#D9B8A0]/50 space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-[#A88874] font-medium block">
                Featured Atelier Masterpieces:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {heroShowcaseIds.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveHeroIndex(idx)}
                    className={`px-2.5 py-1.5 rounded-lg border text-left text-xs transition-all cursor-pointer truncate ${
                      activeHeroIndex === idx
                        ? 'border-[#2B1A12] bg-[#2B1A12] font-semibold text-white shadow-xs'
                        : 'border-[#D9B8A0] text-[#3D2B22] hover:text-[#2B1A12] hover:bg-[#F5E6D8]'
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Hero Artwork Showcase */}
          <div className="lg:col-span-6 relative">
            <div 
              onClick={() => onSelectProduct(activeArtwork)}
              className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C9A86A]/40 bg-stone-100 group cursor-pointer"
            >
              <img
                src={resolveAssetUrl(activeArtwork.image)}
                alt={activeArtwork.title}
                className="w-full h-[400px] sm:h-[480px] lg:h-[530px] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />

              {/* Measured contrast scrim and caption card */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1A12] via-stone-950/40 to-transparent p-6 text-white flex items-end justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#E8A08A] font-semibold mb-1">
                    Featured Masterpiece
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
                    {activeArtwork.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-stone-300 mt-1">
                    <span>{activeArtwork.dimensions}</span>
                    <span>·</span>
                    <span>{activeArtwork.categoryLabel}</span>
                    <span>·</span>
                    <span className="text-[#E8A08A] font-bold">
                      {currency === 'PKR' ? `₨ ${price.toLocaleString()}` : `$${price} USD`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenVisualizer();
                  }}
                  className="bg-white/95 hover:bg-white text-[#2B1A12] p-2.5 rounded-full transition-transform hover:scale-105 shadow-md cursor-pointer shrink-0"
                  title="Simulate this canvas on a wall"
                >
                  <Compass className="w-5 h-5 text-[#E8A08A]" />
                </button>
              </div>
            </div>

            {/* Official Logo Emblem Seal */}
            <div className="hidden sm:flex absolute -bottom-5 -left-5 bg-[#F2EDE7] border-2 border-[#C9A86A]/60 p-2.5 rounded-2xl shadow-xl items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C9A86A] bg-white shrink-0">
                <img
                  src={resolveAssetUrl('/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp')}
                  alt="Peachy Canvas by HK"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left pr-2">
                <div className="text-xs font-bold text-[#2B1A12]">100% Handcrafted</div>
                <div className="text-[11px] text-[#A88874]">380 GSM Belgian Linen</div>
              </div>
            </div>
          </div>

        </div>

        {/* Full-width 4-Column Proof & Craftsmanship Strip */}
        <div className="mt-16 lg:mt-20 pt-8 border-t border-[#D9B8A0]/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-[#3D2B22]">
          
          <div className="space-y-1">
            <div className="text-xs font-bold tracking-wider uppercase text-[#E8A08A]">Tactile Depth</div>
            <div className="text-sm font-semibold text-[#2B1A12]">3D Impasto & Plaster Relief</div>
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
            <div className="text-xs text-[#3D2B22]/70">100% insured delivery across Pakistan & worldwide</div>
          </div>

        </div>

      </div>
    </section>
  );
};
