import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface LumenJourneySectionProps {
  totalWorks: number;
  onExploreGallery: () => void;
  onOpenCustomStudio: () => void;
}

export const LumenJourneySection: React.FC<LumenJourneySectionProps> = ({
  totalWorks,
  onExploreGallery,
  onOpenCustomStudio,
}) => {
  return (
    <section
      id="our-journey"
      className="py-20 lg:py-28 bg-[#F4EFE8] text-[#1D1612] border-b border-[#D8CBB8]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16 lg:space-y-20">
        {/* Asymmetric Museum Story Grid (Inspired by Lumen Artspace "Our Journey") */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Quiet Title & Provenance Meta */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <p className="text-[11px] uppercase tracking-[0.3em] font-medium text-[#9B7A4A]">
              Chapter I · Our Journey
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light leading-[1.05] text-[#1D1612]">
              A bridge between
              <span className="block italic font-light text-[#6E533B]">heritage &amp; light.</span>
            </h2>
            <p className="pt-2 text-xs text-[#6E5B4B] font-light tracking-wide">
              Peachy Canvas by HK · {totalWorks} Original Editions · Custom Framing Atelier
            </p>
          </motion.div>

          {/* Right Column: Drop-Cap Narrative + Hairline Accession Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="font-serif text-xl sm:text-2xl text-[#2B1F18] font-light leading-[1.58] max-w-2xl first-letter:text-5xl first-letter:font-serif first-letter:font-normal first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#9B7A4A]">
              Born from a quiet reverence for sacred calligraphy and tactile plasterwork, every
              Peachy Canvas original is shaped slowly by hand. Using raw Belgian linen, sculpted
              marble-dust relief, and delicate 24K Italian gold leaf, our studio crafts heirloom
              paintings meant to calm modern rooms for decades.
            </p>

            {/* Lumen-Style Minimal Hairline Material Ledger */}
            <dl className="divide-y divide-[#D4C6B2] border-y border-[#D4C6B2] text-xs sm:text-[13px]">
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                <dt className="sm:col-span-4 uppercase tracking-[0.2em] text-[11px] font-medium text-[#8C7056]">
                  Medium &amp; Craft
                </dt>
                <dd className="sm:col-span-8 text-[#2B1F18] font-light">
                  Hand-troweled gypsum plaster, satin archival pigments, genuine 24K Italian gold leaf
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                <dt className="sm:col-span-4 uppercase tracking-[0.2em] text-[11px] font-medium text-[#8C7056]">
                  Foundation
                </dt>
                <dd className="sm:col-span-8 text-[#2B1F18] font-light">
                  380 GSM museum-grade Belgian linen stretched over seasoned hardwood frames
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                <dt className="sm:col-span-4 uppercase tracking-[0.2em] text-[11px] font-medium text-[#8C7056]">
                  Provenance &amp; Transit
                </dt>
                <dd className="sm:col-span-8 text-[#2B1F18] font-light">
                  Signed Certificate of Authenticity by HK · Insured reinforced wooden-crate delivery
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <button
                type="button"
                onClick={onExploreGallery}
                className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1D1612] hover:text-[#9B7A4A] inline-flex items-center gap-2 border-b border-[#1D1612] hover:border-[#9B7A4A] pb-1 transition-colors cursor-pointer"
              >
                <span>Browse the Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="text-xs uppercase tracking-[0.2em] font-medium text-[#6E5B4B] hover:text-[#1D1612] transition-colors cursor-pointer"
              >
                Commission a Custom Size
              </button>
            </div>
          </motion.div>
        </div>

        {/* Wide Architectural Exhibition Figure */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden border border-[#D4C6B2] bg-[#1D1612]">
            <img
              src={resolveAssetUrl('/assets/atelier/hero_luxury_salon_gold.jpg')}
              alt="Sunlit architectural gallery salon prepared for fine plaster art"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-serif italic text-[#6E5B4B]">
            <span>Fig. 01 — Architectural study showing how golden daylight reveals hand-troweled wall texture.</span>
            <span className="not-italic font-sans uppercase tracking-[0.2em] text-[10px] text-[#9B7A4A]">
              Studio Archive · 2026
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
};
