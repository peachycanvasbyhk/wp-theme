import React from 'react';
import { Layers, Sparkles, Shield, Palette } from 'lucide-react';

export const AtelierStory: React.FC = () => {
  return (
    <section id="craft" className="py-20 lg:py-28 bg-[#F5E6D8]/30 border-y border-[#D9B8A0]/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
          <div className="text-xs uppercase tracking-[0.25em] font-semibold text-[#E8A08A]">
            Behind The Canvas · Atelier HK
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2B1A12] leading-tight">
            Obsessive Craftsmanship in Every Sculpted Stroke.
          </h2>
          <p className="text-sm sm:text-base text-[#3D2B22]/80 font-light leading-relaxed">
            In an era of mass-printed canvas posters, Peachy Canvas by HK remains fiercely devoted to pure artisanal craftsmanship. Every artwork is a bespoke original built with sculptural materials engineered to last generations.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="bg-white p-7 rounded-2xl border border-[#D9B8A0]/70 shadow-xs space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#F5E6D8] flex items-center justify-center text-[#E8A08A]">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#2B1A12]">
              3D Structural Impasto
            </h3>
            <p className="text-xs text-[#3D2B22]/75 leading-relaxed">
              We hand-sculpt dimensional plaster and marble-dust quartz relief directly onto the canvas. The deep palette knife textures cast tangible architectural shadows that transform under daylight.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#D9B8A0]/70 shadow-xs space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#F5E6D8] flex items-center justify-center text-[#C9A86A]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#2B1A12]">
              24K Italian Gold Leaf
            </h3>
            <p className="text-xs text-[#3D2B22]/75 leading-relaxed">
              Authentic gold foil flakes are manually gilded onto the sculpted Arabic calligraphy script and textured ridges. The leaf glints with warm, radiant luminosity from every viewing perspective.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#D9B8A0]/70 shadow-xs space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#F5E6D8] flex items-center justify-center text-[#E8A08A]">
              <Palette className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#2B1A12]">
              380 GSM Belgian Linen
            </h3>
            <p className="text-xs text-[#3D2B22]/75 leading-relaxed">
              We stretch heavy 380 GSM acid-free cotton-linen canvas across kiln-dried pine wood stretcher bars with corner keys, ensuring zero sagging or warping even in humid climates.
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-[#D9B8A0]/70 shadow-xs space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#F5E6D8] flex items-center justify-center text-[#E8A08A]">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#2B1A12]">
              Reinforced Crated Transit
            </h3>
            <p className="text-xs text-[#3D2B22]/75 leading-relaxed">
              Every completed piece is sealed in archival anti-UV varnish, wrapped in glassine foam, and encased within custom wooden crate reinforcements for 100% damage-free delivery.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
