import React from 'react';
import { motion } from 'motion/react';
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
 * Light-mode Lumen Artspace alternating asymmetric full-width exhibition bands.
 * All artwork plates use object-contain so 100% of every frame and canvas edge is visible.
 */
export const PrimaryCollectionsBanner: React.FC<PrimaryCollectionsProps> = ({
  products,
  onSelectCategory,
  onSelectProduct,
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

  const chapters: {
    id: ArtCategory;
    num: string;
    label: string;
    title: string;
    italicWord: string;
    note: string;
    count: number;
    primaryId: string;
    secondaryId: string;
    reverse?: boolean;
  }[] = [
    {
      id: 'calligraphy',
      num: '01',
      label: 'Sacred Script',
      title: 'The Written',
      italicWord: 'Art',
      note: 'Timeless Arabic verses sculpted in raised gypsum relief and gilded slowly with 24K Italian gold leaf — crafted to radiate stillness across sunlit and serene walls.',
      count: counts.calligraphy,
      primaryId: 'pc-usri-yusra-obsidian',
      secondaryId: 'pc-allahumma-barik-botanical-vein',
    },
    {
      id: 'botanical',
      num: '02',
      label: 'Sculpted Florals',
      title: 'Botanical',
      italicWord: 'Plasters',
      note: 'Delicate ivory magnolias, olive boughs, and hand-formed petals shaped directly with palette knives in warm mineral white and brushed brass accents.',
      count: counts.botanical,
      primaryId: 'pc-gilded-magnolia-gold-frame',
      secondaryId: 'pc-cream-magnolia-cluster',
      reverse: true,
    },
    {
      id: 'textured',
      num: '03',
      label: 'Mineral Impasto',
      title: 'Texture &',
      italicWord: 'Oceans',
      note: 'Calm coastal crests, sculpted desert dunes, and raw architectural reliefs whose shadows transform gently as natural light moves through the room.',
      count: counts.textured,
      primaryId: 'pc-golden-ocean-waves',
      secondaryId: 'pc-sahara-dune-waves',
    },
  ];

  return (
    <section
      id="collections"
      className="bg-white text-[#1C1714] py-24 lg:py-32 border-b border-[#E7E0D7]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#E7E0D7]">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9E7F47] font-medium">
              Curated Exhibitions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-light leading-[1.02]">
              Gallery <span className="italic text-[#9E7F47]">Rooms</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => scrollToGallery('all')}
            className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1714] hover:text-[#9E7F47] border-b border-[#1C1714]/30 hover:border-[#9E7F47] pb-1 inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>View All {catalogProducts.length} Artworks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Alternating Asymmetric Editorial Exhibition Rows */}
        <div className="divide-y divide-[#E7E0D7]">
          {chapters.map((ch) => {
            const p1 = findArt(ch.primaryId);
            const p2 = findArt(ch.secondaryId);
            return (
              <div
                key={ch.id}
                className="py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Text Column */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-5 space-y-6 ${ch.reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#6E6359]">
                    <span className="text-[#9E7F47] font-mono tabular-nums font-medium">{ch.num}</span>
                    <span aria-hidden="true">/</span>
                    <span>{ch.label}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{ch.count} works</span>
                  </div>

                  <h3 className="font-serif text-4xl sm:text-5xl lg:text-[60px] font-light leading-[0.98] text-[#1C1714]">
                    {ch.title}{' '}
                    <span className="italic text-[#9E7F47]">{ch.italicWord}</span>
                  </h3>

                  <p className="text-sm text-[#574D45] font-normal leading-relaxed max-w-md">
                    {ch.note}
                  </p>

                  <button
                    type="button"
                    onClick={() => scrollToGallery(ch.id)}
                    className="group pt-1 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-[#1C1714] hover:text-[#9E7F47] transition-colors cursor-pointer"
                  >
                    <span className="border-b border-[#9E7F47] pb-1">Enter Room</span>
                    <ArrowRight className="w-4 h-4 text-[#9E7F47] transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>

                {/* Dual Uncropped Artwork Plate Composition (object-contain inside museum mats) */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-7 grid grid-cols-12 gap-5 sm:gap-6 items-end ${
                    ch.reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(p1)}
                    className="col-span-7 group text-left cursor-pointer space-y-2.5 focus-visible:outline-none"
                  >
                    <div className="h-[260px] sm:h-[360px] w-full bg-[#FAF8F4] border border-[#E7E0D7] group-hover:border-[#9E7F47]/65 transition-colors flex items-center justify-center p-4 sm:p-6 shadow-[0_18px_40px_-28px_rgba(28,23,20,0.2)]">
                      <img
                        src={resolveAssetUrl(p1.image)}
                        alt={p1.title}
                        loading="lazy"
                        className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-2 text-[11px] text-[#6E6359]">
                      <span className="font-serif text-[15px] text-[#1C1714] group-hover:text-[#9E7F47] truncate transition-colors">
                        {p1.title}
                      </span>
                      <span className="shrink-0 tabular-nums">{p1.dimensions}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(p2)}
                    className="col-span-5 group text-left cursor-pointer space-y-2.5 focus-visible:outline-none pb-5 sm:pb-10"
                  >
                    <div className="h-[210px] sm:h-[290px] w-full bg-[#FAF8F4] border border-[#E7E0D7] group-hover:border-[#9E7F47]/65 transition-colors flex items-center justify-center p-3 sm:p-5 shadow-[0_18px_40px_-28px_rgba(28,23,20,0.2)]">
                      <img
                        src={resolveAssetUrl(p2.image)}
                        alt={p2.title}
                        loading="lazy"
                        className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="text-[11px] truncate font-serif text-sm text-[#1C1714] group-hover:text-[#9E7F47] transition-colors">
                      {p2.title}
                    </div>
                  </button>
                </motion.div>
              </div>
            );
          })}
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
 * Light-mode "In Residence" architectural room strip leading directly to the live Wall Visualizer.
 */
export const RoomCollectionsBanner: React.FC<RoomCollectionsProps> = ({
  products,
  onOpenVisualizer,
}) => {
  const catalogProducts = products && products.length > 0 ? products : PRODUCTS;

  const findArt = (id: string) =>
    catalogProducts.find((item) => item.id === id) || catalogProducts[0];

  const roomSpaces = [
    {
      id: 'space-living',
      title: 'Living Salons',
      subtitle: 'Statement Pieces',
      roomBg: '/assets/rooms/room_blank_living_linen_1797372225404.jpg',
      productId: 'pc-golden-ocean-waves',
      frameHex: '#9E7F47',
    },
    {
      id: 'space-dining',
      title: 'Dining & Majlis',
      subtitle: '24K Gold & Earth',
      roomBg: '/assets/rooms/room_blank_dining_walnut_1797372225490.jpg',
      productId: 'pc-allahumma-barik-olive-relief',
      frameHex: '#B8924E',
    },
    {
      id: 'space-bedroom',
      title: 'Quiet Suites',
      subtitle: 'Ivory Magnolias',
      roomBg: '/assets/rooms/room_blank_bedroom_cream_1797372225879.jpg',
      productId: 'pc-cream-magnolia-cluster',
      frameHex: '#D5B596',
    },
    {
      id: 'space-foyer',
      title: 'Foyers & Studies',
      subtitle: 'First Impressions',
      roomBg: '/assets/rooms/room_blank_foyer_sage_1797372225958.jpg',
      productId: 'pc-iqra-ginkgo-walnut',
      frameHex: '#2C211B',
    },
  ];

  return (
    <section
      id="rooms"
      className="py-24 lg:py-32 bg-[#FAF8F4] text-[#1C1714] border-b border-[#E7E0D7]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E7E0D7] pb-8">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9E7F47] font-medium">
              In Residence · Live Preview
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light leading-tight">
              View on Your <span className="italic text-[#9E7F47]">Own Wall</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenVisualizer(catalogProducts[0])}
            className="px-6 py-3 bg-[#1C1714] text-white hover:bg-[#9E7F47] text-[11px] uppercase tracking-[0.2em] inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Open Wall Visualizer</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {roomSpaces.map((space) => {
            const p = findArt(space.productId);
            return (
              <button
                key={space.id}
                type="button"
                onClick={() => onOpenVisualizer(p)}
                className="group text-left space-y-3 cursor-pointer focus-visible:outline-none"
              >
                <div className="relative overflow-hidden border border-[#E7E0D7] group-hover:border-[#9E7F47]/65 aspect-[4/5] bg-white transition-colors shadow-[0_18px_40px_-28px_rgba(28,23,20,0.2)]">
                  <img
                    src={resolveAssetUrl(space.roomBg)}
                    alt={space.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 top-[18%] flex justify-center pointer-events-none">
                    <div
                      className="max-w-[130px] p-1 bg-white shadow-[0_18px_36px_rgba(28,23,20,0.34)] transition-transform duration-500 group-hover:scale-105"
                      style={{ border: `3px solid ${space.frameHex}` }}
                    >
                      <img
                        src={resolveAssetUrl(p.image)}
                        alt={p.title}
                        className="max-h-[135px] max-w-[116px] w-auto h-auto object-contain bg-white"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl font-light text-[#1C1714] group-hover:text-[#9E7F47] transition-colors">
                    {space.title}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#6E6359]">
                    {space.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
