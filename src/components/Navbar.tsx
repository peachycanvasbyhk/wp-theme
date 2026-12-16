import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Sparkles, Compass } from 'lucide-react';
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
      {/* Top announcement strip */}
      <div className="bg-[#2B1A12] text-[#F5E6D8] text-[11px] py-1.5 px-4 text-center tracking-wide font-light flex items-center justify-center gap-3 border-b border-[#C9A86A]/30">
        <span>Handcrafted Original Canvas Art</span>
        <span className="opacity-40 text-[#C9A86A]">·</span>
        <span className="hidden sm:inline">Complimentary Insured Delivery Over {currency === 'PKR' ? '₨ 20,000' : '$100'}</span>
        <span className="hidden sm:inline opacity-40 text-[#C9A86A]">·</span>
        <button 
          onClick={onOpenTracking}
          className="underline hover:text-[#E8A08A] transition-colors cursor-pointer text-[#C9A86A]"
        >
          Track Order
        </button>
      </div>

      {/* Main Top Bar: Zone 1 (Logo + Flowing Allura Wordmark) - Zone 2 (Nav Links) - Zone 3 (Currency + Cart) */}
      <header className="sticky top-0 z-40 bg-[#F2EDE7]/95 backdrop-blur-md border-b border-[#D9B8A0]/50 shadow-2xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          
          {/* Zone 1: Official Logo + Allura Script Wordmark */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2.5 shrink-0 group select-none"
          >
            {/* Circular Official Logo */}
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shadow-sm border border-[#C9A86A]/60 bg-white shrink-0 group-hover:scale-105 transition-transform">
              <img
                src={resolveAssetUrl('/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp')}
                alt="Peachy Canvas by HK Official Logo"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Typography Lockup: Allura Script + Cormorant Garamond */}
            <div className="flex flex-col justify-center">
              <span className="font-script text-2xl sm:text-3xl text-[#2B1A12] tracking-normal leading-[1.05] pt-0.5">
                Peachy Canvas
              </span>
              <span className="font-by-hk text-[9px] text-[#A88874] font-light -mt-1 pl-0.5">
                BY HK
              </span>
            </div>
          </a>

          {/* Zone 2: 4-5 concise single-line text links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3D2B22]">
            <button
              onClick={() => scrollToSection('collection')}
              className="hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              Curated Gallery
            </button>

            <button
              onClick={onOpenVisualizer}
              className="flex items-center gap-1.5 hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              <Compass className="w-4 h-4 text-[#E8A08A]" />
              Wall Visualizer
            </button>

            <button
              onClick={onOpenCustomStudio}
              className="flex items-center gap-1.5 hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              <Sparkles className="w-4 h-4 text-[#C9A86A]" />
              Bespoke Atelier
            </button>

            <button
              onClick={() => scrollToSection('craft')}
              className="hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              The Technique
            </button>

            <button
              onClick={() => scrollToSection('reviews')}
              className="hover:text-[#2B1A12] transition-colors cursor-pointer whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#E8A08A]"
            >
              Collector Stories
            </button>
          </nav>

          {/* Zone 3: 1 primary action area (Currency switcher + Cart button) */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Currency toggle */}
            <div className="hidden sm:flex items-center bg-[#F5E6D8] p-1 rounded-lg text-xs font-medium border border-[#D9B8A0]/60">
              <button
                onClick={() => onCurrencyToggle('PKR')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  currency === 'PKR' ? 'bg-[#2B1A12] text-white shadow-xs' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                }`}
                title="Switch to Pakistani Rupees"
              >
                PKR (₨)
              </button>
              <button
                onClick={() => onCurrencyToggle('USD')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  currency === 'USD' ? 'bg-[#2B1A12] text-white shadow-xs' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                }`}
                title="Switch to US Dollars"
              >
                USD ($)
              </button>
            </div>

            {/* Shopping Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 text-[#2B1A12] hover:text-black transition-colors cursor-pointer rounded-full bg-[#F5E6D8] hover:bg-[#E8A08A]/20 border border-[#D9B8A0]/60"
              aria-label="View shopping bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E8A08A] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu trigger */}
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
                onClick={() => scrollToSection('collection')}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer"
              >
                Curated Gallery
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenVisualizer();
                }}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer flex items-center justify-between"
              >
                <span>View on Your Wall</span>
                <span className="text-xs text-[#E8A08A]">Interactive AR</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCustomStudio();
                }}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer flex items-center justify-between"
              >
                <span>Commission Custom Art</span>
                <span className="text-xs text-[#C9A86A]">Bespoke Atelier</span>
              </button>
              <button
                onClick={() => scrollToSection('craft')}
                className="text-left py-1 hover:text-[#E8A08A] cursor-pointer"
              >
                Our Handcrafted Technique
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
