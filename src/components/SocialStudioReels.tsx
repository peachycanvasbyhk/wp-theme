import React, { useState } from 'react';
import { Instagram, Facebook, Play, Pause, Heart, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface ReelCard {
  id: string;
  title: string;
  caption: string;
  coverImage: string;
  views: string;
  likes: string;
  duration: string;
  link: string;
}

const REELS: ReelCard[] = [
  {
    id: 'reel-1',
    title: 'Gilding 24K Italian Gold Leaf',
    caption: 'Delicate hand-application of genuine 24-karat gold leaf flakes onto the sculpted Thuluth calligraphy script. The shimmer under studio spotlights is unmatched ✨ #IslamicCalligraphy #PeachyCanvas',
    coverImage: '/src/assets/images/art_calligraphy_gold_leaf_1793871165429.jpg',
    views: '48.2K',
    likes: '4,890',
    duration: '0:34',
    link: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'reel-2',
    title: 'Palette Knife 3D Wave Sculpting',
    caption: 'The tactile ASMR sound of thick impasto plaster carving organic coastal dunes. Every groove catches daylight differently 🎨 #TexturedArt #PeachyCanvasByHK',
    coverImage: '/src/assets/images/artisan_wip_painting_1793887380577.jpg',
    views: '62.4K',
    likes: '6,210',
    duration: '0:42',
    link: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'reel-3',
    title: 'Bespoke Oil Portrait Timelapse',
    caption: 'Bringing a cherished wedding memory to life on Belgian linen canvas. 14 layers of fine Dutch oil glaze and impressionistic brushwork ❤️ #CustomPortrait #ArtisanAtelier',
    coverImage: '/src/assets/images/art_bespoke_oil_portrait_1793871166153.jpg',
    views: '39.8K',
    likes: '3,740',
    duration: '0:58',
    link: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'reel-4',
    title: 'Safe Crate Packaging & Delivery',
    caption: 'From our Karachi atelier to a penthouse in Islamabad! Custom wooden crating, bubble encasement, and transit insurance for 100% damage-free delivery 📦',
    coverImage: '/src/assets/images/room_penthouse_living_1793873067334.jpg',
    views: '28.1K',
    likes: '2,450',
    duration: '0:29',
    link: 'https://www.instagram.com/peachycanvasbyhk/',
  },
];

export const SocialStudioReels: React.FC = () => {
  const [activePlayingId, setActivePlayingId] = useState<string | null>(null);

  const togglePlay = (id: string) => {
    setActivePlayingId(activePlayingId === id ? null : id);
  };

  return (
    <section className="py-20 lg:py-24 bg-[#F5E6D8]/40 border-b border-[#D9B8A0]/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[#E8A08A]">
              <Instagram className="w-4 h-4 text-[#E8A08A]" />
              <span>Studio In Motion · @peachycanvasbyhk</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1A12]">
              Behind the Easel: Atelier Reels & Craft
            </h2>
            <p className="text-xs sm:text-sm text-[#3D2B22]/80 font-light max-w-xl">
              Watch authentic studio process clips of palette knife impasto sculpting, 24K gold leaf gilding, and client room installations directly from our social atelier.
            </p>
          </div>

          {/* Social Links Badge Group */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#2B1A12] text-white hover:bg-[#E8A08A] transition-colors rounded-xl text-xs font-semibold flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow on Instagram</span>
            </a>

            <a
              href="https://www.facebook.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white text-[#2B1A12] hover:text-[#E8A08A] rounded-xl border border-[#D9B8A0] transition-colors"
              title="Facebook @peachycanvasbyhk"
            >
              <Facebook className="w-4 h-4" />
            </a>

            <a
              href="https://www.pinterest.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white text-[#2B1A12] hover:text-[#E8A08A] rounded-xl border border-[#D9B8A0] transition-colors"
              title="Pinterest @peachycanvasbyhk"
            >
              <span className="font-bold text-xs">P</span>
            </a>
          </div>
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REELS.map((reel) => {
            const isPlaying = activePlayingId === reel.id;

            return (
              <div
                key={reel.id}
                className="group relative bg-[#2B1A12] rounded-2xl overflow-hidden shadow-lg border border-[#C9A86A]/40 flex flex-col aspect-9/16 max-h-[480px]"
              >
                {/* Background Image / Motion simulation */}
                <img
                  src={resolveAssetUrl(reel.coverImage)}
                  alt={reel.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    isPlaying ? 'scale-110 filter brightness-105' : 'group-hover:scale-105 filter brightness-95'
                  }`}
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1A12] via-black/30 to-black/40 pointer-events-none" />

                {/* Top Strip: View Count & Reel Badge */}
                <div className="absolute top-4 inset-x-4 flex items-center justify-between text-white text-xs z-10">
                  <div className="bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1.5 border border-white/10">
                    <Instagram className="w-3.5 h-3.5 text-[#E8A08A]" />
                    <span>{reel.views} views</span>
                  </div>

                  <span className="bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] text-white/80 tabular-nums">
                    {reel.duration}
                  </span>
                </div>

                {/* Center Interactive Play Button */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <button
                    onClick={() => togglePlay(reel.id)}
                    className="w-13 h-13 rounded-full bg-[#E8A08A]/90 hover:bg-[#E8A08A] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 cursor-pointer border-2 border-white/60"
                    title={isPlaying ? 'Pause preview' : 'Play video preview'}
                    aria-label={`Play ${reel.title}`}
                  >
                    {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
                  </button>
                </div>

                {/* Bottom Content & Instagram Link */}
                <div className="absolute bottom-0 inset-x-0 p-4 text-white z-10 space-y-2">
                  <h4 className="font-serif text-base font-medium text-white leading-tight">
                    {reel.title}
                  </h4>
                  
                  <p className="text-[11px] text-stone-300 line-clamp-2 leading-relaxed">
                    {reel.caption}
                  </p>

                  <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[11px] text-[#E8A08A]">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 fill-[#E8A08A]" />
                        <span className="tabular-nums">{reel.likes}</span>
                      </span>
                    </div>

                    <a
                      href={reel.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline text-white font-medium cursor-pointer"
                    >
                      <span>View on IG</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Simulated playing audio visualizer */}
                {isPlaying && (
                  <div className="absolute top-14 left-4 z-10 flex items-end gap-1 h-3">
                    <span className="w-1 bg-[#E8A08A] h-full animate-pulse rounded-full" />
                    <span className="w-1 bg-white h-2/3 animate-bounce rounded-full" />
                    <span className="w-1 bg-[#E8A08A] h-4/5 animate-pulse rounded-full" />
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
