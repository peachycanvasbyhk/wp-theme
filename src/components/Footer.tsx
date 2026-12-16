import React from 'react';
import { Mail, MessageCircle, Instagram, Facebook, Shield, Heart } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface FooterProps {
  onOpenVisualizer: () => void;
  onOpenCustomStudio: () => void;
  onOpenTracking: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenVisualizer,
  onOpenCustomStudio,
  onOpenTracking,
}) => {
  return (
    <footer className="bg-[#2B1A12] text-[#F5E6D8] pt-16 pb-12 border-t-2 border-[#C9A86A]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info with Official Logo */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-[#C9A86A] bg-white shrink-0 shadow-md">
                <img
                  src={resolveAssetUrl('/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp')}
                  alt="Peachy Canvas by HK Official Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-script text-3xl sm:text-4xl text-white tracking-normal leading-none pt-1">
                  Peachy Canvas
                </span>
                <span className="font-by-hk text-[11px] text-[#C9A86A] tracking-[4px] mt-0.5">
                  BY HK
                </span>
              </div>
            </div>

            <p className="text-xs text-[#F5E6D8]/80 font-light leading-relaxed max-w-sm">
              Creating transcendent, museum-grade physical canvas art. Specializing in tactile 3D impasto plaster relief, modern Islamic calligraphy with 24K gold leaf gilding, and bespoke commissioned portraits for discerning collectors.
            </p>

            {/* Social Media Links from User Brief */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/peachycanvasbyhk/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E8A08A] flex items-center justify-center text-white transition-all shadow-xs"
                aria-label="Instagram @peachycanvasbyhk"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://www.facebook.com/peachycanvasbyhk/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E8A08A] flex items-center justify-center text-white transition-all shadow-xs"
                aria-label="Facebook @peachycanvasbyhk"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href="https://www.pinterest.com/peachycanvasbyhk/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E8A08A] flex items-center justify-center text-white transition-all shadow-xs"
                aria-label="Pinterest @peachycanvasbyhk"
              >
                <span className="font-bold text-xs">P</span>
              </a>

              <a
                href="mailto:peachycanvasbyhk@gmail.com"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E8A08A] flex items-center justify-center text-white transition-all shadow-xs"
                aria-label="Email peachycanvasbyhk@gmail.com"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/923000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366]/20 hover:bg-[#25D366] flex items-center justify-center text-[#25D366] hover:text-white transition-all shadow-xs"
                aria-label="WhatsApp Studio Consultation"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Studio Collections (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-semibold tracking-wider uppercase text-[#C9A86A]">
              Atelier Collections
            </div>
            <ul className="space-y-2 text-xs text-[#F5E6D8]/80">
              <li>
                <a href="#collection" className="hover:text-[#E8A08A] transition-colors">
                  Contemporary Islamic Calligraphy
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#E8A08A] transition-colors">
                  3D Botanical Magnolia &amp; Leaf Reliefs
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#E8A08A] transition-colors">
                  Sculpted Impasto &amp; Coastal Waves
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#E8A08A] transition-colors">
                  Bespoke Heirloom Oil Portraits
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#E8A08A] transition-colors">
                  Minimalist Architectural Plasters
                </a>
              </li>
            </ul>
          </div>

          {/* Interactive Tools & Care (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-semibold tracking-wider uppercase text-[#C9A86A]">
              Collector Services
            </div>
            <ul className="space-y-2 text-xs text-[#F5E6D8]/80">
              <li>
                <button
                  onClick={onOpenVisualizer}
                  className="hover:text-[#E8A08A] transition-colors cursor-pointer text-left"
                >
                  Interactive Room Visualizer (Upload Your Wall)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCustomStudio}
                  className="hover:text-[#E8A08A] transition-colors cursor-pointer text-left"
                >
                  Custom Commission Atelier (Quote & Design)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenTracking}
                  className="hover:text-[#E8A08A] transition-colors cursor-pointer text-left"
                >
                  Track Existing Order Status
                </button>
              </li>
              <li>
                <a href="mailto:peachycanvasbyhk@gmail.com" className="hover:text-[#E8A08A] transition-colors">
                  Corporate & Interior Designer Partnerships
                </a>
              </li>
            </ul>

            <div className="pt-3 text-[11px] text-[#F5E6D8]/60 space-y-1">
              <div>Email: <span className="text-white">peachycanvasbyhk@gmail.com</span></div>
              <div>Instagram: <span className="text-white">@peachycanvasbyhk</span></div>
              <div>Facebook & Pinterest: <span className="text-white">@peachycanvasbyhk</span></div>
              <div>Studio Atelier: Karachi, Pakistan (Worldwide Air Cargo Delivery)</div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#C9A86A]/20 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F5E6D8]/60 gap-4">
          <div>
            © {new Date().getFullYear()} Peachy Canvas by HK. All rights reserved. Handcrafted original art.
          </div>

          <div className="flex items-center gap-4">
            <span>Archival Cotton Linen</span>
            <span>·</span>
            <span>24K Genuine Italian Gold Leaf</span>
            <span>·</span>
            <span>Insured Wooden Crated Shipping</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
