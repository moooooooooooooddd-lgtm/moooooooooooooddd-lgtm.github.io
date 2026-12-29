import { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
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
  X,
} from 'lucide-react';
import { AudienceKey, Lang, portfolioData } from './data/portfolio';
import { FloatingDock } from './components/FloatingDock';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SpotlightSurface } from './components/SpotlightSurface';
import { VideoReelCarousel } from './components/VideoReelCarousel';

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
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
    const bodyLine = senderNote.trim()
      ? `\n\n${senderNote.trim()}`
      : '';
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

      {/* Dismissible Sample Preview Notice */}
      {showBanner && (
        <div className="border-b border-[var(--border)] bg-[var(--bg-plate)]/80 px-4 py-2.5 text-xs text-[var(--ink-secondary)]">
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

      {/* Minimal Architectural Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/88 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-3 text-[var(--ink)] transition-opacity hover:opacity-80"
          >
            {/* Bespoke geometric architectural monogram SVG */}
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
              <circle cx="27" cy="10.5" r="1.5" fill="var(--accent)" />
            </svg>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight">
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
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Languages className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={
                theme === 'light'
                  ? lang === 'ar'
                    ? 'الوضع الداكن'
                    : 'Switch to dark mode'
                  : lang === 'ar'
                  ? 'الوضع الفاتح'
                  : 'Switch to light mode'
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* FIRST VIEWPORT — MONUMENTAL ARCHITECTURAL EDITORIAL HERO */}
        <section className="mx-auto max-w-7xl px-6 pb-20 pt-14 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-24">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[1.35fr_0.9fr] lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              {/* Status line — functional metadata, not an eyebrow */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--ink-secondary)]">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  <span>{portfolioData.profile.availability[lang]}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{portfolioData.profile.location[lang]}</span>
                </span>
              </div>

              <h1
                className="mt-7 text-[clamp(2.15rem,4.5vw,4.15rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]"
                style={{ textWrap: 'balance' }}
              >
                {portfolioData.profile.headline[lang]}
              </h1>

              <p className="mt-6 max-w-[60ch] text-base leading-[1.85] text-[var(--ink-secondary)] sm:text-lg">
                {portfolioData.profile.subheadline[lang]}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#works"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[var(--ink)] px-7 text-sm font-semibold text-[var(--bg)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>{portfolioData.heroActions.primary[lang]}</span>
                  <DirectionalArrow className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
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

              {/* Architectural Metadata Ledger */}
              <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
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
                    {lang === 'ar' ? 'نقطة التميز' : 'Focus'}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[var(--ink)]">
                    {lang === 'ar' ? 'مشاريع وأتمتة بالـ AI' : 'Applied AI & Web Builds'}
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block text-xs text-[var(--ink-muted)]">
                    {lang === 'ar' ? 'الإحداثيات' : 'Coordinates'}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono-measure mt-1 inline-block text-sm font-medium text-[var(--ink)]"
                  >
                    {portfolioData.profile.coordinates}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Editorial Portrait Plate with subtle architectural framing */}
            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-plate)] p-3 shadow-[var(--shadow-plate)]">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <img
                    src={portfolioData.profile.portrait}
                    alt={portfolioData.profile.name[lang]}
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Architectural drafting corner crosshairs */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute start-3 top-3 h-4 w-4 border-s border-t border-white/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 end-3 h-4 w-4 border-b border-e border-white/70"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1.5 text-xs text-[var(--ink-muted)]">
                  <span>{portfolioData.profile.name[lang]}</span>
                  <span className="font-mono-measure">PORTRAIT · 2026</span>
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </section>

        {/* AUDIENCE LENS SWITCHER — COMPANIES / CLIENTS / LEARNERS */}
        <section
          className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/65 py-20 sm:py-24"
          aria-labelledby="audience-heading"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2
                id="audience-heading"
                className="text-2xl font-bold tracking-tight sm:text-4xl"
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
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              key={`${audience}-${lang}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 gap-8 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center"
            >
              <div>
                <h3 className="text-2xl font-bold leading-snug text-[var(--ink)] sm:text-3xl">
                  {activeAudienceTab.title[lang]}
                </h3>
                <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                  {activeAudienceTab.body[lang]}
                </p>
                <div className="mt-7">
                  <a
                    href={audience === 'community' ? '#reels' : '#contact'}
                    onClick={() => {
                      if (audience === 'companies') setContactTrack('hiring');
                      if (audience === 'clients') setContactTrack('freelance');
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 transition-colors hover:decoration-[var(--accent)]"
                  >
                    <span>{activeAudienceTab.cta[lang]}</span>
                    <DirectionalArrow className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <ul className="space-y-4 border-t border-[var(--border)] pt-6 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
                {activeAudienceTab.highlights[lang].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--ink)] sm:text-base"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* SELECTED WORKS MONOGRAPH */}
        <ProjectShowcase lang={lang} />

        {/* INTERACTIVE VIDEO REELS (UPGRADED 0XWO1VREEN MECHANICS) */}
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
                className="text-3xl font-bold tracking-tight sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {portfolioData.capabilitiesSection.heading[lang]}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                {portfolioData.capabilitiesSection.subtitle[lang]}
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
              {portfolioData.capabilities.map((group) => (
                <div key={group.id} className="flex flex-col">
                  <h3 className="text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    {group.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {group.description[lang]}
                  </p>

                  <div className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                    {group.items.map((item) => (
                      <div
                        key={item.name.en}
                        className="group flex items-start justify-between gap-4 py-5 transition-colors hover:bg-[var(--bg-elevated)]/60"
                      >
                        <div>
                          <h4 className="text-base font-semibold text-[var(--ink)]">
                            {item.name[lang]}
                          </h4>
                          <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                            {item.detail[lang]}
                          </p>
                        </div>
                        <span className="font-mono-measure shrink-0 rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--ink-muted)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                          {item.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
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
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]/60"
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
              className="text-3xl font-bold tracking-tight sm:text-5xl"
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
                    className="font-mono-measure inline-block text-xs font-medium text-[var(--accent)]"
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
          className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/70 py-24 sm:py-32"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              <div>
                <h2
                  id="contact-heading"
                  className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl"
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
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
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

              {/* Client-side Quick Brief Composer (zero login friction) */}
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
                              ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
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
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{portfolioData.contactSection.sendEmail[lang]}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleOpenWhatsapp}
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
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
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />
    </div>
  );
}
