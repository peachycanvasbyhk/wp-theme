import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Eye, Sparkles } from 'lucide-react';
import { Currency, Product } from '../types';
import { resolveAssetUrl } from '../utils/assets';

interface MimomExhibitionShowcaseProps {
  products: Product[];
  currency: Currency;
  onSelectProduct: (product: Product) => void;
  onOpenVisualizer: (product: Product) => void;
  onOpenCustomStudio: () => void;
}

interface FeaturedWorkSpec {
  id: string;
  num: string;
  subtitle: string;
  frameHex: string;
  glowTint: string;
  year: string;
}

const FEATURED_SPECS: FeaturedWorkSpec[] = [
  {
    id: 'pc-usri-yusra-obsidian',
    num: '01',
    subtitle: '24K Gold Leaf · Sculpted Thuluth Relief',
    frameHex: '#9E7F47',
    glowTint: 'rgba(158, 127, 71, 0.12)',
    year: '2026',
  },
  {
    id: 'pc-gilded-magnolia-gold-frame',
    num: '02',
    subtitle: 'Botanical Plaster · Ivory & Brass Leaf',
    frameHex: '#2C1E16',
    glowTint: 'rgba(201, 125, 99, 0.12)',
    year: '2026',
  },
  {
    id: 'pc-golden-ocean-waves',
    num: '03',
    subtitle: 'Mineral Impasto · Layered Palette Knife',
    frameHex: '#8C6239',
    glowTint: 'rgba(158, 127, 71, 0.1)',
    year: '2026',
  },
  {
    id: 'pc-allahumma-barik-olive-relief',
    num: '04',
    subtitle: 'Sacred Script · Olive Gypsum Texture',
    frameHex: '#B8924E',
    glowTint: 'rgba(130, 145, 110, 0.12)',
    year: '2026',
  },
  {
    id: 'pc-allahumma-barik-botanical-vein',
    num: '05',
    subtitle: 'Calligraphy · Sculpted Botanical Relief',
    frameHex: '#1D140F',
    glowTint: 'rgba(158, 127, 71, 0.11)',
    year: '2026',
  },
  {
    id: 'pc-sahara-dune-waves',
    num: '06',
    subtitle: 'Earth Texture · Raw Belgian Linen',
    frameHex: '#9A6F4C',
    glowTint: 'rgba(186, 145, 106, 0.12)',
    year: '2026',
  },
];

function formatPrice(product: Product, currency: Currency): string {
  if (currency === 'USD') {
    return `$${product.priceUSD.toLocaleString()}`;
  }
  return `₨ ${product.pricePKR.toLocaleString()}`;
}

export const MimomExhibitionShowcase: React.FC<MimomExhibitionShowcaseProps> = ({
  products,
  currency,
  onSelectProduct,
  onOpenVisualizer,
  onOpenCustomStudio,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const entries = useMemo(() => {
    return FEATURED_SPECS.map((spec, idx) => ({
      ...spec,
      product: products.find((p) => p.id === spec.id) || products[idx % products.length],
    }));
  }, [products]);

  const activeEntry = entries[activeIndex] || entries[0];

  return (
    <section
      id="selected-works"
      className="relative bg-[#FAF8F4] text-[#1C1714] overflow-hidden border-b border-[#E7E0D7]"
    >
      {/* Subtle Light-Mode Ambient Tint Reactive to Active Artwork */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 74% 48%, ${activeEntry.glowTint} 0%, transparent 56%)`,
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        {/* Section Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#E7E0D7]">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.28em] font-medium text-[#9E7F47]">
              Portfolio Exhibition · Interactive Index
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] font-light text-[#1C1714] leading-[1.04]">
              Selected Studio <span className="italic text-[#9E7F47]">Works</span>
            </h2>
          </div>

          <div className="text-xs text-[#6E6359] flex items-center gap-4">
            <span className="font-mono tabular-nums text-[#9E7F47] font-medium">
              {activeEntry.num} / 0{entries.length}
            </span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span>Hover or tap a work to preview</span>
          </div>
        </div>

        {/* Asymmetric Split: Numbered Index Left · Uncropped Framed Preview Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
          <div className="lg:col-span-7 divide-y divide-[#E7E0D7] border-b border-[#E7E0D7]">
            {entries.map((entry, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => {
                    if (isActive) {
                      onSelectProduct(entry.product);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                    <span
                      className={`font-mono tabular-nums text-xs sm:text-sm transition-colors shrink-0 ${
                        isActive ? 'text-[#9E7F47] font-medium' : 'text-[#9B9084] group-hover:text-[#9E7F47]'
                      }`}
                    >
                      {entry.num}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h3
                        className={`font-serif text-2xl sm:text-3xl lg:text-[34px] font-light leading-tight transition-all duration-300 truncate ${
                          isActive
                            ? 'text-[#1C1714] translate-x-1.5'
                            : 'text-[#6E6359] group-hover:text-[#1C1714] group-hover:translate-x-1'
                        }`}
                      >
                        {entry.product.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#6E6359] truncate">
                        {entry.subtitle} · {entry.product.dimensions} · {entry.year}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span
                      className={`hidden sm:inline font-mono tabular-nums text-xs transition-colors ${
                        isActive ? 'text-[#9E7F47] font-medium' : 'text-[#8E8276]'
                      }`}
                    >
                      {formatPrice(entry.product, currency)}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-[#1C1714] border-[#1C1714] text-white rotate-0 scale-105'
                          : 'border-[#D5CCC0] text-[#6E6359] -rotate-12 group-hover:border-[#9E7F47] group-hover:text-[#9E7F47]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* RIGHT: Sticky Uncropped Museum Mat Frame Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[420px] space-y-5">
              <div className="h-[340px] sm:h-[420px] w-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEntry.product.id}
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.02, y: -10 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full cursor-pointer group flex items-center justify-center"
                    onClick={() => onSelectProduct(activeEntry.product)}
                  >
                    <div
                      className="max-w-full max-h-full p-[10px] bg-white shadow-[0_28px_56px_-20px_rgba(28,23,20,0.28)] transition-transform duration-500 group-hover:scale-[1.015]"
                      style={{
                        border: `8px solid ${activeEntry.frameHex}`,
                      }}
                    >
                      <img
                        src={resolveAssetUrl(activeEntry.product.image)}
                        alt={activeEntry.product.title}
                        className="max-h-[360px] max-w-[350px] w-auto h-auto object-contain block"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="min-w-0">
                  <div className="font-serif text-xl text-[#1C1714] truncate">
                    {activeEntry.product.title}
                  </div>
                  <div className="text-xs text-[#9E7F47] font-mono tabular-nums font-medium">
                    {formatPrice(activeEntry.product, currency)} · {activeEntry.product.dimensions}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProduct(activeEntry.product)}
                  className="py-3 px-4 bg-[#1C1714] hover:bg-[#9E7F47] text-white text-xs font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Inspect Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenVisualizer(activeEntry.product)}
                  className="py-3 px-4 bg-white hover:bg-[#F3EEE6] border border-[#D8CFC3] text-[#1C1714] text-xs font-medium uppercase tracking-[0.12em] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#9E7F47]" />
                  <span>Try on Wall</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3 Light-Mode Discovery Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16 pt-12 border-t border-[#E7E0D7]">
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              const el = document.getElementById('collection');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-left p-6 bg-white hover:shadow-[0_18px_40px_-26px_rgba(28,23,20,0.2)] border border-[#E7E0D7] transition-all cursor-pointer space-y-2"
          >
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#9E7F47] font-medium">
              Full Catalog
            </div>
            <div className="font-serif text-2xl text-[#1C1714]">Browse {products.length} Originals</div>
            <p className="text-xs text-[#6E6359] leading-relaxed">
              Filter by sacred calligraphy, botanical reliefs, or coastal mineral impasto with live
              framing.
            </p>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            onClick={onOpenCustomStudio}
            className="text-left p-6 bg-white hover:shadow-[0_18px_40px_-26px_rgba(28,23,20,0.2)] border border-[#E7E0D7] transition-all cursor-pointer space-y-2"
          >
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#C97D63] font-medium inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              <span>Bespoke Commission</span>
            </div>
            <div className="font-serif text-2xl text-[#1C1714]">Paint Your Exact Vision</div>
            <p className="text-xs text-[#6E6359] leading-relaxed">
              Request any verse, palette match, or oversized wall proportion painted directly by HK.
            </p>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            onClick={() => onOpenVisualizer(activeEntry.product)}
            className="text-left p-6 bg-white hover:shadow-[0_18px_40px_-26px_rgba(28,23,20,0.2)] border border-[#E7E0D7] transition-all cursor-pointer space-y-2"
          >
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#9E7F47] font-medium">
              Interactive Preview
            </div>
            <div className="font-serif text-2xl text-[#1C1714]">See It on Your Own Wall</div>
            <p className="text-xs text-[#6E6359] leading-relaxed">
              Upload your room photograph and test frame widths, colors, and sizes before ordering.
            </p>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
