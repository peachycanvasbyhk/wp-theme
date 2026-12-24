import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LumenPreloader } from './components/LumenPreloader';
import { Hero } from './components/Hero';
import { LumenJourneyTime } from './components/LumenJourneyTime';
import { LumenRoomSlider } from './components/LumenRoomSlider';
import { LumenReflectionSection } from './components/LumenReflectionSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WallVisualizer } from './components/WallVisualizer';
import { CustomStudio } from './components/CustomStudio';
import { ArtAdvisorModal } from './components/ArtAdvisorModal';
import { SocialStudioReels } from './components/SocialStudioReels';
import { CollectorReviews } from './components/CollectorReviews';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { Footer } from './components/Footer';
import { PRODUCTS, FRAME_OPTIONS } from './data/products';
import { Product, Currency, CartItem, ArtCategory, FrameOption, CustomCommissionState } from './types';
import { MessageCircle, SlidersHorizontal, Check, Search, Eye, Box, ZoomIn } from 'lucide-react';
import { PeachyWPProduct } from './utils/assets';
import {
  STUDIO_WALL_THEMES,
  THIN_FRAME_THEMES,
  FRAME_PROFILE_SIZES,
  StudioWallThemeId,
  ThinFrameThemeId,
  FrameProfileSizeId,
  CardViewModeId,
} from './constants/galleryStyles';

function getInitialProducts(): Product[] {
  if (typeof window !== 'undefined' && window.PEACHY_WP_DATA?.products && window.PEACHY_WP_DATA.products.length > 0) {
    const wpProducts: Product[] = window.PEACHY_WP_DATA.products.map((wp: PeachyWPProduct) => ({
      id: wp.id,
      title: wp.title,
      category: (wp.category === 'portraits' || wp.category === 'resin' ? 'textured' : wp.category) || 'textured',
      categoryLabel: wp.categoryLabel || 'Original Canvas Art',
      pricePKR: wp.pricePKR || 24000,
      priceUSD: wp.priceUSD || Math.max(50, Math.round((wp.pricePKR || 24000) / 278)),
      dimensions: wp.dimensions || '30" x 40"',
      description: wp.description || 'Handcrafted original canvas art by Peachy Canvas by HK.',
      story: wp.story || wp.description || 'Crafted in our studio atelier using archival pigments and museum-grade canvas.',
      materials: wp.materials?.length ? wp.materials : ['380 GSM Belgian linen canvas', 'Archival sealing varnish'],
      image: wp.image || '/assets/clean/pc-usri-yusra-obsidian.jpg',
      inStock: wp.inStock !== false,
      leadTime: wp.leadTime || '5–7 business days',
      rating: wp.rating || 4.95,
      reviewsCount: wp.reviewsCount || 24,
      featured: Boolean(wp.featured),
      availableSizes: [
        { label: 'Medium', dimensions: '24" x 32"', priceMultiplier: 0.8 },
        { label: 'Standard Gallery (Popular)', dimensions: wp.dimensions || '30" x 40"', priceMultiplier: 1.0 },
        { label: 'Grand Statement', dimensions: '36" x 48"', priceMultiplier: 1.35 },
        { label: 'Monumental Collector', dimensions: '48" x 60"', priceMultiplier: 1.75 },
      ],
    }));
    return wpProducts.length >= 4 ? wpProducts : [...wpProducts, ...PRODUCTS];
  }
  return PRODUCTS;
}

export default function App() {
  const [products] = useState<Product[]>(() => getInitialProducts());
  const [currency, setCurrency] = useState<Currency>(
    typeof window !== 'undefined' && window.PEACHY_WP_DATA?.currency ? window.PEACHY_WP_DATA.currency : 'PKR'
  );
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('pc_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<ArtCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);
  const [studioWall, setStudioWall] = useState<StudioWallThemeId>('charcoal');
  const [thinFrame, setThinFrame] = useState<ThinFrameThemeId>('24k-gold');
  const [frameProfile, setFrameProfile] = useState<FrameProfileSizeId>('slim');
  const [cardViewMode, setCardViewMode] = useState<CardViewModeId>('front');
  const [showFramingTools, setShowFramingTools] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(false);
  const [visualizerProduct, setVisualizerProduct] = useState<Product | undefined>(undefined);
  const [isCustomStudioOpen, setIsCustomStudioOpen] = useState(false);
  const [isArtAdvisorOpen, setIsArtAdvisorOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem('pc_seen_intro_v23');
    } catch {
      return true;
    }
  });

  const handleClosePreloader = () => {
    setShowPreloader(false);
    try {
      sessionStorage.setItem('pc_seen_intro_v23', '1');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem('pc_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddToCart = (
    product: Product,
    sizeLabel: string,
    dimensions: string,
    frame: FrameOption,
    quantity: number
  ) => {
    const unitPricePKR = Math.round(
      product.pricePKR *
        (product.availableSizes.find((s) => s.label === sizeLabel)?.priceMultiplier || 1) +
        frame.priceAddonPKR
    );

    const unitPriceUSD = Math.round(
      product.priceUSD *
        (product.availableSizes.find((s) => s.label === sizeLabel)?.priceMultiplier || 1) +
        frame.priceAddonUSD
    );

    const existingIndex = cart.findIndex(
      (item) =>
        item.productId === product.id &&
        item.sizeLabel === sizeLabel &&
        item.frameId === frame.id
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      setCart(updated);
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${sizeLabel}-${frame.id}-${Date.now()}`,
        productId: product.id,
        title: product.title,
        image: product.image,
        sizeLabel,
        dimensions,
        frameName: frame.name,
        frameId: frame.id,
        unitPricePKR,
        unitPriceUSD,
        quantity,
      };
      setCart([...cart, newItem]);
    }

    showToast(`Added "${product.title}" to your shopping bag.`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.availableSizes[1] || product.availableSizes[0];
    const defaultFrame = FRAME_OPTIONS.find((f) => f.id === thinFrame) || FRAME_OPTIONS[0];
    handleAddToCart(product, defaultSize.label, defaultSize.dimensions, defaultFrame, 1);
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleVisualizerPurchase = (product: Product, sizeLabel: string, frame: FrameOption) => {
    const foundSize = product.availableSizes.find((s) => s.label === sizeLabel) || product.availableSizes[0];
    handleAddToCart(product, sizeLabel, foundSize.dimensions, frame, 1);
    setIsCartOpen(true);
  };

  const handleCommissionSubmitted = (_details: CustomCommissionState, _estimatedPrice: number) => {
    showToast(`Custom commission request saved! HK will message you on WhatsApp.`);
  };

  const handleOrderSuccess = (orderId: string) => {
    setCart([]);
    showToast(`Order #${orderId} confirmed successfully!`);
  };

  const filteredProducts = products.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categoryCounts = {
    all: products.length,
    calligraphy: products.filter((p) => p.category === 'calligraphy').length,
    botanical: products.filter((p) => p.category === 'botanical').length,
    textured: products.filter((p) => p.category === 'textured').length,
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-[#EAE4D9] selection:bg-[#D6B86C] selection:text-[#14100C]">
      {showPreloader && <LumenPreloader onComplete={handleClosePreloader} />}

      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-[#0A0908] text-[#F4EFE6] text-xs px-4 py-3 shadow-2xl flex items-center gap-2.5 animate-in slide-in-from-top-4 duration-300 border border-[#D6B86C]/60">
          <Check className="w-4 h-4 text-[#D6B86C] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <Navbar
        currency={currency}
        onCurrencyToggle={setCurrency}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenVisualizer={() => {
          setVisualizerProduct(products[0]);
          setIsVisualizerOpen(true);
        }}
        onOpenCustomStudio={() => setIsCustomStudioOpen(true)}
        onOpenTracking={() => setIsTrackingOpen(true)}
      />

      <Hero
        currency={currency}
        products={products}
        onExploreGallery={() => {
          const el = document.getElementById('collection');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setVisibleCount(12);
        }}
        onOpenVisualizer={(prod) => {
          setVisualizerProduct(prod || products[0]);
          setIsVisualizerOpen(true);
        }}
        onOpenCustomStudio={() => setIsCustomStudioOpen(true)}
        onOpenArtAdvisor={() => setIsArtAdvisorOpen(true)}
        onSelectProduct={setSelectedProduct}
      />

      {/* Exact Video Sequence: A (Journey) Through Time -> Impressions Of Heritage -> Timeless Masterpieces */}
      <LumenJourneyTime
        products={products}
        onSelectProduct={setSelectedProduct}
        onExploreGallery={() => {
          const el = document.getElementById('gallery-stage');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Exact Video Showpiece: Single Framed Masterpiece on Perspective Tiled Gallery Floor */}
      <LumenRoomSlider
        products={products}
        currency={currency}
        onSelectProduct={setSelectedProduct}
        onVisitGallery={() => {
          const el = document.getElementById('collection');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Exact Video Sequence: 2026 Watermark Arch Mission -> Reflection Of Art Staggered Strip */}
      <LumenReflectionSection
        products={products}
        onSelectProduct={setSelectedProduct}
        onExploreGallery={() => {
          const el = document.getElementById('collection');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Pure Obsidian Dark Museum "Artworks" Gallery Wall */}
      <section id="collection" className="py-24 sm:py-32 bg-black w-full border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Monumental Header + Unboxed Underline Category Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/12">
            <div className="space-y-2">
              <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#D6B86C]">
                Permanent Collection · {products.length} Original Works
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-light text-[#F4EFE6] leading-[1.0]">
                Artworks
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-[11.5px] tracking-[0.16em] uppercase">
              {[
                { id: 'all', label: `All (${categoryCounts.all})` },
                { id: 'calligraphy', label: `Calligraphy (${categoryCounts.calligraphy})` },
                { id: 'botanical', label: `Botanical (${categoryCounts.botanical})` },
                { id: 'textured', label: `Plaster (${categoryCounts.textured})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(tab.id as ArtCategory);
                    setVisibleCount(12);
                  }}
                  className={`pb-1.5 border-b transition-colors cursor-pointer whitespace-nowrap ${
                    activeCategory === tab.id
                      ? 'text-[#F4EFE6] font-medium border-[#D6B86C]'
                      : 'text-[#A89F92] border-transparent hover:text-[#F4EFE6]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quiet Minimal Single-Line Utility Strip */}
          <div className="py-5 mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#A89F92] absolute left-0 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="Search title or medium..."
                className="w-full pl-6 pr-2 py-1.5 bg-transparent text-xs text-[#F4EFE6] placeholder:text-[#A89F92]/75 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[10.5px] uppercase tracking-[0.16em]">
              <div className="flex items-center gap-2 text-[#A89F92]">
                <button
                  type="button"
                  onClick={() => setCurrency('PKR')}
                  className={`cursor-pointer ${currency === 'PKR' ? 'text-[#D6B86C] font-medium' : 'hover:text-[#F4EFE6]'}`}
                >
                  PKR
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`cursor-pointer ${currency === 'USD' ? 'text-[#D6B86C] font-medium' : 'hover:text-[#F4EFE6]'}`}
                >
                  USD
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowFramingTools((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  showFramingTools ? 'text-[#D6B86C] font-medium' : 'text-[#F4EFE6]/85 hover:text-[#D6B86C]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{showFramingTools ? 'Hide Framing' : 'Frame & Wall'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsArtAdvisorOpen(true)}
                className="text-[#A89F92] hover:text-[#F4EFE6] transition-colors cursor-pointer"
              >
                Room Quiz
              </button>
            </div>
          </div>

          {/* Expandable Live Frame & Wall Customizer */}
          {showFramingTools && (
            <div className="mb-12 bg-[#0A0908] border border-white/12 px-5 py-4 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#A89F92] mr-1">Frame:</span>
                {THIN_FRAME_THEMES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setThinFrame(f.id)}
                    title={f.label}
                    aria-label={f.label}
                    className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                      thinFrame === f.id
                        ? 'ring-2 ring-[#D6B86C] ring-offset-2 ring-offset-[#0A0908] scale-110 border-white'
                        : 'border-white/25 hover:scale-110'
                    }`}
                    style={{ backgroundColor: f.swatchHex }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1 border border-white/12 bg-black p-0.5">
                {FRAME_PROFILE_SIZES.map((prof) => (
                  <button
                    key={prof.id}
                    type="button"
                    onClick={() => setFrameProfile(prof.id)}
                    className={`px-2 py-1 text-[10px] transition-colors cursor-pointer whitespace-nowrap ${
                      frameProfile === prof.id
                        ? 'bg-[#D6B86C] text-[#14100C] font-medium'
                        : 'text-[#A89F92] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {prof.widthMetric}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#A89F92] mr-1">Wall:</span>
                {STUDIO_WALL_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setStudioWall(theme.id)}
                    title={theme.label}
                    aria-label={theme.label}
                    className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                      studioWall === theme.id
                        ? 'ring-2 ring-[#D6B86C] ring-offset-2 ring-offset-[#0A0908] scale-110 border-white'
                        : 'border-white/25 hover:scale-110'
                    }`}
                    style={{ backgroundColor: theme.swatchHex }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-0.5 border border-white/12 bg-black p-0.5">
                {[
                  { id: 'front', label: 'Front', Icon: Eye },
                  { id: 'perspective', label: '3D', Icon: Box },
                  { id: 'detail', label: 'Macro', Icon: ZoomIn },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCardViewMode(id as CardViewModeId)}
                    className={`flex items-center gap-1 px-2 py-1 text-[10px] uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                      cardViewMode === id
                        ? 'bg-[#D6B86C] text-[#14100C] font-medium'
                        : 'text-[#A89F92] hover:text-[#F4EFE6]'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Unboxed Dark Museum Artwork Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center space-y-4 border border-white/10 bg-[#0A0908] p-8">
              <p className="font-serif text-2xl font-light text-[#F4EFE6]">No matching artworks</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                  setVisibleCount(12);
                }}
                className="px-6 py-2.5 bg-[#D6B86C] text-[#14100C] hover:bg-[#E4C982] text-[10.5px] font-semibold uppercase tracking-[0.18em] cursor-pointer transition-colors"
              >
                Show All Works
              </button>
            </div>
          ) : (
            <div className="space-y-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-12 lg:gap-y-16">
                {filteredProducts.slice(0, visibleCount).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    studioWall={studioWall}
                    thinFrame={thinFrame}
                    frameProfile={frameProfile}
                    viewMode={cardViewMode}
                    onOpenDetail={setSelectedProduct}
                    onOpenVisualizer={(prod) => {
                      setVisualizerProduct(prod);
                      setIsVisualizerOpen(true);
                    }}
                    onQuickAdd={handleQuickAdd}
                  />
                ))}
              </div>

              {filteredProducts.length > visibleCount && (
                <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="lumen-gold-wipe px-8 py-3.5 rounded-full border border-[#F4EFE6]/38 hover:border-[#D6B86C] text-[#F4EFE6] hover:text-[#14100C] text-[10.5px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    <span>Load More ({filteredProducts.length - visibleCount} remaining)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredProducts.length)}
                    className="text-[10.5px] uppercase tracking-[0.2em] text-[#A89F92] hover:text-[#D6B86C] border-b border-white/20 hover:border-[#D6B86C] pb-1 transition-colors cursor-pointer"
                  >
                    View All {filteredProducts.length}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <SocialStudioReels />
      <CollectorReviews />

      <Footer
        onOpenVisualizer={() => {
          setVisualizerProduct(products[0]);
          setIsVisualizerOpen(true);
        }}
        onOpenCustomStudio={() => setIsCustomStudioOpen(true)}
        onOpenTracking={() => setIsTrackingOpen(true)}
      />

      <a
        href="https://wa.me/923000000000?text=Hello%20Peachy%20Canvas%20by%20HK!%20I%20would%20like%20to%20consult%20with%20the%20artist."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20ba59] text-white p-3.5 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center gap-2 group cursor-pointer border-2 border-white/40"
        title="Chat directly with artist HK on WhatsApp"
        aria-label="Direct WhatsApp consultation"
      >
        <MessageCircle className="w-5 h-5 fill-white text-white" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-semibold pr-1">
          Chat with HK
        </span>
      </a>

      <ProductDetailModal
        key={`${selectedProduct?.id || 'detail'}-${thinFrame}-${frameProfile}`}
        product={selectedProduct}
        currency={currency}
        isOpen={Boolean(selectedProduct)}
        initialWallTheme={studioWall}
        initialFrameId={thinFrame}
        initialProfileId={frameProfile}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenVisualizer={(prod) => {
          setSelectedProduct(null);
          setVisualizerProduct(prod);
          setIsVisualizerOpen(true);
        }}
      />

      <WallVisualizer
        products={products}
        currentProduct={visualizerProduct}
        currency={currency}
        isOpen={isVisualizerOpen}
        onClose={() => setIsVisualizerOpen(false)}
        onSelectForPurchase={handleVisualizerPurchase}
      />

      <CustomStudio
        currency={currency}
        isOpen={isCustomStudioOpen}
        onClose={() => setIsCustomStudioOpen(false)}
        onCommissionSubmitted={handleCommissionSubmitted}
      />

      <ArtAdvisorModal
        isOpen={isArtAdvisorOpen}
        onClose={() => setIsArtAdvisorOpen(false)}
        currency={currency}
        onSelectProduct={setSelectedProduct}
        onOpenVisualizer={(prod) => {
          setVisualizerProduct(prod);
          setIsVisualizerOpen(true);
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        currency={currency}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        currency={currency}
        onOrderSuccess={handleOrderSuccess}
      />

      <OrderTrackerModal
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
      />
    </div>
  );
}
