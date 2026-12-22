import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Currency } from '../types';
import { resolveAssetUrl } from '../utils/assets';

interface NavbarProps {
  currency: Currency;
  onCurrencyToggle: (curr: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenVisualizer: () => void;
  onOpenCustomStudio: () => void;
  onOpenTracking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  onCurrencyToggle,
  cartCount,
  onOpenCart,
  onOpenVisualizer,
  onOpenCustomStudio,
  onOpenTracking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Slim single-line top strip */}
      <div className="bg-[#2B1A12] text-[#F5E6D8] text-[11px] py-1.5 px-4 text-center tracking-wide font-light flex items-center justify-center gap-3 border-b border-[#C9A86A]/25">
        <span>Handcrafted Original Canvas Art</span>
        <span className="opacity-40 text-[#C9A86A]">·</span>
        <span className="hidden sm:inline">Insured Wooden-Crate Delivery Over {currency === 'PKR' ? '₨ 20,000' : '$100'}</span>
        <span className="hidden sm:inline opacity-40 text-[#C9A86A]">·</span>
        <button
          onClick={onOpenTracking}
          className="hover:text-[#E8A08A] transition-colors cursor-pointer text-[#C9A86A] underline underline-offset-4"
        >
          Track Order
        </button>
      </div>

      {/* Main Top Bar: Zone 1 (Wordmark) - Zone 2 (Clean Typography Links) - Zone 3 (Currency + Bag) */}
      <header className="sticky top-0 z-40 bg-[#F2EDE7]/96 border-b border-[#D9B8A0]/55 transition-colors">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[70px] flex items-center justify-between gap-8">
          
          {/* Zone 1: Official Logo + Allura Script Wordmark */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 shrink-0 group select-none"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#C9A86A]/65 bg-white shrink-0">
              <img
                src={resolveAssetUrl('/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp')}
                alt="Peachy Canvas by HK"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <span className="font-script text-2xl sm:text-[28px] text-[#2B1A12] leading-none pt-0.5 whitespace-nowrap">
                Peachy Canvas
              </span>
              <span className="font-by-hk text-[9px] text-[#A88874] font-light -mt-0.5 pl-0.5 tracking-[3.5px] whitespace-nowrap">
                BY HK
              </span>
            </div>
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#3D2B22]">
            <button
              onClick={() => scrollToSection('our-journey')}
              className="hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              Our Journey
            </button>

            <button
              onClick={() => scrollToSection('collections')}
              className="hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              Collections
            </button>

            <button
              onClick={() => scrollToSection('collection')}
              className="hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              Shop All
            </button>

            <button
              onClick={onOpenVisualizer}
              className="hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              Wall Visualizer
            </button>

            <button
              onClick={() => scrollToSection('instagram')}
              className="hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              Instagram
            </button>
          </nav>

          {/* Zone 3: Currency toggle + Bag action */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center bg-[#EAE2D7] p-0.5 rounded-lg text-[11px] font-semibold border border-[#D9B8A0]/50">
              <button
                onClick={() => onCurrencyToggle('PKR')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  currency === 'PKR' ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                }`}
              >
                PKR
              </button>
              <button
                onClick={() => onCurrencyToggle('USD')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  currency === 'USD' ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                }`}
              >
                USD
              </button>
            </div>

            <button
              onClick={onOpenCart}
              className="relative px-3.5 py-2 text-[#2B1A12] hover:bg-[#E8A08A]/15 transition-colors cursor-pointer rounded-full bg-[#FAF7F2] border border-[#D9B8A0]/70 flex items-center gap-2 text-xs font-semibold whitespace-nowrap shrink-0"
              aria-label="View shopping bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden lg:inline">Bag</span>
              {cartCount > 0 && (
                <span className="bg-[#E8A08A] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#2B1A12] hover:text-black cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F2EDE7] border-b border-[#D9B8A0] px-6 py-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#D9B8A0]/60">
              <span className="text-xs uppercase tracking-wider text-[#A88874]">Currency</span>
              <div className="flex gap-2">
                <button
                  onClick={() => onCurrencyToggle('PKR')}
                  className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                    currency === 'PKR' ? 'bg-[#2B1A12] text-white' : 'bg-[#F5E6D8] text-[#2B1A12]'
                  }`}
                >
                  PKR (₨)
                </button>
                <button
                  onClick={() => onCurrencyToggle('USD')}
                  className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                    currency === 'USD' ? 'bg-[#2B1A12] text-white' : 'bg-[#F5E6D8] text-[#2B1A12]'
                  }`}
                >
                  USD ($)
                </button>
              </div>
            </div>

            <nav className="flex flex-col space-y-3 pt-2 text-base font-medium text-[#2B1A12]">
              <button
                onClick={() => scrollToSection('collections')}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer"
              >
                Collections
              </button>
              <button
                onClick={() => scrollToSection('collection')}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer"
              >
                Shop All Artworks
              </button>
              <button
                onClick={() => scrollToSection('rooms')}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer"
              >
                Shop by Room
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenVisualizer();
                }}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer flex items-center justify-between"
              >
                <span>View on Your Wall</span>
                <span className="text-xs text-[#E8A08A]">Visualizer</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCustomStudio();
                }}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer flex items-center justify-between"
              >
                <span>Commission Custom Art</span>
                <span className="text-xs text-[#C9A86A]">Bespoke</span>
              </button>
              <button
                onClick={() => scrollToSection('instagram')}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer"
              >
                Instagram Feed
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer"
              >
                Collector Testimonials
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTracking();
                }}
                className="text-left py-1 text-sm text-[#A88874] cursor-pointer"
              >
                Track Existing Order
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
