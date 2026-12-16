import React, { useState } from 'react';
import { Compass, ShoppingBag, Eye, Star, Palette } from 'lucide-react';
import { Product, Currency } from '../types';
import { resolveAssetUrl } from '../utils/assets';
import {
  StudioWallThemeId,
  ThinFrameThemeId,
  FrameProfileSizeId,
  CardViewModeId,
  getStudioWallTheme,
  getThinFrameTheme,
  getFrameProfileSize,
} from '../constants/galleryStyles';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  studioWall?: StudioWallThemeId;
  thinFrame?: ThinFrameThemeId;
  frameProfile?: FrameProfileSizeId;
  viewMode?: CardViewModeId;
  onOpenDetail: (product: Product) => void;
  onOpenVisualizer: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  studioWall = 'linen',
  thinFrame = '24k-gold',
  frameProfile = 'slim',
  viewMode = 'front',
  onOpenDetail,
  onOpenVisualizer,
  onQuickAdd,
}) => {
  const [imgError, setImgError] = useState(false);
  const price = currency === 'PKR' ? product.pricePKR : product.priceUSD;
  const priceFormatted = currency === 'PKR' ? `₨ ${price.toLocaleString()}` : `$${price} USD`;

  const wallStyle = getStudioWallTheme(studioWall);
  const frameStyle = getThinFrameTheme(thinFrame);
  const profileStyle = getFrameProfileSize(frameProfile);

  const isFrameless = Boolean(frameStyle.isFrameless);
  const isPerspective = viewMode === 'perspective';
  const isDetail = viewMode === 'detail';
  const outerPad = isFrameless ? 0 : profileStyle.cardPaddingPx;
  const matPad = profileStyle.matPaddingPx;
  const sideDepthWidth = isFrameless ? 8 : Math.max(6, Math.round(profileStyle.cardPaddingPx * 1.15));

  return (
    <article className="group relative flex flex-col h-full bg-white border border-[#D9B8A0]/60 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
      {/* Uniform Gallery Stage: identical footprint, live Wall + Frame Color + Frame Size + 3D Angle */}
      <div
        onClick={() => onOpenDetail(product)}
        className="relative aspect-[4/5] w-full overflow-hidden cursor-pointer border-b border-[#D9B8A0]/35 transition-colors duration-300"
        style={{ backgroundColor: wallStyle.bgHex }}
      >
        {/* Architectural spotlight & studio vignette */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{ backgroundImage: wallStyle.wallOverlay }}
        />

        {/* Centered Container-Sized Architectural Frame Assembly */}
        <div
          className="absolute inset-5 sm:inset-6 flex items-center justify-center"
          style={{ containerType: 'size', perspective: '950px' }}
        >
          {!imgError ? (
            <div
              className="relative inline-block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              style={{
                padding: `${outerPad}px`,
                backgroundColor: isFrameless ? 'transparent' : frameStyle.frameHex,
                border: isFrameless ? '1px solid rgba(43,26,18,0.12)' : `1px solid ${frameStyle.bevelHex}`,
                transform: isPerspective
                  ? 'rotateY(-15deg) rotateX(4deg) translateX(-3px)'
                  : 'rotateY(0deg) rotateX(0deg)',
                transformStyle: 'preserve-3d',
                boxShadow: isPerspective
                  ? `16px 22px 34px -8px ${wallStyle.shadowRgba}, 6px 10px 16px -4px ${wallStyle.shadowRgba}`
                  : `0 18px 30px -8px ${wallStyle.shadowRgba}, 0 4px 10px -2px ${wallStyle.shadowRgba}`,
              }}
            >
              {/* Simulated 3D Extruded Side Thickness edge (shows frame depth clearly in 3D view) */}
              {isPerspective && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 pointer-events-none"
                  style={{
                    right: `-${sideDepthWidth}px`,
                    width: `${sideDepthWidth}px`,
                    backgroundColor: isFrameless ? '#DDD3C5' : frameStyle.bevelHex,
                    transform: 'skewY(-36deg)',
                    transformOrigin: 'left top',
                    borderTop: '1px solid rgba(255,255,255,0.2)',
                    borderBottom: '1px solid rgba(0,0,0,0.25)',
                  }}
                />
              )}

              {/* Optional Museum Mat + Inner 1px Rabbet Lip */}
              <div
                className="transition-all duration-200 overflow-hidden"
                style={{
                  padding: `${matPad}px`,
                  backgroundColor: matPad > 0 || !isFrameless ? '#FAF7F2' : 'transparent',
                  boxShadow: matPad > 0 ? 'inset 0 1px 4px rgba(0,0,0,0.16)' : undefined,
                }}
              >
                <div className="overflow-hidden ring-1 ring-black/12 bg-[#FAF7F2]">
                  <img
                    src={resolveAssetUrl(product.image)}
                    alt={product.title}
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className={`block w-auto h-auto max-w-[calc(100cqw-28px)] max-h-[calc(100cqh-28px)] object-contain transition-transform duration-500 ${
                      isDetail ? 'scale-[1.45]' : ''
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-full rounded-xl bg-linear-to-br from-[#F5E6D8] to-[#E8A08A]/25 border border-[#D9B8A0]/60 flex flex-col items-center justify-center p-6 text-center gap-2">
              <Palette className="w-8 h-8 text-[#C9A86A]" />
              <span className="font-serif text-sm text-[#2B1A12] line-clamp-2">{product.title}</span>
            </div>
          )}
        </div>

        {/* Hover Quick Inspection Overlay */}
        <div className="absolute inset-0 bg-[#2B1A12]/22 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2.5 p-4 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(product);
            }}
            className="p-3 bg-white text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-transform hover:scale-105 shadow-lg cursor-pointer"
            title="Inspect frame colors, size & 3D angles"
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
            title="Place on your own room wall"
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

          <h3
            onClick={() => onOpenDetail(product)}
            className="font-serif text-lg sm:text-[19px] font-normal text-[#2B1A12] leading-snug line-clamp-2 min-h-[3.1rem] hover:text-[#E8A08A] transition-colors cursor-pointer"
          >
            {product.title}
          </h3>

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
