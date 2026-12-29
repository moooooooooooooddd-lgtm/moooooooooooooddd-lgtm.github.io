import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lang } from '../data/portfolio';

interface CinematicPreloaderProps {
  lang: Lang;
}

export const CinematicPreloader: React.FC<CinematicPreloaderProps> = ({ lang }) => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDone(true);
      return;
    }

    const start = performance.now();
    const duration = 780;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 140);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#05070c] px-8 py-10 text-[#f5f7fa]"
          aria-hidden="true"
        >
          <div dir="ltr" className="flex items-center justify-between text-xs text-white/50">
            <span className="font-mono-measure">MOSTAFA GOUDA // STUDIO 3D</span>
            <span className="font-mono-measure">DELTA UNIV · CIVIL × AI</span>
          </div>

          <div className="mx-auto w-full max-w-xl">
            <div className="flex items-end justify-between">
              <span className="text-sm font-medium text-white/70">
                {lang === 'ar' ? 'تجهيز الفضاء التفاعلي ثلاثي الأبعاد' : 'Initializing 3D Spatial Engine'}
              </span>
              <span dir="ltr" className="font-mono-measure text-4xl font-bold tabular-nums sm:text-6xl">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="mt-5 h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-[#4f8bff] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div dir="ltr" className="flex items-center justify-between text-[11px] text-white/40">
            <span className="font-mono-measure">WEBGL · THREE.JS · 60FPS</span>
            <span className="font-mono-measure">31.4419° N · 31.4913° E</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
