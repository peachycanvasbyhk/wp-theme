import React, { useState } from 'react';
import { X, Sparkles, ArrowRight, Check, Compass, ShoppingBag } from 'lucide-react';
import { Product, Currency } from '../types';
import { PRODUCTS } from '../data/products';
import { resolveAssetUrl } from '../utils/assets';

interface ArtAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
  onSelectProduct: (product: Product) => void;
  onOpenVisualizer: (product: Product) => void;
}

export const ArtAdvisorModal: React.FC<ArtAdvisorModalProps> = ({
  isOpen,
  onClose,
  currency,
  onSelectProduct,
  onOpenVisualizer,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 'result'>(1);
  const [selectedRoom, setSelectedRoom] = useState<string>('living');
  const [selectedAesthetic, setSelectedAesthetic] = useState<string>('spiritual');
  const [selectedWallScale, setSelectedWallScale] = useState<string>('standard');

  const getRecommendedProduct = (): { product: Product; reason: string; recommendedSize: string } => {
    if (selectedAesthetic === 'spiritual') {
      return {
        product: PRODUCTS.find((p) => p.id === 'pc-usri-yusra-obsidian') || PRODUCTS[0],
        reason: 'Selected for its profound spiritual serenity and authentic 24K gold leaf illumination that elevates sacred family spaces.',
        recommendedSize: selectedWallScale === 'grand' ? '36" x 54"' : '30" x 48"',
      };
    }
    if (selectedAesthetic === 'earthy') {
      return {
        product: PRODUCTS.find((p) => p.id === 'pc-gilded-magnolia-gold-frame') || PRODUCTS[0],
        reason: 'Selected for its hand-sculpted 3D botanical petals and 24K gold accents that bring organic architectural warmth.',
        recommendedSize: selectedWallScale === 'grand' ? '36" x 48"' : '30" x 40"',
      };
    }
    if (selectedAesthetic === 'portrait') {
      return {
        product: PRODUCTS.find((p) => p.id === 'pc-allahumma-barik-olive-relief') || PRODUCTS[0],
        reason: 'Selected as an heirloom home-blessing masterpiece pairing sacred script with a sculpted olive branch relief.',
        recommendedSize: '30" x 48"',
      };
    }
    return {
      product: PRODUCTS.find((p) => p.id === 'pc-golden-ocean-waves') || PRODUCTS[0],
      reason: 'Selected for its sculptural 3D texture ridges and rich dramatic lightplay designed for luxury focal walls.',
      recommendedSize: '36" x 48" Grand Statement',
    };
  };

  const recommendation = getRecommendedProduct();
  const price = currency === 'PKR' ? recommendation.product.pricePKR : recommendation.product.priceUSD;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F2EDE7] w-full max-w-2xl max-h-[94vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C9A86A]/40">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#E8A08A] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>HK Atelier Space Matcher</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#2B1A12]">
              Curate Your Perfect Canvas
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#3D2B22] hover:text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#A88874] font-bold">Step 1 of 3</span>
                <h3 className="font-serif text-2xl text-stone-900 mt-1">
                  Which space in your home are you curating?
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'living', title: 'Living Room Centerpiece', desc: 'Over a primary sofa or feature wall' },
                  { id: 'bedroom', title: 'Master Bedroom Retreat', desc: 'Above the headboard or reading nook' },
                  { id: 'office', title: 'Executive Study / Office', desc: 'Sophisticated professional backdrop' },
                  { id: 'dining', title: 'Dining Saloon or Foyer', desc: 'Welcoming first impression statement' },
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedRoom(item.id)}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedRoom === item.id
                        ? 'border-stone-900 bg-white ring-1 ring-stone-900 shadow-xs'
                        : 'border-stone-200 bg-white/70 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-serif text-base font-semibold text-stone-900">{item.title}</h4>
                      {selectedRoom === item.id && <Check className="w-4 h-4 text-stone-900" />}
                    </div>
                    <p className="text-xs text-stone-500">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-stone-900 text-white rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer hover:bg-stone-800"
                >
                  <span>Next: Aesthetic Mood</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#A88874] font-bold">Step 2 of 3</span>
                <h3 className="font-serif text-2xl text-stone-900 mt-1">
                  What aesthetic energy resonates with your space?
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'spiritual', title: 'Spiritual Serenity & Gold', desc: 'Handcrafted 3D Arabic calligraphy with 24K leaf' },
                  { id: 'earthy', title: 'Tactile Warmth & Organic Dunes', desc: 'Sculptured plaster waves in peach & terracotta' },
                  { id: 'monumental', title: 'Grand Architectural Minimalism', desc: 'Subtle plaster impasto with modern veins' },
                  { id: 'portrait', title: 'Personalized Heirloom Portrait', desc: 'Hand-painted oil memories of family or couples' },
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedAesthetic(item.id)}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedAesthetic === item.id
                        ? 'border-stone-900 bg-white ring-1 ring-stone-900 shadow-xs'
                        : 'border-stone-200 bg-white/70 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-serif text-base font-semibold text-stone-900">{item.title}</h4>
                      {selectedAesthetic === item.id && <Check className="w-4 h-4 text-stone-900" />}
                    </div>
                    <p className="text-xs text-stone-500">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 border border-stone-300 text-xs font-medium rounded-lg text-stone-700 hover:bg-stone-50 cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 bg-stone-900 text-white rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer hover:bg-stone-800"
                >
                  <span>Next: Wall Scale</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#A88874] font-bold">Step 3 of 3</span>
                <h3 className="font-serif text-2xl text-stone-900 mt-1">
                  What is your wall size / proportion?
                </h3>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'compact', title: 'Cozy Accent Wall (Under 6 feet)', desc: 'Needs an intimate, balanced focal point (24" x 36")' },
                  { id: 'standard', title: 'Standard Living Wall (6 to 10 feet)', desc: 'Ideal for our classic gallery 30" x 40" or 36" x 48" proportions' },
                  { id: 'grand', title: 'Expansive Double-Height Wall (10+ feet)', desc: 'Commands a monumental 48" x 72" over-sofa statement' },
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedWallScale(item.id)}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedWallScale === item.id
                        ? 'border-stone-900 bg-white ring-1 ring-stone-900 shadow-xs'
                        : 'border-stone-200 bg-white/70 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-serif text-base font-semibold text-stone-900">{item.title}</h4>
                      {selectedWallScale === item.id && <Check className="w-4 h-4 text-stone-900" />}
                    </div>
                    <p className="text-xs text-stone-500">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 border border-stone-300 text-xs font-medium rounded-lg text-stone-700 hover:bg-stone-50 cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('result')}
                  className="px-6 py-3 bg-[#2B1A12] text-white rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-md hover:bg-[#3D2B22]"
                >
                  <Sparkles className="w-4 h-4 text-[#C9A86A]" />
                  <span>Reveal Curator Match</span>
                </button>
              </div>
            </div>
          )}

          {step === 'result' && (
            <div className="space-y-6 text-center animate-in fade-in">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5E6D8] text-[#2B1A12] text-xs font-semibold rounded-full border border-[#D9B8A0]">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>98% Curator Match For Your Architecture</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#D9B8A0] shadow-sm max-w-md mx-auto text-left space-y-4">
                <div className="aspect-4/3 rounded-xl overflow-hidden bg-stone-100 shadow-md">
                  <img
                    src={resolveAssetUrl(recommendation.product.image)}
                    alt={recommendation.product.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#E8A08A] font-semibold">
                    Recommended Artwork
                  </div>
                  <h4 className="font-serif text-xl font-normal text-[#2B1A12] mt-0.5">
                    {recommendation.product.title}
                  </h4>
                  <p className="text-xs text-[#3D2B22]/80 mt-2 leading-relaxed">
                    {recommendation.reason}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D9B8A0]/40 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#A88874] block">Recommended Scale:</span>
                    <span className="font-semibold text-[#2B1A12]">{recommendation.recommendedSize}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#A88874] block">Starting From:</span>
                    <span className="font-serif font-bold text-base text-[#2B1A12] tabular-nums">
                      {currency === 'PKR' ? `₨ ${price.toLocaleString()}` : `$${price} USD`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <button
                  onClick={() => {
                    onClose();
                    onOpenVisualizer(recommendation.product);
                  }}
                  className="flex-1 py-3 bg-[#F5E6D8] hover:bg-[#ebd9c8] border border-[#D9B8A0] text-[#2B1A12] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-[#E8A08A]" />
                  <span>Test on Wall in 3D</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onSelectProduct(recommendation.product);
                  }}
                  className="flex-1 py-3 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>View & Configure</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
