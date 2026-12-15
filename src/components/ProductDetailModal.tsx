import React, { useState, useRef } from 'react';
import { X, Check, ShoppingBag, Compass, Star, ShieldCheck, Truck, Sparkles, MessageCircle, User } from 'lucide-react';
import { Product, Currency, FrameOption } from '../types';
import { FRAME_OPTIONS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';
import {
  STUDIO_WALL_THEMES,
  StudioWallThemeId,
  getStudioWallTheme,
} from '../constants/galleryStyles';

interface ProductDetailModalProps {
  product: Product | null;
  currency: Currency;
  isOpen: boolean;
  initialWallTheme?: StudioWallThemeId;
  onClose: () => void;
  onAddToCart: (product: Product, sizeLabel: string, dimensions: string, frame: FrameOption, quantity: number) => void;
  onOpenVisualizer: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  isOpen,
  initialWallTheme = 'linen',
  onClose,
  onAddToCart,
  onOpenVisualizer,
}) => {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedFrame, setSelectedFrame] = useState<FrameOption>(FRAME_OPTIONS[0]);
  const [quantity, setQuantity] = useState(1);
  const [showHumanScale, setShowHumanScale] = useState(false);
  const [previewWallId, setPreviewWallId] = useState<StudioWallThemeId>(initialWallTheme);
  const [isZooming, setIsZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const imageRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !product) return null;

  const selectedSize = product.availableSizes[selectedSizeIndex] || product.availableSizes[0];
  const basePrice = currency === 'PKR' ? product.pricePKR : product.priceUSD;
  const frameAddon = currency === 'PKR' ? selectedFrame.priceAddonPKR : selectedFrame.priceAddonUSD;
  const unitPrice = Math.round(basePrice * selectedSize.priceMultiplier + frameAddon);
  const totalPrice = unitPrice * quantity;
  const wallStyle = getStudioWallTheme(previewWallId);
  const isFrameless = selectedFrame.id === 'frameless-wrap';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(
      `Hello Peachy Canvas by HK! I would like to order:\n\n• Piece: ${product.title}\n• Size: ${selectedSize.label} (${selectedSize.dimensions})\n• Frame: ${selectedFrame.name}\n• Price: ${currency === 'PKR' ? `₨ ${totalPrice.toLocaleString()}` : `$${totalPrice} USD`}\n\nPlease share payment & delivery details.`
    );
    window.open(`https://wa.me/923000000000?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F2EDE7] w-full max-w-5xl max-h-[94vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C9A86A]/50">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#A88874]">
            <span className="uppercase tracking-widest text-[#E8A08A] font-bold">
              {product.categoryLabel}
            </span>
            <span>·</span>
            <span>Handcrafted Atelier Original</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#3D2B22] hover:text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          
          {/* Left: Interactive Artwork Stage with Tight Thin Frame, Loupe & Backdrop Swatches */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F5E6D8]/50 flex flex-col items-center justify-center relative">
            
            <div className="w-full max-w-md space-y-4">
              
              {/* Multi-Backdrop Viewport with Tight Thin Architectural Frame */}
              <div 
                ref={imageRef}
                onMouseEnter={() => setIsZooming(true)}
                onMouseLeave={() => setIsZooming(false)}
                onMouseMove={handleMouseMove}
                className="relative aspect-square rounded-xl overflow-hidden shadow-xl border border-[#D9B8A0] cursor-crosshair select-none transition-colors duration-300"
                style={{ backgroundColor: wallStyle.bgHex }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ backgroundImage: wallStyle.wallOverlay }}
                />

                <div
                  className="absolute inset-6 flex items-center justify-center"
                  style={{ containerType: 'size' }}
                >
                  <div
                    className="relative inline-block transition-all duration-200"
                    style={{
                      padding: isFrameless ? '0px' : '5px',
                      backgroundColor: isFrameless ? 'transparent' : selectedFrame.colorHex,
                      border: isFrameless ? 'none' : `1px solid ${selectedFrame.borderColor}`,
                      boxShadow: `0 22px 38px -10px ${wallStyle.shadowRgba}, 0 6px 14px -4px ${wallStyle.shadowRgba}`,
                    }}
                  >
                    <div className={isFrameless ? '' : 'bg-white p-[1px] ring-1 ring-black/15'}>
                      <img
                        src={resolveAssetUrl(product.image)}
                        alt={product.title}
                        className="block w-auto h-auto max-w-[calc(100cqw-14px)] max-h-[calc(100cqh-14px)] object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>

                {/* Magnified Zoom Loupe Lens */}
                {isZooming && (
                  <div
                    className="absolute inset-0 pointer-events-none bg-no-repeat transition-opacity duration-150 bg-[#F6F1EA]"
                    style={{
                      backgroundImage: `url(${resolveAssetUrl(product.image)})`,
                      backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                      backgroundSize: '260%',
                    }}
                  />
                )}

                {/* Hover instruction helper */}
                <div className="absolute bottom-3 left-3 bg-[#2B1A12]/85 text-white text-[10px] px-2.5 py-1 rounded-md pointer-events-none border border-white/10">
                  {isZooming ? 'Zoomed Texture View (Move Cursor)' : 'Hover to Inspect Impasto & 24K Leaf'}
                </div>
              </div>

              {/* Quick Studio Wall Backdrop Swatches */}
              <div className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl border border-[#D9B8A0]/80">
                <span className="text-[11px] font-semibold text-[#3D2B22]">Wall Preview:</span>
                <div className="flex items-center gap-1.5">
                  {STUDIO_WALL_THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setPreviewWallId(theme.id)}
                      title={theme.label}
                      className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                        previewWallId === theme.id
                          ? 'ring-2 ring-[#2B1A12] ring-offset-1 scale-110 border-[#2B1A12]'
                          : 'border-[#D9B8A0] hover:scale-105'
                      }`}
                      style={{ backgroundColor: theme.swatchHex }}
                      aria-label={`Preview on ${theme.label}`}
                    />
                  ))}
                </div>
              </div>

              {/* Human Scale Comparison Preview */}
              {showHumanScale && (
                <div className="bg-white p-4 rounded-xl border border-[#D9B8A0] flex items-end justify-center gap-6 h-36 relative overflow-hidden animate-in fade-in">
                  <div className="flex flex-col items-center text-stone-400">
                    <User className="w-16 h-28 stroke-1 text-stone-400" />
                    <span className="text-[10px] text-[#A88874]">Human (5'8")</span>
                  </div>
                  <div className="h-28 border-r border-dashed border-[#D9B8A0]" />
                  <div className="flex flex-col items-center">
                    <div 
                      className="bg-[#E8A08A] rounded-xs shadow-md border border-[#2B1A12]"
                      style={{
                        width: `${Math.max(40, selectedSize.priceMultiplier * 60)}px`,
                        height: `${Math.max(30, selectedSize.priceMultiplier * 50)}px`,
                      }}
                    />
                    <span className="text-[10px] font-semibold text-[#2B1A12] mt-1">
                      {selectedSize.dimensions}
                    </span>
                  </div>
                </div>
              )}

              {/* Action toggles under image */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => setShowHumanScale(!showHumanScale)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer font-medium ${
                    showHumanScale ? 'bg-[#2B1A12] text-white border-[#2B1A12]' : 'bg-white text-[#3D2B22] border-[#D9B8A0] hover:border-[#2B1A12]'
                  }`}
                >
                  {showHumanScale ? 'Hide Scale' : 'View Human Scale'}
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onOpenVisualizer(product);
                  }}
                  className="text-xs px-3 py-1.5 bg-white text-[#2B1A12] hover:text-[#E8A08A] rounded-lg border border-[#D9B8A0] hover:border-[#2B1A12] transition-colors flex items-center gap-1.5 cursor-pointer font-medium"
                >
                  <Compass className="w-3.5 h-3.5 text-[#E8A08A]" />
                  <span>Test in 3D Room</span>
                </button>
              </div>

            </div>

          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F2EDE7] space-y-6 overflow-y-auto">
            
            {/* Title & Reviews */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#2B1A12] tabular-nums">
                  {product.rating} ({product.reviewsCount} collector reviews)
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-normal text-[#2B1A12] leading-tight">
                {product.title}
              </h1>

              <div className="text-2xl font-serif font-bold text-[#2B1A12] tabular-nums">
                {currency === 'PKR' ? `₨ ${unitPrice.toLocaleString()}` : `$${unitPrice} USD`}
              </div>
            </div>

            {/* Artwork Story & Description */}
            <p className="text-sm text-[#3D2B22]/85 leading-relaxed">
              {product.story}
            </p>

            {/* 1. Size Options */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                Select Dimensions
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.availableSizes.map((size, idx) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`p-3 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                      selectedSizeIndex === idx
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white shadow-xs'
                        : 'border-[#D9B8A0] bg-white hover:border-[#2B1A12] text-[#3D2B22]'
                    }`}
                  >
                    <div className="font-semibold">{size.label}</div>
                    <div className="text-[11px] opacity-80">{size.dimensions}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Framing Options */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                Custom Framing Style
              </label>
              <div className="space-y-1.5">
                {FRAME_OPTIONS.map((frame) => (
                  <button
                    key={frame.id}
                    onClick={() => setSelectedFrame(frame)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between cursor-pointer ${
                      selectedFrame.id === frame.id
                        ? 'border-[#2B1A12] bg-white ring-1 ring-[#2B1A12] shadow-xs'
                        : 'border-[#D9B8A0] bg-white hover:bg-[#F5E6D8] text-[#3D2B22]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: frame.colorHex }}
                      />
                      <span className="font-medium text-[#2B1A12]">{frame.name}</span>
                    </div>
                    <span className="tabular-nums text-[#A88874]">
                      {currency === 'PKR'
                        ? frame.priceAddonPKR > 0 ? `+₨ ${frame.priceAddonPKR.toLocaleString()}` : 'Included'
                        : frame.priceAddonUSD > 0 ? `+$${frame.priceAddonUSD}` : 'Included'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="pt-2 border-t border-[#D9B8A0]/60 space-y-3">
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#3D2B22] font-semibold">Quantity</span>
                <div className="flex items-center border border-[#D9B8A0] rounded-lg bg-white overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 hover:bg-[#F5E6D8] text-[#2B1A12] text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-bold tabular-nums text-[#2B1A12]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 hover:bg-[#F5E6D8] text-[#2B1A12] text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Primary Add to Cart Button */}
              <button
                onClick={() => {
                  onAddToCart(product, selectedSize.label, selectedSize.dimensions, selectedFrame, quantity);
                  onClose();
                }}
                className="w-full py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Bag · {currency === 'PKR' ? `₨ ${totalPrice.toLocaleString()}` : `$${totalPrice} USD`}</span>
              </button>

              {/* Secondary WhatsApp Direct Order Button */}
              <button
                onClick={handleWhatsAppInquiry}
                className="w-full py-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/40 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Quick Order / Inquire via WhatsApp</span>
              </button>
            </div>

            {/* Materials & Guarantee Strip */}
            <div className="pt-4 border-t border-[#D9B8A0]/60 space-y-2 text-xs text-[#3D2B22]/80">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E8A08A]" />
                <span>Handcrafted with genuine 24K gold leaf & heavy impasto</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#E8A08A]" />
                <span>Safe wooden crating with complimentary transit insurance</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
