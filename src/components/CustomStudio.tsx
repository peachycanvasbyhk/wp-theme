import React, { useState } from 'react';
import { X, Check, Sparkles, Upload, MessageCircle, ArrowRight, ShieldCheck, Palette, Layers, Award } from 'lucide-react';
import { Currency, CustomCommissionState } from '../types';

interface CustomStudioProps {
  currency: Currency;
  isOpen: boolean;
  onClose: () => void;
  onCommissionSubmitted: (details: CustomCommissionState, estimatedPrice: number) => void;
}

const ART_STYLES = [
  {
    id: 'calligraphy-gold',
    name: '3D Islamic Calligraphy & 24K Gold',
    basePricePKR: 26000,
    basePriceUSD: 130,
    desc: 'Sculpted raised Arabic Thuluth or Kufic lettering with genuine Italian gold leaf gilding.',
  },
  {
    id: 'textured-impasto',
    name: 'Textured Plaster & Palette Knife Relief',
    basePricePKR: 22000,
    basePriceUSD: 110,
    desc: 'Architectural 3D organic waves, dunes, or geometric arches in heavy-body impasto.',
  },
  {
    id: 'oil-portrait',
    name: 'Handcrafted Heirloom Oil Portrait',
    basePricePKR: 29000,
    basePriceUSD: 150,
    desc: 'Bespoke portrait of family, couples, or milestone memories on fine Belgian linen.',
  },
  {
    id: 'fluid-resin',
    name: 'Geode Liquid Resin & Quartz',
    basePricePKR: 27000,
    basePriceUSD: 135,
    desc: 'Glass-finish poured epoxy resin with real crushed quartz crystals and metallic veins.',
  },
];

const CANVAS_SIZES = [
  { label: 'Medium', dimensions: '24" x 36"', multiplier: 1.0 },
  { label: 'Large Gallery', dimensions: '30" x 40"', multiplier: 1.25 },
  { label: 'Grand Living Room', dimensions: '36" x 48"', multiplier: 1.6 },
  { label: 'Monumental Over-Sofa', dimensions: '48" x 72"', multiplier: 2.1 },
];

const PALETTE_OPTIONS = [
  { id: 'peach-terracotta', name: 'Peach & Terracotta Warmth', colors: ['#E8A08A', '#D9B8A0', '#F2EDE7'] },
  { id: 'noir-gold', name: 'Royal Noir & 24K Gold', colors: ['#2B1A12', '#C9A86A', '#3D2B22'] },
  { id: 'serene-sage', name: 'Sage Green & Soft Beige', colors: ['#9EAFA2', '#F5E6D8', '#F2EDE7'] },
  { id: 'sand-cream', name: 'Wabi-Sabi Sand & Cream', colors: ['#E6DFD5', '#D9B8A0', '#FAF7F4'] },
];

export const CustomStudio: React.FC<CustomStudioProps> = ({
  currency,
  isOpen,
  onClose,
  onCommissionSubmitted,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedStyle, setSelectedStyle] = useState(ART_STYLES[0]);
  const [selectedSize, setSelectedSize] = useState(CANVAS_SIZES[0]);
  const [selectedPalette, setSelectedPalette] = useState(PALETTE_OPTIONS[0]);
  const [embellishments, setEmbellishments] = useState<string[]>(['24K Gold Leaf Details', 'Heavy 3D Impasto Relief']);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  
  // Client contact info
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Dynamic pricing calculation
  const basePrice = currency === 'PKR' ? selectedStyle.basePricePKR : selectedStyle.basePriceUSD;
  const embellishmentBonus = embellishments.length * (currency === 'PKR' ? 2500 : 15);
  const estimatedPrice = Math.round(basePrice * selectedSize.multiplier + embellishmentBonus);
  const depositAmount = Math.round(estimatedPrice * 0.3); // 30% deposit to commence hand-painting

  const toggleEmbellishment = (item: string) => {
    if (embellishments.includes(item)) {
      setEmbellishments(embellishments.filter((e) => e !== item));
    } else {
      setEmbellishments([...embellishments, item]);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const details: CustomCommissionState = {
      artStyle: selectedStyle.name,
      size: `${selectedSize.label} (${selectedSize.dimensions})`,
      orientation: 'portrait',
      palette: selectedPalette.name,
      embellishments,
      frame: 'Champagne Gold Floating Frame',
      referenceImage: uploadedImage || undefined,
      personalNotes: notes,
      clientName: name,
      clientPhone: phone,
      clientEmail: email,
      clientCity: city,
    };

    onCommissionSubmitted(details, estimatedPrice);
    setIsSuccess(true);
  };

  const handleWhatsAppConsult = () => {
    const text = encodeURIComponent(
      `Hello Peachy Canvas by HK! I would like to consult on a custom commission:\n\n• Style: ${selectedStyle.name}\n• Size: ${selectedSize.label} (${selectedSize.dimensions})\n• Color Palette: ${selectedPalette.name}\n• Details: ${embellishments.join(', ')}\n• Estimated Quote: ${currency === 'PKR' ? `₨ ${estimatedPrice.toLocaleString()}` : `$${estimatedPrice} USD`}\n• Client: ${name || 'Collector'} (${city || 'Pakistan'})\n\nLooking forward to HK's direct consultation!`
    );
    window.open(`https://wa.me/923000000000?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F2EDE7] w-full max-w-4xl max-h-[94vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C9A86A]/50">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8A08A] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
              <span>Bespoke Atelier</span>
              <span aria-hidden="true">·</span>
              <span>Direct Commission with HK</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#2B1A12]">
              Custom Canvas Studio
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#3D2B22] hover:text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Step Bar */}
        <div className="bg-[#F5E6D8] px-6 py-3 flex items-center justify-between border-b border-[#D9B8A0] text-xs">
          <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto">
            <button
              onClick={() => setStep(1)}
              className={`flex items-center gap-1.5 cursor-pointer font-medium whitespace-nowrap ${
                step === 1 ? 'text-[#2B1A12] font-bold' : 'text-[#3D2B22]/70'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-[#2B1A12] text-white flex items-center justify-center text-[11px]">1</span>
              <span>Style</span>
            </button>

            <button
              onClick={() => setStep(2)}
              className={`flex items-center gap-1.5 cursor-pointer font-medium whitespace-nowrap ${
                step === 2 ? 'text-[#2B1A12] font-bold' : 'text-[#3D2B22]/70'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                step >= 2 ? 'bg-[#2B1A12] text-white' : 'bg-[#D9B8A0] text-stone-700'
              }`}>2</span>
              <span>Dimensions</span>
            </button>

            <button
              onClick={() => setStep(3)}
              className={`flex items-center gap-1.5 cursor-pointer font-medium whitespace-nowrap ${
                step === 3 ? 'text-[#2B1A12] font-bold' : 'text-[#3D2B22]/70'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                step >= 3 ? 'bg-[#2B1A12] text-white' : 'bg-[#D9B8A0] text-stone-700'
              }`}>3</span>
              <span>Details & Upload</span>
            </button>

            <button
              onClick={() => setStep(4)}
              className={`flex items-center gap-1.5 cursor-pointer font-medium whitespace-nowrap ${
                step === 4 ? 'text-[#2B1A12] font-bold' : 'text-[#3D2B22]/70'
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                step === 4 ? 'bg-[#2B1A12] text-white' : 'bg-[#D9B8A0] text-stone-700'
              }`}>4</span>
              <span>Quote</span>
            </button>
          </div>

          <div className="hidden sm:block text-[#2B1A12] font-bold tabular-nums">
            Est: {currency === 'PKR' ? `₨ ${estimatedPrice.toLocaleString()}` : `$${estimatedPrice} USD`}
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
          
          {isSuccess ? (
            <div className="py-12 text-center space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Check className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-3xl font-normal text-[#2B1A12]">
                Commission Request Received
              </h3>
              <p className="text-xs sm:text-sm text-[#3D2B22]/85 leading-relaxed">
                Thank you, <span className="font-bold text-[#2B1A12]">{name}</span>! HK and our senior atelier team will review your specifications and contact you on WhatsApp at <span className="font-bold text-[#2B1A12]">{phone}</span> within 24 hours with digital sketches and confirmation.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleWhatsAppConsult}
                  className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send WhatsApp Message to HK Now</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-3.5 bg-[#2B1A12] text-white rounded-xl text-xs font-semibold cursor-pointer hover:bg-[#E8A08A]"
                >
                  Back to Gallery
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Step 1: Style Selection */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl text-[#2B1A12]">
                      Step 1: Choose Your Artistic Medium
                    </h3>
                    <p className="text-xs text-[#3D2B22]/70 mt-1">
                      Every piece is hand-sculpted and painted from scratch by master artist HK.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ART_STYLES.map((style) => (
                      <div
                        key={style.id}
                        onClick={() => setSelectedStyle(style)}
                        className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative ${
                          selectedStyle.id === style.id
                            ? 'border-[#2B1A12] bg-white ring-1 ring-[#E8A08A] shadow-md'
                            : 'border-[#D9B8A0] bg-white/70 hover:border-[#2B1A12]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-serif text-base font-bold text-[#2B1A12]">
                            {style.name}
                          </h4>
                          {selectedStyle.id === style.id && (
                            <Check className="w-4 h-4 text-[#2B1A12]" />
                          )}
                        </div>
                        <p className="text-xs text-[#3D2B22]/80 leading-relaxed mb-3">
                          {style.desc}
                        </p>
                        <div className="text-xs font-bold text-[#E8A08A]">
                          Starting from {currency === 'PKR' ? `₨ ${style.basePricePKR.toLocaleString()}` : `$${style.basePriceUSD} USD`}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      onClick={() => setStep(2)}
                      className="px-6 py-3 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition-all"
                    >
                      <span>Continue to Dimensions & Palette</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Dimensions & Palette */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl text-[#2B1A12]">
                      Step 2: Canvas Size & Color Harmony
                    </h3>
                    <p className="text-xs text-[#3D2B22]/70 mt-1">
                      Select standard wall proportions or specify custom measurements for your architecture.
                    </p>
                  </div>

                  {/* Size options */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                      Canvas Proportions
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {CANVAS_SIZES.map((size) => (
                        <button
                          key={size.label}
                          onClick={() => setSelectedSize(size)}
                          className={`p-3.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                            selectedSize.label === size.label
                              ? 'border-[#2B1A12] bg-[#2B1A12] text-white shadow-xs font-semibold'
                              : 'border-[#D9B8A0] bg-white hover:border-[#2B1A12] text-[#3D2B22]'
                          }`}
                        >
                          <div className="font-bold">{size.label}</div>
                          <div className="text-[11px] opacity-80 mt-0.5">{size.dimensions}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Palette options */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                      Curated Color Harmony
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PALETTE_OPTIONS.map((pal) => (
                        <div
                          key={pal.id}
                          onClick={() => setSelectedPalette(pal)}
                          className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                            selectedPalette.id === pal.id
                              ? 'border-[#2B1A12] bg-white ring-1 ring-[#E8A08A] shadow-xs'
                              : 'border-[#D9B8A0] bg-white/70 hover:border-[#2B1A12]'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-semibold text-[#2B1A12]">{pal.name}</div>
                            <div className="flex gap-1.5 mt-2">
                              {pal.colors.map((c, i) => (
                                <span
                                  key={i}
                                  className="w-5 h-5 rounded-full border border-black/15"
                                  style={{ backgroundColor: c }}
                                />
                              ))}
                            </div>
                          </div>
                          {selectedPalette.id === pal.id && <Check className="w-4 h-4 text-[#2B1A12]" />}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 border border-[#D9B8A0] text-xs font-medium rounded-xl text-[#3D2B22] hover:bg-white cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="px-6 py-3 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition-all"
                    >
                      <span>Continue to Embellishments & Upload</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Reference & Embellishments */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl text-[#2B1A12]">
                      Step 3: Tactile Embellishments & Reference Photo
                    </h3>
                    <p className="text-xs text-[#3D2B22]/70 mt-1">
                      Add artisanal details and upload any photo of your wall, furniture, or inspiration.
                    </p>
                  </div>

                  {/* Embellishment checkboxes */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                      Handcrafted Add-ons & Finishes
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { title: '24K Italian Gold Leaf Details', desc: 'Hand-applied genuine leaf flakes that catch dynamic light' },
                        { title: 'Heavy 3D Impasto Relief', desc: 'Sculptural plaster knife strokes with deep architectural shadows' },
                        { title: 'High-Gloss Liquid Glass Topcoat', desc: 'Protective optical glass resin layer for luminous depth' },
                        { title: 'Custom Dedication Plaque on Back', desc: 'Hand-lettered date, family names or special verse' },
                      ].map((item) => {
                        const isChecked = embellishments.includes(item.title);
                        return (
                          <div
                            key={item.title}
                            onClick={() => toggleEmbellishment(item.title)}
                            className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                              isChecked
                                ? 'border-[#2B1A12] bg-white ring-1 ring-[#E8A08A]'
                                : 'border-[#D9B8A0] bg-white/70 hover:border-[#2B1A12]'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded border mt-0.5 flex items-center justify-center shrink-0 ${
                              isChecked ? 'bg-[#2B1A12] border-[#2B1A12] text-white' : 'border-[#D9B8A0]'
                            }`}>
                              {isChecked && <Check className="w-3 h-3" />}
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-[#2B1A12]">{item.title}</div>
                              <div className="text-[11px] text-[#3D2B22]/70 leading-normal mt-0.5">{item.desc}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Reference Image Upload */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B1A12] mb-2">
                      Upload Reference Image or Room Wall (Optional)
                    </label>
                    <div className="border-2 border-dashed border-[#D9B8A0] rounded-2xl p-5 text-center bg-white">
                      {uploadedImage ? (
                        <div className="flex flex-col items-center">
                          <img
                            src={uploadedImage}
                            alt="Uploaded reference"
                            className="w-32 h-32 object-cover rounded-xl shadow-md mb-2"
                          />
                          <button
                            type="button"
                            onClick={() => setUploadedImage(null)}
                            className="text-xs text-rose-600 hover:underline cursor-pointer"
                          >
                            Remove image
                          </button>
                        </div>
                      ) : (
                        <label className="cursor-pointer flex flex-col items-center">
                          <Upload className="w-8 h-8 text-[#E8A08A] mb-2" />
                          <span className="text-xs font-semibold text-[#2B1A12]">
                            Click to upload your photo or room reference
                          </span>
                          <span className="text-[11px] text-[#A88874] mt-1">
                            PNG, JPG or WEBP up to 15MB
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 border border-[#D9B8A0] text-xs font-medium rounded-xl text-[#3D2B22] hover:bg-white cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(4)}
                      className="px-6 py-3 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition-all"
                    >
                      <span>Proceed to Quote & Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Final Quote & Contact Form */}
              {step === 4 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl text-[#2B1A12]">
                      Step 4: Commission Summary & Artist Consultation
                    </h3>
                    <p className="text-xs text-[#3D2B22]/70 mt-1">
                      Review your customized artwork breakdown and lock in your priority consultation slot.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-white p-5 rounded-2xl border border-[#D9B8A0] space-y-3">
                    <div className="flex items-center justify-between border-b border-[#F5E6D8] pb-2.5">
                      <span className="text-xs text-[#A88874]">Selected Medium:</span>
                      <span className="text-xs font-semibold text-[#2B1A12]">{selectedStyle.name}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#F5E6D8] pb-2.5">
                      <span className="text-xs text-[#A88874]">Proportions:</span>
                      <span className="text-xs font-semibold text-[#2B1A12]">{selectedSize.label} ({selectedSize.dimensions})</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#F5E6D8] pb-2.5">
                      <span className="text-xs text-[#A88874]">Palette Mood:</span>
                      <span className="text-xs font-semibold text-[#2B1A12]">{selectedPalette.name}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#F5E6D8] pb-2.5">
                      <span className="text-xs text-[#A88874]">Selected Embellishments:</span>
                      <span className="text-xs font-semibold text-[#2B1A12] text-right">
                        {embellishments.length > 0 ? embellishments.join(', ') : 'Standard Fine Finish'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <div className="text-xs text-[#3D2B22]">Total Estimated Commission:</div>
                        <div className="text-[11px] text-[#A88874]">Includes crate packaging & nationwide delivery</div>
                      </div>
                      <div className="text-right">
                        <div className="font-serif text-xl font-bold text-[#2B1A12] tabular-nums">
                          {currency === 'PKR' ? `₨ ${estimatedPrice.toLocaleString()}` : `$${estimatedPrice} USD`}
                        </div>
                        <div className="text-[11px] text-emerald-800 font-semibold">
                          Initial 30% deposit: {currency === 'PKR' ? `₨ ${depositAmount.toLocaleString()}` : `$${depositAmount} USD`}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Client Details Form */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                      Your Contact & Delivery Information
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Fatima Zahra"
                          className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                          WhatsApp / Mobile Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. +92 300 1234567"
                          className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                          City / Country *
                        </label>
                        <input
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g. Lahore / Karachi / Islamabad / Dubai"
                          className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                        Special Instructions or Arabic Verse / Family Details
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell HK about your room's wall paint, lighting, preferred verse (e.g. Ayat-ul-Kursi / 4 Quls), or specific dates..."
                        className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12] resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#D9B8A0]">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-5 py-2.5 border border-[#D9B8A0] text-xs font-medium rounded-xl text-[#3D2B22] hover:bg-white cursor-pointer"
                    >
                      Back
                    </button>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={handleWhatsAppConsult}
                        className="flex-1 sm:flex-initial px-5 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Instant WhatsApp Booking</span>
                      </button>

                      <button
                        type="submit"
                        className="flex-1 sm:flex-initial px-6 py-3 bg-[#E8A08A] hover:bg-[#F2B59A] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-all"
                      >
                        <span>Submit Commission</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </>
          )}

        </div>

      </div>
    </div>
  );
};
