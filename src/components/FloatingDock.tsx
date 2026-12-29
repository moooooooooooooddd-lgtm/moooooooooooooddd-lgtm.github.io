import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Film,
  Home,
  Languages,
  Layers,
  Mail,
  Pause,
  Play,
} from 'lucide-react';
import { Lang, portfolioData } from '../data/portfolio';

interface FloatingDockProps {
  lang: Lang;
  bgPlaying: boolean;
  onToggleLang: () => void;
  onToggleVideo: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  lang,
  bgPlaying,
  onToggleLang,
  onToggleVideo,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#top', label: lang === 'ar' ? 'الرئيسية' : 'Home', icon: Home },
    { href: '#works', label: portfolioData.nav.works[lang], icon: Briefcase },
    { href: '#capabilities', label: portfolioData.nav.capabilities[lang], icon: Layers },
    { href: '#reels', label: portfolioData.nav.reels[lang], icon: Film },
    { href: '#contact', label: portfolioData.nav.contact[lang], icon: Mail },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label={lang === 'ar' ? 'تنقل سريع' : 'Quick navigation'}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
        >
          <div className="flex items-center gap-1 rounded-full border border-white/18 bg-[#070b14]/88 px-2.5 py-2 shadow-2xl backdrop-blur-xl">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-all hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <span className="mx-1 h-5 w-px bg-white/15" aria-hidden="true" />

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              title={lang === 'ar' ? 'English' : 'العربية'}
              className="flex h-10 items-center gap-1 rounded-full px-3 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Languages className="h-3.5 w-3.5 text-[var(--accent-2)]" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleVideo}
              aria-label={bgPlaying ? 'Pause background video' : 'Play background video'}
              title={bgPlaying ? 'Pause background video' : 'Play background video'}
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {bgPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
