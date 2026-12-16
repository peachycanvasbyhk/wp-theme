import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TextureReveal } from './components/TextureReveal';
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
import { MessageCircle, Sparkles, Check, Search, Eye, Frame, Box, Layers, ZoomIn } from 'lucide-react';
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
  const [studioWall, setStudioWall] = useState<StudioWallThemeId>('linen');
  const [thinFrame, setThinFrame] = useState<ThinFrameThemeId>('24k-gold');
  const [frameProfile, setFrameProfile] = useState<FrameProfileSizeId>('slim');
  const [cardViewMode, setCardViewMode] = useState<CardViewModeId>('front');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(false);
  const [visualizerProduct, setVisualizerProduct] = useState<Product | undefined>(undefined);
  const [isCustomStudioOpen, setIsCustomStudioOpen] = useState(false);
  const [isArtAdvisorOpen, setIsArtAdvisorOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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
    <div className="min-h-screen flex flex-col bg-[#F2EDE7] text-[#3D2B22] selection:bg-[#E8A08A] selection:text-white">
      
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-[#2B1A12] text-white text-xs px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 animate-in slide-in-from-top-4 duration-300 border border-[#C9A86A]">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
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
        onExploreGallery={() => {
          const el = document.getElementById('collection');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenVisualizer={(prod) => {
          setVisualizerProduct(prod || products[0]);
          setIsVisualizerOpen(true);
        }}
        onOpenCustomStudio={() => setIsCustomStudioOpen(true)}
        onOpenArtAdvisor={() => setIsArtAdvisorOpen(true)}
        onSelectProduct={setSelectedProduct}
      />

      {/* Curated Gallery Section */}
      <section id="collection" className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Heading & Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7 pb-6 border-b border-[#D9B8A0]/60">
          <div className="space-y-1.5">
            <div className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E8A08A]">
              Single Borderless Atelier Works · {products.length} Originals
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1A12]">
              The Curated Gallery &amp; Frame Studio
            </h2>
            <p className="text-xs sm:text-sm text-[#3D2B22]/75 font-light max-w-2xl">
              Every piece is presented cleanly on a uniform studio stage—switch frame colors, molding widths, wall paints, and 3D viewing angles across the entire collection live.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 self-start lg:self-end">
            <button
              onClick={() => setIsArtAdvisorOpen(true)}
              className="px-3.5 py-2 bg-[#F5E6D8] hover:bg-[#E8A08A]/20 text-[#2B1A12] border border-[#D9B8A0] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Space Matcher Quiz</span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F5E6D8] rounded-xl border border-[#D9B8A0]/60">
              {[
                { id: 'all', label: `All Works (${categoryCounts.all})` },
                { id: 'calligraphy', label: `24K Calligraphy (${categoryCounts.calligraphy})` },
                { id: 'botanical', label: `3D Botanical (${categoryCounts.botanical})` },
                { id: 'textured', label: `Plaster & Oceans (${categoryCounts.textured})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveCategory(tab.id as ArtCategory);
                    setVisibleCount(12);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    activeCategory === tab.id
                      ? 'bg-[#2B1A12] text-white shadow-xs'
                      : 'text-[#3D2B22] hover:text-[#2B1A12] hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Unified Search + Global Frame Color / Size / Wall / View Switcher Bar */}
        <div className="mb-8 space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-[#A88874] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="Search by verse, floral, ocean, arch..."
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Multi-Perspective Card Angle Switcher */}
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#D9B8A0]">
                {[
                  { id: 'front', label: 'Front', Icon: Eye },
                  { id: 'perspective', label: '3D Side', Icon: Box },
                  { id: 'detail', label: 'Texture', Icon: ZoomIn },
                ].map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setCardViewMode(id as CardViewModeId)}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      cardViewMode === id
                        ? 'bg-[#2B1A12] text-white'
                        : 'text-[#3D2B22] hover:bg-[#F5E6D8]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setVisualizerProduct(filteredProducts[0] || products[0]);
                  setIsVisualizerOpen(true);
                }}
                className="text-xs text-[#2B1A12] hover:text-black font-semibold flex items-center gap-1.5 px-3.5 py-2 bg-[#F5E6D8] border border-[#D9B8A0] rounded-xl cursor-pointer hover:bg-[#E8A08A]/20 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-[#E8A08A]" />
                <span>Room Wall Simulator</span>
              </button>

              <span className="text-xs text-[#3D2B22]/70 tabular-nums">
                Showing <span className="font-bold text-[#2B1A12]">{Math.min(visibleCount, filteredProducts.length)}</span> of{' '}
                <span className="font-bold text-[#2B1A12]">{filteredProducts.length}</span>
              </span>
            </div>
          </div>

          {/* Live Studio Frame Color + Frame Size + Wall Tone Controls Bar */}
          <div className="bg-white/90 rounded-2xl border border-[#D9B8A0]/70 px-4 py-3 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
            {/* Frame Color */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B1A12] flex items-center gap-1">
                <Frame className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Frame Color:</span>
              </span>
              <div className="flex flex-wrap items-center gap-1">
                {THIN_FRAME_THEMES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setThinFrame(f.id)}
                    title={f.label}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                      thinFrame === f.id
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white shadow-xs'
                        : 'border-[#D9B8A0]/60 bg-[#FAF7F2] text-[#3D2B22] hover:bg-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/25 shrink-0"
                      style={{ backgroundColor: f.swatchHex }}
                    />
                    <span>{f.shortLabel}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Frame Width / Size */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B1A12] flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-[#E8A08A]" />
                <span>Frame Size:</span>
              </span>
              <div className="flex flex-wrap items-center gap-1">
                {FRAME_PROFILE_SIZES.map((prof) => (
                  <button
                    key={prof.id}
                    onClick={() => setFrameProfile(prof.id)}
                    className={`px-2 py-1 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                      frameProfile === prof.id
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white shadow-xs'
                        : 'border-[#D9B8A0]/60 bg-[#FAF7F2] text-[#3D2B22] hover:bg-white'
                    }`}
                  >
                    {prof.widthMetric}
                  </button>
                ))}
              </div>
            </div>

            {/* Wall Tone */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B1A12]">
                Wall:
              </span>
              <div className="flex items-center gap-1.5">
                {STUDIO_WALL_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setStudioWall(theme.id)}
                    title={theme.label}
                    className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                      studioWall === theme.id
                        ? 'ring-2 ring-[#2B1A12] ring-offset-1 scale-115 border-[#2B1A12]'
                        : 'border-[#D9B8A0] hover:scale-105'
                    }`}
                    style={{ backgroundColor: theme.swatchHex }}
                    aria-label={theme.label}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-3 bg-white rounded-2xl border border-[#D9B8A0] p-8">
            <p className="font-serif text-lg text-[#2B1A12]">No matching artworks found</p>
            <p className="text-xs text-[#3D2B22]/70">Try adjusting your search query or view all artworks.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setVisibleCount(12);
              }}
              className="px-4 py-2 bg-[#2B1A12] text-white rounded-lg text-xs cursor-pointer hover:bg-[#E8A08A]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="px-6 py-3 bg-[#2B1A12] hover:bg-[#3D2B22] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-sm"
                >
                  Load More Works ({filteredProducts.length - visibleCount} remaining)
                </button>
                <button
                  onClick={() => setVisibleCount(filteredProducts.length)}
                  className="px-5 py-3 bg-[#F5E6D8] hover:bg-[#ebd9c8] border border-[#D9B8A0] text-[#2B1A12] text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  View All {filteredProducts.length} Pieces
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      <TextureReveal
        onOpenCustomStudio={() => setIsCustomStudioOpen(true)}
        onOpenVisualizer={() => {
          setVisualizerProduct(products[0]);
          setIsVisualizerOpen(true);
        }}
      />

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
