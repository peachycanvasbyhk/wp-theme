import React from 'react';
import { Compass, ShoppingBag, Eye, Star } from 'lucide-react';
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
  const price = currency === 'PKR' ? product.pricePKR : product.priceUSD;
  const priceFormatted = currency === 'PKR' ? `₨ ${price.toLocaleString()}` : `$${price} USD`;

  return (
    <div className="group relative flex flex-col bg-white border border-[#D9B8A0]/60 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      
      {/* Artwork Image Container */}
      <div 
        onClick={() => onOpenDetail(product)}
        className="relative aspect-4/3 sm:aspect-5/4 overflow-hidden bg-[#F5E6D8]/50 cursor-pointer"
      >
        <img
          src={resolveAssetUrl(product.image)}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Subtle hover overlay with quick actions */}
        <div className="absolute inset-0 bg-[#2B1A12]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(product);
            }}
            className="p-3 bg-white text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-transform hover:scale-110 shadow-lg cursor-pointer"
            title="Inspect artwork details"
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenVisualizer(product);
            }}
            className="p-3 bg-white text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-transform hover:scale-110 shadow-lg cursor-pointer"
            title="Simulate on your wall"
          >
            <Compass className="w-4 h-4 text-[#E8A08A]" />
          </button>
        </div>

        {/* Lead time badge */}
        <div className="absolute bottom-3 left-3 bg-[#2B1A12]/85 backdrop-blur-xs text-white text-[10px] px-2.5 py-1 rounded-md tracking-wide font-medium border border-white/10">
          Handcrafted Original
        </div>
      </div>

      {/* Card Content & Metadata */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-3">
        
        <div className="space-y-1.5">
          {/* Clean unboxed metadata with typographic separators */}
          <div className="flex items-center gap-1.5 text-xs text-[#A88874] font-medium">
            <span className="uppercase tracking-wider text-[#E8A08A] font-semibold text-[11px]">
              {product.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{product.dimensions}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-0.5 text-[#2B1A12]">
              <Star className="w-3 h-3 fill-[#C9A86A] text-[#C9A86A]" />
              <span className="tabular-nums font-semibold">{product.rating}</span>
            </span>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => onOpenDetail(product)}
            className="font-serif text-lg sm:text-xl font-normal text-[#2B1A12] leading-snug line-clamp-1 hover:text-[#E8A08A] transition-colors cursor-pointer"
          >
            {product.title}
          </h3>

          <p className="text-xs text-[#3D2B22]/75 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Bottom row: Price in tabular numbers + Quick Add */}
        <div className="pt-3 border-t border-[#F5E6D8] flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-[#A88874]">Starting from</span>
            <span className="font-serif text-lg font-bold tabular-nums text-[#2B1A12]">
              {priceFormatted}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenVisualizer(product)}
              className="text-xs text-[#2B1A12] hover:text-[#E8A08A] px-2.5 py-1.5 rounded-lg hover:bg-[#F5E6D8] transition-colors cursor-pointer font-medium"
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

    </div>
  );
};
