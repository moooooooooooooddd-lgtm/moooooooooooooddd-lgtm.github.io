import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Languages,
  Mail,
  MapPin,
  MessageSquare,
  Moon,
  Sun,
} from 'lucide-react';
import { AudienceKey, Lang, portfolioData } from './data/portfolio';
import { AmbientWebGLBackdrop } from './components/AmbientWebGLBackdrop';
import { FloatingDock } from './components/FloatingDock';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SpotlightSurface } from './components/SpotlightSurface';
import { TiltCard3D } from './components/TiltCard3D';
import { VideoReelCarousel } from './components/VideoReelCarousel';

const HERO_ROLES = {
  ar: [
    'طالب هندسة مدني — جامعة الدلتا',
    'بناء مشاريع وأنظمة بالذكاء الاصطناعي',
    'صانع محتوى تعليمي وتقني',
  ],
  en: [
    'Civil Engineering Student — Delta University',
    'AI Systems & Practical Web Builder',
    'Technical & Educational Content Creator',
  ],
};

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [roleIdx, setRoleIdx] = useState(0);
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

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % HERO_ROLES.ar.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  const activeAudienceTab = useMemo(
    () =>
      portfolioData.audienceLenses.tabs.find((t) => t.key === audience) ??
      portfolioData.audienceLenses.tabs[0],
    [audience]
  );

  const DirectionalArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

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
      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: lang === 'ar' ? '100% 50%' : '0% 50%' }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[var(--accent)]"
        aria-hidden="true"
      />

      {/* Clean Glass Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-18 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-3 text-[var(--ink)] transition-opacity hover:opacity-85"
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
                rx="9"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M9 25V11L15 19L21 11V25"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M27 14V25H23"
                stroke="var(--accent)"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
              <circle cx="27" cy="10.5" r="1.5" fill="var(--accent-2)" />
            </svg>
            <div className="leading-tight">
              <span className="block text-sm font-bold">
                {portfolioData.profile.name[lang]}
              </span>
              <span
                dir="ltr"
                className="font-mono-measure block text-[11px] text-[var(--ink-muted)]"
              >
                CIVIL · AI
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
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:h-10"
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:h-10 sm:w-10"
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
        {/* PERSONAL HERO — SEAMLESS FULL-BLEED 3D WEBGL WAVE BEHIND PORTRAIT & IDENTITY */}
        <section className="relative overflow-hidden pb-20 pt-8 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20">
          {/* Full-bleed seamless Three.js 3D architectural wave horizon */}
          <AmbientWebGLBackdrop theme={theme} />

          {/* Soft bottom gradient fade into next section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg)] to-transparent"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.85fr] lg:gap-14">
              {/* Personal Portrait — THE STAR OF THE HERO */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="order-1 mx-auto w-full max-w-[290px] sm:max-w-[380px] lg:order-2 lg:max-w-[430px]"
              >
                <div className="relative">
                  {/* Soft ambient halo behind portrait */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-[2.5rem] opacity-70 blur-3xl"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 35%, rgba(59,130,246,0.34), transparent 68%)',
                    }}
                  />

                  <TiltCard3D
                    maxTilt={5}
                    className="relative overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 p-2.5 shadow-[var(--shadow-plate)] backdrop-blur-md"
                  >
                    <div className="relative z-10 aspect-[1/1] w-full overflow-hidden rounded-[1.5rem] bg-[var(--bg-plate)] sm:aspect-[4/5]">
                      <img
                        src={portfolioData.profile.portrait}
                        alt={portfolioData.profile.name[lang]}
                        className="h-full w-full object-cover object-[50%_28%]"
                      />
                      {/* Bottom cinematic fade & live badge */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 text-white">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <span className="block text-base font-bold">
                              {portfolioData.profile.name[lang]}
                            </span>
                            <span className="mt-0.5 block text-xs text-white/80">
                              {lang === 'ar'
                                ? 'أولى مدني · جامعة الدلتا'
                                : 'Year 1 Civil · Delta Univ.'}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[11px] backdrop-blur-md">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span>{lang === 'ar' ? 'متاح' : 'Open'}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </TiltCard3D>
                </div>
              </motion.div>

              {/* Personal Name, Rotating Role, Bio & Direct Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="order-2 flex flex-col lg:order-1"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--ink-secondary)]">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/85 px-3.5 py-1.5 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    <span>{portfolioData.profile.availability[lang]}</span>
                  </span>
                </div>

                {/* Big Personal Name — crisp Arabic line-height & zero negative tracking */}
                <h1
                  className={`mt-6 font-black text-[var(--ink)] ${
                    lang === 'ar'
                      ? 'text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.28] tracking-normal'
                      : 'text-[clamp(2.6rem,5.8vw,4.8rem)] leading-[1.08] tracking-[-0.03em]'
                  }`}
                >
                  {portfolioData.profile.name[lang]}
                </h1>

                {/* Animated Rotating Role Line */}
                <div className="mt-3 min-h-[2.25rem] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={`${lang}-${roleIdx}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="text-lg font-bold leading-relaxed text-[var(--accent-2)] sm:text-2xl"
                    >
                      {HERO_ROLES[lang][roleIdx]}
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Clear Human Bio */}
                <p className="mt-5 max-w-[58ch] text-base leading-[1.9] text-[var(--ink-secondary)] sm:text-lg">
                  {portfolioData.profile.subheadline[lang]}
                </p>

                {/* Location metadata */}
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ink-muted)] sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[var(--accent)]" />
                    <span>{portfolioData.profile.location[lang]}</span>
                  </span>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#works"
                    className="group inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-bold text-[var(--accent-ink)] shadow-[0_0_28px_rgba(59,130,246,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_40px_rgba(59,130,246,0.55)]"
                  >
                    <span>{portfolioData.heroActions.primary[lang]}</span>
                    <DirectionalArrow className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 px-6 text-sm font-semibold text-[var(--ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)]"
                  >
                    <span>{portfolioData.heroActions.secondary[lang]}</span>
                  </a>

                  <a
                    href={portfolioData.profile.cvUrl}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  >
                    <FileText className="h-4 w-4 text-[var(--accent)]" />
                    <span>{portfolioData.heroActions.cv[lang]}</span>
                  </a>
                </div>

                {/* Direct Social Links Row right in Hero */}
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-6">
                  {portfolioData.profile.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-2)]"
                    >
                      <span>{soc.label}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* AUDIENCE VALUE SWITCHER — COMPANIES / FREELANCE CLIENTS / EDUCATIONAL COMMUNITY */}
        <section
          className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/45 py-20 sm:py-24"
          aria-labelledby="audience-heading"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2
                id="audience-heading"
                className={`font-extrabold ${
                  lang === 'ar'
                    ? 'text-2xl leading-[1.4] sm:text-4xl'
                    : 'text-2xl tracking-tight sm:text-4xl'
                }`}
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
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_24px_rgba(59,130,246,0.3)]'
                          : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <SpotlightSurface className="mt-9 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-10">
              <motion.div
                key={`${audience}-${lang}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center"
              >
                <div>
                  <h3 className="text-xl font-extrabold leading-[1.45] text-[var(--ink)] sm:text-3xl">
                    {activeAudienceTab.title[lang]}
                  </h3>
                  <p className="mt-4 max-w-[60ch] text-base leading-[1.85] text-[var(--ink-secondary)]">
                    {activeAudienceTab.body[lang]}
                  </p>
                  <div className="mt-6">
                    <a
                      href={audience === 'community' ? '#reels' : '#contact'}
                      onClick={() => {
                        if (audience === 'companies') setContactTrack('hiring');
                        if (audience === 'clients') setContactTrack('freelance');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-2)] transition-opacity hover:opacity-85"
                    >
                      <span>{activeAudienceTab.cta[lang]}</span>
                      <DirectionalArrow className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {activeAudienceTab.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-4 text-sm leading-relaxed text-[var(--ink)] sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </SpotlightSurface>
          </div>
        </section>

        {/* SELECTED WORKS (3D TILT CARDS + CASE STUDY MODAL) */}
        <ProjectShowcase lang={lang} />

        {/* INTERACTIVE VIDEO REELS (SMOOTH HOVER-TO-PLAY + EDGE SCROLL + CINEMA LIGHTBOX) */}
        <VideoReelCarousel lang={lang} />

        {/* CAPABILITIES & AI STACK */}
        <section
          id="capabilities"
          className="border-t border-[var(--border)] py-24 sm:py-28"
          aria-labelledby="capabilities-heading"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="max-w-2xl">
              <h2
                id="capabilities-heading"
                className={`font-extrabold ${
                  lang === 'ar'
                    ? 'text-3xl leading-[1.35] sm:text-5xl'
                    : 'text-3xl tracking-tight sm:text-5xl'
                }`}
              >
                {portfolioData.capabilitiesSection.heading[lang]}
              </h2>
              <p className="mt-4 text-base leading-[1.85] text-[var(--ink-secondary)] sm:text-lg">
                {portfolioData.capabilitiesSection.subtitle[lang]}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {portfolioData.capabilities.map((group) => (
                <SpotlightSurface
                  key={group.id}
                  className="flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-6 sm:p-9"
                >
                  <div className="relative z-10">
                    <h3 className="text-xl font-extrabold leading-snug text-[var(--ink)] sm:text-2xl">
                      {group.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {group.description[lang]}
                    </p>

                    <div className="mt-6 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                      {group.items.map((item) => (
                        <div
                          key={item.name.en}
                          className="group flex items-start justify-between gap-4 py-5"
                        >
                          <div>
                            <h4 className="text-base font-bold text-[var(--ink)]">
                              {item.name[lang]}
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {item.detail[lang]}
                            </p>
                          </div>
                          <span
                            dir="ltr"
                            className="font-mono-measure shrink-0 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent-2)]"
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

          {/* Kinetic Ticker */}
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
                    className="flex items-center gap-8 whitespace-nowrap text-sm font-medium text-[var(--ink-secondary)]"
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

        {/* TIMELINE */}
        <section
          id="journey"
          className="border-t border-[var(--border)] py-20 sm:py-28"
          aria-labelledby="journey-heading"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <h2
              id="journey-heading"
              className={`font-extrabold ${
                lang === 'ar'
                  ? 'text-3xl leading-[1.35] sm:text-5xl'
                  : 'text-3xl tracking-tight sm:text-5xl'
              }`}
            >
              {portfolioData.journeySection.heading[lang]}
            </h2>

            <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {portfolioData.milestones.map((m) => (
                <div
                  key={m.title.en}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[180px_1fr_1.3fr] md:items-baseline md:gap-8"
                >
                  <span
                    dir="ltr"
                    className="font-mono-measure inline-block text-xs font-semibold text-[var(--accent-2)]"
                  >
                    {m.period}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold leading-snug text-[var(--ink)]">
                      {m.title[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {m.organization[lang]}
                    </p>
                  </div>
                  <p className="text-sm leading-[1.85] text-[var(--ink-secondary)] sm:text-base">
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
          className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/55 py-24 sm:py-32"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              <div>
                <h2
                  id="contact-heading"
                  className={`font-extrabold ${
                    lang === 'ar'
                      ? 'text-3xl leading-[1.35] sm:text-5xl'
                      : 'text-3xl leading-tight tracking-tight sm:text-5xl'
                  }`}
                >
                  {portfolioData.contactSection.heading[lang]}
                </h2>
                <p className="mt-5 max-w-[52ch] text-base leading-[1.85] text-[var(--ink-secondary)] sm:text-lg">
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
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-2)]"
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
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-ink)] shadow-[0_0_24px_rgba(59,130,246,0.3)] transition-opacity hover:opacity-90"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{portfolioData.contactSection.sendEmail[lang]}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenWhatsapp}
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                    >
                      <MessageSquare className="h-4 w-4 text-[var(--accent-2)]" />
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
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-xs text-[var(--ink-muted)] sm:flex-row sm:px-6 lg:px-10">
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
