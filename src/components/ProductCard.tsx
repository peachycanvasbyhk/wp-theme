import React, { useState } from 'react';
import { Compass, ShoppingBag, Eye, Star, Palette } from 'lucide-react';
import { Product, Currency } from '../types';
import { resolveAssetUrl } from '../utils/assets';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  onOpenDetail: (product: Product) => void;
  onOpenVisualizer: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  onOpenDetail,
  onOpenVisualizer,
  onQuickAdd,
}) => {
  const [imgError, setImgError] = useState(false);
  const price = currency === 'PKR' ? product.pricePKR : product.priceUSD;
  const priceFormatted = currency === 'PKR' ? `₨ ${price.toLocaleString()}` : `$${price} USD`;

  return (
    <article className="group relative flex flex-col h-full bg-white border border-[#D9B8A0]/60 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
      {/* Unified Museum Gallery Showcase Stage (Identical 1:1 aspect & linen mat across all works) */}
      <div
        onClick={() => onOpenDetail(product)}
        className="relative aspect-square w-full bg-[#F6F1EA] p-5 sm:p-6 flex items-center justify-center overflow-hidden cursor-pointer border-b border-[#D9B8A0]/35"
      >
        {!imgError ? (
          <img
            src={resolveAssetUrl(product.image)}
            alt={product.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(43,26,18,0.22)] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full rounded-xl bg-linear-to-br from-[#F5E6D8] to-[#E8A08A]/25 border border-[#D9B8A0]/60 flex flex-col items-center justify-center p-6 text-center gap-2">
            <Palette className="w-8 h-8 text-[#C9A86A]" />
            <span className="font-serif text-sm text-[#2B1A12] line-clamp-2">{product.title}</span>
          </div>
        )}

        {/* Subtle hover overlay with quick gallery actions */}
        <div className="absolute inset-0 bg-[#2B1A12]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2.5 p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(product);
            }}
            className="p-3 bg-white text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-transform hover:scale-105 shadow-lg cursor-pointer"
            title="Inspect artwork details"
            aria-label={`Inspect ${product.title}`}
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenVisualizer(product);
            }}
            className="p-3 bg-white text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-transform hover:scale-105 shadow-lg cursor-pointer"
            title="Simulate on your wall"
            aria-label={`Preview ${product.title} in room`}
          >
            <Compass className="w-4 h-4 text-[#E8A08A]" />
          </button>
        </div>
      </div>

      {/* Uniform Card Body & Baseline-Aligned Footer */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1.5">
          {/* Unboxed single-line typographic metadata */}
          <div className="flex items-center gap-1.5 text-xs text-[#A88874] font-medium whitespace-nowrap overflow-hidden">
            <span className="uppercase tracking-wider text-[#E8A08A] font-semibold text-[11px] truncate">
              {product.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.dimensions}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-0.5 text-[#2B1A12] shrink-0">
              <Star className="w-3 h-3 fill-[#C9A86A] text-[#C9A86A]" />
              <span className="tabular-nums font-semibold">{product.rating.toFixed(2)}</span>
            </span>
          </div>

          {/* Fixed-height 2-line Serif Title for strict row symmetry */}
          <h3
            onClick={() => onOpenDetail(product)}
            className="font-serif text-lg sm:text-[19px] font-normal text-[#2B1A12] leading-snug line-clamp-2 min-h-[3.1rem] hover:text-[#E8A08A] transition-colors cursor-pointer"
          >
            {product.title}
          </h3>

          {/* Fixed-height 2-line Muted Description */}
          <p className="text-xs text-[#3D2B22]/75 line-clamp-2 min-h-[2.45rem] leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Uniform Bottom Price & Action Bar */}
        <div className="pt-3 border-t border-[#F5E6D8] mt-auto flex items-center justify-between gap-2">
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] uppercase tracking-wider text-[#A88874]">Starting from</span>
            <span className="font-serif text-lg font-bold tabular-nums text-[#2B1A12] whitespace-nowrap">
              {priceFormatted}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => onOpenVisualizer(product)}
              className="text-xs text-[#2B1A12] hover:text-[#E8A08A] px-2.5 py-1.5 rounded-lg hover:bg-[#F5E6D8] transition-colors cursor-pointer font-medium whitespace-nowrap"
              title="Test in Room"
            >
              Room View
            </button>
            <button
              onClick={() => onQuickAdd(product)}
              className="p-2.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-xl transition-all cursor-pointer shadow-xs"
              title="Add to shopping bag"
              aria-label={`Add ${product.title} to bag`}
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
