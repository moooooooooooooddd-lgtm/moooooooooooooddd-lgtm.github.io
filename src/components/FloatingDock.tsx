import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Film,
  Home,
  Languages,
  Layers,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { Lang, portfolioData } from '../data/portfolio';

interface FloatingDockProps {
  lang: Lang;
  theme: 'light' | 'dark';
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#top', label: lang === 'ar' ? 'الرئيسية' : 'Home', icon: Home },
    { href: '#works', label: portfolioData.nav.works[lang], icon: Briefcase },
    { href: '#reels', label: portfolioData.nav.reels[lang], icon: Film },
    { href: '#capabilities', label: portfolioData.nav.capabilities[lang], icon: Layers },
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
          <div className="flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/92 px-2.5 py-2 shadow-2xl backdrop-blur-xl">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-all hover:bg-[var(--bg-plate)] hover:text-[var(--ink)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}

            <span className="mx-1 h-5 w-px bg-[var(--border-strong)]" aria-hidden="true" />

            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
              title={lang === 'ar' ? 'English' : 'العربية'}
              className="flex h-10 items-center gap-1 rounded-full px-3 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-plate)] hover:text-[var(--ink)]"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Dark mode' : 'Light mode'}
              title={theme === 'light' ? 'Dark mode' : 'Light mode'}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-plate)] hover:text-[var(--ink)]"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};
