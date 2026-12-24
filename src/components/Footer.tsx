import React from 'react';
import { resolveAssetUrl } from '../utils/assets';

interface FooterProps {
  onOpenVisualizer: () => void;
  onOpenCustomStudio: () => void;
  onOpenTracking: () => void;
}

const OFFICIAL_LOGO = '/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp';

/**
 * Exact Lumen Artspace video Footer in crisp white Light Mode:
 * - Full-width oval hairline "Get in Touch" button
 * - Left vertical links stack + official circular logo
 * - Right monumental stacked 2-line serif wordmark: PEACHY / CANVAS
 * - Clean hairline copyright bar
 */
export const Footer: React.FC<FooterProps> = ({
  onOpenVisualizer,
  onOpenCustomStudio,
  onOpenTracking,
}) => {
  return (
    <footer
      id="contact-footer"
      className="bg-white text-[#1C1714] pt-16 sm:pt-24 pb-10 border-t border-[#E7E0D7]"
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* Full-Width Oval "Get in Touch" Pill Button (Exact video signature!) */}
        <button
          type="button"
          onClick={onOpenCustomStudio}
          className="w-full py-10 sm:py-14 rounded-full border border-[#1C1714]/25 hover:border-[#9E7F47] hover:bg-[#FAF8F4] text-[#1C1714] transition-all cursor-pointer group"
        >
          <span className="font-serif text-[clamp(2rem,5vw,4rem)] font-light tracking-[-0.02em] group-hover:text-[#9E7F47] transition-colors">
            Get in Touch
          </span>
        </button>

        {/* Split Row: Left Minimal Vertical Links + Logo | Right Giant Stacked Wordmark */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end pb-8">
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white border border-[#9E7F47]/40 shrink-0 shadow-[0_2px_10px_rgba(28,23,20,0.06)]">
                <img
                  src={resolveAssetUrl(OFFICIAL_LOGO)}
                  alt="Peachy Canvas by HK logo"
                  className="w-full h-full object-contain scale-105"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-script text-[26px] text-[#1C1714]">Peachy Canvas</span>
                <span className="font-by-hk text-[8.5px] text-[#9E7F47] tracking-[0.28em]">
                  BY HK
                </span>
              </div>
            </div>

            <nav className="flex flex-col items-start space-y-2.5 text-sm font-serif text-[#2B231E]">
              <a href="#" className="hover:text-[#9E7F47] transition-colors">
                Home
              </a>
              <a href="#about" className="hover:text-[#9E7F47] transition-colors">
                About
              </a>
              <a href="#gallery-stage" className="hover:text-[#9E7F47] transition-colors">
                Gallery Room
              </a>
              <a href="#collection" className="hover:text-[#9E7F47] transition-colors">
                All Artworks
              </a>
              <button
                type="button"
                onClick={onOpenVisualizer}
                className="hover:text-[#9E7F47] transition-colors cursor-pointer"
              >
                Wall Visualizer
              </button>
              <button
                type="button"
                onClick={onOpenTracking}
                className="hover:text-[#9E7F47] transition-colors cursor-pointer"
              >
                Track Order
              </button>
              <a
                href="mailto:peachycanvasbyhk@gmail.com"
                className="pt-2 text-xs font-sans text-[#6E6359] hover:text-[#9E7F47] transition-colors"
              >
                peachycanvasbyhk@gmail.com
              </a>
            </nav>
          </div>

          <div className="lg:col-span-8 lg:text-right select-none overflow-hidden">
            <div className="font-serif text-[clamp(3.6rem,11.5vw,10.5rem)] font-light uppercase leading-[0.84] tracking-[-0.03em] text-[#1C1714]">
              <span className="block">Peachy</span>
              <span className="block text-[#9E7F47]">Canvas</span>
            </div>
          </div>
        </div>

        {/* Hairline Copyright Strip */}
        <div className="pt-6 border-t border-[#E7E0D7] flex flex-col sm:flex-row items-center justify-between gap-3 text-[10.5px] uppercase tracking-[0.16em] text-[#6E6359]">
          <div>© {new Date().getFullYear()} Peachy Canvas by HK — All rights reserved</div>
          <div className="text-[#1C1714] font-medium">The Essence of Heritage in Art</div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#9E7F47] transition-colors"
            >
              Instagram
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#9E7F47] transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
