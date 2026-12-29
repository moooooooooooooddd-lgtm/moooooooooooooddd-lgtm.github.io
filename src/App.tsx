import { useEffect, useMemo, useRef, useState } from 'react';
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
  Pause,
  Play,
} from 'lucide-react';
import { AudienceKey, Lang, portfolioData } from './data/portfolio';
import { FloatingDock } from './components/FloatingDock';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SpotlightSurface } from './components/SpotlightSurface';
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
  const [roleIdx, setRoleIdx] = useState(0);
  const [bgPlaying, setBgPlaying] = useState(true);
  const [audience, setAudience] = useState<AudienceKey>('companies');
  const [contactTrack, setContactTrack] = useState<string>('freelance');
  const [senderName, setSenderName] = useState('');
  const [senderNote, setSenderNote] = useState('');
  const [copied, setCopied] = useState(false);

  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = 'dark';
  }, [lang]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % HERO_ROLES.ar.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  const toggleBgVideo = () => {
    const v = bgVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setBgPlaying(true);
    } else {
      v.pause();
      setBgPlaying(false);
    }
  };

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
    <div id="top" className="relative min-h-screen bg-[#050811] text-white">
      {/* ====================================================================
          FIXED FULL-SCREEN CINEMATIC VIDEO BACKGROUND (SUBJECT DEAD-CENTER)
          Swap public/videos/hero-cinema.mp4 with your own Veo 3 video anytime!
         ==================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050811]"
      >
        <video
          ref={bgVideoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={portfolioData.profile.heroPoster}
          src={portfolioData.profile.heroVideo}
          className="h-full w-full object-cover object-[50%_22%]"
        />

        {/* Side vignettes keep Left/Right text razor-sharp while Center stays crystal clear */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,8,17,0.82) 0%, rgba(5,8,17,0.34) 26%, rgba(5,8,17,0.04) 50%, rgba(5,8,17,0.34) 74%, rgba(5,8,17,0.82) 100%)',
          }}
        />
        {/* Mobile vertical gradient keeps top face bright and lower cards deeply readable */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,8,17,0.35) 0%, rgba(5,8,17,0.08) 28%, rgba(5,8,17,0.72) 56%, rgba(5,8,17,0.92) 100%)',
          }}
        />
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: lang === 'ar' ? '100% 50%' : '0% 50%' }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-[var(--accent)]"
        aria-hidden="true"
      />

      {/* Minimal Translucent Glass Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#050811]/55 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex items-center gap-3 text-white transition-opacity hover:opacity-85"
          >
            <svg
              width="32"
              height="32"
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
                stroke="var(--accent-2)"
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
                className="font-mono-measure block text-[10px] text-slate-300"
              >
                CIVIL · AI
              </span>
            </div>
          </a>

          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden items-center gap-7 text-sm font-medium text-slate-200 md:flex"
          >
            <a href="#works" className="transition-colors hover:text-white">
              {portfolioData.nav.works[lang]}
            </a>
            <a href="#reels" className="transition-colors hover:text-white">
              {portfolioData.nav.reels[lang]}
            </a>
            <a href="#capabilities" className="transition-colors hover:text-white">
              {portfolioData.nav.capabilities[lang]}
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              {portfolioData.nav.contact[lang]}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleBgVideo}
              aria-label={
                bgPlaying
                  ? lang === 'ar'
                    ? 'إيقاف حركة الخلفية'
                    : 'Pause background video'
                  : lang === 'ar'
                  ? 'تشغيل حركة الخلفية'
                  : 'Play background video'
              }
              title={
                bgPlaying
                  ? lang === 'ar'
                    ? 'إيقاف حركة الخلفية'
                    : 'Pause video'
                  : lang === 'ar'
                  ? 'تشغيل حركة الخلفية'
                  : 'Play video'
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 backdrop-blur-md transition-colors hover:border-[var(--accent-2)] hover:text-white"
            >
              {bgPlaying ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[var(--accent-2)]"
            >
              <Languages className="h-3.5 w-3.5 text-[var(--accent-2)]" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* ====================================================================
            BAND 1: HERO — LEFT & RIGHT GLASS WINGS, 100% OPEN CENTER FOR SUBJECT
           ==================================================================== */}
        <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-end px-4 pb-10 pt-[38svh] sm:px-6 lg:justify-center lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,390px)_1fr_minmax(0,370px)] lg:items-center">
            {/* START WING (Right in Arabic / Left in English): Name, Role, Bio, Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/12 bg-[#060a14]/70 p-6 shadow-2xl backdrop-blur-xl sm:p-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{portfolioData.profile.availability[lang]}</span>
              </span>

              <h1
                className={`mt-4 whitespace-nowrap font-black text-white ${
                  lang === 'ar'
                    ? 'text-[clamp(1.95rem,3.2vw,2.65rem)] leading-[1.3] tracking-normal'
                    : 'text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.03em]'
                }`}
              >
                {portfolioData.profile.name[lang]}
              </h1>

              <div className="mt-2 min-h-[2rem] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${lang}-${roleIdx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="text-base font-bold leading-relaxed text-[var(--accent-2)] sm:text-lg"
                  >
                    {HERO_ROLES[lang][roleIdx]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="mt-4 text-sm leading-[1.9] text-slate-200 sm:text-[15px]">
                {portfolioData.profile.subheadline[lang]}
              </p>

              <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-2)]" />
                <span>{portfolioData.profile.location[lang]}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href="#works"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-white shadow-[0_0_26px_rgba(59,130,246,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(59,130,246,0.65)]"
                >
                  <span>{portfolioData.heroActions.primary[lang]}</span>
                  <DirectionalArrow className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:border-[var(--accent-2)] hover:bg-white/10"
                >
                  <span>{portfolioData.heroActions.secondary[lang]}</span>
                </a>
              </div>
            </motion.div>

            {/* OPEN CENTER CHANNEL — 100% CLEAR OVER THE PERSON IN THE VIDEO */}
            <div className="hidden lg:block" aria-hidden="true" />

            {/* END WING (Left in Arabic / Right in English): Audience Lens + CV + Direct Links */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/12 bg-[#060a14]/70 p-6 shadow-2xl backdrop-blur-xl sm:p-7"
            >
              {/* Quick Audience Tabs */}
              <div
                className="flex flex-wrap gap-1.5"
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
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                          : 'border-white/12 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={`${audience}-${lang}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-5"
              >
                <h2 className="text-base font-extrabold leading-[1.45] text-white sm:text-lg">
                  {activeAudienceTab.title[lang]}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {activeAudienceTab.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-200 sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-2)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <a
                  href={portfolioData.profile.cvUrl}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[var(--accent-2)]"
                >
                  <FileText className="h-3.5 w-3.5 text-[var(--accent-2)]" />
                  <span>{portfolioData.heroActions.cv[lang]}</span>
                </a>

                <div className="flex flex-wrap items-center gap-3">
                  {portfolioData.profile.socials.slice(0, 3).map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-[var(--accent-2)]"
                    >
                      <span>{soc.label}</span>
                      <DirectionalArrow className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ====================================================================
            BAND 2: SELECTED WORKS — LEFT & RIGHT WINGS, OPEN CENTER
           ==================================================================== */}
        <ProjectShowcase lang={lang} />

        {/* ====================================================================
            BAND 3: CAPABILITIES & TIMELINE — LEFT & RIGHT WINGS, OPEN CENTER
           ==================================================================== */}
        <section
          id="capabilities"
          className="relative py-16 sm:py-24"
          aria-labelledby="capabilities-heading"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_1fr_minmax(0,400px)] lg:items-start">
              {/* Start Wing: Capabilities Ledger */}
              <SpotlightSurface className="rounded-3xl border border-white/12 bg-[#070b14]/76 p-6 backdrop-blur-xl sm:p-7">
                <div className="relative z-10">
                  <h2
                    id="capabilities-heading"
                    className={`font-extrabold text-white ${
                      lang === 'ar'
                        ? 'text-2xl leading-[1.38] sm:text-3xl'
                        : 'text-2xl tracking-tight sm:text-3xl'
                    }`}
                  >
                    {portfolioData.capabilitiesSection.heading[lang]}
                  </h2>
                  <p className="mt-2 text-sm leading-[1.8] text-slate-300">
                    {portfolioData.capabilitiesSection.subtitle[lang]}
                  </p>

                  <div className="mt-6 space-y-6">
                    {portfolioData.capabilities.map((group) => (
                      <div key={group.id}>
                        <h3 className="text-sm font-bold text-[var(--accent-2)]">
                          {group.title[lang]}
                        </h3>
                        <div className="mt-3 divide-y divide-white/10 border-y border-white/10">
                          {group.items.map((item) => (
                            <div
                              key={item.name.en}
                              className="flex items-start justify-between gap-3 py-3.5"
                            >
                              <div>
                                <h4 className="text-sm font-bold text-white">
                                  {item.name[lang]}
                                </h4>
                                <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                                  {item.detail[lang]}
                                </p>
                              </div>
                              <span
                                dir="ltr"
                                className="font-mono-measure shrink-0 rounded border border-white/12 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300"
                              >
                                {item.tag}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightSurface>

              {/* Open Center Channel over the Person */}
              <div className="hidden lg:block" aria-hidden="true" />

              {/* End Wing: Timeline + Tools Stack */}
              <SpotlightSurface
                id="journey"
                className="rounded-3xl border border-white/12 bg-[#070b14]/76 p-6 backdrop-blur-xl sm:p-7"
              >
                <div className="relative z-10">
                  <h2
                    className={`font-extrabold text-white ${
                      lang === 'ar'
                        ? 'text-2xl leading-[1.38] sm:text-3xl'
                        : 'text-2xl tracking-tight sm:text-3xl'
                    }`}
                  >
                    {portfolioData.journeySection.heading[lang]}
                  </h2>

                  <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
                    {portfolioData.milestones.map((m) => (
                      <div key={m.title.en} className="py-5">
                        <span
                          dir="ltr"
                          className="font-mono-measure inline-block text-[11px] font-semibold text-[var(--accent-2)]"
                        >
                          {m.period}
                        </span>
                        <h3 className="mt-1.5 text-base font-bold leading-snug text-white">
                          {m.title[lang]}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {m.organization[lang]}
                        </p>
                        <p className="mt-2 text-xs leading-[1.85] text-slate-300 sm:text-sm">
                          {m.summary[lang]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {portfolioData.toolsTicker.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-measure rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] text-slate-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightSurface>
            </div>
          </div>
        </section>

        {/* ====================================================================
            BAND 4: INTERACTIVE VIDEO REELS (0XWO1VREEN MECHANICS + LIGHTBOX)
           ==================================================================== */}
        <VideoReelCarousel lang={lang} />

        {/* ====================================================================
            BAND 5: CONTACT — LEFT & RIGHT WINGS, OPEN CENTER
           ==================================================================== */}
        <section
          id="contact"
          className="relative py-20 sm:py-28"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_1fr_minmax(0,410px)] lg:items-center">
              {/* Start Wing: Direct Contact Info & Socials */}
              <div className="rounded-3xl border border-white/12 bg-[#070b14]/78 p-6 backdrop-blur-xl sm:p-8">
                <h2
                  id="contact-heading"
                  className={`font-extrabold text-white ${
                    lang === 'ar'
                      ? 'text-2xl leading-[1.4] sm:text-4xl'
                      : 'text-2xl leading-tight tracking-tight sm:text-4xl'
                  }`}
                >
                  {portfolioData.contactSection.heading[lang]}
                </h2>
                <p className="mt-4 text-sm leading-[1.85] text-slate-300 sm:text-base">
                  {portfolioData.contactSection.subtitle[lang]}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-medium text-white transition-colors hover:border-[var(--accent-2)]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4 text-slate-400" />
                    )}
                    <span dir="ltr" className="font-mono-measure text-xs">
                      {copied
                        ? portfolioData.contactSection.copied[lang]
                        : portfolioData.profile.email}
                    </span>
                  </button>
                </div>

                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-white/10 pt-6">
                  {portfolioData.profile.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 transition-colors hover:text-[var(--accent-2)]"
                    >
                      <span>{soc.label}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Open Center Channel */}
              <div className="hidden lg:block" aria-hidden="true" />

              {/* End Wing: Quick Brief Composer */}
              <SpotlightSurface className="rounded-3xl border border-white/12 bg-[#070b14]/78 p-6 backdrop-blur-xl sm:p-8">
                <div className="relative z-10 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {portfolioData.contactSection.tracks.map((tr) => {
                      const active = contactTrack === tr.key;
                      return (
                        <button
                          key={tr.key}
                          type="button"
                          onClick={() => setContactTrack(tr.key)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                              : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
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
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      {portfolioData.contactSection.namePlaceholder[lang]}
                    </label>
                    <input
                      id="sender-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={portfolioData.contactSection.namePlaceholder[lang]}
                      className="h-11 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-slate-400 focus:border-[var(--accent-2)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="sender-note"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      {lang === 'ar' ? 'تفاصيل الرسالة' : 'Message'}
                    </label>
                    <textarea
                      id="sender-note"
                      rows={3}
                      value={senderNote}
                      onChange={(e) => setSenderNote(e.target.value)}
                      placeholder={portfolioData.contactSection.messagePlaceholder[lang]}
                      className="w-full resize-none rounded-xl border border-white/15 bg-white/5 p-3.5 text-sm leading-relaxed text-white placeholder:text-slate-400 focus:border-[var(--accent-2)] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleOpenEmail}
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 text-xs font-bold text-white shadow-[0_0_24px_rgba(59,130,246,0.35)] transition-opacity hover:opacity-90 sm:text-sm"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{portfolioData.contactSection.sendEmail[lang]}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenWhatsapp}
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-xs font-semibold text-white transition-colors hover:border-[var(--accent-2)] sm:text-sm"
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

      <footer className="relative z-10 border-t border-white/10 bg-[#050811]/85 py-8 pb-24 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>{portfolioData.contactSection.footerNote[lang]}</p>
          <p dir="ltr" className="font-mono-measure">
            © {new Date().getFullYear()} MOSTAFA GOUDA
          </p>
        </div>
      </footer>

      <FloatingDock
        lang={lang}
        bgPlaying={bgPlaying}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        onToggleVideo={toggleBgVideo}
      />
    </div>
  );
}
