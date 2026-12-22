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
    frameHex: '#C9A86A',
    glowTint: 'rgba(201, 168, 106, 0.22)',
    year: '2026',
  },
  {
    id: 'pc-gilded-magnolia-gold-frame',
    num: '02',
    subtitle: 'Botanical Plaster · Ivory & Brass Leaf',
    frameHex: '#2C1E16',
    glowTint: 'rgba(232, 160, 138, 0.24)',
    year: '2026',
  },
  {
    id: 'pc-golden-ocean-waves',
    num: '03',
    subtitle: 'Mineral Impasto · Layered Palette Knife',
    frameHex: '#8C6239',
    glowTint: 'rgba(186, 145, 106, 0.22)',
    year: '2026',
  },
  {
    id: 'pc-allahumma-barik-olive-relief',
    num: '04',
    subtitle: 'Sacred Script · Olive Gypsum Texture',
    frameHex: '#B8924E',
    glowTint: 'rgba(154, 168, 130, 0.2)',
    year: '2026',
  },
  {
    id: 'pc-fabi-ayyi-ar-rahman',
    num: '05',
    subtitle: 'Calligraphy · Hand-Burnished Gold Foil',
    frameHex: '#1D140F',
    glowTint: 'rgba(201, 168, 106, 0.25)',
    year: '2026',
  },
  {
    id: 'pc-sahara-dune-waves',
    num: '06',
    subtitle: 'Earth Texture · Raw Belgian Linen',
    frameHex: '#9A6F4C',
    glowTint: 'rgba(217, 184, 160, 0.22)',
    year: '2026',
  },
];

const MARQUEE_PHRASES = [
  'Selected Works by HK',
  'Sculpted Plaster Relief',
  '24K Italian Gold Leaf',
  'Original Belgian Linen',
  'Signed Certificate of Authenticity',
  'Custom Wooden-Crate Delivery',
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
      className="relative bg-[#140D0A] text-[#FAF7F2] overflow-hidden border-y border-[#C9A86A]/30"
    >
      {/* Dynamic Ambient Radial Light Reactive to Active Work (Pure CSS, Zero WebGL Hang) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 74% 48%, ${activeEntry.glowTint} 0%, transparent 56%)`,
        }}
      />

      {/* Continuous Kinetic Studio Marquee Strip (Inspired by Awwwards Creative Portfolios) */}
      <div className="border-b border-white/12 py-3.5 overflow-hidden bg-black/20">
        <div className="animate-marquee">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span
              key={`${phrase}-${idx}`}
              className="mx-8 text-[11px] sm:text-xs uppercase tracking-[0.28em] font-medium text-[#C9A86A]/85 whitespace-nowrap inline-flex items-center gap-6"
            >
              <span>{phrase}</span>
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#E8A08A]/70" />
            </span>
          ))}
        </div>
      </div>

      {/* Main Interactive Exhibition Stage */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        {/* Section Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/12">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.28em] font-medium text-[#C9A86A]">
              Portfolio Exhibition · Interactive Index
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#FAF7F2] leading-[1.04]">
              Selected Studio Works
            </h2>
          </div>

          <div className="text-xs text-[#F5E6D8]/70 font-light flex items-center gap-4">
            <span className="font-mono tabular-nums text-[#C9A86A]">
              {activeEntry.num} / 0{entries.length}
            </span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span>Hover or tap a work to preview</span>
          </div>
        </div>

        {/* Asymmetric Split: Oversized Kinetic Works Index Left · Fluid Animated Preview Frame Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
          {/* LEFT: Numbered Interactive Exhibition Rows */}
          <div className="lg:col-span-7 divide-y divide-white/12 border-b border-white/12">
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
                        isActive ? 'text-[#E8A08A]' : 'text-white/40 group-hover:text-[#C9A86A]'
                      }`}
                    >
                      {entry.num}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h3
                        className={`font-serif text-2xl sm:text-3xl lg:text-[34px] font-normal leading-tight transition-all duration-300 truncate ${
                          isActive
                            ? 'text-[#FAF7F2] translate-x-1.5'
                            : 'text-[#FAF7F2]/60 group-hover:text-[#FAF7F2]/90 group-hover:translate-x-1'
                        }`}
                      >
                        {entry.product.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-[#F5E6D8]/58 font-light truncate">
                        {entry.subtitle} · {entry.product.dimensions} · {entry.year}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span
                      className={`hidden sm:inline font-mono tabular-nums text-xs transition-colors ${
                        isActive ? 'text-[#C9A86A]' : 'text-white/45'
                      }`}
                    >
                      {formatPrice(entry.product, currency)}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-[#E8A08A] border-[#E8A08A] text-[#1A0F0A] rotate-0 scale-105'
                          : 'border-white/20 text-white/60 -rotate-12 group-hover:border-[#C9A86A] group-hover:text-[#C9A86A]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* RIGHT: Sticky Animated Gallery Frame Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[400px] space-y-5">
              <div className="relative aspect-[4/5] w-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEntry.product.id}
                    initial={{ opacity: 0, scale: 0.94, rotate: -1.5, y: 14 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 1.03, rotate: 1, y: -12 }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full cursor-pointer group"
                    onClick={() => onSelectProduct(activeEntry.product)}
                  >
                    <div
                      className="w-full h-full p-[12px] shadow-[0_38px_72px_-16px_rgba(0,0,0,0.82)] transition-transform duration-500 group-hover:scale-[1.015]"
                      style={{
                        backgroundColor: activeEntry.frameHex,
                      }}
                    >
                      <div className="relative w-full h-full bg-[#FAF7F2] p-2.5 overflow-hidden">
                        <img
                          src={resolveAssetUrl(activeEntry.product.image)}
                          alt={activeEntry.product.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Preview Metadata + Instant Action Row */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="min-w-0">
                  <div className="font-serif text-xl text-[#FAF7F2] truncate">
                    {activeEntry.product.title}
                  </div>
                  <div className="text-xs text-[#C9A86A] font-mono tabular-nums">
                    {formatPrice(activeEntry.product, currency)} · {activeEntry.product.dimensions}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProduct(activeEntry.product)}
                  className="py-3 px-4 bg-[#E8A08A] hover:bg-[#d88972] text-[#1A0F0A] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Inspect Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenVisualizer(activeEntry.product)}
                  className="py-3 px-4 bg-white/8 hover:bg-white/16 border border-white/20 text-[#FAF7F2] text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#C9A86A]" />
                  <span>Try on Wall</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3 Offset Studio Discovery Cards (Playful Kinetic Spring Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16 pt-12 border-t border-white/12">
          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              const el = document.getElementById('collection');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-left p-6 bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 transition-colors cursor-pointer space-y-2"
          >
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#C9A86A] font-medium">
              Full Catalog
            </div>
            <div className="font-serif text-2xl text-[#FAF7F2]">Browse {products.length} Originals</div>
            <p className="text-xs text-[#F5E6D8]/70 font-light leading-relaxed">
              Filter by sacred calligraphy, botanical reliefs, or coastal mineral impasto with live
              framing.
            </p>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={onOpenCustomStudio}
            className="text-left p-6 bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 transition-colors cursor-pointer space-y-2"
          >
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#E8A08A] font-medium inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              <span>Bespoke Commission</span>
            </div>
            <div className="font-serif text-2xl text-[#FAF7F2]">Paint Your Exact Vision</div>
            <p className="text-xs text-[#F5E6D8]/70 font-light leading-relaxed">
              Request any verse, palette match, or oversized wall proportion painted directly by HK.
            </p>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={() => onOpenVisualizer(activeEntry.product)}
            className="text-left p-6 bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 transition-colors cursor-pointer space-y-2"
          >
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#C9A86A] font-medium">
              Interactive Preview
            </div>
            <div className="font-serif text-2xl text-[#FAF7F2]">See It on Your Own Wall</div>
            <p className="text-xs text-[#F5E6D8]/70 font-light leading-relaxed">
              Upload your room photograph and test frame widths, colors, and sizes before ordering.
            </p>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
