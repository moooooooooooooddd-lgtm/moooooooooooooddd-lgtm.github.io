import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Lang, portfolioData, ReelCategory, VideoReelItem } from '../data/portfolio';

interface VideoReelCarouselProps {
  lang: Lang;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const VideoReelCarousel: React.FC<VideoReelCarouselProps> = ({ lang }) => {
  const [filter, setFilter] = useState<ReelCategory>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [cinemaReel, setCinemaReel] = useState<VideoReelItem | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const velocityRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  // Cinema modal refs & state
  const cinemaVideoRef = useRef<HTMLVideoElement>(null);
  const [cinemaPlaying, setCinemaPlaying] = useState(true);
  const [cinemaMuted, setCinemaMuted] = useState(false);
  const [cinemaTime, setCinemaTime] = useState(0);
  const [cinemaDuration, setCinemaDuration] = useState(0);

  const filteredReels = useMemo(() => {
    if (filter === 'all') return portfolioData.reels;
    return portfolioData.reels.filter((r) => r.category === filter);
  }, [filter]);

  const stopAllInlineVideos = useCallback((exceptId?: string) => {
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (el && id !== exceptId) {
        el.pause();
      }
    });
  }, []);

  const playCard = useCallback(
    (id: string) => {
      stopAllInlineVideos(id);
      const vid = videoRefs.current[id];
      setActiveId(id);
      if (vid) {
        const p = vid.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }
    },
    [stopAllInlineVideos]
  );

  const pauseCard = useCallback((id: string) => {
    const vid = videoRefs.current[id];
    if (vid) {
      vid.pause();
    }
    setActiveId((prev) => (prev === id ? null : prev));
  }, []);

  const toggleCardMute = useCallback((e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const vid = videoRefs.current[id];
    setMutedMap((prev) => {
      const currentMuted = prev[id] ?? true;
      const nextMuted = !currentMuted;
      if (vid) {
        vid.muted = nextMuted;
      }
      return { ...prev, [id]: nextMuted };
    });
  }, []);

  // Edge-proximity smooth auto-scroll using requestAnimationFrame
  const stepScroll = useCallback(() => {
    const tr = trackRef.current;
    if (tr && velocityRef.current !== 0) {
      tr.scrollLeft += velocityRef.current;
      rafRef.current = requestAnimationFrame(stepScroll);
    } else {
      rafRef.current = 0;
    }
  }, []);

  const handleTrackMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const edgeZone = Math.max(90, rect.width * 0.18);

      let vx = 0;
      if (x < edgeZone) {
        vx = -(1 - x / edgeZone) * 14;
      } else if (x > rect.width - edgeZone) {
        vx = (1 - (rect.width - x) / edgeZone) * 14;
      }

      velocityRef.current = vx;
      if (vx !== 0 && !rafRef.current) {
        rafRef.current = requestAnimationFrame(stepScroll);
      }
    },
    [stepScroll]
  );

  const handleTrackMouseLeave = useCallback(() => {
    velocityRef.current = 0;
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollTrackBy = useCallback((delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  }, []);

  const openCinema = useCallback(
    (reel: VideoReelItem) => {
      stopAllInlineVideos();
      setActiveId(null);
      setCinemaReel(reel);
      setCinemaPlaying(true);
      setCinemaMuted(false);
      setCinemaTime(0);
      setCinemaDuration(0);
    },
    [stopAllInlineVideos]
  );

  const navigateCinema = useCallback(
    (dir: -1 | 1) => {
      if (!cinemaReel) return;
      const idx = filteredReels.findIndex((r) => r.id === cinemaReel.id);
      if (idx === -1) return;
      const nextIdx = (idx + dir + filteredReels.length) % filteredReels.length;
      setCinemaReel(filteredReels[nextIdx]);
      setCinemaPlaying(true);
      setCinemaTime(0);
    },
    [cinemaReel, filteredReels]
  );

  useEffect(() => {
    if (!cinemaReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCinemaReel(null);
      } else if (e.key === ' ') {
        e.preventDefault();
        const vid = cinemaVideoRef.current;
        if (!vid) return;
        if (vid.paused) {
          vid.play().catch(() => {});
          setCinemaPlaying(true);
        } else {
          vid.pause();
          setCinemaPlaying(false);
        }
      } else if (e.key === 'ArrowRight') {
        navigateCinema(1);
      } else if (e.key === 'ArrowLeft') {
        navigateCinema(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cinemaReel, navigateCinema]);

  const supportsHover = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

  return (
    <section
      id="reels"
      className="relative border-y border-white/10 bg-[#050811]/82 py-20 backdrop-blur-xl sm:py-28"
      aria-labelledby="reels-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="reels-heading"
              className={`font-extrabold text-white ${
                lang === 'ar'
                  ? 'text-3xl leading-[1.35] sm:text-4xl'
                  : 'text-3xl tracking-tight sm:text-4xl'
              }`}
            >
              {portfolioData.reelsSection.heading[lang]}
            </h2>
            <p className="mt-3 text-sm leading-[1.85] text-slate-300 sm:text-base">
              {portfolioData.reelsSection.instruction[lang]}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={portfolioData.reelsSection.heading[lang]}
          >
            {portfolioData.reelsSection.filters.map((tab) => {
              const selected = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    stopAllInlineVideos();
                    setActiveId(null);
                    setFilter(tab.key);
                  }}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    selected
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                      : 'border-[var(--border)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Carousel Container — dir="ltr" ensures consistent edge-scroll physics in both AR & EN */}
        <div
          className="relative mt-10"
          dir="ltr"
          onMouseMove={handleTrackMouseMove}
          onMouseLeave={handleTrackMouseLeave}
        >
          <button
            type="button"
            onClick={() => scrollTrackBy(-340)}
            aria-label={portfolioData.reelsSection.prevLabel[lang]}
            className="absolute left-0 top-[38%] z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 text-[var(--ink)] shadow-lg backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollTrackBy(340)}
            aria-label={portfolioData.reelsSection.nextLabel[lang]}
            className="absolute right-0 top-[38%] z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)]/95 text-[var(--ink)] shadow-lg backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div ref={trackRef} className="reel-track">
            {filteredReels.map((reel) => {
              const isActive = activeId === reel.id;
              const isMuted = mutedMap[reel.id] ?? true;
              const progress = progressMap[reel.id] ?? 0;

              return (
                <article
                  key={reel.id}
                  tabIndex={0}
                  onMouseEnter={() => {
                    if (supportsHover()) playCard(reel.id);
                  }}
                  onMouseLeave={() => {
                    if (supportsHover()) pauseCard(reel.id);
                  }}
                  onFocus={() => playCard(reel.id)}
                  onBlur={() => pauseCard(reel.id)}
                  onClick={() => openCinema(reel)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') openCinema(reel);
                  }}
                  className={`reel-card group relative cursor-pointer rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5 outline-none ${
                    isActive ? 'is-active' : ''
                  }`}
                >
                  <div className="relative aspect-[9/14] w-full overflow-hidden rounded-xl bg-black">
                    <video
                      ref={(el) => {
                        videoRefs.current[reel.id] = el;
                      }}
                      src={reel.videoSrc}
                      poster={reel.posterSrc}
                      muted={isMuted}
                      loop
                      playsInline
                      preload="none"
                      onTimeUpdate={(e) => {
                        const v = e.currentTarget;
                        if (v.duration > 0) {
                          const pct = (v.currentTime / v.duration) * 100;
                          setProgressMap((prev) => ({ ...prev, [reel.id]: pct }));
                        }
                      }}
                      className="h-full w-full object-cover"
                    />

                    {/* Subtle gradient vignette only at bottom edge for legibility */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    {/* Top status pill when playing */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-md transition-opacity ${
                          isActive
                            ? 'bg-[var(--accent)] text-white opacity-100'
                            : 'bg-black/55 text-white/90 opacity-90'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? 'animate-pulse bg-white' : 'bg-white/70'
                          }`}
                        />
                        <span className="font-mono-measure">{reel.duration}</span>
                      </span>

                      <button
                        type="button"
                        aria-label={portfolioData.reelsSection.expandLabel[lang]}
                        onClick={(e) => {
                          e.stopPropagation();
                          openCinema(reel);
                        }}
                        className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-black/80"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Bottom controls: Mute/Unmute button + live hairline progress bar */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] text-white/90 backdrop-blur-md">
                        {isActive ? (
                          <Pause className="h-3 w-3" />
                        ) : (
                          <Play className="h-3 w-3" />
                        )}
                        <span>{lang === 'ar' ? (isActive ? 'قيد التشغيل' : 'معاينة') : isActive ? 'Playing' : 'Preview'}</span>
                      </span>

                      <button
                        type="button"
                        aria-label={portfolioData.reelsSection.muteLabel[lang]}
                        onClick={(e) => toggleCardMute(e, reel.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-black/85"
                      >
                        {isMuted ? (
                          <VolumeX className="h-3.5 w-3.5" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Live playback progress bar */}
                    <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
                      <div
                        className="h-full bg-[var(--accent)] transition-[width] duration-150 ease-linear"
                        style={{ width: `${isActive ? progress : 0}%` }}
                      />
                    </div>
                  </div>

                  {/* Card caption */}
                  <div
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="px-1.5 pb-1 pt-3.5 text-start"
                  >
                    <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[var(--ink)]">
                      {reel.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                      {reel.subtitle[lang]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <p className="mt-2 text-xs text-[var(--ink-muted)]">
          {portfolioData.reelsSection.sampleHint[lang]}
        </p>
      </div>

      {/* Cinema Lightbox Modal */}
      <AnimatePresence>
        {cinemaReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setCinemaReel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={cinemaReel.title[lang]}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-white/15 bg-[#101216] text-[#F3EFE6] shadow-2xl md:grid-cols-[minmax(280px,380px)_1fr]"
            >
              {/* Video stage */}
              <div className="relative flex items-center justify-center bg-black">
                <video
                  key={cinemaReel.id}
                  ref={cinemaVideoRef}
                  src={cinemaReel.videoSrc}
                  poster={cinemaReel.posterSrc}
                  autoPlay
                  loop
                  playsInline
                  muted={cinemaMuted}
                  onLoadedMetadata={(e) => setCinemaDuration(e.currentTarget.duration)}
                  onTimeUpdate={(e) => setCinemaTime(e.currentTarget.currentTime)}
                  onClick={() => {
                    const v = cinemaVideoRef.current;
                    if (!v) return;
                    if (v.paused) {
                      v.play().catch(() => {});
                      setCinemaPlaying(true);
                    } else {
                      v.pause();
                      setCinemaPlaying(false);
                    }
                  }}
                  className="aspect-[9/14] max-h-[76vh] w-full cursor-pointer object-cover"
                />

                {/* Bottom player scrubber bar */}
                <div
                  dir="ltr"
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-4 pt-10"
                >
                  <input
                    type="range"
                    min={0}
                    max={cinemaDuration || 1}
                    step={0.05}
                    value={cinemaTime}
                    aria-label="Seek video timeline"
                    onChange={(e) => {
                      const t = Number(e.target.value);
                      if (cinemaVideoRef.current) {
                        cinemaVideoRef.current.currentTime = t;
                      }
                      setCinemaTime(t);
                    }}
                    className="h-1 w-full cursor-pointer accent-[#6894ff]"
                  />
                  <div className="mt-2.5 flex items-center justify-between text-xs text-white/85">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        aria-label={cinemaPlaying ? 'Pause' : 'Play'}
                        onClick={() => {
                          const v = cinemaVideoRef.current;
                          if (!v) return;
                          if (v.paused) {
                            v.play().catch(() => {});
                            setCinemaPlaying(true);
                          } else {
                            v.pause();
                            setCinemaPlaying(false);
                          }
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                      >
                        {cinemaPlaying ? (
                          <Pause className="h-4 w-4" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        aria-label={portfolioData.reelsSection.muteLabel[lang]}
                        onClick={() => {
                          const next = !cinemaMuted;
                          setCinemaMuted(next);
                          if (cinemaVideoRef.current) {
                            cinemaVideoRef.current.muted = next;
                          }
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                      >
                        {cinemaMuted ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <span className="font-mono-measure text-[11px] text-white/75">
                      {formatSeconds(cinemaTime)} / {formatSeconds(cinemaDuration)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Editorial notes panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono-measure rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
                      {cinemaReel.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCinemaReel(null)}
                      aria-label={portfolioData.projectsSection.modalLabels.close[lang]}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold leading-snug text-white">
                    {cinemaReel.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-white/60">
                    {cinemaReel.subtitle[lang]}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-6">
                    <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                      {cinemaReel.notes[lang]}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => navigateCinema(-1)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:bg-white/10"
                  >
                    {lang === 'ar' ? (
                      <ChevronRight className="h-4 w-4" />
                    ) : (
                      <ChevronLeft className="h-4 w-4" />
                    )}
                    <span>{portfolioData.reelsSection.prevLabel[lang]}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateCinema(1)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:bg-white/10"
                  >
                    <span>{portfolioData.reelsSection.nextLabel[lang]}</span>
                    {lang === 'ar' ? (
                      <ChevronLeft className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
