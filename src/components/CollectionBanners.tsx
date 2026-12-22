import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { ArtCategory, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';

interface PrimaryCollectionsProps {
  products?: Product[];
  onSelectCategory: (category: ArtCategory) => void;
  onSelectProduct: (product: Product) => void;
}

/**
 * Section 2 (Right after full-page video Hero):
 * Clean 3-column luxury e-commerce "Shop by Collection" row.
 */
export const PrimaryCollectionsBanner: React.FC<PrimaryCollectionsProps> = ({
  products,
  onSelectCategory,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;

  const findArt = (id: string) =>
    catalogProducts.find((item) => item.id === id) || catalogProducts[0];

  const counts = {
    calligraphy: catalogProducts.filter((p) => p.category === 'calligraphy').length,
    botanical: catalogProducts.filter((p) => p.category === 'botanical').length,
    textured: catalogProducts.filter((p) => p.category === 'textured').length,
  };

  const scrollToGallery = (category: ArtCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const collections: {
    id: ArtCategory;
    chapter: string;
    title: string;
    subtitle: string;
    count: number;
    roomBg: string;
    frameHex: string;
    artworkIds: string[];
  }[] = [
    {
      id: 'calligraphy',
      chapter: '01 · Sacred Script',
      title: 'The Written Art',
      subtitle: 'Raised Arabic verses gilded with 24K Italian gold leaf.',
      count: counts.calligraphy,
      roomBg: '/assets/rooms/room_blank_charcoal_salon_1797372228184.jpg',
      frameHex: '#C9A86A',
      artworkIds: ['pc-usri-yusra-obsidian', 'pc-ya-wadood-burgundy'],
    },
    {
      id: 'botanical',
      chapter: '02 · Sculpted Florals',
      title: 'Botanical Plasters',
      subtitle: 'Hand-formed magnolia blooms and olive twigs in soft ivory.',
      count: counts.botanical,
      roomBg: '/assets/rooms/room_blank_parisian_wall_1797372227749.jpg',
      frameHex: '#221712',
      artworkIds: ['pc-gilded-magnolia-gold-frame'],
    },
    {
      id: 'textured',
      chapter: '03 · Mineral Impasto',
      title: 'Texture & Oceans',
      subtitle: 'Sun-washed dunes, carved arches, and serene coastal crests.',
      count: counts.textured,
      roomBg: '/assets/rooms/room_blank_foyer_sage_1797372225958.jpg',
      frameHex: '#8C6239',
      artworkIds: ['pc-golden-ocean-waves'],
    },
  ];

  return (
    <section id="collections" className="py-20 lg:py-28 bg-[#0D0B0A] text-[#F4EFE8] border-b border-white/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#C9A86A]">
              Chapter II · Curated Exhibitions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F4EFE8] mt-1.5 leading-tight">
              Three Signature <span className="italic text-[#EED9C4]">Collections</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => scrollToGallery('all')}
            className="text-xs uppercase tracking-[0.2em] font-medium text-[#F4EFE8]/85 hover:text-[#C9A86A] inline-flex items-center gap-2 border-b border-white/30 hover:border-[#C9A86A] pb-1 cursor-pointer transition-colors"
          >
            <span>All {catalogProducts.length} Works</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => scrollToGallery(col.id)}
              className="group relative overflow-hidden border border-white/15 hover:border-[#C9A86A]/65 aspect-[3/4] flex flex-col justify-end text-left transition-all duration-500 cursor-pointer bg-[#181310]"
            >
              <img
                src={resolveAssetUrl(col.roomBg)}
                alt={col.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Crisp Framed Original(s) Mounted Cleanly on Interior Wall */}
              <div className="absolute inset-x-0 top-[11%] flex items-center justify-center gap-3 z-10 px-6">
                {col.artworkIds.map((id) => {
                  const p = findArt(id);
                  return (
                    <div
                      key={id}
                      className={`${
                        col.artworkIds.length > 1 ? 'w-24 lg:w-28' : 'w-32 lg:w-36'
                      } aspect-[4/5] p-1.5 shadow-2xl transition-transform duration-500 group-hover:scale-105`}
                      style={{ backgroundColor: col.frameHex }}
                    >
                      <img
                        src={resolveAssetUrl(p.image)}
                        alt={p.title}
                        className="w-full h-full object-cover bg-[#FAF7F2] p-0.5"
                      />
                    </div>
                  );
                })}
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A]/96 via-[#0D0B0A]/38 to-transparent pointer-events-none"
              />

              <div className="relative z-20 p-6 lg:p-7 space-y-2">
                <div className="text-[10px] uppercase tracking-[0.26em] text-[#C9A86A] font-medium">
                  {col.chapter} · {col.count} Works
                </div>
                <h3 className="font-serif text-3xl text-[#F4EFE8] font-light leading-tight">
                  {col.title}
                </h3>
                <p className="text-xs text-[#F4EFE8]/75 font-light leading-relaxed max-w-xs">
                  {col.subtitle}
                </p>
                <div className="pt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-medium text-[#E8A08A] group-hover:translate-x-1 transition-transform">
                  <span>View Gallery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface RoomCollectionsProps {
  products?: Product[];
  onOpenVisualizer: (product?: Product) => void;
  onSelectCategory: (category: ArtCategory) => void;
}

/**
 * Section 4 (Placed after Products grid to create Hero → Collections → Products → Collections rhythm):
 * Luxury architectural room lookbook + wide editorial calligraphy manifesto banner.
 */
export const RoomCollectionsBanner: React.FC<RoomCollectionsProps> = ({
  products,
  onOpenVisualizer,
  onSelectCategory,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;

  const findArt = (id: string) =>
    catalogProducts.find((item) => item.id === id) || catalogProducts[0];

  const roomSpaces = [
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
      offsetClass: 'lg:mt-6',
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
      subtitle: 'First Impressions',
      roomBg: '/assets/rooms/room_blank_foyer_sage_1797372225958.jpg',
      productId: 'pc-iqra-ginkgo-walnut',
      frameHex: '#221712',
      offsetClass: 'lg:mt-8',
    },
  ];

  const scrollToGallery = (cat: ArtCategory) => {
    onSelectCategory(cat);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="rooms" className="py-16 lg:py-24 bg-[#EFE8DF] border-y border-[#D9B8A0]/55">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
        {/* Wide Editorial Lookbook Split Banner */}
        <div className="relative rounded-2xl overflow-hidden border border-[#C9A86A]/45 shadow-xl min-h-[380px] sm:min-h-[420px] grid grid-cols-1 lg:grid-cols-12 items-center bg-[#18100C]">
          <img
            src={resolveAssetUrl('/assets/atelier/hero_luxury_salon_gold.jpg')}
            alt="Architectural Living Room Salon"
            className="absolute inset-0 w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#120B08]/92 via-[#120B08]/72 to-[#120B08]/25 pointer-events-none"
          />
          <div className="relative z-10 lg:col-span-7 p-8 sm:p-12 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.26em] font-medium text-[#C9A86A]">
              Architectural Styling · Custom Framing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal text-[#FAF7F2] leading-[1.08] text-balance">
              Designed to belong on the walls you live with.
            </h2>
            <p className="text-sm text-[#F5E6D8]/82 font-light max-w-lg leading-relaxed">
              Match frame tone, width, and canvas proportion directly against your room light
              before ordering—or upload your own wall photo for an instant preview.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenVisualizer(catalogProducts[0])}
                className="px-6 py-3 bg-[#E8A08A] hover:bg-[#d88972] text-[#1A0F0A] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>Try on Your Wall</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToGallery('calligraphy')}
                className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/25 text-[#FAF7F2] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>Browse Calligraphy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Staggered 4-Card "Shop by Space" Lookbook */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9B8A0]/60 pb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#C97F63]">
                Curated by Room &amp; Atmosphere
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
            {roomSpaces.map((space) => {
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

                  <div className="absolute inset-x-0 top-[13%] flex justify-center pointer-events-none z-10">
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
                      <span>Preview on this wall</span>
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
