import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe, PlayCircle, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolio';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onSelect: (study: CaseStudy) => void;
}

export default function CaseStudyModal({ study, onClose, onSelect }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const idx = CASE_STUDIES.findIndex((c) => c.id === study.id);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect(CASE_STUDIES[(idx + 1) % CASE_STUDIES.length]);
      if (e.key === 'ArrowLeft') onSelect(CASE_STUDIES[(idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [study, onClose, onSelect]);

  const currentIdx = study ? CASE_STUDIES.findIndex((c) => c.id === study.id) : -1;
  const prevStudy = currentIdx >= 0 ? CASE_STUDIES[(currentIdx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length] : null;
  const nextStudy = currentIdx >= 0 ? CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length] : null;

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/75 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
        >
          <motion.div
            key={study.id}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--paper)] border border-[var(--line)] text-[var(--ink)] shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)', scale: 0.985 }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
            exit={{ opacity: 0, y: 14, filter: 'blur(6px)', scale: 0.985 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[var(--header-bg)] backdrop-blur-md border-b border-[var(--line)]">
              <div className="flex items-center gap-3 text-[10px] font-mono-label uppercase tracking-[0.12em] text-[var(--muted)]">
                <span className="text-[var(--accent)] font-medium tabular-nums">{study.index}</span>
                <span aria-hidden="true">·</span>
                <span>{study.domain}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="hidden sm:inline">{study.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--paper-2)] hover:bg-[var(--cta-bg)] hover:text-[var(--cta-fg)] text-[var(--ink)] transition-colors cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-10">
              {/* Hero Title & Metadata */}
              <div className="space-y-4">
                <p className="text-[10px] font-mono-label uppercase tracking-[0.12em] text-[var(--accent)]">
                  {study.role}
                </p>
                <h2
                  id="case-modal-title"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.045em] leading-[0.98] text-[var(--ink)] text-balance"
                >
                  {study.title}
                </h2>
                <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl leading-relaxed">
                  {study.subtitle}
                </p>

                {/* Clean 3-column verified metrics strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--line)]">
                  {study.highlights.map((item) => (
                    <div key={item.label} className="border-t-2 border-[var(--accent)] bg-[var(--paper-2)] px-3.5 py-3">
                      <div className="text-[9px] font-mono-label uppercase tracking-[0.1em] text-[var(--muted)]">
                        {item.label}
                      </div>
                      <div className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink)] tabular-nums">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real Webflow Showcase + Walkthrough Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper-2)]">
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    className="w-full aspect-video object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper-2)]">
                  <img
                    src={study.detailImage}
                    alt={`${study.title} detailed interface preview`}
                    className="w-full aspect-video object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Narrative Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-4 space-y-6">
                  <div>
                    <h3 className="text-[10px] font-mono-label uppercase tracking-[0.12em] text-[var(--muted)]">
                      Overview
                    </h3>
                    <p className="mt-2 text-sm text-[var(--ink)]/85 leading-relaxed">{study.summary}</p>
                  </div>
                  <div>
                    <h3 className="text-[10px] font-mono-label uppercase tracking-[0.12em] text-[var(--muted)]">
                      Deliverables
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink)]/85">
                      {study.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="text-[var(--accent)]" aria-hidden="true">·</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="md:col-span-8 space-y-8">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                      01. The Problem &amp; Context
                    </h3>
                    <p className="mt-2 text-[15px] text-[var(--muted)] leading-[1.7]">{study.problem}</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                      02. Research &amp; Process
                    </h3>
                    <p className="mt-2 text-[15px] text-[var(--muted)] leading-[1.7]">{study.research}</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                      03. Key Solutions
                    </h3>
                    <ol className="mt-3 space-y-3">
                      {study.solution.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[15px] text-[var(--ink)]/90 leading-[1.65]">
                          <span className="font-mono-label text-xs text-[var(--accent)] pt-1 tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>

              {/* External Figma, Webflow & Video Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--line)]">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={study.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-2.5 text-[10px] font-mono-label font-medium uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
                  >
                    <span>{study.figmaLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-current" />
                  </a>
                  <a
                    href={study.webflowUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] px-4 py-2.5 text-[10px] font-mono-label uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                  >
                    <Globe className="w-3.5 h-3.5 text-[var(--proof)]" />
                    <span>Full Webflow Case</span>
                  </a>
                  {study.videoUrl && (
                    <a
                      href={study.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] px-4 py-2.5 text-[10px] font-mono-label uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                    >
                      <PlayCircle className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>Case Video</span>
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {prevStudy && (
                    <button
                      type="button"
                      onClick={() => onSelect(prevStudy)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--paper-2)] hover:bg-[var(--cta-bg)] hover:text-[var(--cta-fg)] text-[10px] font-mono-label uppercase tracking-[0.08em] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{prevStudy.ticketTitle}</span>
                    </button>
                  )}
                  {nextStudy && (
                    <button
                      type="button"
                      onClick={() => onSelect(nextStudy)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--paper-2)] hover:bg-[var(--cta-bg)] hover:text-[var(--cta-fg)] text-[10px] font-mono-label uppercase tracking-[0.08em] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{nextStudy.ticketTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
