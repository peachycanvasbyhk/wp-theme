import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { ArtCategory, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';

interface CollectionBannersProps {
  products?: Product[];
  onSelectCategory: (category: ArtCategory) => void;
  onOpenVisualizer: (product?: Product) => void;
  onSelectProduct: (product: Product) => void;
}

const ROOM_SPACES = [
  {
    id: 'space-living',
    title: 'Living Rooms',
    subtitle: 'Statement Diptychs',
    roomBg: '/assets/rooms/room_blank_living_linen_1797372225404.jpg',
    productId: 'pc-golden-ocean-waves',
    frameHex: '#8C6239',
    offsetClass: 'lg:mt-0',
  },
  {
    id: 'space-dining',
    title: 'Dining & Majlis',
    subtitle: '24K Gold & Earth',
    roomBg: '/assets/rooms/room_blank_dining_walnut_1797372225490.jpg',
    productId: 'pc-allahumma-barik-olive-relief',
    frameHex: '#C9A86A',
    offsetClass: 'lg:mt-8',
  },
  {
    id: 'space-bedroom',
    title: 'Calm Suites',
    subtitle: 'Ivory Magnolias',
    roomBg: '/assets/rooms/room_blank_bedroom_cream_1797372225879.jpg',
    productId: 'pc-cream-magnolia-cluster',
    frameHex: '#D5B596',
    offsetClass: 'lg:mt-2',
  },
  {
    id: 'space-foyer',
    title: 'Studios & Foyers',
    subtitle: 'Quiet First Impressions',
    roomBg: '/assets/rooms/room_blank_foyer_sage_1797372225958.jpg',
    productId: 'pc-iqra-ginkgo-walnut',
    frameHex: '#221712',
    offsetClass: 'lg:mt-10',
  },
];

export const CollectionBanners: React.FC<CollectionBannersProps> = ({
  products,
  onSelectCategory,
  onOpenVisualizer,
  onSelectProduct,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;

  const findArt = (id: string) =>
    catalogProducts.find((item) => item.id === id) || catalogProducts[0];

  const scrollToGalleryWithCategory = (category: ArtCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const writtenArt = [
    findArt('pc-usri-yusra-obsidian'),
    findArt('pc-ya-wadood-burgundy'),
  ];
  const botanicalArt = findArt('pc-gilded-magnolia-gold-frame');
  const textureArt = findArt('pc-sahara-dune-waves');

  return (
    <section className="py-16 lg:py-24 bg-[#F2EDE7] border-b border-[#D9B8A0]/55">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
        {/* Part 1: Creative Asymmetric Magazine Editorial Bento Grid */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9B8A0]/55 pb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#A88252]">
                Curated Exhibition Chapters
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#2B1A12] mt-1 leading-tight">
                Explore by Collection
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToGalleryWithCategory('all')}
              className="text-xs font-semibold text-[#2B1A12] hover:text-[#C97F63] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Browse All {catalogProducts.length} Originals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 12-Col Asymmetric Bento: Tall Lead Left + Pull Quote & 2 Side-by-Side Collections Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Tall Dominant Feature: The Written Art */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#C9A86A]/45 shadow-lg min-h-[460px] lg:min-h-[580px] flex flex-col justify-end group bg-[#1B130F]">
              <img
                src={resolveAssetUrl('/assets/rooms/room_blank_charcoal_salon_1797372228184.jpg')}
                alt="The Written Art Calligraphy Collection"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />

              {/* Framed Diptych Mounted Cleanly on Salon Wall */}
              <div className="absolute inset-x-0 top-[11%] flex items-center justify-center gap-4 sm:gap-5 z-10 px-6">
                {writtenArt.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectProduct(p)}
                    title={p.title}
                    className="w-28 sm:w-36 lg:w-40 aspect-[4/5] p-1.5 shadow-2xl transition-transform duration-500 hover:scale-105 cursor-pointer"
                    style={{ backgroundColor: '#C9A86A' }}
                  >
                    <img
                      src={resolveAssetUrl(p.image)}
                      alt={p.title}
                      className="w-full h-full object-cover bg-[#FAF7F2] p-0.5"
                    />
                  </button>
                ))}
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#160E0A]/94 via-[#160E0A]/35 to-transparent pointer-events-none"
              />

              <div className="relative z-20 p-7 sm:p-9 space-y-3">
                <div className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C9A86A]">
                  Chapter 01 · 17 Original Works
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF7F2] font-normal leading-tight">
                  The Written Art
                </h3>
                <p className="text-xs sm:text-sm text-[#F5E6D8]/85 font-light max-w-md leading-relaxed">
                  Sacred Quranic verses and classic Arabic script raised in gypsum relief and
                  finished with genuine Italian 24K gold leaf.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToGalleryWithCategory('calligraphy')}
                  className="mt-2 px-5 py-3 bg-[#E8A08A] hover:bg-[#d88972] text-[#1A0F0A] text-xs font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Shop Calligraphy</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Asymmetric Stack: Artist Pull-Quote + 2 Contrasting Collection Cards */}
            <div className="lg:col-span-6 flex flex-col gap-6 lg:gap-8">
              {/* Editorial Gallery Manifesto Card */}
              <div className="bg-[#FAF7F2] border border-[#D9B8A0]/65 rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-4">
                <div className="text-[11px] uppercase tracking-[0.26em] text-[#A88252] font-semibold">
                  From the Artist’s Studio
                </div>
                <blockquote className="font-serif italic text-2xl sm:text-[28px] text-[#2B1A12] leading-snug text-balance">
                  “A painted wall should soften the light in the room — calm at dawn, sculptural at
                  dusk.”
                </blockquote>
                <div className="flex items-center justify-between pt-3 border-t border-[#D9B8A0]/45 text-xs text-[#3D2B22]/75">
                  <span className="font-medium text-[#2B1A12]">HK · Founder &amp; Lead Artist</span>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('studio-3d');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-[#2B1A12] hover:text-[#C97F63] font-semibold underline underline-offset-4 decoration-[#C9A86A] cursor-pointer"
                  >
                    Inspect in 3D Stage →
                  </button>
                </div>
              </div>

              {/* Twin Contrasting Collection Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
                {/* Botanical Plasters */}
                <button
                  type="button"
                  onClick={() => scrollToGalleryWithCategory('botanical')}
                  className="group relative rounded-2xl overflow-hidden border border-[#D9B8A0]/70 min-h-[300px] flex flex-col justify-end text-left cursor-pointer bg-[#EFE8DE] shadow-sm hover:shadow-xl transition-shadow"
                >
                  <img
                    src={resolveAssetUrl('/assets/rooms/room_blank_parisian_wall_1797372227749.jpg')}
                    alt="Botanical Plasters"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 top-[10%] flex justify-center z-10">
                    <div
                      className="w-24 aspect-[4/5] p-1 shadow-xl transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundColor: '#221712' }}
                    >
                      <img
                        src={resolveAssetUrl(botanicalArt.image)}
                        alt={botanicalArt.title}
                        className="w-full h-full object-cover bg-[#FAF7F2] p-0.5"
                      />
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E130D]/90 via-[#1E130D]/25 to-transparent pointer-events-none"
                  />
                  <div className="relative z-20 p-5 space-y-1">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#C9A86A] font-medium">
                      Chapter 02 · 13 Works
                    </div>
                    <h3 className="font-serif text-2xl text-white font-normal">
                      Botanical Plasters
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#E8A08A] font-medium">
                      Explore florals <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>

                {/* Rare Texture & Oceans */}
                <button
                  type="button"
                  onClick={() => scrollToGalleryWithCategory('textured')}
                  className="group relative rounded-2xl overflow-hidden border border-[#D9B8A0]/70 min-h-[300px] flex flex-col justify-end text-left cursor-pointer bg-[#EFE8DE] shadow-sm hover:shadow-xl transition-shadow"
                >
                  <img
                    src={resolveAssetUrl('/assets/rooms/room_blank_foyer_sage_1797372225958.jpg')}
                    alt="Rare Texture and Oceans"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 top-[10%] flex justify-center z-10">
                    <div
                      className="w-24 aspect-[4/5] p-1 shadow-xl transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundColor: '#8C6239' }}
                    >
                      <img
                        src={resolveAssetUrl(textureArt.image)}
                        alt={textureArt.title}
                        className="w-full h-full object-cover bg-[#FAF7F2] p-0.5"
                      />
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E130D]/90 via-[#1E130D]/25 to-transparent pointer-events-none"
                  />
                  <div className="relative z-20 p-5 space-y-1">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#C9A86A] font-medium">
                      Chapter 03 · 19 Works
                    </div>
                    <h3 className="font-serif text-2xl text-white font-normal">
                      Texture &amp; Oceans
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#E8A08A] font-medium">
                      Explore impasto <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Staggered Editorial "Styled for Every Space" Gallery */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9B8A0]/55 pb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#C97F63]">
                Curated Interiors · Wall Placement
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#2B1A12] mt-1">
                Styled for Every Space
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenVisualizer(catalogProducts[0])}
              className="text-xs font-semibold text-[#2B1A12] hover:text-[#C97F63] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[#E8A08A]" />
              <span>Upload Your Own Room Photo</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-start">
            {ROOM_SPACES.map((space) => {
              const p = findArt(space.productId);
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => onOpenVisualizer(p)}
                  className={`group relative rounded-2xl overflow-hidden border border-[#D9B8A0]/70 aspect-[4/5] text-left flex flex-col justify-end shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-[#2B1A12] ${space.offsetClass}`}
                >
                  <img
                    src={resolveAssetUrl(space.roomBg)}
                    alt={space.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  <div className="absolute inset-x-0 top-[14%] flex justify-center pointer-events-none z-10">
                    <div
                      className="w-24 sm:w-28 aspect-[4/5] p-1 shadow-2xl transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundColor: space.frameHex }}
                    >
                      <img
                        src={resolveAssetUrl(p.image)}
                        alt={p.title}
                        className="w-full h-full object-cover bg-[#FAF7F2] p-0.5"
                      />
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#19100B]/92 via-[#19100B]/28 to-transparent pointer-events-none"
                  />

                  <div className="relative z-20 p-5 space-y-1">
                    <div className="text-[10px] uppercase tracking-wider text-[#C9A86A] font-semibold">
                      {space.subtitle}
                    </div>
                    <h3 className="font-serif text-lg text-white font-normal leading-snug">
                      {space.title}
                    </h3>
                    <div className="pt-1 flex items-center gap-1 text-[11px] font-medium text-[#E8A08A] group-hover:underline">
                      <span>Try on this wall</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
