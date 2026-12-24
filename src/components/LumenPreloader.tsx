import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { resolveAssetUrl } from '../utils/assets';

interface LumenPreloaderProps {
  onComplete: () => void;
}

const OFFICIAL_LOGO = '/assets/aistudio/PeachyCanvas_by_HK_Logo__White_BG__147b9bdb.webp';

/**
 * Pure-obsidian Lumen Artspace opening curtain matching the reference video:
 * - Pure #000000 panels splitting open from a razor-thin vertical center slit
 * - Fine etched pale-silver cloud-wave linework flanking bottom left & right
 * - Centered script "Peachy Canvas" + giant uppercase serif "HERITAGE / IN ART"
 * - Thin horizontal progress bar + percentage -> oval "Visit Gallery" pill with gold wipe fill
 */
export const LumenPreloader: React.FC<LumenPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1200;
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
    }, 820);
  };

  useEffect(() => {
    if (!ready || splitting) return;
    const autoTimer = window.setTimeout(() => {
      handleEnter();
    }, 1050);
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
        {/* Left & Right Pure Black Split Curtain Panels */}
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: splitting ? '-100%' : '0%' }}
          transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 bg-black border-r border-white/10"
        />
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: splitting ? '100%' : '0%' }}
          transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 bg-black border-l border-white/10"
        />

        {/* Delicate Etched Cloud/Wave Contour Linework flanking bottom corners */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 360"
          fill="none"
          animate={{ opacity: splitting ? 0 : 0.34 }}
          transition={{ duration: 0.45 }}
          className="absolute bottom-0 inset-x-0 w-full h-[46vh] pointer-events-none"
          preserveAspectRatio="xMidYMax slice"
        >
          {/* Left layered engraved cloud banks */}
          <path
            d="M-30 220 C 35 190, 90 198, 130 228 C 175 182, 260 190, 305 234 C 355 206, 420 218, 455 262 C 320 278, 140 276, -30 272 Z"
            stroke="#F4EFE6"
            strokeWidth="0.9"
          />
          <path
            d="M-40 250 C 40 224, 108 232, 160 258 C 215 220, 300 226, 355 266 C 415 242, 480 255, 520 294"
            stroke="#D6B86C"
            strokeWidth="0.7"
          />
          <path
            d="M-20 286 C 75 256, 175 264, 245 292 C 315 260, 410 272, 480 308 C 540 292, 600 304, 650 328"
            stroke="#F4EFE6"
            strokeWidth="0.6"
          />
          <path
            d="M-30 318 C 90 292, 210 300, 310 326 C 400 298, 520 310, 620 342"
            stroke="#F4EFE6"
            strokeWidth="0.5"
          />

          {/* Right layered engraved cloud banks */}
          <path
            d="M1470 210 C 1390 176, 1320 184, 1270 220 C 1220 174, 1130 184, 1075 228 C 1020 202, 955 218, 915 258 C 1060 272, 1270 272, 1470 264 Z"
            stroke="#F4EFE6"
            strokeWidth="0.9"
          />
          <path
            d="M1480 246 C 1395 218, 1315 226, 1260 254 C 1195 214, 1110 222, 1050 264 C 990 240, 920 252, 875 292"
            stroke="#D6B86C"
            strokeWidth="0.7"
          />
          <path
            d="M1460 282 C 1360 252, 1260 260, 1185 290 C 1110 256, 1015 268, 945 306 C 885 290, 825 302, 775 328"
            stroke="#F4EFE6"
            strokeWidth="0.6"
          />
          <path
            d="M1470 316 C 1350 290, 1230 298, 1130 326 C 1040 298, 915 310, 815 342"
            stroke="#F4EFE6"
            strokeWidth="0.5"
          />
        </motion.svg>

        {/* Center Typography Stack */}
        <motion.div
          animate={{ opacity: splitting ? 0 : 1, scale: splitting ? 0.96 : 1 }}
          transition={{ duration: 0.36 }}
          className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center gap-7"
        >
          <div className="w-11 h-11 rounded-full overflow-hidden bg-white border border-[#D6B86C]/60 shadow-[0_0_24px_rgba(214,184,108,0.18)]">
            <img
              src={resolveAssetUrl(OFFICIAL_LOGO)}
              alt="Peachy Canvas by HK"
              className="w-full h-full object-contain scale-105"
            />
          </div>

          <div className="space-y-1.5">
            <p className="font-script text-3xl sm:text-4xl text-[#F4EFE6]/90">Peachy Canvas</p>
            <h1 className="font-serif text-[clamp(2.9rem,7.5vw,6.4rem)] font-light leading-[0.88] tracking-[-0.02em] text-[#F4EFE6] uppercase">
              <span className="block">Heritage</span>
              <span className="block">In Art</span>
            </h1>
          </div>

          {/* Thin horizontal progress rule + percentage -> oval Visit Gallery button */}
          <div className="w-full max-w-[420px] min-h-[54px] flex flex-col items-center justify-center gap-3">
            {!ready ? (
              <>
                <div className="w-full h-[1px] bg-white/18 relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-[#F4EFE6] transition-all duration-100 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="font-mono text-[10.5px] tracking-[0.22em] text-[#EAE4D9]/80 tabular-nums">
                  {progress}%
                </span>
              </>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEnter();
                }}
                className="lumen-gold-wipe px-8 py-2.5 rounded-full border border-[#F4EFE6]/45 hover:border-[#D6B86C] text-[11px] uppercase tracking-[0.22em] text-[#F4EFE6] hover:text-[#14100C] transition-colors duration-300 cursor-pointer"
              >
                <span>Visit Gallery</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Crisp center vertical white/gold hairline slit flash as curtains part */}
        {splitting && (
          <motion.div
            initial={{ scaleY: 0, opacity: 1 }}
            animate={{ scaleY: 1, opacity: 0 }}
            transition={{ duration: 0.72, ease: 'easeOut' }}
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-[#F4EFE6] shadow-[0_0_14px_rgba(214,184,108,0.8)] z-20 pointer-events-none"
          />
        )}
      </div>
    </AnimatePresence>
  );
};
