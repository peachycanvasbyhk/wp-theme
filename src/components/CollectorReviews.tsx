import React from 'react';
import { TESTIMONIALS } from '../data/products';

export const CollectorReviews: React.FC = () => {
  return (
    <section
      id="reviews"
      className="py-24 lg:py-32 bg-[#FAF8F4] text-[#1C1714] border-b border-[#E7E0D7]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E7E0D7] pb-8">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9E7F47] font-medium">
              Collector Reflections
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#1C1714]">
              Voices from <span className="italic text-[#9E7F47]">Residences</span>
            </h2>
          </div>
          <p className="text-xs text-[#6E6359] max-w-xs">
            Notes from collectors living with Peachy Canvas original works worldwide.
          </p>
        </div>

        {/* Hairline-separated editorial pull-quotes */}
        <div className="divide-y divide-[#E7E0D7]">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline"
            >
              <div className="lg:col-span-3 space-y-1">
                <div className="text-xs font-medium tracking-[0.14em] uppercase text-[#9E7F47]">
                  {t.author}
                </div>
                <div className="text-xs text-[#6E6359]">{t.location}</div>
              </div>

              <blockquote className="lg:col-span-7 font-serif text-2xl sm:text-[28px] font-light italic leading-[1.4] text-[#1C1714]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="lg:col-span-2 lg:text-right text-[11px] text-[#6E6359]">
                <span className="block uppercase tracking-[0.18em] text-[9px] text-[#8E8276] mb-0.5">
                  Acquired
                </span>
                <span className="font-serif text-sm text-[#1C1714]">{t.piece}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
