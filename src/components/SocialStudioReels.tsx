import React, { useState } from 'react';
import { Instagram, ExternalLink, X, Heart, MessageCircle } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface InstaPost {
  id: string;
  image: string;
  caption: string;
  tag: string;
  likes: string;
  comments: string;
  url: string;
  isArtwork?: boolean;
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
    isArtwork: true,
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
    isArtwork: true,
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
    isArtwork: true,
  },
];

export const SocialStudioReels: React.FC = () => {
  const [activePost, setActivePost] = useState<InstaPost | null>(null);

  return (
    <section
      id="instagram"
      className="py-24 lg:py-32 bg-black text-[#F4EFE6] border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/12">
          <div className="space-y-2">
            <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#D6B86C]">
              Studio Journal · @peachycanvasbyhk
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F4EFE6] leading-tight">
              From the <span className="italic text-[#D6B86C]">Atelier</span>
            </h2>
          </div>

          <a
            href="https://www.instagram.com/peachycanvasbyhk/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#F4EFE6]/82 hover:text-[#D6B86C] border-b border-white/25 hover:border-[#D6B86C] pb-1 inline-flex items-center gap-2 transition-colors self-start md:self-auto"
          >
            <Instagram className="w-3.5 h-3.5 text-[#D6B86C]" />
            <span>Follow @peachycanvasbyhk</span>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {INSTA_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              className={`group relative aspect-square overflow-hidden border border-white/10 hover:border-[#D6B86C]/65 cursor-pointer text-left focus-visible:outline-none transition-colors ${
                post.isArtwork ? 'bg-[#0A0908] p-4 sm:p-6 flex items-center justify-center' : 'bg-[#0A0908]'
              }`}
            >
              <img
                src={resolveAssetUrl(post.image)}
                alt={post.caption}
                loading="lazy"
                className={`transition-transform duration-700 group-hover:scale-105 ${
                  post.isArtwork
                    ? 'max-w-full max-h-full w-auto h-auto object-contain'
                    : 'w-full h-full object-cover object-center opacity-90'
                }`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/78 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-[#F4EFE6]">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#D6B86C]">
                  <span>{post.tag}</span>
                  <Instagram className="w-3.5 h-3.5 text-white/80" />
                </div>
                <div className="space-y-3">
                  <p className="text-xs text-[#EAE4D9] font-light line-clamp-3 leading-relaxed">
                    {post.caption}
                  </p>
                  <div className="flex items-center gap-4 text-[11px] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-[#D6B86C]" />
                      {post.likes}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5 text-[#A89F92]" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-black/84 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-[#0A0908] border border-white/15 max-w-3xl w-full grid grid-cols-1 sm:grid-cols-12 overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close post preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/90 border border-white/20 text-[#F4EFE6] flex items-center justify-center cursor-pointer hover:border-[#D6B86C] hover:text-[#D6B86C]"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              className={`sm:col-span-7 aspect-square bg-black flex items-center justify-center ${
                activePost.isArtwork ? 'p-6' : ''
              }`}
            >
              <img
                src={resolveAssetUrl(activePost.image)}
                alt={activePost.caption}
                className={
                  activePost.isArtwork
                    ? 'max-w-full max-h-full w-auto h-auto object-contain'
                    : 'w-full h-full object-cover'
                }
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="sm:col-span-5 p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#D6B86C]">
                  @peachycanvasbyhk · {activePost.tag}
                </div>
                <p className="text-sm text-[#EAE4D9] font-light leading-relaxed">
                  {activePost.caption}
                </p>
                <div className="flex items-center gap-4 text-xs text-[#A89F92] tabular-nums pt-3 border-t border-white/12">
                  <span className="inline-flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-[#D6B86C]" />
                    {activePost.likes}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MessageCircle className="w-3.5 h-3.5 text-[#A89F92]" />
                    {activePost.comments}
                  </span>
                </div>
              </div>

              <a
                href={activePost.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#D6B86C] text-[#14100C] hover:bg-[#E4C982] text-[10.5px] uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 transition-colors"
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
