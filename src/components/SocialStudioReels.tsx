import React from 'react';
import { Instagram, Facebook, ExternalLink } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface AtelierNote {
  id: string;
  chapter: string;
  title: string;
  caption: string;
  coverImage: string;
  link: string;
}

const ATELIER_NOTES: AtelierNote[] = [
  {
    id: 'note-1',
    chapter: '01 · Gilding',
    title: '24K Italian Gold Leaf',
    caption: 'Hand-burnished gold leaf flakes applied onto sculpted Thuluth strokes.',
    coverImage: '/assets/clean/pc-usri-yusra-obsidian.jpg',
    link: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'note-2',
    chapter: '02 · Impasto',
    title: 'Palette Knife Relief',
    caption: 'Heavy gypsum and quartz paste sculpted to catch natural daylight.',
    coverImage: '/assets/aistudio/1000100477_6d263964.jpg',
    link: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'note-3',
    chapter: '03 · Easel',
    title: 'Studio Process',
    caption: 'Layering neutral terracotta and olive pigments on 380 GSM Belgian linen.',
    coverImage: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_1.32.15_AM_3fdcfc74.jpeg',
    link: 'https://www.instagram.com/peachycanvasbyhk/',
  },
  {
    id: 'note-4',
    chapter: '04 · Dispatch',
    title: 'Wooden-Crate Delivery',
    caption: 'Custom timber crating for safe domestic and international transit.',
    coverImage: '/assets/aistudio/1000098773_3817ec4f.jpg',
    link: 'https://www.instagram.com/peachycanvasbyhk/',
  },
];

export const SocialStudioReels: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-[#F5E6D8]/35 border-b border-[#D9B8A0]/50">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#D9B8A0]/50">
          <div className="space-y-1.5">
            <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#C9A86A]">
              Studio Journal · @peachycanvasbyhk
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1A12]">
              Inside the HK Atelier
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://www.instagram.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#2B1A12] text-white hover:bg-[#E8A08A] transition-colors rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>@peachycanvasbyhk</span>
            </a>

            <a
              href="https://www.facebook.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white text-[#2B1A12] hover:text-[#E8A08A] rounded-xl border border-[#D9B8A0]/70 transition-colors"
              aria-label="Facebook @peachycanvasbyhk"
            >
              <Facebook className="w-4 h-4" />
            </a>

            <a
              href="https://www.pinterest.com/peachycanvasbyhk/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 bg-white text-[#2B1A12] hover:text-[#E8A08A] rounded-xl border border-[#D9B8A0]/70 transition-colors text-xs font-bold"
              aria-label="Pinterest @peachycanvasbyhk"
            >
              P
            </a>
          </div>
        </div>

        {/* 4 Editorial Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {ATELIER_NOTES.map((note) => (
            <a
              key={note.id}
              href={note.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-[#2B1A12] rounded-2xl overflow-hidden border border-[#D9B8A0]/60 aspect-[3/4] flex flex-col justify-end shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={resolveAssetUrl(note.coverImage)}
                alt={note.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E120C]/90 via-[#1E120C]/30 to-transparent" />

              <div className="relative z-10 p-5 text-white space-y-1.5">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#C9A86A] font-semibold">
                  {note.chapter}
                </div>
                <h3 className="font-serif text-xl font-normal text-white leading-snug">
                  {note.title}
                </h3>
                <p className="text-xs text-stone-200/85 font-light line-clamp-2 leading-relaxed">
                  {note.caption}
                </p>
                <div className="pt-2 flex items-center gap-1 text-[11px] font-medium text-[#E8A08A] group-hover:underline">
                  <span>View in Studio Feed</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
