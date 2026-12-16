import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Check,
  Upload,
  ShoppingBag,
  Sun,
  Moon,
  Lamp,
  Move,
  RotateCcw,
  Sparkles,
  RectangleVertical,
  RectangleHorizontal,
  Square,
  Maximize2,
} from 'lucide-react';
import { Product, Currency, FrameOption } from '../types';
import { FRAME_OPTIONS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';
import {
  FRAME_PROFILE_SIZES,
  FrameProfileSizeId,
  getFrameProfileSize,
} from '../constants/galleryStyles';

interface WallVisualizerProps {
  products: Product[];
  currentProduct?: Product;
  currency: Currency;
  isOpen: boolean;
  onClose: () => void;
  onSelectForPurchase: (product: Product, sizeLabel: string, frame: FrameOption) => void;
}

type FrameOrientation = 'auto' | 'vertical' | 'horizontal' | 'square';

const PRESET_ROOMS = [
  {
    id: 'living-linen',
    name: 'Ivory Living Room',
    image: '/assets/rooms/room_blank_living_linen_1797372225404.jpg',
    defaultX: 50,
    defaultY: 34,
  },
  {
    id: 'dining-walnut',
    name: 'Walnut Dining Wall',
    image: '/assets/rooms/room_blank_dining_walnut_1797372225490.jpg',
    defaultX: 50,
    defaultY: 32,
  },
  {
    id: 'bedroom-cream',
    name: 'Master Suite Plaster',
    image: '/assets/rooms/room_blank_bedroom_cream_1797372225879.jpg',
    defaultX: 50,
    defaultY: 31,
  },
  {
    id: 'foyer-sage',
    name: 'Sage Travertine Foyer',
    image: '/assets/rooms/room_blank_foyer_sage_1797372225958.jpg',
    defaultX: 50,
    defaultY: 34,
  },
  {
    id: 'charcoal-salon',
    name: 'Dark Brass Salon',
    image: '/assets/rooms/room_blank_charcoal_salon_1797372228184.jpg',
    defaultX: 50,
    defaultY: 35,
  },
  {
    id: 'parisian-wall',
    name: 'Parisian Molded Wall',
    image: '/assets/rooms/room_blank_parisian_wall_1797372227749.jpg',
    defaultX: 50,
    defaultY: 35,
  },
];

const CANVAS_SIZES = [
  { label: 'Medium (24" x 32")', scale: 0.68, multiplier: 0.8 },
  { label: 'Gallery (30" x 40")', scale: 0.86, multiplier: 1.0 },
  { label: 'Grand (36" x 48")', scale: 1.05, multiplier: 1.35 },
  { label: 'Monumental (48" x 72")', scale: 1.24, multiplier: 1.7 },
];

export const WallVisualizer: React.FC<WallVisualizerProps> = ({
  products,
  currentProduct,
  currency,
  isOpen,
  onClose,
  onSelectForPurchase,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product>(currentProduct || products[0]);
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [customRoomUrl, setCustomRoomUrl] = useState<string | null>(null);
  const [customArtworkUrl, setCustomArtworkUrl] = useState<string | null>(null);

  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1);
  const [selectedFrame, setSelectedFrame] = useState<FrameOption>(FRAME_OPTIONS[0]);
  const [frameProfileId, setFrameProfileId] = useState<FrameProfileSizeId>('slim');
  const [orientation, setOrientation] = useState<FrameOrientation>('auto');
  const [lightingMode, setLightingMode] = useState<'daylight' | 'spotlight' | 'evening'>('daylight');

  const [artworkPos, setArtworkPos] = useState({ x: PRESET_ROOMS[0].defaultX, y: PRESET_ROOMS[0].defaultY });
  const isDragging = useRef(false);
  const wallContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentProduct) {
      setSelectedProduct(currentProduct);
    }
  }, [currentProduct]);

  const handleSelectRoom = (index: number) => {
    setActiveRoomIndex(index);
    setCustomRoomUrl(null);
    setArtworkPos({ x: PRESET_ROOMS[index].defaultX, y: PRESET_ROOMS[index].defaultY });
  };

  if (!isOpen) return null;

  const currentSize = CANVAS_SIZES[selectedSizeIndex];
  const profileStyle = getFrameProfileSize(frameProfileId);
  const basePrice = currency === 'PKR' ? selectedProduct.pricePKR : selectedProduct.priceUSD;
  const frameAddon = currency === 'PKR' ? selectedFrame.priceAddonPKR : selectedFrame.priceAddonUSD;
  const totalPrice = Math.round(basePrice * currentSize.multiplier + frameAddon);

  const activeWallImage = customRoomUrl || resolveAssetUrl(PRESET_ROOMS[activeRoomIndex].image);
  const activeArtworkImage = customArtworkUrl || resolveAssetUrl(selectedProduct.image);
  const isFrameless = selectedFrame.id === 'frameless-wrap';
  const framePad = isFrameless ? 0 : profileStyle.cardPaddingPx;
  const matPad = profileStyle.id === 'gallery-mat' ? 10 : 0;

  const handleRoomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCustomRoomUrl(URL.createObjectURL(file));
      setArtworkPos({ x: 50, y: 38 });
    }
  };

  const handleArtworkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCustomArtworkUrl(URL.createObjectURL(file));
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current || !wallContainerRef.current) return;
    const rect = wallContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setArtworkPos({
      x: Math.max(15, Math.min(85, x)),
      y: Math.max(15, Math.min(85, y)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const orientationContainerClass =
    orientation === 'vertical'
      ? 'w-[180px] sm:w-[225px] aspect-[3/4]'
      : orientation === 'horizontal'
      ? 'w-[270px] sm:w-[345px] aspect-[4/3]'
      : orientation === 'square'
      ? 'w-[215px] sm:w-[265px] aspect-square'
      : 'w-auto h-auto';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F2EDE7] w-full max-w-6xl max-h-[96vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C9A86A]/40">
        
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8A08A] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Room &amp; Frame Placement Studio</span>
              <span aria-hidden="true">·</span>
              <span>Frame Color · Profile Width · Custom Room Photo</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#2B1A12]">
              Preview Single Canvas &amp; Frame on Interior Walls
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#3D2B22] hover:text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-colors cursor-pointer"
            aria-label="Close visualizer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Studio Body Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          
          {/* Main Visualizer Stage */}
          <div
            ref={wallContainerRef}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="lg:col-span-8 relative bg-stone-900 flex items-center justify-center min-h-[430px] sm:min-h-[510px] lg:min-h-[620px] overflow-hidden select-none cursor-default"
          >
            <img
              src={activeWallImage}
              alt="Room interior wall"
              className="absolute inset-0 w-full h-full object-cover transition-all duration-500 pointer-events-none"
              referrerPolicy="no-referrer"
            />

            <div
              className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
                lightingMode === 'spotlight'
                  ? 'bg-radial from-amber-200/25 via-black/20 to-black/60'
                  : lightingMode === 'evening'
                  ? 'bg-[#2B1A12]/45 mix-blend-multiply'
                  : 'bg-transparent'
              }`}
            />

            {/* Draggable Custom Framed Artwork */}
            <div
              onPointerDown={handlePointerDown}
              className="absolute z-20 cursor-grab active:cursor-grabbing transition-transform duration-75 select-none"
              style={{
                left: `${artworkPos.x}%`,
                top: `${artworkPos.y}%`,
                transform: `translate(-50%, -50%) scale(${currentSize.scale})`,
              }}
              title="Drag artwork to position on wall"
            >
              <div
                className="relative transition-all duration-200"
                style={{
                  boxShadow:
                    lightingMode === 'evening'
                      ? '0 28px 55px -12px rgba(0,0,0,0.88), 0 0 38px rgba(201,168,106,0.24)'
                      : '0 24px 44px -12px rgba(24,14,10,0.52), 0 8px 16px -4px rgba(24,14,10,0.28)',
                  padding: `${framePad}px`,
                  backgroundColor: isFrameless ? 'transparent' : selectedFrame.colorHex,
                  border: isFrameless ? '1px solid rgba(43,26,18,0.12)' : `1px solid ${selectedFrame.borderColor}`,
                }}
              >
                <div
                  className={`relative overflow-hidden flex items-center justify-center ${orientationContainerClass}`}
                  style={{
                    padding: `${matPad}px`,
                    backgroundColor: matPad > 0 || !isFrameless ? '#FAF7F2' : 'transparent',
                  }}
                >
                  <img
                    src={activeArtworkImage}
                    alt={selectedProduct.title}
                    className={`pointer-events-none ${
                      orientation === 'auto'
                        ? 'block w-auto h-auto max-w-[230px] max-h-[215px] sm:max-w-[295px] sm:max-h-[275px] object-contain'
                        : matPad > 0
                        ? 'w-full h-full object-contain'
                        : 'w-full h-full object-cover'
                    }`}
                    referrerPolicy="no-referrer"
                  />

                  <div
                    className={`absolute inset-0 pointer-events-none ${
                      lightingMode === 'spotlight'
                        ? 'bg-gradient-to-tr from-black/15 via-amber-100/18 to-transparent'
                        : 'bg-gradient-to-tr from-black/8 via-transparent to-white/8'
                    }`}
                  />
                </div>
              </div>

              <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2B1A12]/90 text-white text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 opacity-85 hover:opacity-100 shadow-md whitespace-nowrap">
                <Move className="w-3 h-3 text-[#E8A08A]" />
                <span>Drag on Wall</span>
              </div>

              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-[#2B1A12]/95 text-white text-[10px] px-3 py-1 rounded-full whitespace-nowrap shadow-lg flex items-center gap-1.5 border border-[#C9A86A]/40">
                <span>{currentSize.label.split(' ')[0]}</span>
                <span className="opacity-40">·</span>
                <span className="text-[#E8A08A]">{selectedFrame.shortName}</span>
                <span className="opacity-40">·</span>
                <span>{profileStyle.widthMetric}</span>
              </div>
            </div>

            {/* Stage Top Bar */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
              <div className="bg-white/95 px-3 py-1.5 rounded-xl shadow-md border border-[#D9B8A0]/60 text-xs font-semibold text-[#2B1A12] flex items-center gap-2">
                <span className="text-[11px] text-[#A88874]">Room:</span>
                <span>{customRoomUrl ? 'Your Uploaded Photo' : PRESET_ROOMS[activeRoomIndex].name}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setArtworkPos({
                      x: customRoomUrl ? 50 : PRESET_ROOMS[activeRoomIndex].defaultX,
                      y: customRoomUrl ? 38 : PRESET_ROOMS[activeRoomIndex].defaultY,
                    })
                  }
                  className="p-2 bg-white/95 hover:bg-white text-[#2B1A12] rounded-xl shadow-md border border-[#D9B8A0]/60 transition-colors cursor-pointer text-xs flex items-center gap-1"
                  title="Reset placement"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#E8A08A]" />
                  <span className="hidden sm:inline text-[11px] font-medium">Center</span>
                </button>

                <div className="bg-white/95 rounded-xl p-1 flex items-center gap-1 shadow-md border border-[#D9B8A0]/60">
                  {[
                    { id: 'daylight', label: 'Day', Icon: Sun },
                    { id: 'spotlight', label: 'Spot', Icon: Lamp },
                    { id: 'evening', label: 'Night', Icon: Moon },
                  ].map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      onClick={() => setLightingMode(id as 'daylight' | 'spotlight' | 'evening')}
                      className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1 ${
                        lightingMode === id ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="text-[11px] font-medium hidden sm:inline">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Stage bottom bar */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#2B1A12] bg-white/95 px-4 py-2.5 rounded-xl border border-[#D9B8A0]/60 pointer-events-auto shadow-sm">
              <div className="truncate max-w-[300px]">
                <span className="font-semibold">{selectedProduct.title}</span>
                <span className="text-[11px] text-[#A88874] block">
                  {selectedFrame.name} · {profileStyle.label} ({profileStyle.widthMetric})
                </span>
              </div>
              <span className="tabular-nums font-bold text-sm text-[#2B1A12]">
                {currency === 'PKR' ? `₨ ${totalPrice.toLocaleString()}` : `$${totalPrice} USD`}
              </span>
            </div>
          </div>

          {/* Controls Sidebar */}
          <div className="lg:col-span-4 p-5 sm:p-6 bg-[#F2EDE7] space-y-5 overflow-y-auto">
            
            {/* 1. Room Preset + Upload */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                  1. Room Background
                </label>
                <label className="text-xs text-[#E8A08A] hover:text-[#2B1A12] font-semibold cursor-pointer flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Own Room</span>
                  <input type="file" accept="image/*" onChange={handleRoomUpload} className="hidden" />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {PRESET_ROOMS.map((room, idx) => (
                  <button
                    key={room.id}
                    onClick={() => handleSelectRoom(idx)}
                    className={`relative rounded-lg overflow-hidden border-2 aspect-16/10 transition-all cursor-pointer ${
                      activeRoomIndex === idx && !customRoomUrl
                        ? 'border-[#2B1A12] ring-2 ring-[#E8A08A]'
                        : 'border-[#D9B8A0] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={resolveAssetUrl(room.image)} alt={room.name} className="w-full h-full object-cover" />
                    <span className="absolute bottom-0 inset-x-0 bg-black/65 text-white text-[9px] py-0.5 px-1 truncate text-center">
                      {room.name}
                    </span>
                  </button>
                ))}
              </div>

              {customRoomUrl && (
                <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-[#C9A86A] text-xs">
                  <span className="font-semibold text-emerald-800 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    Using Your Photo
                  </span>
                  <button
                    onClick={() => setCustomRoomUrl(null)}
                    className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              )}
            </div>

            {/* 2. Frame Orientation */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#2B1A12] block">
                2. Canvas Orientation
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'auto', label: 'Native', Icon: Maximize2 },
                  { id: 'vertical', label: 'Vertical', Icon: RectangleVertical },
                  { id: 'horizontal', label: 'Horizontal', Icon: RectangleHorizontal },
                  { id: 'square', label: 'Square', Icon: Square },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setOrientation(id as FrameOrientation)}
                    className={`py-2 px-1.5 rounded-lg border text-[11px] font-semibold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      orientation === id
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white shadow-xs'
                        : 'border-[#D9B8A0] bg-white text-[#3D2B22] hover:border-[#2B1A12]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Artwork Picker */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                  3. Select Artwork ({products.length})
                </label>
                <label className="text-xs text-[#A88874] hover:text-[#2B1A12] font-medium cursor-pointer flex items-center gap-1">
                  <Upload className="w-3 h-3" />
                  <span>Upload Art</span>
                  <input type="file" accept="image/*" onChange={handleArtworkUpload} className="hidden" />
                </label>
              </div>

              <div className="grid grid-cols-4 gap-2 max-h-32 overflow-y-auto p-1.5 bg-white rounded-xl border border-[#D9B8A0]">
                {products.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedProduct(item);
                      setCustomArtworkUrl(null);
                    }}
                    className={`relative rounded-md overflow-hidden border-2 aspect-square bg-[#F6F1EA] p-1 transition-all cursor-pointer ${
                      selectedProduct.id === item.id && !customArtworkUrl
                        ? 'border-[#2B1A12] ring-2 ring-[#E8A08A]'
                        : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                    title={item.title}
                  >
                    <img src={resolveAssetUrl(item.image)} alt={item.title} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Frame Color Swatches */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                4. Frame Color — <span className="text-[#E8A08A] normal-case">{selectedFrame.name}</span>
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {FRAME_OPTIONS.map((frame) => (
                  <button
                    key={frame.id}
                    onClick={() => setSelectedFrame(frame)}
                    className={`p-1.5 rounded-lg border text-[10px] font-semibold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      selectedFrame.id === frame.id
                        ? 'border-[#2B1A12] bg-white ring-1 ring-[#2B1A12] shadow-xs'
                        : 'border-[#D9B8A0] bg-[#FAF8F5] hover:bg-white text-[#3D2B22]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: frame.colorHex }}
                    />
                    <span className="truncate w-full text-center">{frame.shortName}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Frame Profile Thickness */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                5. Frame Size / Thickness
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {FRAME_PROFILE_SIZES.map((prof) => (
                  <button
                    key={prof.id}
                    onClick={() => setFrameProfileId(prof.id)}
                    className={`p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                      frameProfileId === prof.id
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white font-semibold'
                        : 'border-[#D9B8A0] bg-white text-[#3D2B22] hover:border-[#2B1A12]'
                    }`}
                  >
                    <div>{prof.label}</div>
                    <div className="text-[10px] opacity-80">{prof.widthMetric}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Canvas Scale */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                6. Artwork Scale on Wall
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {CANVAS_SIZES.map((size, idx) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                      selectedSizeIndex === idx
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white shadow-xs font-semibold'
                        : 'border-[#D9B8A0] bg-white text-[#3D2B22] hover:border-[#2B1A12]'
                    }`}
                  >
                    <div>{size.label.split(' ')[0]}</div>
                    <div className="text-[10px] opacity-80">{size.label.split('(')[1]?.replace(')', '')}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Total and Order Action */}
            <div className="pt-3 border-t border-[#D9B8A0] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#3D2B22] font-semibold">Configured Total:</span>
                <span className="text-xl font-bold font-serif tabular-nums text-[#2B1A12]">
                  {currency === 'PKR' ? `₨ ${totalPrice.toLocaleString()}` : `$${totalPrice} USD`}
                </span>
              </div>

              <button
                onClick={() => {
                  const combinedFrame: FrameOption = {
                    ...selectedFrame,
                    name: `${selectedFrame.name} (${profileStyle.label})`,
                  };
                  onSelectForPurchase(selectedProduct, currentSize.label, combinedFrame);
                  onClose();
                }}
                className="w-full py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order With This Frame</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
