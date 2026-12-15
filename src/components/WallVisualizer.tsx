import React, { useState, useRef, useEffect } from 'react';
import { X, Check, Upload, ShoppingBag, Sun, Moon, Lamp, Move, RotateCcw, Image as ImageIcon, Frame, Sparkles } from 'lucide-react';
import { Product, Currency, FrameOption } from '../types';
import { FRAME_OPTIONS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';

interface WallVisualizerProps {
  products: Product[];
  currentProduct?: Product;
  currency: Currency;
  isOpen: boolean;
  onClose: () => void;
  onSelectForPurchase: (product: Product, sizeLabel: string, frame: FrameOption) => void;
}

const PRESET_ROOMS = [
  {
    id: 'penthouse',
    name: 'Penthouse Salon',
    image: '/src/assets/images/room_penthouse_living_1793873067334.jpg',
    defaultScale: 0.85,
    defaultX: 35, // percentage from left
    defaultY: 38, // percentage from top
  },
  {
    id: 'japandi',
    name: 'Japandi Credenza',
    image: '/src/assets/images/room_visualizer_interior_1793871166452.jpg',
    defaultScale: 0.8,
    defaultX: 50,
    defaultY: 34,
  },
  {
    id: 'executive',
    name: 'Executive Study',
    image: '/src/assets/images/room_dark_lounge_1793873068484.jpg',
    defaultScale: 0.85,
    defaultX: 68,
    defaultY: 36,
  },
];

const CANVAS_SIZES = [
  { label: 'Medium (24" x 32")', scale: 0.65, multiplier: 0.8 },
  { label: 'Gallery (30" x 40")', scale: 0.82, multiplier: 1.0 },
  { label: 'Grand (36" x 48")', scale: 0.98, multiplier: 1.35 },
  { label: 'Monumental (48" x 72")', scale: 1.2, multiplier: 1.7 },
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
  const [lightingMode, setLightingMode] = useState<'daylight' | 'spotlight' | 'evening'>('daylight');

  // Interactive artwork placement (X, Y percentage on the wall)
  const [artworkPos, setArtworkPos] = useState({ x: 50, y: 36 });
  const isDragging = useRef(false);
  const wallContainerRef = useRef<HTMLDivElement>(null);

  // Sync selected product when prop updates
  useEffect(() => {
    if (currentProduct) {
      setSelectedProduct(currentProduct);
    }
  }, [currentProduct]);

  // Reset to default room position when changing preset room
  const handleSelectRoom = (index: number) => {
    setActiveRoomIndex(index);
    setCustomRoomUrl(null);
    setArtworkPos({ x: PRESET_ROOMS[index].defaultX, y: PRESET_ROOMS[index].defaultY });
  };

  if (!isOpen) return null;

  const currentSize = CANVAS_SIZES[selectedSizeIndex];
  const basePrice = currency === 'PKR' ? selectedProduct.pricePKR : selectedProduct.priceUSD;
  const frameAddon = currency === 'PKR' ? selectedFrame.priceAddonPKR : selectedFrame.priceAddonUSD;
  const totalPrice = Math.round(basePrice * currentSize.multiplier + frameAddon);

  const activeWallImage = customRoomUrl || resolveAssetUrl(PRESET_ROOMS[activeRoomIndex].image);
  const activeArtworkImage = customArtworkUrl || resolveAssetUrl(selectedProduct.image);

  // Custom room wall image upload
  const handleRoomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomRoomUrl(url);
      setArtworkPos({ x: 50, y: 40 }); // center on uploaded room
    }
  };

  // Custom artwork image upload
  const handleArtworkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomArtworkUrl(url);
    }
  };

  // Drag handlers for placing artwork anywhere on wall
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F2EDE7] w-full max-w-6xl max-h-[96vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C9A86A]/40">
        
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8A08A] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Interactive 3D Room Studio</span>
              <span aria-hidden="true">·</span>
              <span>Drag & Test In Your Space</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#2B1A12]">
              Preview Art on Any Wall Background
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
          
          {/* Main Visualizer Stage (Left 8 cols) */}
          <div 
            ref={wallContainerRef}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="lg:col-span-8 relative bg-stone-900 flex items-center justify-center min-h-[420px] sm:min-h-[500px] lg:min-h-[600px] overflow-hidden select-none cursor-default"
          >
            {/* Background Room Image (Preset or Uploaded User Room) */}
            <img
              src={activeWallImage}
              alt="Room interior wall"
              className="absolute inset-0 w-full h-full object-cover transition-all duration-500 pointer-events-none"
              referrerPolicy="no-referrer"
            />

            {/* Ambient Lighting Shader */}
            <div
              className={`absolute inset-0 pointer-events-none transition-all duration-500 ${
                lightingMode === 'spotlight'
                  ? 'bg-radial from-amber-200/30 via-black/25 to-black/65'
                  : lightingMode === 'evening'
                  ? 'bg-[#2B1A12]/45 mix-blend-multiply'
                  : 'bg-transparent'
              }`}
            />

            {/* Interactive Draggable Framed Artwork */}
            <div
              onPointerDown={handlePointerDown}
              className="absolute z-20 cursor-grab active:cursor-grabbing transition-transform duration-75 select-none"
              style={{
                left: `${artworkPos.x}%`,
                top: `${artworkPos.y}%`,
                transform: `translate(-50%, -50%) scale(${currentSize.scale})`,
              }}
              title="Click and drag anywhere on wall"
            >
              {/* Outer Frame */}
              <div
                className="relative rounded-xs transition-all duration-200"
                style={{
                  boxShadow: lightingMode === 'evening'
                    ? '0 35px 70px -15px rgba(0,0,0,0.9), 0 0 45px rgba(201,168,106,0.3)'
                    : '0 30px 60px -15px rgba(0,0,0,0.55), 0 10px 25px -5px rgba(0,0,0,0.3)',
                  padding: selectedFrame.id === 'frameless-wrap' ? '0px' : '12px',
                  backgroundColor: selectedFrame.colorHex,
                  border: selectedFrame.id === 'frameless-wrap' ? 'none' : `3px solid ${selectedFrame.borderColor}`,
                }}
              >
                {/* Floating Shadow Gap for luxury frames */}
                {selectedFrame.id !== 'frameless-wrap' && (
                  <div className="absolute inset-[10px] border border-black/50 pointer-events-none z-10" />
                )}

                {/* Canvas Surface */}
                <div className="relative overflow-hidden bg-[#F6F1EA]">
                  <img
                    src={activeArtworkImage}
                    alt={selectedProduct.title}
                    className="block w-auto h-auto max-w-[290px] max-h-[260px] sm:max-w-[360px] sm:max-h-[310px] object-contain shadow-inner pointer-events-none"
                    referrerPolicy="no-referrer"
                  />

                  {/* Surface lighting overlay */}
                  <div className={`absolute inset-0 pointer-events-none ${
                    lightingMode === 'spotlight'
                      ? 'bg-gradient-to-tr from-black/20 via-amber-100/20 to-transparent'
                      : 'bg-gradient-to-tr from-black/10 via-transparent to-white/10'
                  }`} />
                </div>
              </div>

              {/* Drag Handle Indicator */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2B1A12]/90 text-white text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 opacity-80 hover:opacity-100 shadow-md">
                <Move className="w-3 h-3 text-[#E8A08A]" />
                <span>Drag to Position</span>
              </div>

              {/* Bottom Frame & Size Info */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-[#2B1A12]/95 text-white text-[10px] px-3 py-1 rounded-full whitespace-nowrap shadow-lg flex items-center gap-1.5 border border-[#C9A86A]/40">
                <span>{currentSize.label}</span>
                <span className="opacity-40">·</span>
                <span className="text-[#E8A08A]">{selectedFrame.name.split(' ')[0]} Frame</span>
              </div>
            </div>

            {/* Top Stage Controls: Lighting Mode + Reset Position */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
              <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-white/60 text-xs font-semibold text-[#2B1A12] flex items-center gap-2">
                <span className="text-[11px] text-[#A88874]">Room:</span>
                <span>{customRoomUrl ? 'Your Custom Room Photo' : PRESET_ROOMS[activeRoomIndex].name}</span>
              </div>

              <div className="flex items-center gap-2">
                {/* Reset Placement */}
                <button
                  onClick={() => setArtworkPos({ x: 50, y: 38 })}
                  className="p-2 bg-white/90 hover:bg-white text-[#2B1A12] rounded-xl shadow-md border border-white/60 transition-colors cursor-pointer text-xs flex items-center gap-1"
                  title="Center artwork on wall"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#E8A08A]" />
                  <span className="hidden sm:inline text-[11px] font-medium">Center</span>
                </button>

                {/* Lighting Toggle */}
                <div className="bg-white/90 backdrop-blur-md rounded-xl p-1 flex items-center gap-1 shadow-md border border-white/60">
                  <button
                    onClick={() => setLightingMode('daylight')}
                    className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1 ${
                      lightingMode === 'daylight' ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                    }`}
                    title="Natural Daylight"
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span className="text-[11px] font-medium hidden sm:inline">Day</span>
                  </button>

                  <button
                    onClick={() => setLightingMode('spotlight')}
                    className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1 ${
                      lightingMode === 'spotlight' ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                    }`}
                    title="Warm Gallery Spotlight"
                  >
                    <Lamp className="w-3.5 h-3.5 text-[#C9A86A]" />
                    <span className="text-[11px] font-medium hidden sm:inline">Spotlight</span>
                  </button>

                  <button
                    onClick={() => setLightingMode('evening')}
                    className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1 ${
                      lightingMode === 'evening' ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                    }`}
                    title="Evening Ambient"
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span className="text-[11px] font-medium hidden sm:inline">Evening</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Stage bottom info bar */}
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#2B1A12] bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/70 pointer-events-auto shadow-sm">
              <div className="truncate max-w-[280px]">
                <span className="font-semibold">{selectedProduct.title}</span>
                <span className="text-[11px] text-[#A88874] block">{selectedFrame.name}</span>
              </div>
              <span className="tabular-nums font-bold text-sm text-[#2B1A12]">
                {currency === 'PKR' ? `₨ ${totalPrice.toLocaleString()}` : `$${totalPrice} USD`}
              </span>
            </div>

          </div>

          {/* Controls Sidebar (Right 4 cols) */}
          <div className="lg:col-span-4 p-5 sm:p-6 bg-[#F2EDE7] space-y-6 overflow-y-auto">
            
            {/* 1. ROOM BACKGROUND SELECTOR + USER ROOM UPLOAD */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                  1. Room Background
                </label>
                <label className="text-xs text-[#E8A08A] hover:text-[#2B1A12] font-semibold transition-colors cursor-pointer flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Your Room Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleRoomUpload}
                    className="hidden"
                  />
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
                        : 'border-[#D9B8A0] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={resolveAssetUrl(room.image)} alt={room.name} className="w-full h-full object-cover" />
                    <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] py-0.5 px-1 truncate text-center">
                      {room.name}
                    </span>
                  </button>
                ))}
              </div>

              {customRoomUrl && (
                <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-[#C9A86A] text-xs">
                  <span className="font-semibold text-emerald-800 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    Using Your Uploaded Room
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

            {/* 2. ARTWORK SELECTION */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                  2. Select Artwork
                </label>
                <label className="text-xs text-[#A88874] hover:text-[#2B1A12] font-medium transition-colors cursor-pointer flex items-center gap-1">
                  <Upload className="w-3 h-3" />
                  <span>Upload Art</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleArtworkUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-4 gap-2 max-h-36 overflow-y-auto p-1 bg-white rounded-xl border border-[#D9B8A0]">
                {products.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedProduct(item);
                      setCustomArtworkUrl(null);
                    }}
                    className={`relative rounded-md overflow-hidden border-2 aspect-square transition-all cursor-pointer ${
                      selectedProduct.id === item.id && !customArtworkUrl
                        ? 'border-[#2B1A12] ring-2 ring-[#E8A08A]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                    title={item.title}
                  >
                    <img src={resolveAssetUrl(item.image)} alt={item.title} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* 3. FRAME SELECTION (Live swap on the wall!) */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                3. Choose Frame Style
              </label>
              <div className="space-y-1.5">
                {FRAME_OPTIONS.map((frame) => {
                  const addonFormatted = currency === 'PKR' 
                    ? frame.priceAddonPKR > 0 ? `+₨ ${frame.priceAddonPKR.toLocaleString()}` : 'Included'
                    : frame.priceAddonUSD > 0 ? `+$${frame.priceAddonUSD}` : 'Included';
                  
                  return (
                    <button
                      key={frame.id}
                      onClick={() => setSelectedFrame(frame)}
                      className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between cursor-pointer ${
                        selectedFrame.id === frame.id
                          ? 'border-[#2B1A12] bg-white ring-1 ring-[#2B1A12] shadow-xs'
                          : 'border-[#D9B8A0] bg-[#FAF8F5] hover:bg-white text-[#3D2B22]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span 
                          className="w-4 h-4 rounded-full border border-black/20 shrink-0" 
                          style={{ backgroundColor: frame.colorHex }}
                        />
                        <span className="font-semibold text-[#2B1A12] truncate">{frame.name}</span>
                      </div>
                      <span className="tabular-nums text-stone-500 shrink-0 font-medium">{addonFormatted}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. CANVAS SIZE SELECTION */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                4. Canvas Dimensions
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CANVAS_SIZES.map((size, idx) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`p-2.5 rounded-lg border text-left text-xs transition-all cursor-pointer ${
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
            <div className="pt-4 border-t border-[#D9B8A0] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#3D2B22] font-semibold">Configured Total:</span>
                <span className="text-xl font-bold font-serif tabular-nums text-[#2B1A12]">
                  {currency === 'PKR' ? `₨ ${totalPrice.toLocaleString()}` : `$${totalPrice} USD`}
                </span>
              </div>

              <button
                onClick={() => {
                  onSelectForPurchase(selectedProduct, currentSize.label, selectedFrame);
                  onClose();
                }}
                className="w-full py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order This Configuration</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
