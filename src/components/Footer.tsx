import React from 'react';
import { resolveAssetUrl } from '../utils/assets';

interface FooterProps {
  onOpenVisualizer: () => void;
  onOpenCustomStudio: () => void;
  onOpenTracking: () => void;
}

const OFFICIAL_LOGO = '/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp';

/**
 * Exact Lumen Artspace Footer (Frame 12 of reference video):
 * - Full-width oval hairline "Get in Touch" button with signature left-to-right warm antique gold (#D6B86C) sweep fill on hover!
 * - Left vertical links stack + official circular logo
 * - Right monumental stacked 2-line white serif wordmark: PEACHY / CANVAS
 * - Hairline bottom bar
 */
export const Footer: React.FC<FooterProps> = ({
  onOpenVisualizer,
  onOpenCustomStudio,
  onOpenTracking,
}) => {
  return (
    <footer
      id="contact-footer"
      className="bg-black text-[#F4EFE6] pt-16 sm:pt-24 pb-10"
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Signature Full-Width Oval "Get in Touch" Pill with Left-to-Right Gold Sweep Fill */}
        <button
          type="button"
          onClick={onOpenCustomStudio}
          className="lumen-gold-wipe w-full py-10 sm:py-16 rounded-full border border-[#F4EFE6]/32 hover:border-[#D6B86C] text-[#F4EFE6] hover:text-[#14100C] transition-colors duration-500 cursor-pointer"
        >
          <span className="font-serif text-[clamp(2rem,5vw,4.2rem)] font-light tracking-[-0.02em]">
            Get in Touch
          </span>
        </button>

        {/* Split Row: Left Minimal Vertical Links + Logo | Right Giant Stacked White Serif Wordmark */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-8">
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white border border-[#D6B86C]/55 shrink-0">
                <img
                  src={resolveAssetUrl(OFFICIAL_LOGO)}
                  alt="Peachy Canvas by HK logo"
                  className="w-full h-full object-contain scale-105"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-script text-[26px] text-[#F4EFE6]">Peachy Canvas</span>
                <span className="font-by-hk text-[8.5px] text-[#D6B86C] tracking-[0.28em]">
                  BY HK
                </span>
              </div>
            </div>

            <nav className="flex flex-col items-start space-y-2.5 text-sm font-serif text-[#EAE4D9]/85">
              <a href="#" className="hover:text-[#D6B86C] transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-[#D6B86C] transition-colors">
                About
              </a>
              <a href="#gallery-stage" className="hover:text-[#D6B86C] transition-colors">
                Gallery Room
              </a>
              <a href="#collection" className="hover:text-[#D6B86C] transition-colors">
                All Artworks
              </a>
              <button
                type="button"
                onClick={onOpenVisualizer}
                className="hover:text-[#D6B86C] transition-colors cursor-pointer"
              >
                Wall Visualizer
              </button>
              <button
                type="button"
                onClick={onOpenTracking}
                className="hover:text-[#D6B86C] transition-colors cursor-pointer"
              >
                Track Order
              </button>
              <a
                href="mailto:peachycanvasbyhk@gmail.com"
                className="pt-2 text-xs font-sans text-[#A89F92] hover:text-[#D6B86C] transition-colors"
              >
                peachycanvasbyhk@gmail.com
              </a>
            </nav>
          </div>

          <div className="lg:col-span-8 lg:text-right select-none overflow-hidden">
            <div className="font-serif text-[clamp(3.6rem,11.5vw,10.5rem)] font-light uppercase leading-[0.84] tracking-[-0.03em] text-[#F4EFE6]">
              <span className="block">Peachy</span>
              <span className="block">Canvas</span>
            </div>
          </div>
        </div>

        {/* Hairline Copyright Strip */}
        <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10.5px] uppercase tracking-[0.18em] text-[#A89F92]">
          <div>© {new Date().getFullYear()} Peachy Canvas by HK — All rights reserved</div>
          <div className="text-[#F4EFE6]/85">The Essence of Heritage in Art</div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D6B86C] transition-colors"
            >
              Instagram
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D6B86C] transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
