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
 * Exact Lumen Artspace 3-zone header adapted to crisp white Light Mode:
 * Left: HOME · ABOUT · GALLERY
 * Center: 20 [Official Circular Logo] 26
 * Right: Minimal oval BAG pill + small circular scroll/contact arrow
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
    const onScroll = () => setScrolled(window.scrollY > 36);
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
          ? 'bg-white/94 backdrop-blur-md border-b border-[#E7E0D7] shadow-[0_6px_24px_-18px_rgba(28,23,20,0.2)]'
          : 'bg-white/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[78px] grid grid-cols-3 items-center gap-4">
        {/* Zone 1: Left minimal navigation links (exact Lumen: HOME · ABOUT · GALLERY) */}
        <div className="flex items-center gap-5 lg:gap-7">
          <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-[11px] font-medium tracking-[0.14em] uppercase text-[#5E544B]">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-[#1C1714] transition-colors cursor-pointer whitespace-nowrap"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="hover:text-[#1C1714] transition-colors cursor-pointer whitespace-nowrap"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gallery-stage')}
              className="hover:text-[#1C1714] transition-colors cursor-pointer whitespace-nowrap"
            >
              Gallery
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-[#1C1714] hover:text-[#9E7F47] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Zone 2: Exact Lumen centered "20 [MONOGRAM/LOGO] 26" signature */}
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
            <span className="hidden sm:inline font-serif text-[12px] tracking-[0.18em] text-[#6E6359]">
              20
            </span>
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-white border border-[#9E7F47]/45 shadow-[0_2px_12px_rgba(28,23,20,0.08)] group-hover:scale-105 transition-transform shrink-0">
              <img
                src={resolveAssetUrl(OFFICIAL_LOGO)}
                alt="Peachy Canvas by HK official logo"
                className="w-full h-full object-contain scale-105"
              />
            </div>
            <span className="hidden sm:inline font-serif text-[12px] tracking-[0.18em] text-[#6E6359]">
              26
            </span>
          </a>
        </div>

        {/* Zone 3: Right oval BAG pill + circular scroll arrow (exact Lumen CONTACT + ↓ rhythm) */}
        <div className="flex items-center justify-end gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="px-4 sm:px-5 py-2 rounded-full border border-[#1C1714]/30 hover:border-[#9E7F47] hover:bg-[#1C1714] hover:text-white text-[10.5px] sm:text-[11px] font-medium tracking-[0.16em] uppercase text-[#1C1714] transition-colors cursor-pointer whitespace-nowrap tabular-nums"
            aria-label="Open shopping bag"
          >
            {cartCount > 0 ? `Bag (${cartCount})` : 'Bag'}
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('contact-footer')}
            className="hidden sm:flex w-9 h-9 rounded-full border border-[#1C1714]/25 hover:border-[#9E7F47] hover:text-[#9E7F47] text-[#1C1714] items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll to contact"
            title="Contact & Inquiries"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Minimal Light-Mode Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#E7E0D7] px-6 py-8 space-y-6 shadow-[0_24px_48px_-24px_rgba(28,23,20,0.2)]">
          <nav className="flex flex-col space-y-4 font-serif text-3xl font-light text-[#1C1714]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left hover:text-[#9E7F47] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="text-left hover:text-[#9E7F47] cursor-pointer"
            >
              About Journey
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gallery-stage')}
              className="text-left hover:text-[#9E7F47] cursor-pointer"
            >
              Gallery Room
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('collection')}
              className="text-left hover:text-[#9E7F47] cursor-pointer"
            >
              All Artworks
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVisualizer();
              }}
              className="text-left hover:text-[#9E7F47] cursor-pointer"
            >
              Wall Visualizer
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCustomStudio();
              }}
              className="text-left hover:text-[#9E7F47] cursor-pointer"
            >
              Custom Commission
            </button>
          </nav>

          <div className="pt-5 border-t border-[#E7E0D7] flex items-center justify-between text-xs text-[#6E6359]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onCurrencyToggle('PKR')}
                className={`cursor-pointer ${
                  currency === 'PKR' ? 'text-[#9E7F47] font-medium underline underline-offset-4' : 'hover:text-[#1C1714]'
                }`}
              >
                PKR (₨)
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onCurrencyToggle('USD')}
                className={`cursor-pointer ${
                  currency === 'USD' ? 'text-[#9E7F47] font-medium underline underline-offset-4' : 'hover:text-[#1C1714]'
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
              className="hover:text-[#1C1714] cursor-pointer"
            >
              Track Order
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
