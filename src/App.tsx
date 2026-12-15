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
import { AtelierStory } from './components/AtelierStory';
import { CollectorReviews } from './components/CollectorReviews';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { Footer } from './components/Footer';
import { PRODUCTS, FRAME_OPTIONS } from './data/products';
import { Product, Currency, CartItem, ArtCategory, FrameOption, CustomCommissionState } from './types';
import { MessageCircle, Sparkles, Compass, Check, Search, Eye, Frame } from 'lucide-react';
import { PeachyWPProduct } from './utils/assets';
import {
  STUDIO_WALL_THEMES,
  THIN_FRAME_THEMES,
  StudioWallThemeId,
  ThinFrameThemeId,
} from './constants/galleryStyles';

function getInitialProducts(): Product[] {
  if (typeof window !== 'undefined' && window.PEACHY_WP_DATA?.products && window.PEACHY_WP_DATA.products.length > 0) {
    const wpProducts: Product[] = window.PEACHY_WP_DATA.products.map((wp: PeachyWPProduct) => ({
      id: wp.id,
      title: wp.title,
      category: wp.category || 'textured',
      categoryLabel: wp.categoryLabel || 'Original Canvas Art',
      pricePKR: wp.pricePKR || 24000,
      priceUSD: wp.priceUSD || Math.max(50, Math.round((wp.pricePKR || 24000) / 278)),
      dimensions: wp.dimensions || '30" x 40"',
      description: wp.description || 'Handcrafted original canvas art by Peachy Canvas by HK.',
      story: wp.story || wp.description || 'Crafted in our studio atelier using archival pigments and museum-grade canvas.',
      materials: wp.materials?.length ? wp.materials : ['380 GSM Belgian linen canvas', 'Archival sealing varnish'],
      image: wp.image || '/assets/clean/pc-ayatul-kursi-gold.jpg',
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
    // Show WooCommerce products first, followed by curated showcase works if fewer than 6 products exist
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
  const [thinFrame, setThinFrame] = useState<ThinFrameThemeId>('gold');
  
  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(false);
  const [visualizerProduct, setVisualizerProduct] = useState<Product | undefined>(undefined);
  const [isCustomStudioOpen, setIsCustomStudioOpen] = useState(false);
  const [isArtAdvisorOpen, setIsArtAdvisorOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Feedback Toast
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
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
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
    const defaultSize = product.availableSizes[0];
    const defaultFrame = FRAME_OPTIONS[0];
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

  const handleCommissionSubmitted = (details: CustomCommissionState, estimatedPrice: number) => {
    showToast(`Custom commission request saved! HK will message you on WhatsApp.`);
  };

  const handleOrderSuccess = (orderId: string) => {
    setCart([]);
    showToast(`Order #${orderId} confirmed successfully!`);
  };

  // Filtered products
  const filteredProducts = products.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F2EDE7] text-[#3D2B22] selection:bg-[#E8A08A] selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-[#2B1A12] text-white text-xs px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 animate-in slide-in-from-top-4 duration-300 border border-[#C9A86A]">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar with Official Logo & Allura script */}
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

      {/* Hero Section */}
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

      {/* Interactive Texture Reveal: Work-in-Progress vs Completed Masterpiece */}
      <TextureReveal />

      {/* Curated Gallery Section */}
      <section id="collection" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Heading & Category Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#D9B8A0]/60">
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E8A08A]">
              Original Studio Works
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1A12]">
              The Curated Collection
            </h2>
            <p className="text-xs sm:text-sm text-[#3D2B22]/75 font-light">
              Each piece is individually textured and painted by hand on museum-grade canvas.
            </p>
          </div>

          {/* Right Action: Filter Tabs + Advisor Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 self-start md:self-end">
            <button
              onClick={() => setIsArtAdvisorOpen(true)}
              className="px-3.5 py-2 bg-[#F5E6D8] hover:bg-[#E8A08A]/20 text-[#2B1A12] border border-[#D9B8A0] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Space Matcher Quiz</span>
            </button>

            {/* Interactive Filter Segmented Controls */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F5E6D8] rounded-xl border border-[#D9B8A0]/60">
              {[
                { id: 'all', label: 'All Works' },
                { id: 'calligraphy', label: '24K Calligraphy' },
                { id: 'botanical', label: '3D Botanical Florals' },
                { id: 'textured', label: '3D Plaster & Arches' },
                { id: 'portraits', label: 'Custom Portraits' },
                { id: 'resin', label: 'Fluid Resin' },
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

        {/* Search Bar, Studio Wall/Frame Preview Controls & Counter */}
        <div className="mb-8 space-y-4">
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
                placeholder="Search by verse, floral, wave, or style..."
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setVisualizerProduct(filteredProducts[0] || products[0]);
                  setIsVisualizerOpen(true);
                }}
                className="text-xs text-[#2B1A12] hover:text-black font-semibold flex items-center gap-1.5 px-3.5 py-2 bg-[#F5E6D8] border border-[#D9B8A0] rounded-xl cursor-pointer hover:bg-[#E8A08A]/20 transition-colors"
              >
                <Eye className="w-3.5 h-3.5 text-[#E8A08A]" />
                <span>Preview Gallery on Room Walls</span>
              </button>

              <span className="text-xs text-[#3D2B22]/70 tabular-nums">
                Showing <span className="font-bold text-[#2B1A12]">{Math.min(visibleCount, filteredProducts.length)}</span> of{' '}
                <span className="font-bold text-[#2B1A12]">{filteredProducts.length}</span> pieces
              </span>
            </div>
          </div>

          {/* Live Multi-Background Wall & Thin Frame Selector across entire catalog */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-white/80 rounded-xl border border-[#D9B8A0]/70">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B1A12]">
                Wall Background:
              </span>
              <div className="flex items-center gap-1.5">
                {STUDIO_WALL_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setStudioWall(theme.id)}
                    title={`Preview all cards on ${theme.label}`}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                      studioWall === theme.id
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white shadow-xs'
                        : 'border-[#D9B8A0]/70 bg-[#F5E6D8]/60 text-[#3D2B22] hover:bg-white'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: theme.swatchHex }}
                    />
                    <span className="hidden md:inline">{theme.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2B1A12] flex items-center gap-1">
                <Frame className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Thin Frame:</span>
              </span>
              <div className="flex items-center gap-1.5">
                {THIN_FRAME_THEMES.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setThinFrame(f.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                      thinFrame === f.id
                        ? 'border-[#2B1A12] bg-[#2B1A12] text-white shadow-xs'
                        : 'border-[#D9B8A0]/70 bg-[#F5E6D8]/60 text-[#3D2B22] hover:bg-white'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: f.swatchHex }}
                    />
                    <span>{f.label.replace('Thin ', '')}</span>
                  </button>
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

      {/* Behind the Easel: Social Studio Reels Section */}
      <SocialStudioReels />

      {/* Interactive Feature Banner: Commission Your Custom Piece */}
      <section className="bg-[#2B1A12] text-white py-16 px-4 sm:px-6 lg:px-8 border-y-2 border-[#C9A86A]/40">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2">
            <div className="text-xs uppercase tracking-[0.2em] text-[#C9A86A] font-semibold flex items-center justify-center md:justify-start gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C9A86A]" />
              <span>Bespoke Commission Atelier</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
              Have a Specific Wall Dimension or Color Palette in Mind?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-light max-w-xl">
              Collaborate directly with artist HK. Send us your interior photos, select your gold leaf embellishments, and receive an authentic tailored physical canvas built exclusively for your home.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={() => setIsCustomStudioOpen(true)}
              className="px-6 py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer shadow-md"
            >
              Configure Custom Canvas
            </button>
            <button
              onClick={() => {
                setVisualizerProduct(products[0]);
                setIsVisualizerOpen(true);
              }}
              className="px-6 py-3.5 bg-[#F5E6D8] hover:bg-white text-[#2B1A12] text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-[#E8A08A]" />
              <span>Launch Wall Simulator</span>
            </button>
          </div>
        </div>
      </section>

      {/* The Craft / Atelier Story */}
      <AtelierStory />

      {/* Collector Experiences / Reviews */}
      <CollectorReviews />

      {/* Footer */}
      <Footer
        onOpenVisualizer={() => {
          setVisualizerProduct(products[0]);
          setIsVisualizerOpen(true);
        }}
        onOpenCustomStudio={() => setIsCustomStudioOpen(true)}
        onOpenTracking={() => setIsTrackingOpen(true)}
      />

      {/* Floating WhatsApp Concierge Button */}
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

      {/* Modals & Slide-Overs */}
      <ProductDetailModal
        key={selectedProduct?.id || 'detail-modal'}
        product={selectedProduct}
        currency={currency}
        isOpen={Boolean(selectedProduct)}
        initialWallTheme={studioWall}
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
