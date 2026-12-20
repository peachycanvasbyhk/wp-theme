import React, { useState } from 'react';
import { Instagram, Facebook, ExternalLink, X, Heart, MessageCircle } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface InstaPost {
  id: string;
  image: string;
  caption: string;
  tag: string;
  likes: string;
  comments: string;
  url: string;
}

const INSTA_POSTS: InstaPost[] = [
  {
    id: 'ig-1',
    image: '/assets/atelier/film_step_plaster_sculpt.jpg',
    caption: 'Morning plaster relief session — sculpting marble-dust waves with a steel palette knife before sunlight shifts.',
    tag: 'Studio Process',
    likes: '1,248',
    comments: '64',
    url: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'ig-2',
    image: '/assets/clean/pc-usri-yusra-obsidian.jpg',
    caption: 'Inna Ma’al Usri Yusra — obsidian relief layered with genuine 24K Italian gold leaf, ready for crating.',
    tag: 'Calligraphy',
    likes: '2,104',
    comments: '92',
    url: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'ig-3',
    image: '/assets/atelier/film_step_gold_leaf.jpg',
    caption: 'Laying whisper-thin Italian gold leaf over raised calligraphy strokes in our studio atelier.',
    tag: 'Gilding',
    likes: '1,876',
    comments: '81',
    url: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'ig-4',
    image: '/assets/clean/pc-gilded-magnolia-gold-frame.jpg',
    caption: 'Hand-sculpted ivory magnolia petals framed in warm brushed brass for a sunlit Lahore living room.',
    tag: 'Botanical',
    likes: '1,532',
    comments: '53',
    url: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'ig-5',
    image: '/assets/atelier/film_step_calligraphy_ink.jpg',
    caption: 'Steady sable brushwork bringing deep obsidian ink over raw Belgian linen relief.',
    tag: 'Brushwork',
    likes: '984',
    comments: '41',
    url: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'ig-6',
    image: '/assets/clean/pc-golden-ocean-waves.jpg',
    caption: 'Golden Ocean Waves — layered mineral impasto textured to catch warm evening lamp glow.',
    tag: 'Impasto',
    likes: '1,690',
    comments: '77',
    url: 'https://www.instagram.com/peachycanvasbyhk/',
  },
];

export const SocialStudioReels: React.FC = () => {
  const [activePost, setActivePost] = useState<InstaPost | null>(null);

  return (
    <section id="instagram" className="py-16 lg:py-24 bg-[#FAF7F2] border-b border-[#D9B8A0]/55">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Curated Instagram Profile Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D9B8A0]/55">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full p-[2px] bg-gradient-to-tr from-[#C9A86A] via-[#E8A08A] to-[#2B1A12] shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden bg-white">
                <img
                  src={resolveAssetUrl('/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp')}
                  alt="Peachy Canvas by HK Instagram"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#A88252]">
                Instagram Feed · @peachycanvasbyhk
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1A12] leading-tight">
                Live From the Studio
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://www.instagram.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#2B1A12] text-white hover:bg-[#E8A08A] hover:text-[#1A0F0A] transition-colors text-xs font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Follow @peachycanvasbyhk</span>
            </a>

            <a
              href="https://www.facebook.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-white text-[#2B1A12] hover:text-[#E8A08A] border border-[#D9B8A0]/70 transition-colors"
              aria-label="Facebook @peachycanvasbyhk"
            >
              <Facebook className="w-4 h-4" />
            </a>

            <a
              href="https://www.pinterest.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2.5 bg-white text-[#2B1A12] hover:text-[#E8A08A] border border-[#D9B8A0]/70 transition-colors text-xs font-bold leading-none"
              aria-label="Pinterest @peachycanvasbyhk"
            >
              P
            </a>
          </div>
        </div>

        {/* 6-Tile Cohesive Instagram Visual Feed Grid (3×2 desktop / 2×3 mobile) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {INSTA_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              className="group relative aspect-square overflow-hidden bg-[#EAE2D7] border border-[#D9B8A0]/55 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A86A]"
            >
              <img
                src={resolveAssetUrl(post.image)}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Hover Engagement & Caption Scrim */}
              <div className="absolute inset-0 bg-[#170F0B]/72 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-5 text-white">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="uppercase tracking-[0.2em] text-[#C9A86A] font-medium">
                    {post.tag}
                  </span>
                  <Instagram className="w-4 h-4 text-white/80" />
                </div>

                <div className="space-y-3">
                  <p className="text-xs text-[#F5E6D8]/90 font-light line-clamp-3 leading-relaxed">
                    {post.caption}
                  </p>
                  <div className="flex items-center gap-4 text-[11px] font-medium tabular-nums text-white/90">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-[#E8A08A] fill-[#E8A08A]" />
                      {post.likes}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Clean Lightbox Modal for Inspecting Any Instagram Post */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-[#FAF7F2] border border-[#D9B8A0] max-w-3xl w-full grid grid-cols-1 sm:grid-cols-12 overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close post preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-[#2B1A12] text-white flex items-center justify-center cursor-pointer hover:bg-[#E8A08A] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="sm:col-span-7 aspect-square bg-[#1E140F]">
              <img
                src={resolveAssetUrl(activePost.image)}
                alt={activePost.caption}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="sm:col-span-5 p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#A88252]">
                  @peachycanvasbyhk · {activePost.tag}
                </div>
                <p className="text-sm text-[#2B1A12] leading-relaxed font-light">
                  {activePost.caption}
                </p>
                <div className="flex items-center gap-4 text-xs text-[#3D2B22]/80 tabular-nums pt-2 border-t border-[#D9B8A0]/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-[#E8A08A] fill-[#E8A08A]" />
                    {activePost.likes}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5 text-[#A88252]" />
                    {activePost.comments}
                  </span>
                </div>
              </div>

              <a
                href={activePost.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#2B1A12] hover:bg-[#E8A08A] hover:text-[#1A0F0A] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>Open on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
