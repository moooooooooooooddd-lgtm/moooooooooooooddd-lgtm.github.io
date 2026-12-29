import { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Box,
  Check,
  Copy,
  Cpu,
  FileText,
  Grid3X3,
  Languages,
  Mail,
  MapPin,
  MessageSquare,
  Moon,
  Move3D,
  Sun,
  X,
} from 'lucide-react';
import { AudienceKey, Lang, portfolioData } from './data/portfolio';
import { ArchitecturalScene3D, SceneMode } from './components/ArchitecturalScene3D';
import { CinematicPreloader } from './components/CinematicPreloader';
import { FloatingDock } from './components/FloatingDock';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SpotlightSurface } from './components/SpotlightSurface';
import { TiltCard3D } from './components/TiltCard3D';
import { VideoReelCarousel } from './components/VideoReelCarousel';

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [sceneMode, setSceneMode] = useState<SceneMode>('monolith');
  const [showBanner, setShowBanner] = useState(true);
  const [audience, setAudience] = useState<AudienceKey>('companies');
  const [contactTrack, setContactTrack] = useState<string>('freelance');
  const [senderName, setSenderName] = useState('');
  const [senderNote, setSenderNote] = useState('');
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const activeAudienceTab = useMemo(
    () =>
      portfolioData.audienceLenses.tabs.find((t) => t.key === audience) ??
      portfolioData.audienceLenses.tabs[0],
    [audience]
  );

  const DirectionalArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const sceneModes: { key: SceneMode; label: { ar: string; en: string }; icon: typeof Box }[] = [
    { key: 'monolith', label: { ar: 'الهيكل 3D', en: 'Monolith' }, icon: Box },
    { key: 'blueprint', label: { ar: 'مخطط CAD', en: 'CAD Grid' }, icon: Grid3X3 },
    { key: 'neural', label: { ar: 'تفكيك AI', en: 'AI Core' }, icon: Cpu },
  ];

  const selectedTrackLabel = useMemo(() => {
    const found = portfolioData.contactSection.tracks.find(
      (t) => t.key === contactTrack
    );
    return found ? found.label[lang] : '';
  }, [contactTrack, lang]);

  const buildComposedMessage = () => {
    const greeting =
      lang === 'ar'
        ? `مرحباً مصطفى، أتواصل معك بخصوص: ${selectedTrackLabel}`
        : `Hi Mostafa, reaching out regarding: ${selectedTrackLabel}`;
    const fromLine = senderName.trim()
      ? lang === 'ar'
        ? `\nالاسم / الجهة: ${senderName.trim()}`
        : `\nFrom: ${senderName.trim()}`
      : '';
    const bodyLine = senderNote.trim() ? `\n\n${senderNote.trim()}` : '';
    return `${greeting}${fromLine}${bodyLine}`;
  };

  const handleOpenEmail = () => {
    const subject = encodeURIComponent(
      `${selectedTrackLabel} — ${senderName.trim() || portfolioData.profile.name[lang]}`
    );
    const body = encodeURIComponent(buildComposedMessage());
    window.location.href = `mailto:${portfolioData.profile.email}?subject=${subject}&body=${body}`;
  };

  const handleOpenWhatsapp = () => {
    const text = encodeURIComponent(buildComposedMessage());
    window.open(
      `https://wa.me/${portfolioData.profile.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <CinematicPreloader lang={lang} />

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: lang === 'ar' ? '100% 50%' : '0% 50%' }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[var(--accent)]"
        aria-hidden="true"
      />

      {/* Dismissible Sample Preview Notice */}
      {showBanner && (
        <div className="border-b border-[var(--border)] bg-[var(--bg-elevated)]/90 px-4 py-2 text-xs text-[var(--ink-secondary)]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-2 lg:px-6">
            <p className="leading-relaxed">{portfolioData.previewBanner[lang]}</p>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              aria-label={lang === 'ar' ? 'إخفاء التنبيه' : 'Dismiss notice'}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--border)] hover:text-[var(--ink)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Architectural Glass Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-3 text-[var(--ink)] transition-opacity hover:opacity-80"
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="1"
                y="1"
                width="34"
                height="34"
                rx="8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M9 25V11L15 19L21 11V25"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M27 14V25H23"
                stroke="var(--accent)"
                strokeWidth="1.75"
                strokeLinecap="square"
              />
              <circle cx="27" cy="10.5" r="1.5" fill="var(--accent-2)" />
            </svg>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight">
                {portfolioData.profile.name[lang]}
              </span>
              <span
                dir="ltr"
                className="font-mono-measure block text-[11px] text-[var(--ink-muted)]"
              >
                CIVIL · AI · 3D
              </span>
            </div>
          </a>

          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden items-center gap-7 text-sm font-medium text-[var(--ink-secondary)] md:flex"
          >
            <a href="#works" className="transition-colors hover:text-[var(--ink)]">
              {portfolioData.nav.works[lang]}
            </a>
            <a href="#reels" className="transition-colors hover:text-[var(--ink)]">
              {portfolioData.nav.reels[lang]}
            </a>
            <a href="#capabilities" className="transition-colors hover:text-[var(--ink)]">
              {portfolioData.nav.capabilities[lang]}
            </a>
            <a href="#journey" className="transition-colors hover:text-[var(--ink)]">
              {portfolioData.nav.journey[lang]}
            </a>
            <a href="#contact" className="transition-colors hover:text-[var(--ink)]">
              {portfolioData.nav.contact[lang]}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              <Languages className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={
                theme === 'dark'
                  ? lang === 'ar'
                    ? 'الوضع الفاتح'
                    : 'Switch to light mode'
                  : lang === 'ar'
                  ? 'الوضع الداكن'
                  : 'Switch to dark mode'
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--accent-2)]" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* FIRST VIEWPORT — INTERACTIVE 3D WEBGL ARCHITECTURAL MONUMENT HERO */}
        <section className="relative overflow-hidden pb-16 pt-10 sm:pt-16 lg:pb-24 lg:pt-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
              {/* Left/Start Editorial Column */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="order-2 flex flex-col lg:order-1"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--ink-secondary)]">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 px-3.5 py-1.5 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span>{portfolioData.profile.availability[lang]}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>{portfolioData.profile.location[lang]}</span>
                  </span>
                </div>

                <h1
                  className="mt-7 text-[clamp(2.2rem,4.7vw,4.35rem)] font-extrabold leading-[1.1] tracking-[-0.035em] text-[var(--ink)]"
                  style={{ textWrap: 'balance' }}
                >
                  {portfolioData.profile.headline[lang]}
                </h1>

                <p className="mt-6 max-w-[58ch] text-base leading-[1.85] text-[var(--ink-secondary)] sm:text-lg">
                  {portfolioData.profile.subheadline[lang]}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#works"
                    className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--accent)] px-7 text-sm font-bold text-[var(--accent-ink)] shadow-[0_0_32px_rgba(79,139,255,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_44px_rgba(79,139,255,0.55)] active:translate-y-0"
                  >
                    <span>{portfolioData.heroActions.primary[lang]}</span>
                    <DirectionalArrow className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                  >
                    <span>{portfolioData.heroActions.secondary[lang]}</span>
                  </a>

                  <a
                    href={portfolioData.profile.cvUrl}
                    className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <FileText className="h-4 w-4" />
                    <span>{portfolioData.heroActions.cv[lang]}</span>
                  </a>
                </div>

                {/* Architectural Telemetry Bar */}
                <div className="mt-11 grid grid-cols-2 gap-5 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
                  <div>
                    <span className="block text-xs text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'الجامعة والتخصص' : 'Discipline'}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-[var(--ink)]">
                      {lang === 'ar' ? 'أولى مدني — جامعة الدلتا' : 'Year 1 Civil · Delta Univ.'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'مجال التنفيذ' : 'Focus'}
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-[var(--ink)]">
                      {lang === 'ar' ? 'مشاريع وأتمتة بالـ AI' : 'Applied AI & Web Systems'}
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="block text-xs text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'الإحداثيات' : 'Coordinates'}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono-measure mt-1 inline-block whitespace-nowrap text-xs font-medium text-[var(--ink)] sm:text-[13px]"
                    >
                      {portfolioData.profile.coordinates}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Right/End Real-Time 3D WebGL Interactive Monument Stage */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="order-1 lg:order-2"
              >
                <div className="relative h-[380px] w-full overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)]/80 shadow-[var(--shadow-plate)] backdrop-blur-sm sm:h-[480px] lg:h-[560px]">
                  {/* Ambient radial stage depth glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(79,139,255,0.18), transparent 62%), radial-gradient(circle at 25% 80%, rgba(226,168,107,0.12), transparent 52%)',
                    }}
                  />

                  {/* Architectural HUD corner brackets */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute start-4 top-4 z-10 h-5 w-5 border-s-2 border-t-2 border-[var(--accent)]/60"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute end-4 top-4 z-10 h-5 w-5 border-e-2 border-t-2 border-[var(--accent)]/60"
                  />

                  {/* Top Live 3D Telemetry Bar */}
                  <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
                    <span
                      dir="ltr"
                      className="font-mono-measure inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg)]/75 px-2.5 py-1 text-[10px] text-[var(--ink-secondary)] backdrop-blur-md sm:px-3 sm:text-[11px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      LIVE WEBGL · 3D
                    </span>

                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--bg)]/75 px-2.5 py-1 text-[10px] text-[var(--ink-secondary)] backdrop-blur-md sm:px-3 sm:text-[11px]">
                      <Move3D className="h-3.5 w-3.5 shrink-0 text-[var(--accent-2)]" />
                      <span>{lang === 'ar' ? 'اسحب للتدوير' : 'Drag to orbit'}</span>
                    </span>
                  </div>

                  {/* Interactive Three.js WebGL Canvas */}
                  <ArchitecturalScene3D
                    mode={sceneMode}
                    theme={theme}
                    ariaLabel={
                      lang === 'ar'
                        ? 'مجسم ثلاثي الأبعاد تفاعلي يجمع بين هيكل معماري ونواة ذكاء اصطناعي — اسحب للتدوير'
                        : 'Interactive 3D architectural monument and AI neural core — drag to rotate'
                    }
                  />

                  {/* Bottom Interactive 3D Mode Switcher HUD */}
                  <div className="absolute inset-x-3 bottom-4 z-10 flex justify-center sm:inset-x-4">
                    <div
                      role="tablist"
                      aria-label={lang === 'ar' ? 'أوضاع العرض ثلاثي الأبعاد' : '3D view modes'}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/85 p-1 shadow-xl backdrop-blur-xl sm:p-1.5"
                    >
                      {sceneModes.map((m) => {
                        const Icon = m.icon;
                        const active = sceneMode === m.key;
                        return (
                          <button
                            key={m.key}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSceneMode(m.key)}
                            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all sm:px-3.5 sm:py-2 sm:text-xs ${
                              active
                                ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-sm'
                                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            <span>{m.label[lang]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SPATIAL BENTO IDENTITY + AUDIENCE LENS SWITCHER */}
        <section
          className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/45 py-20 sm:py-28"
          aria-labelledby="audience-heading"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2
                id="audience-heading"
                className="text-3xl font-extrabold tracking-tight sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                {portfolioData.audienceLenses.heading[lang]}
              </h2>

              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label={portfolioData.audienceLenses.heading[lang]}
              >
                {portfolioData.audienceLenses.tabs.map((tab) => {
                  const selected = audience === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setAudience(tab.key)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_24px_rgba(79,139,255,0.3)]'
                          : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric 12-Col Spatial Bento Grid: Portrait Plate + Active Audience Panel */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <TiltCard3D
                maxTilt={5}
                className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-3 lg:col-span-4"
              >
                <div className="relative z-10 aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--bg-plate)]">
                  <img
                    src={portfolioData.profile.portrait}
                    alt={portfolioData.profile.name[lang]}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 text-white">
                    <span className="block text-base font-bold">
                      {portfolioData.profile.name[lang]}
                    </span>
                    <span className="mt-0.5 block text-xs text-white/75">
                      {lang === 'ar'
                        ? 'هندسة مدني — جامعة الدلتا'
                        : 'Civil Engineering · Delta University'}
                    </span>
                  </div>
                </div>
              </TiltCard3D>

              <SpotlightSurface className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-10 lg:col-span-8">
                <motion.div
                  key={`${audience}-${lang}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-full flex-col justify-between gap-8"
                >
                  <div>
                    <h3 className="text-2xl font-extrabold leading-snug text-[var(--ink)] sm:text-3xl">
                      {activeAudienceTab.title[lang]}
                    </h3>
                    <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                      {activeAudienceTab.body[lang]}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
                    {activeAudienceTab.highlights[lang].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/70 p-4 text-sm leading-relaxed text-[var(--ink)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <a
                      href={audience === 'community' ? '#reels' : '#contact'}
                      onClick={() => {
                        if (audience === 'companies') setContactTrack('hiring');
                        if (audience === 'clients') setContactTrack('freelance');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] transition-opacity hover:opacity-85"
                    >
                      <span>{activeAudienceTab.cta[lang]}</span>
                      <DirectionalArrow className="h-4 w-4" />
                    </a>
                    <span dir="ltr" className="font-mono-measure text-xs text-[var(--ink-muted)]">
                      {audience.toUpperCase()}
                    </span>
                  </div>
                </motion.div>
              </SpotlightSurface>
            </div>
          </div>
        </section>

        {/* SELECTED WORKS MONOGRAPH (3D TILT CARDS + CASE STUDY MODAL) */}
        <ProjectShowcase lang={lang} />

        {/* INTERACTIVE VIDEO REELS (UPGRADED 0XWO1VREEN MECHANICS + CINEMA LIGHTBOX) */}
        <VideoReelCarousel lang={lang} />

        {/* CAPABILITIES & ARCHITECTURAL LEDGER */}
        <section
          id="capabilities"
          className="border-t border-[var(--border)] py-24 sm:py-32"
          aria-labelledby="capabilities-heading"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-2xl">
              <h2
                id="capabilities-heading"
                className="text-3xl font-extrabold tracking-tight sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {portfolioData.capabilitiesSection.heading[lang]}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                {portfolioData.capabilitiesSection.subtitle[lang]}
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {portfolioData.capabilities.map((group) => (
                <SpotlightSurface
                  key={group.id}
                  className="flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-7 sm:p-9"
                >
                  <div className="relative z-10">
                    <h3 className="text-xl font-extrabold text-[var(--ink)] sm:text-2xl">
                      {group.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {group.description[lang]}
                    </p>

                    <div className="mt-6 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                      {group.items.map((item) => (
                        <div
                          key={item.name.en}
                          className="group flex items-start justify-between gap-4 py-5 transition-colors"
                        >
                          <div>
                            <h4 className="text-base font-semibold text-[var(--ink)]">
                              {item.name[lang]}
                            </h4>
                            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                              {item.detail[lang]}
                            </p>
                          </div>
                          <span
                            dir="ltr"
                            className="font-mono-measure shrink-0 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                          >
                            {item.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </SpotlightSurface>
              ))}
            </div>
          </div>

          {/* Kinetic Architectural Ticker */}
          <div
            dir="ltr"
            className="marquee-shell mt-16 overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)]/65 py-4"
            aria-label="Tools and competencies"
          >
            <div className="marquee-track flex items-center gap-8">
              {[...portfolioData.toolsTicker, ...portfolioData.toolsTicker].map(
                (tool, i) => (
                  <span
                    key={`${tool}-${i}`}
                    className="flex items-center gap-8 whitespace-nowrap text-sm font-medium tracking-wide text-[var(--ink-secondary)]"
                  >
                    <span>{tool}</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                    />
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        {/* ACADEMIC & PRACTICAL TIMELINE */}
        <section
          id="journey"
          className="border-t border-[var(--border)] py-24 sm:py-28"
          aria-labelledby="journey-heading"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <h2
              id="journey-heading"
              className="text-3xl font-extrabold tracking-tight sm:text-5xl"
            >
              {portfolioData.journeySection.heading[lang]}
            </h2>

            <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {portfolioData.milestones.map((m) => (
                <div
                  key={m.title.en}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[200px_1fr_1.3fr] md:items-baseline md:gap-8"
                >
                  <span
                    dir="ltr"
                    className="font-mono-measure inline-block text-xs font-semibold text-[var(--accent)]"
                  >
                    {m.period}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--ink)]">
                      {m.title[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {m.organization[lang]}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                    {m.summary[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & QUICK BRIEF COMPOSER */}
        <section
          id="contact"
          className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/60 py-24 sm:py-32"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              <div>
                <h2
                  id="contact-heading"
                  className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl"
                  style={{ textWrap: 'balance' }}
                >
                  {portfolioData.contactSection.heading[lang]}
                </h2>
                <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                  {portfolioData.contactSection.subtitle[lang]}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4 text-[var(--ink-muted)]" />
                    )}
                    <span dir="ltr" className="font-mono-measure text-xs">
                      {copied
                        ? portfolioData.contactSection.copied[lang]
                        : portfolioData.profile.email}
                    </span>
                  </button>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--border)] pt-7">
                  {portfolioData.profile.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>{soc.label}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>

              <SpotlightSurface className="rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8">
                <div className="relative z-10 space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {portfolioData.contactSection.tracks.map((tr) => {
                      const active = contactTrack === tr.key;
                      return (
                        <button
                          key={tr.key}
                          type="button"
                          onClick={() => setContactTrack(tr.key)}
                          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                              : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {tr.label[lang]}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label
                      htmlFor="sender-name"
                      className="mb-2 block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {portfolioData.contactSection.namePlaceholder[lang]}
                    </label>
                    <input
                      id="sender-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={portfolioData.contactSection.namePlaceholder[lang]}
                      className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sender-note"
                      className="mb-2 block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      {lang === 'ar' ? 'تفاصيل الرسالة' : 'Message'}
                    </label>
                    <textarea
                      id="sender-note"
                      rows={4}
                      value={senderNote}
                      onChange={(e) => setSenderNote(e.target.value)}
                      placeholder={portfolioData.contactSection.messagePlaceholder[lang]}
                      className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleOpenEmail}
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-ink)] shadow-[0_0_24px_rgba(79,139,255,0.3)] transition-opacity hover:opacity-90"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{portfolioData.contactSection.sendEmail[lang]}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenWhatsapp}
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                    >
                      <MessageSquare className="h-4 w-4 text-[var(--accent)]" />
                      <span>{portfolioData.contactSection.sendWhatsapp[lang]}</span>
                    </button>
                  </div>
                </div>
              </SpotlightSurface>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-10 pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-[var(--ink-muted)] sm:flex-row lg:px-10">
          <p>{portfolioData.contactSection.footerNote[lang]}</p>
          <p dir="ltr" className="font-mono-measure">
            © {new Date().getFullYear()} MOSTAFA GOUDA
          </p>
        </div>
      </footer>

      <FloatingDock
        lang={lang}
        theme={theme}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
    </div>
  );
}
