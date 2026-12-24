import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface LumenJourneySectionProps {
  totalWorks: number;
  onExploreGallery: () => void;
  onOpenCustomStudio: () => void;
}

interface CraftMilestone {
  index: string;
  era: string;
  title: string;
  note: string;
  image: string;
  detail: string;
}

const CRAFT_MILESTONES: CraftMilestone[] = [
  {
    index: '01',
    era: 'Foundation',
    title: 'Raw Belgian Linen',
    note: 'Every painting begins with 380 GSM unbleached linen stretched tightly over kiln-dried hardwood bars so the surface breathes without warping across decades.',
    image: '/assets/atelier/atelier_moody_canvas_stage.jpg',
    detail: '380 GSM archival weave · Seasoned timber frame',
  },
  {
    index: '02',
    era: 'Relief',
    title: 'Hand-Troweled Plaster',
    note: 'Layers of marble-dust gypsum paste are sculpted patiently with steel palette knives, building raised crests designed to catch quiet daylight and evening lamps.',
    image: '/assets/atelier/film_step_plaster_sculpt.jpg',
    detail: 'Multi-pass mineral gypsum · Hand-carved texture',
  },
  {
    index: '03',
    era: 'Script',
    title: 'Sacred Calligraphy',
    note: 'Timeless Quranic verses and serene abstract forms are painted over cured relief using balanced sable brushes and dense, lightfast studio pigments.',
    image: '/assets/atelier/film_step_calligraphy_ink.jpg',
    detail: 'Steady brushwork · Lightfast archival ink',
  },
  {
    index: '04',
    era: 'Illumination',
    title: '24K Italian Gold Leaf',
    note: 'Whisper-thin sheets of genuine gold leaf are floated gently onto raised lettering and burnished by hand, giving each work its soft metallic resonance.',
    image: '/assets/atelier/film_step_gold_leaf.jpg',
    detail: 'Genuine gilding leaf · Warm satin luster',
  },
  {
    index: '05',
    era: 'Permanence',
    title: 'Seal & Worldwide Crate',
    note: 'Finished canvases cure naturally, receive an anti-UV matte varnish and signed Certificate of Authenticity by HK, and ship in reinforced wooden crates.',
    image: '/assets/atelier/film_step_varnish_finish.jpg',
    detail: 'Signed by HK · Insured reinforced air cargo',
  },
];

export const LumenJourneySection: React.FC<LumenJourneySectionProps> = ({
  totalWorks,
  onExploreGallery,
  onOpenCustomStudio,
}) => {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToStep = (idx: number) => {
    const clamped = Math.max(0, Math.min(CRAFT_MILESTONES.length - 1, idx));
    setActiveIndex(clamped);
    const rail = railRef.current;
    if (!rail) return;
    const child = rail.children[clamped] as HTMLElement | undefined;
    if (child) {
      rail.scrollTo({
        left: child.offsetLeft - 24,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const scrollMid = rail.scrollLeft + rail.clientWidth * 0.35;
    let best = 0;
    let bestDist = Infinity;
    Array.from(rail.children).forEach((el, idx) => {
      const node = el as HTMLElement;
      const dist = Math.abs(node.offsetLeft - scrollMid);
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    if (best !== activeIndex) setActiveIndex(best);
  };

  const progressPct = ((activeIndex + 1) / CRAFT_MILESTONES.length) * 100;

  return (
    <section
      id="our-journey"
      className="py-24 lg:py-32 bg-[#FAF8F4] text-[#1C1714] border-b border-[#E7E0D7] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Header Row + Prev/Next Timeline Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E7E0D7] pb-8">
          <div className="space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9E7F47] font-medium">
              Our Journey · {totalWorks} Original Editions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-light leading-[1.02] text-[#1C1714]">
              The Craft Behind <span className="italic text-[#9E7F47]">Every Layer</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tabular-nums text-[#9E7F47] font-medium">
              {CRAFT_MILESTONES[activeIndex].index} / 0{CRAFT_MILESTONES.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToStep(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous craft stage"
              className="w-10 h-10 bg-white border border-[#D8CFC3] hover:border-[#9E7F47] disabled:opacity-35 flex items-center justify-center text-[#1C1714] transition-colors cursor-pointer disabled:cursor-default"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToStep(activeIndex + 1)}
              disabled={activeIndex === CRAFT_MILESTONES.length - 1}
              aria-label="Next craft stage"
              className="w-10 h-10 bg-white border border-[#D8CFC3] hover:border-[#9E7F47] disabled:opacity-35 flex items-center justify-center text-[#1C1714] transition-colors cursor-pointer disabled:cursor-default"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Timeline Rail */}
        <div
          ref={railRef}
          onScroll={handleScroll}
          className="flex gap-8 lg:gap-12 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
        >
          {CRAFT_MILESTONES.map((step, idx) => (
            <article
              key={step.index}
              onClick={() => scrollToStep(idx)}
              className="snap-start shrink-0 w-[86vw] sm:w-[70vw] md:w-[56vw] lg:w-[680px] xl:w-[760px] grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center cursor-pointer group"
            >
              <div className="md:col-span-7 aspect-[4/3] w-full overflow-hidden bg-white border border-[#E7E0D7] p-2 shadow-[0_18px_40px_-24px_rgba(28,23,20,0.16)] group-hover:border-[#9E7F47]/60 transition-colors">
                <img
                  src={resolveAssetUrl(step.image)}
                  alt={step.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:col-span-5 space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-5xl lg:text-6xl font-light text-[#9E7F47] leading-none tabular-nums">
                    {step.index}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#6E6359]">
                    {step.era}
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-light text-[#1C1714] leading-tight">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-[#574D45] font-normal leading-relaxed">
                  {step.note}
                </p>

                <p className="pt-3 border-t border-[#E7E0D7] text-[11px] text-[#6E6359] tracking-wide">
                  {step.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Thin Gold Progress Rail + Step Jump Links */}
        <div className="space-y-4">
          <div className="h-[2px] w-full bg-[#E7E0D7] overflow-hidden">
            <div
              className="h-full bg-[#9E7F47] transition-all duration-300 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5 sm:gap-8 text-[11px] tracking-[0.16em] uppercase">
              {CRAFT_MILESTONES.map((step, idx) => (
                <button
                  key={step.index}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  className={`transition-colors cursor-pointer whitespace-nowrap ${
                    idx === activeIndex
                      ? 'text-[#9E7F47] font-medium'
                      : 'text-[#84786D] hover:text-[#1C1714]'
                  }`}
                >
                  {step.index} · {step.era}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.18em]">
              <button
                type="button"
                onClick={onExploreGallery}
                className="text-[#1C1714] hover:text-[#9E7F47] transition-colors cursor-pointer font-medium"
              >
                Explore Collection →
              </button>
              <button
                type="button"
                onClick={onOpenCustomStudio}
                className="text-[#6E6359] hover:text-[#1C1714] transition-colors cursor-pointer hidden sm:inline"
              >
                Commission Custom
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
