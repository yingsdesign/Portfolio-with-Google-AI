import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Film, Layers, X, ZoomIn } from 'lucide-react';
import { getCaseStudyBySlug, type CaseStudy } from '../data/portfolio';
import { VISUAL_WORKS, type VisualWorkCategory, type VisualWorkItem } from '../data/visualWorks';
import SafeImage from './SafeImage';
import SiteFooter from './SiteFooter';
import SiteNavbar from './SiteNavbar';

export type VisualFilter = 'all' | VisualWorkCategory;

interface VisualArchivePageProps {
  initialFilter?: VisualFilter;
  onFilterChange: (filter: VisualFilter) => void;
  onBackHome: () => void;
  onNavigateSection: (sectionId: 'work' | 'play' | 'about' | 'contact') => void;
  onSelectCase: (study: CaseStudy) => void;
}

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

const FILTER_OPTIONS: { id: VisualFilter; label: string; count: number }[] = [
  { id: 'all', label: 'All Craft', count: VISUAL_WORKS.length },
  {
    id: 'motion',
    label: 'Motion Graphics',
    count: VISUAL_WORKS.filter((w) => w.category === 'motion').length,
  },
  {
    id: 'graphic',
    label: 'Graphic & Brand Systems',
    count: VISUAL_WORKS.filter((w) => w.category === 'graphic').length,
  },
];

export default function VisualArchivePage({
  initialFilter = 'all',
  onFilterChange,
  onBackHome,
  onNavigateSection,
  onSelectCase,
}: VisualArchivePageProps) {
  const [filter, setFilter] = useState<VisualFilter>(initialFilter);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const filteredWorks = useMemo(
    () => (filter === 'all' ? VISUAL_WORKS : VISUAL_WORKS.filter((w) => w.category === filter)),
    [filter],
  );

  const activeWork: VisualWorkItem | null = lightboxIdx !== null ? filteredWorks[lightboxIdx] || null : null;

  useEffect(() => {
    if (lightboxIdx === null) {
      document.body.style.overflow = '';
      if (lastTriggerRef.current) {
        lastTriggerRef.current.focus();
        lastTriggerRef.current = null;
      }
      return;
    }

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight' && filteredWorks.length > 1) {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filteredWorks.length));
      } else if (e.key === 'ArrowLeft' && filteredWorks.length > 1) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filteredWorks.length) % filteredWorks.length,
        );
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button, a[href], [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => !el.hasAttribute('disabled'));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIdx, filteredWorks.length]);

  const handleSetFilter = (next: VisualFilter = 'all') => {
    setLightboxIdx(null);
    setFilter(next);
    onFilterChange(next);
  };

  const openLightbox = (idx: number, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setLightboxIdx(idx);
  };

  const handleOpenParentCase = (slug?: string) => {
    if (!slug) return;
    const study = getCaseStudyBySlug(slug);
    if (study) {
      setLightboxIdx(null);
      onSelectCase(study);
    }
  };

  return (
    <div className="relative z-10 min-h-screen bg-[var(--paper)] bg-[radial-gradient(ellipse_80%_420px_at_50%_0%,rgba(37,99,235,0.12),transparent_70%)] text-[var(--ink)] selection:bg-[var(--cta-bg)] selection:text-[var(--cta-fg)]">
      <SiteNavbar
        onBrandClick={onBackHome}
        onNavigateSection={onNavigateSection}
        onOpenVisual={handleSetFilter}
        activePage="visual"
      />

      <main id="main-content" tabIndex={-1} className="w-full px-[5vw] min-[821px]:px-[4.5vw] pt-10 pb-20 outline-none">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--line)]">
          <button
            type="button"
            onClick={() => onNavigateSection('work')}
            className="inline-flex items-center gap-2 py-1 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.1em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Product Portfolio</span>
          </button>

          <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.1em] text-[var(--muted)]">
            Shareable Views: <span className="text-[var(--accent)]">/visual</span> ·{' '}
            <span className="text-[var(--accent)]">/motion</span> ·{' '}
            <span className="text-[var(--accent)]">/graphic</span>
          </p>
        </div>

        <motion.header
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          className="pt-10 pb-10 space-y-6 border-b border-[var(--line)]"
        >
          <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.14em] text-[var(--accent)]">
            Visual Craft &amp; Motion Archive
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <h1 className="font-display text-[clamp(2.4rem,5vw,4.35rem)] font-bold tracking-[-0.04em] leading-[1.03] text-[var(--ink)] text-balance">
                Graphic design, visual systems &amp;{' '}
                <em className="not-italic text-[var(--accent)]">motion studies.</em>
              </h1>
              <p className="text-base sm:text-[18px] text-[var(--muted)] leading-[1.7] max-w-2xl">
                A dedicated companion reel separated from the main product case-study index—curating micro-interaction
                motion studies, kiosk/AR animations, brand systems, infographics, and style guides.
              </p>
            </div>

            <a
              href="https://shorturl.at/RMund"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-3 font-mono-label text-[13px] sm:text-sm font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>External Graphic Archive</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Filter visual and motion works"
            className="flex flex-wrap items-center gap-2.5 pt-2"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSetFilter(opt.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'bg-[var(--cta-bg)] text-[var(--cta-fg)] border-[var(--cta-bg)] font-medium'
                      : 'bg-[var(--paper-2)] text-[var(--muted)] hover:text-[var(--ink)] border-[var(--line)] hover:border-[var(--border-h)]'
                  }`}
                >
                  {opt.id === 'motion' && <Film className="w-4 h-4" aria-hidden="true" />}
                  {opt.id === 'graphic' && <Layers className="w-4 h-4" aria-hidden="true" />}
                  <span>{opt.label}</span>
                  <span className={`tabular-nums ${active ? 'opacity-80' : 'opacity-65'}`}>{opt.count}</span>
                </button>
              );
            })}
          </div>
        </motion.header>

        <section
          aria-label="Visual works gallery"
          className="pt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {filteredWorks.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.24), ease: EASE_EXPO }}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] hover:border-[var(--border-h)] bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] overflow-hidden transition-colors"
            >
              <div>
                <button
                  type="button"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  aria-label={`Preview ${item.title}`}
                  className="relative w-full bg-[#0d111a] overflow-hidden cursor-zoom-in text-left flex items-center justify-center p-2.5 sm:p-3 border-b border-[var(--line)]"
                >
                  {item.videoSrc && !prefersReducedMotion ? (
                    <video
                      src={item.videoSrc}
                      poster={item.poster || item.image}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="w-full aspect-video object-cover rounded-lg"
                      aria-label={item.alt}
                    />
                  ) : (
                    <SafeImage
                      src={item.videoSrc && prefersReducedMotion ? item.poster || item.image : item.image}
                      alt={item.alt}
                      fallbackLabel={item.title}
                      loading="lazy"
                      className="w-full aspect-video object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <span className="absolute bottom-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/75 border border-white/20 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[12.5px] sm:text-[13px] uppercase tracking-[0.07em] text-[var(--muted)]">
                    <span className="text-[var(--accent)] font-medium">{item.formatLabel}</span>
                    <span className="tabular-nums">{item.year}</span>
                  </div>
                  <h2 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.2] text-[var(--ink)]">
                    {item.title}
                  </h2>
                  <p className="text-[15px] sm:text-base text-[var(--muted)] leading-[1.6]">{item.description}</p>
                </div>
              </div>

              <div className="px-5 py-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-label text-[12.5px] text-[var(--muted)]">{item.tools}</span>
                {item.caseStudySlug ? (
                  <button
                    type="button"
                    onClick={() => handleOpenParentCase(item.caseStudySlug)}
                    className="inline-flex items-center gap-1 font-mono-label text-[13px] uppercase tracking-[0.06em] text-[var(--proof)] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : item.externalUrl ? (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-label text-[13px] uppercase tracking-[0.06em] text-[var(--proof)] hover:underline whitespace-nowrap"
                  >
                    <span>{item.externalLabel || 'View Archive'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </section>

        <SiteFooter variant="compact" onOpenVisual={handleSetFilter} />
      </main>

      <AnimatePresence>
        {activeWork && lightboxIdx !== null && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeWork.title} preview`}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative w-full max-w-5xl flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between text-white/90 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.12em]">
                <span className="tabular-nums">
                  {String(lightboxIdx + 1).padStart(2, '0')} / {String(filteredWorks.length).padStart(2, '0')} ·{' '}
                  {activeWork.client}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
                  aria-label="Close visual preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full flex items-center justify-center">
                {filteredWorks.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + filteredWorks.length) % filteredWorks.length)
                    }
                    className="absolute left-2 sm:-left-12 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/70 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Previous work"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                )}

                {activeWork.videoSrc ? (
                  <video
                    src={activeWork.videoSrc}
                    poster={activeWork.poster || activeWork.image}
                    controls
                    loop
                    autoPlay={!prefersReducedMotion}
                    playsInline
                    className="max-h-[72vh] max-w-full rounded-lg bg-[#0b0e14] shadow-2xl"
                  />
                ) : (
                  <SafeImage
                    src={activeWork.image}
                    alt={activeWork.alt}
                    fallbackLabel={activeWork.title}
                    className="max-h-[72vh] max-w-full rounded-lg object-contain bg-[#0b0e14] shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                )}

                {filteredWorks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredWorks.length)}
                    className="absolute right-2 sm:-right-12 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/70 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Next work"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              <div className="text-center max-w-2xl space-y-1.5">
                <p className="font-display text-lg font-bold text-white">{activeWork.title}</p>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">{activeWork.description}</p>
                {activeWork.caseStudySlug && (
                  <button
                    type="button"
                    onClick={() => handleOpenParentCase(activeWork.caseStudySlug)}
                    className="mt-2 inline-flex items-center gap-1.5 font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <span>Open Full Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
