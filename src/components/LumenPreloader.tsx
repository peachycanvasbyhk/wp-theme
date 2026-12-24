import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { resolveAssetUrl } from '../utils/assets';

interface LumenPreloaderProps {
  onComplete: () => void;
}

const OFFICIAL_LOGO = '/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp';

/**
 * Light-mode Lumen Artspace inspired opening curtain:
 * Fine script + monumental HERITAGE IN ART serif over subtle etched linework,
 * progressing quickly to 100% and parting smoothly via a crisp center vertical split.
 */
export const LumenPreloader: React.FC<LumenPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleEnter = () => {
    if (splitting) return;
    setSplitting(true);
    window.setTimeout(() => {
      onComplete();
    }, 780);
  };

  // Auto-open gracefully shortly after reaching 100% so visitors aren't stuck on a splash screen
  useEffect(() => {
    if (!ready || splitting) return;
    const autoTimer = window.setTimeout(() => {
      handleEnter();
    }, 900);
    return () => window.clearTimeout(autoTimer);
  }, [ready, splitting]);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden select-none"
        role="dialog"
        aria-label="Welcome to Peachy Canvas by HK"
        onClick={handleEnter}
      >
        {/* Left & Right Split Curtain Panels */}
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: splitting ? '-100%' : '0%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 bg-[#F5EFE5] border-r border-[#9E7F47]/35 overflow-hidden"
        >
          <img
            src={resolveAssetUrl('/assets/atelier/film_step_plaster_sculpt.jpg')}
            alt=""
            className="w-full h-full object-cover object-left opacity-22"
          />
        </motion.div>
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: splitting ? '100%' : '0%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 bg-[#F5EFE5] border-l border-[#9E7F47]/35 overflow-hidden"
        >
          <img
            src={resolveAssetUrl('/assets/atelier/film_step_gold_leaf.jpg')}
            alt=""
            className="w-full h-full object-cover object-right opacity-22"
          />
        </motion.div>

        {/* Delicate Etched Cloud/Wave Contour Lines (subtle light gold stroke) */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 360"
          fill="none"
          animate={{ opacity: splitting ? 0 : 0.45 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-0 inset-x-0 w-full h-[38vh] pointer-events-none"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M-40 280 C 120 190, 260 190, 380 260 C 500 180, 650 180, 770 250 C 900 170, 1080 170, 1200 245 C 1320 185, 1410 195, 1490 255"
            stroke="#9E7F47"
            strokeWidth="1"
          />
          <path
            d="M-60 315 C 110 220, 290 230, 420 295 C 550 215, 720 220, 860 285 C 1010 205, 1180 215, 1310 278 C 1390 235, 1450 240, 1500 290"
            stroke="#9E7F47"
            strokeWidth="0.8"
          />
          <path
            d="M-20 345 C 160 265, 340 275, 490 328 C 640 260, 810 265, 960 322 C 1110 255, 1260 265, 1460 330"
            stroke="#C9B48C"
            strokeWidth="0.7"
          />
        </motion.svg>

        {/* Center Typography Stack */}
        <motion.div
          animate={{ opacity: splitting ? 0 : 1, scale: splitting ? 0.96 : 1 }}
          transition={{ duration: 0.35 }}
          className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center gap-6"
        >
          <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-[#9E7F47]/35 shadow-sm">
            <img
              src={resolveAssetUrl(OFFICIAL_LOGO)}
              alt="Peachy Canvas by HK"
              className="w-full h-full object-contain scale-105"
            />
          </div>

          <div className="space-y-1">
            <p className="font-script text-3xl sm:text-4xl text-[#9E7F47]">Peachy Canvas</p>
            <h1 className="font-serif text-[clamp(2.8rem,7.2vw,6.2rem)] font-light leading-[0.9] tracking-[-0.02em] text-[#1C1714] uppercase">
              <span className="block">Heritage</span>
              <span className="block">In Art</span>
            </h1>
          </div>

          <div className="h-11 flex items-center justify-center">
            {!ready ? (
              <span className="font-mono text-xs tracking-[0.22em] text-[#6E6359] tabular-nums">
                {progress}%
              </span>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEnter();
                }}
                className="px-7 py-2.5 rounded-full border border-[#1C1714]/45 hover:bg-[#1C1714] hover:text-white text-[11px] uppercase tracking-[0.2em] text-[#1C1714] transition-colors cursor-pointer"
              >
                Visit Gallery
              </button>
            )}
          </div>
        </motion.div>

        {/* Center vertical hairline flash right as curtains part */}
        {splitting && (
          <motion.div
            initial={{ scaleY: 0, opacity: 1 }}
            animate={{ scaleY: 1, opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-[#9E7F47] z-20 pointer-events-none"
          />
        )}
      </div>
    </AnimatePresence>
  );
};
