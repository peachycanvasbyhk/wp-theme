import React, { useEffect, useState } from 'react';
import { ArrowDown, Menu, X } from 'lucide-react';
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

const OFFICIAL_LOGO = '/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp';

/**
 * Exact Lumen Artspace 3-zone obsidian header:
 * Left: HOME · ABOUT · GALLERY
 * Center: 20 [Official Circular Logo] 26
 * Right: Minimal oval hairline BAG pill + small circular ↓ scroll button
 */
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-black/82 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[76px] grid grid-cols-3 items-center gap-4">
        {/* Zone 1: Left minimal navigation links (HOME · ABOUT · GALLERY) */}
        <div className="flex items-center gap-5 lg:gap-7">
          <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#F4EFE6]/75">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[#D6B86C] transition-colors cursor-pointer whitespace-nowrap"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="hover:text-[#D6B86C] transition-colors cursor-pointer whitespace-nowrap"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gallery-stage')}
              className="hover:text-[#D6B86C] transition-colors cursor-pointer whitespace-nowrap"
            >
              Gallery
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-[#F4EFE6] hover:text-[#D6B86C] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Zone 2: Centered "20 [OFFICIAL LOGO] 26" signature */}
        <div className="flex items-center justify-center">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 sm:gap-3.5 group"
            aria-label="Peachy Canvas by HK Home"
          >
            <span className="hidden sm:inline font-serif text-[11px] tracking-[0.2em] text-[#F4EFE6]/65">
              20
            </span>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white border border-[#D6B86C]/60 shadow-[0_0_20px_rgba(214,184,108,0.16)] group-hover:scale-105 transition-transform shrink-0">
              <img
                src={resolveAssetUrl(OFFICIAL_LOGO)}
                alt="Peachy Canvas by HK official logo"
                className="w-full h-full object-contain scale-105"
              />
            </div>
            <span className="hidden sm:inline font-serif text-[11px] tracking-[0.2em] text-[#F4EFE6]/65">
              26
            </span>
          </a>
        </div>

        {/* Zone 3: Right oval hairline BAG pill + small circular ↓ arrow */}
        <div className="flex items-center justify-end gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="lumen-gold-wipe px-4 sm:px-5 py-1.5 sm:py-2 rounded-full border border-[#F4EFE6]/38 hover:border-[#D6B86C] text-[10px] sm:text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#F4EFE6] hover:text-[#14100C] transition-colors cursor-pointer whitespace-nowrap tabular-nums"
            aria-label="Open shopping bag"
          >
            <span>{cartCount > 0 ? `Bag (${cartCount})` : 'Bag'}</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('contact-footer')}
            className="hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#F4EFE6]/30 hover:bg-[#D6B86C] hover:border-[#D6B86C] hover:text-[#14100C] text-[#F4EFE6] items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll to contact"
            title="Contact & Inquiries"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Obsidian Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/96 backdrop-blur-lg border-t border-white/12 px-6 py-8 space-y-6">
          <nav className="flex flex-col space-y-4 font-serif text-3xl font-light text-[#F4EFE6]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left hover:text-[#D6B86C] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="text-left hover:text-[#D6B86C] cursor-pointer"
            >
              About Journey
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gallery-stage')}
              className="text-left hover:text-[#D6B86C] cursor-pointer"
            >
              Gallery Room
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('collection')}
              className="text-left hover:text-[#D6B86C] cursor-pointer"
            >
              All Artworks
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVisualizer();
              }}
              className="text-left hover:text-[#D6B86C] cursor-pointer"
            >
              Wall Visualizer
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCustomStudio();
              }}
              className="text-left hover:text-[#D6B86C] cursor-pointer"
            >
              Custom Commission
            </button>
          </nav>

          <div className="pt-5 border-t border-white/12 flex items-center justify-between text-xs text-[#A89F92]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onCurrencyToggle('PKR')}
                className={`cursor-pointer ${
                  currency === 'PKR' ? 'text-[#D6B86C] font-medium underline underline-offset-4' : 'hover:text-[#F4EFE6]'
                }`}
              >
                PKR (₨)
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onCurrencyToggle('USD')}
                className={`cursor-pointer ${
                  currency === 'USD' ? 'text-[#D6B86C] font-medium underline underline-offset-4' : 'hover:text-[#F4EFE6]'
                }`}
              >
                USD ($)
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTracking();
              }}
              className="hover:text-[#F4EFE6] cursor-pointer"
            >
              Track Order
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
