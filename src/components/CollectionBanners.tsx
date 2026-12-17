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

const EDITORIAL_BANNERS: {
  id: string;
  category: ArtCategory;
  title: string;
  kicker: string;
  description: string;
  countLabel: string;
  roomBg: string;
  frameHex: string;
  isDark?: boolean;
  artworkIds: string[];
  placementClass: string;
}[] = [
  {
    id: 'banner-written-art',
    category: 'calligraphy',
    title: 'The Written Art',
    kicker: 'Sacred Calligraphy · 24K Gold Leaf',
    description:
      'Quranic verses and timeless Arabic script sculpted in elevated plaster relief and finished in genuine Italian gold leaf.',
    countLabel: '17 Original Works',
    roomBg: '/assets/rooms/room_blank_charcoal_salon_1797372228184.jpg',
    frameHex: '#C9A86A',
    isDark: true,
    artworkIds: ['pc-usri-yusra-obsidian', 'pc-ya-wadood-burgundy', 'pc-fabi-ayyi-ar-rahman'],
    placementClass: 'inset-x-[12%] top-[13%] flex items-center justify-center gap-3 sm:gap-5',
  },
  {
    id: 'banner-botanical',
    category: 'botanical',
    title: 'Botanical Plasters',
    kicker: 'Hand-Sculpted Florals · Ivory & Sage',
    description:
      'Dimensional magnolia petals, olive twigs, and calla lilies formed by palette knife for luminous sunlit rooms.',
    countLabel: '13 Original Works',
    roomBg: '/assets/rooms/room_blank_parisian_wall_1797372227749.jpg',
    frameHex: '#221712',
    isDark: false,
    artworkIds: ['pc-gilded-magnolia-gold-frame', 'pc-champagne-sage-foliage'],
    placementClass: 'inset-x-[14%] top-[13%] flex items-center justify-center gap-4 sm:gap-6',
  },
  {
    id: 'banner-textured',
    category: 'textured',
    title: 'Rare Texture & Oceans',
    kicker: 'Mineral Impasto · Calm Coastal Horizon',
    description:
      'Organic stone dunes, carved sun arches, and textured sea crests layered on raw Belgian linen.',
    countLabel: '19 Original Works',
    roomBg: '/assets/rooms/room_blank_foyer_sage_1797372225958.jpg',
    frameHex: '#8C6239',
    isDark: false,
    artworkIds: ['pc-golden-ocean-waves', 'pc-sahara-dune-waves'],
    placementClass: 'inset-x-[12%] top-[12%] flex items-center justify-center gap-4',
  },
];

const ROOM_SPACES = [
  {
    id: 'space-living',
    title: 'Living Rooms & Lounges',
    subtitle: 'Statement Diptychs & Centerpieces',
    roomBg: '/assets/rooms/room_blank_living_linen_1797372225404.jpg',
    productId: 'pc-golden-ocean-waves',
    frameHex: '#8C6239',
  },
  {
    id: 'space-dining',
    title: 'Dining & Formal Majlis',
    subtitle: '24K Gold & Earth Tones',
    roomBg: '/assets/rooms/room_blank_dining_walnut_1797372225490.jpg',
    productId: 'pc-allahumma-barik-olive-relief',
    frameHex: '#C9A86A',
  },
  {
    id: 'space-bedroom',
    title: 'Master Suites & Calm Corners',
    subtitle: 'Soft Magnolias & Ivory Plasters',
    roomBg: '/assets/rooms/room_blank_bedroom_cream_1797372225879.jpg',
    productId: 'pc-cream-magnolia-cluster',
    frameHex: '#D5B596',
  },
  {
    id: 'space-corporate',
    title: 'Studios, Clinics & Offices',
    subtitle: 'Architecture & Bespoke Branding',
    roomBg: '/assets/rooms/room_blank_parisian_wall_1797372227749.jpg',
    productId: 'pc-iqra-ginkgo-walnut',
    frameHex: '#221712',
  },
];

export const CollectionBanners: React.FC<CollectionBannersProps> = ({
  products,
  onSelectCategory,
  onOpenVisualizer,
  onSelectProduct,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;
  const scrollToGalleryWithCategory = (category: ArtCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 lg:py-20 bg-[#F2EDE7] border-b border-[#D9B8A0]/50">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
        {/* Part 1: Full-Bleed Primary Feature Banner (The Written Art) + Side-by-Side Collection Banners */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9B8A0]/50 pb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#C9A86A]">
                Exhibition Chapters · Curated Sets
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1A12] mt-1">
                Explore by Collection
              </h2>
            </div>
            <button
              onClick={() => scrollToGalleryWithCategory('all')}
              className="text-xs font-semibold text-[#2B1A12] hover:text-[#E8A08A] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Browse All 49 Originals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Lead Wide Banner */}
          {(() => {
            const lead = EDITORIAL_BANNERS[0];
            return (
              <div className="relative rounded-3xl overflow-hidden border border-[#C9A86A]/45 shadow-xl min-h-[380px] sm:min-h-[440px] flex items-end group bg-[#1C1410]">
                <img
                  src={resolveAssetUrl(lead.roomBg)}
                  alt={lead.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />

                {/* Triptych Canvas Installation */}
                <div className="hidden md:flex absolute right-[8%] top-[13%] w-[52%] items-center justify-center gap-4 lg:gap-6 pointer-events-auto z-10">
                  {lead.artworkIds.map((id) => {
                    const p = catalogProducts.find((item) => item.id === id) || catalogProducts[0];
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onSelectProduct(p)}
                        title={p.title}
                        className="w-32 lg:w-40 aspect-[4/5] p-1.5 shadow-2xl transition-transform duration-500 hover:scale-105 cursor-pointer"
                        style={{ backgroundColor: lead.frameHex }}
                      >
                        <img
                          src={resolveAssetUrl(p.image)}
                          alt={p.title}
                          className="w-full h-full object-cover bg-[#FAF7F2] p-0.5"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#160E0A]/92 via-[#160E0A]/65 to-transparent pointer-events-none"
                />

                <div className="relative z-20 p-7 sm:p-10 lg:p-12 max-w-lg space-y-4">
                  <div className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#C9A86A]">
                    {lead.kicker} · {lead.countLabel}
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
                    {lead.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5E6D8]/85 font-light leading-relaxed">
                    {lead.description}
                  </p>
                  <button
                    onClick={() => scrollToGalleryWithCategory(lead.category)}
                    className="px-5 py-3 bg-[#E8A08A] hover:bg-[#d88972] text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>Explore Written Art</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Two Medium Lifestyle Banners Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {EDITORIAL_BANNERS.slice(1).map((banner) => (
              <div
                key={banner.id}
                className="relative rounded-3xl overflow-hidden border border-[#D9B8A0]/70 shadow-lg min-h-[340px] sm:min-h-[380px] flex items-end group bg-[#EFE8DE]"
              >
                <img
                  src={resolveAssetUrl(banner.roomBg)}
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />

                {/* Framed Pair Mounted Above Room Furniture */}
                <div className={`hidden sm:flex absolute ${banner.placementClass} z-10`}>
                  {banner.artworkIds.map((id) => {
                    const p = catalogProducts.find((item) => item.id === id) || catalogProducts[0];
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onSelectProduct(p)}
                        title={p.title}
                        className="w-28 sm:w-32 aspect-[4/5] p-1.5 shadow-2xl transition-transform duration-500 hover:scale-105 cursor-pointer"
                        style={{ backgroundColor: banner.frameHex }}
                      >
                        <img
                          src={resolveAssetUrl(p.image)}
                          alt={p.title}
                          className="w-full h-full object-cover bg-[#FAF7F2] p-0.5"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1E130D]/90 via-[#1E130D]/35 to-transparent pointer-events-none"
                />

                <div className="relative z-20 p-6 sm:p-8 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1.5 max-w-sm">
                    <div className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#C9A86A]">
                      {banner.kicker} · {banner.countLabel}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-tight">
                      {banner.title}
                    </h3>
                    <p className="text-xs text-[#F5E6D8]/85 font-light line-clamp-2">
                      {banner.description}
                    </p>
                  </div>

                  <button
                    onClick={() => scrollToGalleryWithCategory(banner.category)}
                    className="px-4 py-2.5 bg-[#FAF7F2] hover:bg-white text-[#2B1A12] text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 shadow-md whitespace-nowrap"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E8A08A]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Kaghaz-Style "Curated by Space & Interior" Visual Banner Cards */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D9B8A0]/50 pb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#E8A08A]">
                Art by Room &amp; Atmosphere
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#2B1A12] mt-1">
                Styled for Every Space
              </h2>
            </div>
            <button
              onClick={() => onOpenVisualizer(catalogProducts[0])}
              className="text-xs font-semibold text-[#2B1A12] hover:text-[#E8A08A] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[#E8A08A]" />
              <span>Upload Your Own Room Photo</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROOM_SPACES.map((space) => {
              const p = catalogProducts.find((item) => item.id === space.productId) || catalogProducts[0];
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => onOpenVisualizer(p)}
                  className="group relative rounded-2xl overflow-hidden border border-[#D9B8A0]/70 aspect-[4/5] text-left flex flex-col justify-end shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-[#2B1A12]"
                >
                  <img
                    src={resolveAssetUrl(space.roomBg)}
                    alt={space.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Centered Framed Painting Above Furniture */}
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
