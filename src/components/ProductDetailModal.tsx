import React, { useState, useRef } from 'react';
import {
  X,
  ShoppingBag,
  Compass,
  Star,
  ShieldCheck,
  Truck,
  MessageCircle,
  User,
  Box,
  ZoomIn,
  Eye,
  Layers,
} from 'lucide-react';
import { Product, Currency, FrameOption } from '../types';
import { FRAME_OPTIONS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';
import {
  STUDIO_WALL_THEMES,
  FRAME_PROFILE_SIZES,
  StudioWallThemeId,
  FrameProfileSizeId,
  getStudioWallTheme,
  getFrameProfileSize,
} from '../constants/galleryStyles';

interface ProductDetailModalProps {
  product: Product | null;
  currency: Currency;
  isOpen: boolean;
  initialWallTheme?: StudioWallThemeId;
  initialFrameId?: string;
  initialProfileId?: FrameProfileSizeId;
  onClose: () => void;
  onAddToCart: (product: Product, sizeLabel: string, dimensions: string, frame: FrameOption, quantity: number) => void;
  onOpenVisualizer: (product: Product) => void;
}

type InspectionAngle = 'front' | 'perspective-3d' | 'side-relief' | 'macro' | 'scale';

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  isOpen,
  initialWallTheme = 'linen',
  initialFrameId = '24k-gold',
  initialProfileId = 'slim',
  onClose,
  onAddToCart,
  onOpenVisualizer,
}) => {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1);
  const [selectedFrame, setSelectedFrame] = useState<FrameOption>(
    () => FRAME_OPTIONS.find((f) => f.id === initialFrameId) || FRAME_OPTIONS[0]
  );
  const [selectedProfileId, setSelectedProfileId] = useState<FrameProfileSizeId>(initialProfileId);
  const [inspectionAngle, setInspectionAngle] = useState<InspectionAngle>('front');
  const [quantity, setQuantity] = useState(1);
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
  const profileStyle = getFrameProfileSize(selectedProfileId);
  const isFrameless = selectedFrame.id === 'frameless-wrap';

  const outerPad = isFrameless ? 0 : profileStyle.modalPaddingPx;
  const matPad = profileStyle.matPaddingPx;
  const edgeDepth = isFrameless ? 12 : Math.max(8, Math.round(profileStyle.modalPaddingPx * 1.45));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(
      `Hello Peachy Canvas by HK! I would like to order:\n\n• Piece: ${product.title}\n• Size: ${selectedSize.label} (${selectedSize.dimensions})\n• Frame Color: ${selectedFrame.name}\n• Frame Width: ${profileStyle.label} (${profileStyle.widthMetric})\n• Price: ${currency === 'PKR' ? `₨ ${totalPrice.toLocaleString()}` : `$${totalPrice} USD`}\n\nPlease share payment & delivery details.`
    );
    window.open(`https://wa.me/923000000000?text=${text}`, '_blank');
  };

  const stageTransform =
    inspectionAngle === 'perspective-3d'
      ? 'rotateY(-18deg) rotateX(5deg) translateX(-4px)'
      : inspectionAngle === 'side-relief'
      ? 'rotateY(-32deg) rotateX(4deg) translateX(-8px) scale(0.95)'
      : 'rotateY(0deg) rotateX(0deg)';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F2EDE7] w-full max-w-5xl max-h-[95vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C9A86A]/50">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#A88874]">
            <span className="uppercase tracking-widest text-[#E8A08A] font-bold">
              {product.categoryLabel}
            </span>
            <span>·</span>
            <span>Multi-Angle Studio Inspection</span>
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
          
          {/* Left: Multi-Perspective Inspection Stage */}
          <div className="lg:col-span-6 p-5 sm:p-7 bg-[#F5E6D8]/50 flex flex-col items-center justify-center relative">
            <div className="w-full max-w-md space-y-3.5">
              
              {/* Angle / View Switcher Bar */}
              <div className="grid grid-cols-5 gap-1 bg-white p-1 rounded-xl border border-[#D9B8A0]/80 text-[10px] font-semibold">
                {[
                  { id: 'front', label: 'Front', Icon: Eye },
                  { id: 'perspective-3d', label: '3D Box', Icon: Box },
                  { id: 'side-relief', label: '45° Side', Icon: Layers },
                  { id: 'macro', label: 'Texture', Icon: ZoomIn },
                  { id: 'scale', label: 'Scale', Icon: User },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setInspectionAngle(id as InspectionAngle)}
                    className={`py-1.5 px-1 rounded-lg flex flex-col items-center gap-0.5 transition-colors cursor-pointer ${
                      inspectionAngle === id
                        ? 'bg-[#2B1A12] text-white'
                        : 'text-[#3D2B22] hover:bg-[#F5E6D8]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* Viewport Stage */}
              {inspectionAngle === 'scale' ? (
                <div
                  className="aspect-square rounded-xl border border-[#D9B8A0] p-6 flex flex-col items-center justify-end gap-4 relative overflow-hidden"
                  style={{ backgroundColor: wallStyle.bgHex }}
                >
                  <div className="flex items-end justify-center gap-8 pb-4">
                    <div className="flex flex-col items-center text-[#3D2B22]/75">
                      <User className="w-20 h-36 stroke-1" />
                      <span className="text-[11px] font-medium mt-1">Person (5&apos;8&quot;)</span>
                    </div>
                    <div className="h-36 border-r border-dashed border-[#2B1A12]/35" />
                    <div className="flex flex-col items-center mb-10">
                      <div
                        className="shadow-xl transition-all duration-300 flex items-center justify-center"
                        style={{
                          padding: `${Math.max(2, Math.round(outerPad * 0.6))}px`,
                          backgroundColor: isFrameless ? 'transparent' : selectedFrame.colorHex,
                          border: `1px solid ${selectedFrame.borderColor}`,
                          width: `${Math.round(78 * selectedSize.priceMultiplier)}px`,
                          height: `${Math.round(96 * selectedSize.priceMultiplier)}px`,
                        }}
                      >
                        <img
                          src={resolveAssetUrl(product.image)}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-[#2B1A12] mt-2 bg-white/90 px-2 py-0.5 rounded-md">
                        {selectedSize.dimensions}
                      </span>
                    </div>
                  </div>
                  <div className="text-[11px] text-[#3D2B22] bg-white/90 px-3 py-1 rounded-md border border-[#D9B8A0]">
                    Proportional room height reference ({selectedSize.label})
                  </div>
                </div>
              ) : (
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
                    style={{ containerType: 'size', perspective: '1000px' }}
                  >
                    <div
                      className="relative inline-block transition-all duration-300 ease-out"
                      style={{
                        padding: `${outerPad}px`,
                        backgroundColor: isFrameless ? 'transparent' : selectedFrame.colorHex,
                        border: isFrameless ? '1px solid rgba(43,26,18,0.12)' : `1px solid ${selectedFrame.borderColor}`,
                        transform: stageTransform,
                        transformStyle: 'preserve-3d',
                        boxShadow:
                          inspectionAngle === 'perspective-3d' || inspectionAngle === 'side-relief'
                            ? `20px 26px 40px -10px ${wallStyle.shadowRgba}, 8px 12px 18px -4px ${wallStyle.shadowRgba}`
                            : `0 22px 38px -10px ${wallStyle.shadowRgba}, 0 6px 14px -4px ${wallStyle.shadowRgba}`,
                      }}
                    >
                      {(inspectionAngle === 'perspective-3d' || inspectionAngle === 'side-relief') && (
                        <div
                          aria-hidden="true"
                          className="absolute top-0 bottom-0 pointer-events-none"
                          style={{
                            right: `-${edgeDepth}px`,
                            width: `${edgeDepth}px`,
                            backgroundColor: isFrameless ? '#DDD3C5' : selectedFrame.borderColor,
                            transform: 'skewY(-36deg)',
                            transformOrigin: 'left top',
                            borderTop: '1px solid rgba(255,255,255,0.22)',
                          }}
                        />
                      )}

                      <div
                        className="overflow-hidden transition-all duration-200"
                        style={{
                          padding: `${matPad}px`,
                          backgroundColor: matPad > 0 || !isFrameless ? '#FAF7F2' : 'transparent',
                          boxShadow: matPad > 0 ? 'inset 0 1px 6px rgba(0,0,0,0.18)' : undefined,
                        }}
                      >
                        <div className="overflow-hidden ring-1 ring-black/15 bg-[#FAF7F2]">
                          <img
                            src={resolveAssetUrl(product.image)}
                            alt={product.title}
                            className={`block w-auto h-auto max-w-[calc(100cqw-32px)] max-h-[calc(100cqh-32px)] object-contain transition-transform duration-300 ${
                              inspectionAngle === 'macro' ? 'scale-[1.75]' : ''
                            }`}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover Texture Loupe */}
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

                  <div className="absolute bottom-3 left-3 bg-[#2B1A12]/85 text-white text-[10px] px-2.5 py-1 rounded-md pointer-events-none border border-white/10">
                    {isZooming
                      ? '260% Tactile Loupe (Move Cursor)'
                      : `${selectedFrame.shortName} · ${profileStyle.widthMetric} profile`}
                  </div>
                </div>
              )}

              {/* Wall Background Swatches + Direct Room Launch */}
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
                <button
                  onClick={() => {
                    onClose();
                    onOpenVisualizer(product);
                  }}
                  className="text-[11px] font-semibold text-[#2B1A12] hover:text-[#E8A08A] flex items-center gap-1 cursor-pointer pl-2 border-l border-[#D9B8A0]"
                >
                  <Compass className="w-3.5 h-3.5 text-[#E8A08A]" />
                  <span>Try in Room</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Frame Color, Frame Size/Width, Dimensions & Purchase */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F2EDE7] space-y-5 overflow-y-auto">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#2B1A12] tabular-nums">
                  {product.rating} ({product.reviewsCount} verified reviews)
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-normal text-[#2B1A12] leading-tight">
                {product.title}
              </h1>

              <div className="text-2xl font-serif font-bold text-[#2B1A12] tabular-nums">
                {currency === 'PKR' ? `₨ ${unitPrice.toLocaleString()}` : `$${unitPrice} USD`}
              </div>
            </div>

            <p className="text-sm text-[#3D2B22]/85 leading-relaxed">{product.story}</p>

            {/* 1. Artwork Dimensions */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                1. Artwork Canvas Size
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.availableSizes.map((size, idx) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`p-2.5 rounded-lg border text-left text-xs transition-all cursor-pointer ${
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

            {/* 2. Frame Color Palette */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                2. Frame Color Finish — <span className="text-[#E8A08A] normal-case">{selectedFrame.name}</span>
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {FRAME_OPTIONS.map((frame) => {
                  const isActive = selectedFrame.id === frame.id;
                  return (
                    <button
                      key={frame.id}
                      onClick={() => setSelectedFrame(frame)}
                      title={frame.name}
                      className={`p-2 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#2B1A12] bg-white ring-1 ring-[#2B1A12] shadow-xs'
                          : 'border-[#D9B8A0] bg-white/70 hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: frame.colorHex }}
                      />
                      <span className="text-[10px] font-semibold text-[#2B1A12] truncate w-full text-center">
                        {frame.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Frame Profile Width / Thickness */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                3. Frame Thickness / Molding Size
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {FRAME_PROFILE_SIZES.map((prof) => (
                  <button
                    key={prof.id}
                    onClick={() => setSelectedProfileId(prof.id)}
                    className={`p-2 rounded-lg border text-center text-xs transition-all cursor-pointer ${
                      selectedProfileId === prof.id
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white font-semibold shadow-xs'
                        : 'border-[#D9B8A0] bg-white text-[#3D2B22] hover:border-[#2B1A12]'
                    }`}
                  >
                    <div>{prof.label}</div>
                    <div className="text-[10px] opacity-80">{prof.widthMetric}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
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
                  <span className="px-3 py-1 text-xs font-bold tabular-nums text-[#2B1A12]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 hover:bg-[#F5E6D8] text-[#2B1A12] text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  const frameWithProfile: FrameOption = {
                    ...selectedFrame,
                    name: `${selectedFrame.name} (${profileStyle.label})`,
                  };
                  onAddToCart(product, selectedSize.label, selectedSize.dimensions, frameWithProfile, quantity);
                  onClose();
                }}
                className="w-full py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  Add to Bag · {currency === 'PKR' ? `₨ ${totalPrice.toLocaleString()}` : `$${totalPrice} USD`}
                </span>
              </button>

              <button
                onClick={handleWhatsAppInquiry}
                className="w-full py-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/40 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Quick Order via WhatsApp ({selectedFrame.shortName}, {profileStyle.widthMetric})</span>
              </button>
            </div>

            <div className="pt-3 border-t border-[#D9B8A0]/60 space-y-1.5 text-xs text-[#3D2B22]/80">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E8A08A]" />
                <span>Handcrafted with genuine 24K gold leaf &amp; sculpted plaster relief</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#E8A08A]" />
                <span>Reinforced wooden crating with complimentary transit insurance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
