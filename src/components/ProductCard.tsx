import React, { useState } from 'react';
import { Compass, ShoppingBag, Eye, Palette } from 'lucide-react';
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

/**
 * Light-mode museum artwork plate: unboxed clean gallery matting with 100% uncropped
 * object-contain framing and crisp espresso/gold plaque caption beneath.
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  studioWall = 'alabaster',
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
  const sideDepthWidth = isFrameless ? 7 : Math.max(5, Math.round(profileStyle.cardPaddingPx * 1.1));

  return (
    <article className="group flex flex-col h-full">
      {/* Unboxed Gallery Wall Aperture */}
      <div
        onClick={() => onOpenDetail(product)}
        className="relative aspect-[4/5] w-full overflow-hidden cursor-pointer border border-[#E7E0D7] group-hover:border-[#9E7F47]/65 transition-colors duration-300"
        style={{ backgroundColor: wallStyle.bgHex }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: wallStyle.wallOverlay }}
        />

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
                border: isFrameless
                  ? '1px solid rgba(28,23,20,0.12)'
                  : `1px solid ${frameStyle.bevelHex}`,
                transform: isPerspective
                  ? 'rotateY(-15deg) rotateX(4deg) translateX(-3px)'
                  : 'rotateY(0deg) rotateX(0deg)',
                transformStyle: 'preserve-3d',
                boxShadow: isPerspective
                  ? `16px 22px 34px -10px ${wallStyle.shadowRgba}, 4px 8px 14px -4px ${wallStyle.shadowRgba}`
                  : `0 22px 42px -18px ${wallStyle.shadowRgba}, 0 6px 14px -4px ${wallStyle.shadowRgba}`,
              }}
            >
              {isPerspective && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 pointer-events-none"
                  style={{
                    right: `-${sideDepthWidth}px`,
                    width: `${sideDepthWidth}px`,
                    backgroundColor: isFrameless ? '#C2B7A8' : frameStyle.bevelHex,
                    transform: 'skewY(-36deg)',
                    transformOrigin: 'left top',
                  }}
                />
              )}

              <div
                className="overflow-hidden"
                style={{
                  padding: `${matPad}px`,
                  backgroundColor: matPad > 0 || !isFrameless ? '#FFFFFF' : 'transparent',
                }}
              >
                <div className="overflow-hidden bg-white">
                  <img
                    src={resolveAssetUrl(product.image)}
                    alt={product.title}
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className={`block w-auto h-auto max-w-[calc(100cqw-24px)] max-h-[calc(100cqh-24px)] object-contain transition-transform duration-500 ${
                      isDetail ? 'scale-[1.45]' : ''
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-full bg-[#FAF8F4] flex flex-col items-center justify-center p-6 text-center gap-2">
              <Palette className="w-8 h-8 text-[#9E7F47]" />
              <span className="font-serif text-sm text-[#1C1714] line-clamp-2">{product.title}</span>
            </div>
          )}
        </div>

        {/* Quiet Light-Mode Hover Action Strip */}
        <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-white/95 via-white/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center gap-2 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(product);
            }}
            className="px-3 py-2 bg-[#1C1714] text-white hover:bg-[#9E7F47] text-[10px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            aria-label={`Inspect ${product.title}`}
          >
            <Eye className="w-3 h-3" />
            <span>View</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenVisualizer(product);
            }}
            className="px-3 py-2 bg-white border border-[#1C1714]/25 text-[#1C1714] hover:border-[#9E7F47] hover:text-[#9E7F47] text-[10px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            aria-label={`Preview ${product.title} on wall`}
          >
            <Compass className="w-3 h-3" />
            <span>Wall</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product);
            }}
            className="px-3 py-2 bg-white border border-[#9E7F47] text-[#9E7F47] hover:bg-[#9E7F47] hover:text-white text-[10px] uppercase tracking-[0.16em] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            aria-label={`Add ${product.title} to bag`}
          >
            <ShoppingBag className="w-3 h-3" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Clean Museum Plaque Caption Directly on White Gallery Wall */}
      <div className="pt-4 flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <h3
            onClick={() => onOpenDetail(product)}
            className="font-serif text-[20px] font-normal text-[#1C1714] leading-snug line-clamp-1 group-hover:text-[#9E7F47] transition-colors cursor-pointer"
          >
            {product.title}
          </h3>
          <p className="text-[11px] text-[#6E6359] tracking-wide truncate">
            {product.categoryLabel} · {product.dimensions}
          </p>
        </div>

        <span className="font-serif text-[17px] text-[#9E7F47] font-medium tabular-nums shrink-0 pt-0.5">
          {priceFormatted}
        </span>
      </div>
    </article>
  );
};
