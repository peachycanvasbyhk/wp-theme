import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/products';

export const CollectorReviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-24 bg-[#F2EDE7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-14">
          <div className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E8A08A]">
            Collector Experiences
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2B1A12]">
            Adorning Distinguished Residences Worldwide.
          </h2>
          <p className="text-xs sm:text-sm text-[#3D2B22]/80">
            Read unprompted reflections from collectors who brought Peachy Canvas original artworks into their homes.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-2xl border border-[#D9B8A0]/70 shadow-xs flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#A88874] font-medium">Verified Collector</span>
                </div>

                <p className="text-sm text-[#3D2B22] italic font-serif leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#F5E6D8] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#2B1A12]">{t.author}</div>
                  <div className="text-[11px] text-[#A88874]">{t.location}</div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-[#E8A08A] font-bold block">
                    Acquired Piece
                  </span>
                  <span className="text-xs font-semibold text-[#2B1A12]">
                    {t.piece}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
