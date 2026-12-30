import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, X, ZoomIn } from 'lucide-react';
import {
  CASE_STUDIES,
  type CaseStoryBlock,
  type CaseStudy,
  type StoryRun,
} from '../data/portfolio';
import SafeImage from './SafeImage';
import SiteFooter from './SiteFooter';
import SiteNavbar from './SiteNavbar';

interface CaseStudyPageProps {
  study: CaseStudy;
  backLabel?: string;
  onBack: () => void;
  onBrandClick: () => void;
  onNavigateSection: (sectionId: 'work' | 'play' | 'about' | 'contact') => void;
  onOpenVisual?: (filter?: 'all' | 'motion' | 'graphic') => void;
  onSelectCase: (study: CaseStudy) => void;
}

type RenderEntry =
  | { kind: 'block'; block: CaseStoryBlock; key: string }
  | { kind: 'image-group'; items: { url: string; caption?: string }[]; key: string };

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

function RichRuns({ runs }: { runs: StoryRun[] }) {
  return (
    <>
      {runs.map((run, idx) => {
        const content = run.bold ? (
          <strong className="font-semibold text-[var(--ink)]">{run.text}</strong>
        ) : (
          run.text
        );

        if (run.href) {
          return (
            <a
              key={idx}
              href={run.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-0.5 text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)] font-medium transition-colors"
            >
              <span>{content}</span>
              <ArrowUpRight className="w-3 h-3 self-center shrink-0" />
            </a>
          );
        }

        return <Fragment key={idx}>{content}</Fragment>;
      })}
    </>
  );
}

export default function CaseStudyPage({
  study,
  backLabel = 'All Projects',
  onBack,
  onBrandClick,
  onNavigateSection,
  onOpenVisual,
  onSelectCase,
}: CaseStudyPageProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('overview');
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const groupedEntries = useMemo<RenderEntry[]>(() => {
    const entries: RenderEntry[] = [];
    let pendingImages: { url: string; caption?: string }[] = [];

    const flushImages = (suffix: number) => {
      if (pendingImages.length > 0) {
        entries.push({
          kind: 'image-group',
          items: pendingImages,
          key: `imgs-${suffix}`,
        });
        pendingImages = [];
      }
    };

    study.storyBlocks.forEach((block, idx) => {
      if (block.type === 'image') {
        pendingImages.push({ url: block.url, caption: block.caption });
      } else {
        flushImages(idx);
        entries.push({ kind: 'block', block, key: `blk-${idx}` });
      }
    });
    flushImages(study.storyBlocks.length);
    return entries;
  }, [study]);

  const sections = useMemo(
    () =>
      study.storyBlocks.filter(
        (b): b is Extract<CaseStoryBlock, { type: 'section' }> => b.type === 'section',
      ),
    [study],
  );

  const allLightboxImages = useMemo(() => {
    const items: { url: string; caption: string }[] = [];
    const seen = new Set<string>();

    const pushItem = (url: string, caption: string) => {
      if (!url || seen.has(url)) return;
      seen.add(url);
      items.push({ url, caption });
    };

    pushItem(study.image, `${study.title} — Cover Showcase`);
    if (study.detailImage && study.detailImage !== study.image) {
      pushItem(study.detailImage, `${study.title} — Feature Walkthrough`);
    }
    const collectImages = (blocks: CaseStoryBlock[]) => {
      blocks.forEach((b, idx) => {
        if (b.type === 'image') {
          pushItem(b.url, b.caption || `${study.title} — Artifact ${idx + 1}`);
        } else if (b.type === 'accordion') {
          collectImages(b.blocks);
        }
      });
    };

    collectImages(study.storyBlocks);
    return items;
  }, [study]);

  const accordionTitles = useMemo(
    () =>
      study.storyBlocks
        .filter((b): b is Extract<CaseStoryBlock, { type: 'accordion' }> => b.type === 'accordion')
        .map((b) => b.title),
    [study],
  );

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [study.id]);

  useEffect(() => {
    setLightboxIdx(null);
    setActiveSectionId(sections[0]?.id ?? 'overview');
    const initialOpen: Record<string, boolean> = {};
    study.storyBlocks.forEach((b) => {
      if (b.type === 'accordion' && b.defaultOpen) {
        initialOpen[b.title] = true;
      }
    });
    setOpenAccordions(initialOpen);
  }, [study.id, sections, study.storyBlocks]);

  useEffect(() => {
    if (sections.length === 0) return;

    const onScroll = () => {
      const offset = 180;
      let current = sections[0].id;
      for (const sec of sections) {
        const el = document.getElementById(`case-chapter-${sec.id}`);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = sec.id;
          }
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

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
      } else if (e.key === 'ArrowRight' && allLightboxImages.length > 0) {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % allLightboxImages.length));
      } else if (e.key === 'ArrowLeft' && allLightboxImages.length > 0) {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + allLightboxImages.length) % allLightboxImages.length,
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
  }, [lightboxIdx, allLightboxImages.length]);

  const currentIdx = CASE_STUDIES.findIndex((c) => c.id === study.id);
  const prevStudy =
    currentIdx >= 0 ? CASE_STUDIES[(currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length] : null;
  const nextStudy = currentIdx >= 0 ? CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length] : null;

  const openLightboxByUrl = (url: string) => {
    if (document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
    const found = allLightboxImages.findIndex((item) => item.url === url);
    setLightboxIdx(found >= 0 ? found : 0);
  };

  const scrollToChapter = (sectionId: string) => {
    setActiveSectionId(sectionId);
    const target = document.getElementById(`case-chapter-${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeLightboxItem = lightboxIdx !== null ? allLightboxImages[lightboxIdx] : null;

  return (
    <div className="relative z-10 min-h-screen bg-[var(--paper)] bg-[radial-gradient(ellipse_80%_420px_at_50%_0%,rgba(37,99,235,0.1),transparent_70%)] text-[var(--ink)] selection:bg-[var(--cta-bg)] selection:text-[var(--cta-fg)] transition-colors duration-300">
      <SiteNavbar
        onBrandClick={onBrandClick}
        onNavigateSection={onNavigateSection}
        onOpenVisual={onOpenVisual}
        activePage="case"
      />

      <main id="main-content" tabIndex={-1} className="w-full px-[5vw] min-[821px]:px-[4.5vw] pt-8 pb-20 outline-none">
        {/* Top Back Link & Chapter Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--line)]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 py-1 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.1em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{backLabel}</span>
          </button>

          <div className="flex items-center gap-3 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.1em] text-[var(--muted)]">
            <span className="text-[var(--accent)] font-medium tabular-nums">
              {study.index} / 0{CASE_STUDIES.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{study.domain}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline tabular-nums">{study.metaLine || study.year}</span>
          </div>
        </div>

        {/* Hero Title, Highlights & Project Specs */}
        <motion.header
          key={study.id}
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, ease: EASE_EXPO }}
          className="pt-10 pb-10 space-y-6"
        >
          <p className="text-[13px] sm:text-sm font-mono-label uppercase tracking-[0.1em] text-[var(--accent)] leading-relaxed">
            {study.eyebrow || study.role}
          </p>
          <h1 className="font-display text-[clamp(2.35rem,4.6vw,4.15rem)] font-bold tracking-[-0.04em] leading-[1.03] text-[var(--ink)] text-balance">
            {study.title}
          </h1>
          {study.metaLine && (
            <p className="sm:hidden text-[13px] font-mono-label uppercase tracking-[0.08em] text-[var(--muted)] tabular-nums">
              {study.metaLine}
            </p>
          )}
          <div className="space-y-2.5 max-w-3xl">
            {study.summaryLabel && (
              <p className="text-[13px] sm:text-sm font-mono-label uppercase tracking-[0.12em] text-[var(--accent)]">
                {study.summaryLabel}
              </p>
            )}
            <p className="text-lg sm:text-[21px] text-[var(--muted)] leading-[1.65]">{study.subtitle}</p>
          </div>

          {/* Verified Outcome Highlights */}
          <div
            className={`grid grid-cols-1 gap-4 pt-6 border-t border-[var(--line)] ${
              study.highlights.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
            }`}
          >
            {study.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[var(--line)] bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] px-5 py-4"
              >
                <div className="text-[13px] font-mono-label uppercase tracking-[0.08em] text-[var(--muted)]">
                  {item.label}
                </div>
                <div className="mt-1.5 font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[var(--proof)] tabular-nums">
                  {item.value}
                </div>
                {item.detail && (
                  <p className="mt-2 text-[15px] text-[var(--muted)] leading-relaxed">{item.detail}</p>
                )}
              </div>
            ))}
          </div>

          {/* Project Spec Bar */}
          {study.scope || study.users || study.team ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 min-[821px]:grid-cols-5 gap-6 pt-6 border-t border-[var(--line)] text-base sm:text-[17px]">
              <div>
                <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">Role</div>
                <div className="mt-1.5 font-medium text-[var(--ink)] leading-snug">{study.role}</div>
              </div>
              {study.scope && (
                <div>
                  <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                    Scope
                  </div>
                  <div className="mt-1.5 text-[var(--ink)]/90 leading-snug">{study.scope}</div>
                </div>
              )}
              {study.users && (
                <div>
                  <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                    Users
                  </div>
                  <div className="mt-1.5 text-[var(--ink)]/90 leading-snug">{study.users}</div>
                </div>
              )}
              {study.team && (
                <div>
                  <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                    Team
                  </div>
                  <div className="mt-1.5 text-[var(--ink)]/90 leading-snug">{study.team}</div>
                </div>
              )}
              <div>
                <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                  Tools
                </div>
                <div className="mt-1.5 text-[var(--ink)]/90 leading-snug">{study.tools}</div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 min-[821px]:grid-cols-4 gap-6 pt-6 border-t border-[var(--line)] text-base sm:text-[17px]">
              <div>
                <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                  Client / Industry
                </div>
                <div className="mt-1.5 font-medium text-[var(--ink)] leading-snug">{study.client}</div>
              </div>
              <div>
                <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                  My Role
                </div>
                <div className="mt-1.5 text-[var(--ink)]/90 leading-snug">{study.role}</div>
              </div>
              <div>
                <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                  Main Tools
                </div>
                <div className="mt-1.5 text-[var(--ink)]/90 leading-snug">{study.tools}</div>
              </div>
              <div>
                <div className="text-[13px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                  Completion
                </div>
                <div className="mt-1.5 text-[var(--ink)]/90 tabular-nums leading-snug">{study.year}</div>
              </div>
            </div>
          )}

          {/* Primary External Links (Figma / PRD / Medium / Live Site) */}
          {(study.figmaUrl || study.liveUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {study.figmaUrl && (
                <a
                  href={study.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-3 text-[13px] sm:text-sm font-mono-label font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                >
                  <span>{study.figmaLabel || 'Open Figma File'}</span>
                  <ArrowUpRight className="w-4 h-4 text-current" />
                </a>
              )}
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] px-5 py-3 text-[13px] sm:text-sm font-mono-label uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                >
                  <span>{study.liveLabel || 'Live Project'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </a>
              )}
            </div>
          )}
        </motion.header>

        {/* Hero Showcase Visuals */}
        <div
          className={`grid gap-5 pb-10 ${
            study.detailImage && study.detailImage !== study.image ? 'grid-cols-1 min-[821px]:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          <button
            type="button"
            onClick={() => openLightboxByUrl(study.image)}
            className="group relative overflow-hidden rounded-2xl border border-[var(--line)] hover:border-[var(--border-h)] bg-[#0d111a] p-2.5 sm:p-3.5 text-left cursor-zoom-in transition-colors"
          >
            <SafeImage
              src={study.image}
              alt={study.imageAlt}
              fallbackLabel={study.imageAlt}
              className="w-full aspect-video object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.015]"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/70 border border-white/15 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4" />
            </span>
          </button>

          {study.detailImage && study.detailImage !== study.image && (
            <button
              type="button"
              onClick={() => openLightboxByUrl(study.detailImage)}
              className="group relative overflow-hidden rounded-2xl border border-[var(--line)] hover:border-[var(--border-h)] bg-[#0d111a] p-2.5 sm:p-3.5 text-left cursor-zoom-in transition-colors"
            >
              <SafeImage
                src={study.detailImage}
                alt={`${study.title} feature walkthrough preview`}
                fallbackLabel={`${study.title} walkthrough preview`}
                className="w-full aspect-video object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.015]"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/70 border border-white/15 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>
          )}
        </div>

        {/* Sticky In-Page Chapter Sub-Navigation (separate from SiteNavbar) */}
        {sections.length > 0 && (
          <div className="sticky top-[64px] min-[821px]:top-[78px] z-20 -mx-2 px-2 py-3 bg-[var(--header-bg)] backdrop-blur-lg border-y border-[var(--line)]">
            <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar" aria-label="Case study chapters">
              {sections.map((sec, idx) => {
                const isActive = activeSectionId === sec.id;
                return (
                    <button
                      key={sec.id}
                      type="button"
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => scrollToChapter(sec.id)}
                      className={`px-4 py-2 rounded-full font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[var(--paper-2)] text-[var(--accent)] border border-[var(--border-h)] font-medium'
                          : 'text-[var(--muted)] hover:text-[var(--ink)] border border-transparent'
                      }`}
                    >
                      <span className="mr-1.5 opacity-70 tabular-nums">0{idx + 1}</span>
                      {sec.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          )}

          {/* Chronological Interleaved Editorial Case Flow (Text + Image/GIF/Embed + Text + ...) */}
          <article className="pt-8 space-y-6">
            {groupedEntries.map((entry) => {
              if (entry.kind === 'image-group') {
                const count = entry.items.length;
                const gridCols =
                  count === 1
                    ? 'grid-cols-1'
                    : count === 3
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1 min-[821px]:grid-cols-2';

                return (
                  <div key={entry.key} className={`grid ${gridCols} gap-5 my-8`}>
                    {entry.items.map((img, imgIdx) => {
                      const isGif = img.url.toLowerCase().includes('.gif');
                      return (
                        <figure
                          key={`${img.url}-${imgIdx}`}
                          className="group rounded-2xl border border-[var(--line)] hover:border-[var(--border-h)] bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] overflow-hidden flex flex-col transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => openLightboxByUrl(img.url)}
                            className="relative w-full bg-[#0d111a] overflow-hidden cursor-zoom-in text-left flex-1 flex items-center justify-center p-2.5 sm:p-3.5"
                          >
                            <SafeImage
                              src={img.url}
                              alt={img.caption || `${study.title} visual artifact`}
                              fallbackLabel={img.caption || `${study.title} visual artifact`}
                              loading="lazy"
                              className={`w-full rounded-lg ${
                                count === 1 ? 'max-h-[620px]' : 'aspect-[16/10]'
                              } object-contain transition-transform duration-500 group-hover:scale-[1.015]`}
                              referrerPolicy="no-referrer"
                            />
                            <span className="absolute bottom-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/70 border border-white/15 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                              <ZoomIn className="w-4 h-4" />
                            </span>
                          </button>
                          {(img.caption || isGif) && (
                            <figcaption className="px-4 py-3.5 border-t border-[var(--line)] text-[15px] sm:text-base text-[var(--muted)] leading-relaxed flex flex-wrap items-baseline gap-x-2">
                              {isGif && (
                                <span className="font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--accent)]">
                                  Motion GIF
                                </span>
                              )}
                              {img.caption && <span>{img.caption}</span>}
                            </figcaption>
                          )}
                        </figure>
                      );
                    })}
                  </div>
                );
              }

              const { block } = entry;

              if (block.type === 'section') {
                const secNumber = sections.findIndex((s) => s.id === block.id) + 1;
                const allAccordionsOpen =
                  accordionTitles.length > 0 && accordionTitles.every((t) => Boolean(openAccordions[t]));
                return (
                  <div
                    key={entry.key}
                    id={`case-chapter-${block.id}`}
                    className="pt-10 mt-10 first:mt-0 first:pt-2 border-t first:border-t-0 border-[var(--line)] scroll-mt-40 flex flex-wrap items-center justify-between gap-3"
                  >
                    <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.12em] text-[var(--accent)] tabular-nums">
                      0{secNumber} / {block.label}
                    </p>
                    {block.id === 'deep-dive' && accordionTitles.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          const nextState = !allAccordionsOpen;
                          const updated: Record<string, boolean> = {};
                          accordionTitles.forEach((t) => {
                            updated[t] = nextState;
                          });
                          setOpenAccordions(updated);
                        }}
                        className="py-1 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {allAccordionsOpen ? 'Collapse All Sections' : 'Expand All Sections'}
                      </button>
                    )}
                  </div>
                );
              }

              if (block.type === 'callout') {
                return (
                  <div
                    key={entry.key}
                    className="rounded-2xl border border-[var(--line)] bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] p-6 max-w-[68ch] space-y-2"
                  >
                    {block.label && (
                      <p className="font-mono-label text-[13px] uppercase tracking-[0.1em] text-[var(--accent)]">
                        {block.label}
                      </p>
                    )}
                    <p className="text-[17px] sm:text-[18px] text-[var(--ink)] leading-[1.75] font-medium">
                      <RichRuns runs={block.runs} />
                    </p>
                  </div>
                );
              }

              if (block.type === 'accordion') {
                const isOpen = Boolean(openAccordions[block.title]);
                return (
                  <div
                    key={entry.key}
                    className="rounded-2xl border border-[var(--line)] hover:border-[var(--border-h)] bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] overflow-hidden transition-colors max-w-[78ch]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenAccordions((prev) => ({ ...prev, [block.title]: !prev[block.title] }))
                      }
                      className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="space-y-1.5">
                        <span className="block font-display text-xl sm:text-[23px] font-bold tracking-[-0.02em] leading-[1.2] text-[var(--ink)]">
                          {block.title}
                        </span>
                        {block.summary && (
                          <span className="block text-[15px] sm:text-base text-[var(--muted)] leading-relaxed">
                            {block.summary}
                          </span>
                        )}
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[var(--accent)] shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-5 border-t border-[var(--line)] space-y-4">
                        {block.blocks.map((nested, nIdx) => {
                          if (nested.type === 'p') {
                            return (
                              <p
                                key={`${entry.key}-p-${nIdx}`}
                                className="text-[17px] sm:text-[18px] text-[var(--muted)] leading-[1.8]"
                              >
                                <RichRuns runs={nested.runs} />
                              </p>
                            );
                          }
                          if (nested.type === 'callout') {
                            return (
                              <div
                                key={`${entry.key}-c-${nIdx}`}
                                className="rounded-xl border border-[var(--line)] bg-[#0d111a] p-5 space-y-2"
                              >
                                {nested.label && (
                                  <p className="font-mono-label text-[13px] uppercase tracking-[0.1em] text-[var(--accent)]">
                                    {nested.label}
                                  </p>
                                )}
                                <p className="text-[17px] sm:text-[18px] text-[var(--ink)] leading-[1.7] font-medium">
                                  <RichRuns runs={nested.runs} />
                                </p>
                              </div>
                            );
                          }
                          if (nested.type === 'list') {
                            return nested.ordered ? (
                              <ol key={`${entry.key}-ol-${nIdx}`} className="space-y-3 pl-1">
                                {nested.items.map((itemRuns, itemIdx) => (
                                  <li
                                    key={itemIdx}
                                    className="flex items-start gap-3 text-[17px] sm:text-[18px] text-[var(--muted)] leading-[1.75]"
                                  >
                                    <span className="font-mono-label text-[13px] text-[var(--accent)] pt-1.5 shrink-0 tabular-nums">
                                      {String(itemIdx + 1).padStart(2, '0')}
                                    </span>
                                    <span>
                                      <RichRuns runs={itemRuns} />
                                    </span>
                                  </li>
                                ))}
                              </ol>
                            ) : (
                              <ul key={`${entry.key}-ul-${nIdx}`} className="space-y-3 pl-1">
                                {nested.items.map((itemRuns, itemIdx) => (
                                  <li
                                    key={itemIdx}
                                    className="flex items-start gap-2.5 text-[17px] sm:text-[18px] text-[var(--muted)] leading-[1.75]"
                                  >
                                    <span className="text-[var(--accent)] font-bold pt-0.5 shrink-0" aria-hidden="true">
                                      ·
                                    </span>
                                    <span>
                                      <RichRuns runs={itemRuns} />
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            );
                          }
                          if (nested.type === 'image') {
                            return (
                              <figure
                                key={`${entry.key}-img-${nIdx}`}
                                className="group rounded-2xl border border-[var(--line)] hover:border-[var(--border-h)] bg-[#0d111a] overflow-hidden flex flex-col transition-colors mt-4"
                              >
                                <button
                                  type="button"
                                  onClick={() => openLightboxByUrl(nested.url)}
                                  className="relative w-full bg-[#0d111a] overflow-hidden cursor-zoom-in text-left flex items-center justify-center p-2.5 sm:p-3.5"
                                >
                                  <SafeImage
                                    src={nested.url}
                                    alt={nested.caption || `${study.title} visual artifact`}
                                    fallbackLabel={nested.caption || `${study.title} visual artifact`}
                                    loading="lazy"
                                    className="w-full max-h-[560px] rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                                    referrerPolicy="no-referrer"
                                  />
                                  <span className="absolute bottom-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/70 border border-white/15 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                                    <ZoomIn className="w-4 h-4" />
                                  </span>
                                </button>
                                {nested.caption && (
                                  <figcaption className="px-4 py-3.5 border-t border-[var(--line)] text-[15px] sm:text-base text-[var(--muted)] leading-relaxed">
                                    {nested.caption}
                                  </figcaption>
                                )}
                              </figure>
                            );
                          }
                          return null;
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              if (block.type === 'h1') {
                return (
                  <h2
                    key={entry.key}
                    className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.12] text-[var(--ink)] max-w-3xl text-balance"
                  >
                    <RichRuns runs={block.runs} />
                  </h2>
                );
              }

              if (block.type === 'h2') {
                return (
                  <h3
                    key={entry.key}
                    className="pt-4 font-display text-2xl sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.18] text-[var(--ink)] max-w-3xl text-balance"
                  >
                    <RichRuns runs={block.runs} />
                  </h3>
                );
              }

              if (block.type === 'h3') {
                return (
                  <h4
                    key={entry.key}
                    className="pt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-[1.24] text-[var(--ink)] max-w-3xl"
                  >
                    <RichRuns runs={block.runs} />
                  </h4>
                );
              }

              if (block.type === 'h4') {
                return (
                  <h5
                    key={entry.key}
                    className="pt-1 font-display text-lg sm:text-xl font-semibold text-[var(--ink)] max-w-3xl"
                  >
                    <RichRuns runs={block.runs} />
                  </h5>
                );
              }

              if (block.type === 'p') {
                return (
                  <p
                    key={entry.key}
                    className="text-[17px] sm:text-[18px] text-[var(--muted)] leading-[1.8] max-w-[68ch]"
                  >
                    <RichRuns runs={block.runs} />
                  </p>
                );
              }

              if (block.type === 'list') {
                if (block.ordered) {
                  return (
                    <ol key={entry.key} className="space-y-3.5 max-w-[68ch] pl-1">
                      {block.items.map((itemRuns, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-start gap-3 text-[17px] sm:text-[18px] text-[var(--muted)] leading-[1.75]"
                        >
                          <span className="font-mono-label text-[13px] text-[var(--accent)] pt-1.5 shrink-0 tabular-nums">
                            {String(itemIdx + 1).padStart(2, '0')}
                          </span>
                          <span>
                            <RichRuns runs={itemRuns} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  );
                }

                return (
                  <ul key={entry.key} className="space-y-3 max-w-[68ch] pl-1">
                    {block.items.map((itemRuns, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="flex items-start gap-2.5 text-[17px] sm:text-[18px] text-[var(--muted)] leading-[1.75]"
                      >
                        <span className="text-[var(--accent)] font-bold pt-0.5 shrink-0" aria-hidden="true">
                          ·
                        </span>
                        <span>
                          <RichRuns runs={itemRuns} />
                        </span>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === 'embed') {
                return (
                  <div
                    key={entry.key}
                    className="my-8 rounded-2xl border border-[var(--line)] bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] overflow-hidden"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--line)] bg-[#0d111a]">
                      <span className="font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--ink)] font-medium">
                        {block.title}
                      </span>
                      <a
                        href={block.fallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--accent)] hover:underline whitespace-nowrap"
                      >
                        <span>Open Fullscreen in Figma</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="p-2.5 sm:p-3.5 bg-[#0d111a]">
                      <div className="w-full h-[480px] sm:h-[560px] rounded-xl overflow-hidden bg-[var(--paper-2)] ring-1 ring-white/10">
                        <iframe
                          title={block.title}
                          src={block.src}
                          className="w-full h-full border-0"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                );
              }

              return null;
            })}
          </article>

          {/* Bottom Prev / Next Case Switcher */}
          <section className="mt-16 pt-10 border-t border-[var(--line)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {study.figmaUrl && (
                <a
                  href={study.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-3 text-[13px] sm:text-sm font-mono-label font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                >
                  <span>{study.figmaLabel || 'Open Figma File'}</span>
                  <ArrowUpRight className="w-4 h-4 text-current" />
                </a>
              )}
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] px-5 py-3 text-[13px] sm:text-sm font-mono-label uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                >
                  <span>{study.liveLabel || 'Live Project'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--line)] bg-transparent hover:bg-[var(--paper-2)] text-[13px] sm:text-sm font-mono-label uppercase tracking-[0.08em] text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{backLabel}</span>
              </button>
              {prevStudy && (
                <button
                  type="button"
                  onClick={() => onSelectCase(prevStudy)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--paper-2)] hover:bg-[var(--cta-bg)] hover:text-[var(--cta-fg)] text-[13px] sm:text-sm font-mono-label uppercase tracking-[0.08em] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{prevStudy.ticketTitle}</span>
                </button>
              )}
              {nextStudy && (
                <button
                  type="button"
                  onClick={() => onSelectCase(nextStudy)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--paper-2)] hover:bg-[var(--cta-bg)] hover:text-[var(--cta-fg)] text-[13px] sm:text-sm font-mono-label uppercase tracking-[0.08em] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{nextStudy.ticketTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>

          <SiteFooter variant="compact" onOpenVisual={onOpenVisual} />
        </main>

        {/* High-resolution Artifact Lightbox */}
        <AnimatePresence>
          {activeLightboxItem && lightboxIdx !== null && (
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={activeLightboxItem.caption || `${study.title} image preview`}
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
                <div className="w-full flex items-center justify-between text-white/85 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.12em]">
                  <span className="tabular-nums">
                    {String(lightboxIdx + 1).padStart(2, '0')} / {String(allLightboxImages.length).padStart(2, '0')}
                  </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full flex items-center justify-center">
                {allLightboxImages.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + allLightboxImages.length) % allLightboxImages.length)
                    }
                    className="absolute left-2 sm:-left-12 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/60 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                )}

                <SafeImage
                  src={activeLightboxItem.url}
                  alt={activeLightboxItem.caption || study.title}
                  fallbackLabel={activeLightboxItem.caption || study.title}
                  className="max-h-[78vh] max-w-full rounded-lg object-contain bg-[#0b0e14] shadow-2xl"
                  referrerPolicy="no-referrer"
                />

                {allLightboxImages.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % allLightboxImages.length)}
                    className="absolute right-2 sm:-right-12 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/60 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Next image"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </div>

              {activeLightboxItem.caption && (
                <p className="text-center text-base text-white/90 max-w-2xl leading-relaxed">
                  {activeLightboxItem.caption}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
