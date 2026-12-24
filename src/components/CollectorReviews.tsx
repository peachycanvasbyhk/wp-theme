import React from 'react';
import { TESTIMONIALS } from '../data/products';

export const CollectorReviews: React.FC = () => {
  return (
    <section
      id="reviews"
      className="py-24 lg:py-32 bg-[#050504] text-[#F4EFE6] border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/12 pb-8">
          <div className="space-y-2">
            <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#D6B86C]">
              Collector Reflections
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F4EFE6]">
              Voices from <span className="italic text-[#D6B86C]">Residences</span>
            </h2>
          </div>
          <p className="text-xs text-[#A89F92] max-w-xs font-light">
            Notes from collectors living with Peachy Canvas original works worldwide.
          </p>
        </div>

        {/* Hairline-separated editorial pull-quotes */}
        <div className="divide-y divide-white/10">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline"
            >
              <div className="lg:col-span-3 space-y-1">
                <div className="text-xs font-medium tracking-[0.14em] uppercase text-[#D6B86C]">
                  {t.author}
                </div>
                <div className="text-xs text-[#A89F92]">{t.location}</div>
              </div>

              <blockquote className="lg:col-span-7 font-serif text-2xl sm:text-[28px] font-light italic leading-[1.4] text-[#F4EFE6]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="lg:col-span-2 lg:text-right text-[11px] text-[#A89F92]">
                <span className="block uppercase tracking-[0.18em] text-[9px] text-[#A89F92]/70 mb-0.5">
                  Acquired
                </span>
                <span className="font-serif text-sm text-[#F4EFE6]">{t.piece}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
