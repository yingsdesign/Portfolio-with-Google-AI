import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowDown, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import {
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE,
  PLAY_ITEMS,
  RESUME_CONFIG,
  type CaseStudy,
} from '../data/portfolio';
import { CONTACT_EMAIL, copyTextToClipboard } from '../utils/clipboard';
import ParticleField from './ParticleField';
import SafeImage from './SafeImage';
import SiteFooter from './SiteFooter';
import SiteNavbar from './SiteNavbar';

interface PortfolioBodyProps {
  onSelectCase: (study: CaseStudy) => void;
  onReplayIntro: () => void;
  onOpenVisual: (filter?: 'all' | 'motion' | 'graphic') => void;
}

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

function PlayPlatformIcon({ id }: { id: string }) {
  switch (id) {
    case 'behance':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M3.5 7.5h4.4a2.3 2.3 0 0 1 0 4.6H3.5V7.5Zm0 4.6h4.8a2.5 2.5 0 0 1 0 5H3.5v-5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 7.5h4.2M20.6 13.8a3.2 3.2 0 1 0-.9 2.4m.9-2.4h-6.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'dribbble':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M8.56 3.69c4.34 5.55 6.84 10.65 8.15 16.53M20.9 10.9c-5.6-.35-10.6.75-15.45 4.2M3.3 10.7c4.95.05 9.65-1.15 13.7-4.4"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'codepen':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <polygon
            points="12 2.5 21 8.5 21 15.5 12 21.5 3 15.5 3 8.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12 21.5v-6M21 8.5l-9 6-9-6M3 15.5l9-6 9 6M12 2.5v6"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'medium':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
          <circle cx="6.2" cy="12" r="4.2" />
          <ellipse cx="14.5" cy="12" rx="2.3" ry="4" />
          <ellipse cx="19.6" cy="12" rx="1" ry="3.6" />
        </svg>
      );
  }
}

export default function PortfolioBody({ onSelectCase, onReplayIntro, onOpenVisual }: PortfolioBodyProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(CONTACT_EMAIL);
    setCopyStatus(ok ? 'copied' : 'error');
    setTimeout(() => setCopyStatus('idle'), 3000);
  };

  const scrollToSection = (sectionId: 'work' | 'play' | 'about' | 'contact') => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative z-10 min-h-screen bg-[var(--paper)] bg-[radial-gradient(ellipse_80%_460px_at_50%_0%,rgba(37,99,235,0.12),transparent_70%)] text-[var(--ink)] selection:bg-[var(--cta-bg)] selection:text-[var(--cta-fg)] transition-colors duration-300">
      <SiteNavbar
        onBrandClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onNavigateSection={scrollToSection}
        onOpenVisual={onOpenVisual}
        activePage="portfolio"
      />

      <main id="main-content" tabIndex={-1} className="w-full px-[5vw] min-[821px]:px-[4.5vw] outline-none">
        {/* Section 1: Recruiter Impact & Quick-Scan Bar */}
        <section className="relative overflow-hidden pt-14 pb-16 min-[821px]:pt-20 min-[821px]:pb-20 border-b border-[var(--line)]">
          <div className="pointer-events-none absolute inset-0 z-0 opacity-85">
            <ParticleField variant="studio" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
            className="relative z-10 space-y-6"
          >
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 py-1 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span aria-hidden="true">↑</span>
              <span>Return to Studio Showcase</span>
            </button>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.09em]">
                <span className="text-[var(--accent)] font-medium">00 / Overview</span>
                <span aria-hidden="true" className="text-[var(--muted)]">
                  ·
                </span>
                <span className="text-[var(--ink)] font-medium">
                  Senior Product Designer | AI-Native Experiences | Complex SaaS | 0→1 Product Development
                </span>
              </div>
              <p className="font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--muted)]">
                Vancouver, BC, Canada &amp; San Rafael, CA, USA · Open to Full-Time &amp; Fractional Roles (Remote,
                Hybrid &amp; Relocation)
              </p>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="space-y-4 max-w-3xl">
                <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.85rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[var(--ink)] text-balance">
                  Architectural decisions &amp; verified{' '}
                  <em className="not-italic text-[var(--accent)]">product impact.</em>
                </h1>
                <p className="text-base sm:text-[18px] text-[var(--muted)] leading-[1.7] max-w-2xl">
                  Bridging product strategy, research-driven information architecture, design systems, and AI-assisted
                  prototyping to simplify complex workflows and ship 0→1 products alongside cross-functional
                  engineering teams.
                </p>
              </div>

              {/* Instant Recruiter Actions */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-6 py-3.5 font-mono-label text-[13px] sm:text-sm font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                >
                  <span>Explore Cases</span>
                  <ArrowDown className="w-4 h-4 text-current" />
                </a>

                {RESUME_CONFIG.available ? (
                  <a
                    href={RESUME_CONFIG.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] hover:bg-[var(--paper-2)] border border-[var(--line)] px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-[var(--accent)]" />
                    <span>{RESUME_CONFIG.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                  </a>
                ) : (
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Resume Request — Ying Lai')}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] hover:bg-[var(--paper-2)] border border-[var(--line)] px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                    title="PDF resume available directly upon request"
                  >
                    <FileText className="w-4 h-4 text-[var(--accent)]" />
                    <span>Resume (On Request)</span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                  </a>
                )}

                <a
                  href="https://www.linkedin.com/in/yinglaidesign"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] hover:bg-[var(--paper-2)] border border-[var(--line)] px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-1.5 rounded-full bg-transparent hover:bg-[var(--paper-2)] border border-[var(--line)] px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copyStatus === 'copied' ? (
                    <Check className="w-4 h-4 text-[var(--proof)]" />
                  ) : copyStatus === 'error' ? (
                    <AlertCircle className="w-4 h-4 text-amber-300" />
                  ) : (
                    <Copy className="w-4 h-4 text-[var(--muted)]" />
                  )}
                  <span>
                    {copyStatus === 'copied'
                      ? 'Email Copied'
                      : copyStatus === 'error'
                        ? 'Copy Unavailable'
                        : 'Copy Email'}
                  </span>
                </button>
              </div>
            </div>
            {copyStatus === 'error' && (
              <p role="status" className="text-sm text-amber-200 font-mono-label">
                Clipboard permission unavailable — please email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-[var(--ink)]">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            )}
          </motion.div>

          {/* 3-Metric Proof Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_EXPO }}
            className="relative z-10 mt-12 pt-8 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
          >
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--proof)] tabular-nums">
                40% Efficiency Lift
              </div>
              <div className="mt-1.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--muted)]">
                UpMeals OS · Internal Workflow Reporting · 40+ Issues
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--proof)] tabular-nums">
                +11% Purchase Lift
              </div>
              <div className="mt-1.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--muted)]">
                Drinkfill · Connected Beverage Kiosk (QT Hardware)
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--proof)] tabular-nums">
                90.31% SUS Score
              </div>
              <div className="mt-1.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--muted)]">
                Neesh · Test #3 · 25 Moderated Tests (3 Rounds)
              </div>
            </div>
          </motion.div>
        </section>

        {/* Section 2: Selected Work — Full 01–08 Case Study Archive */}
        <section
          id="work"
          className="scroll-mt-[68px] min-[821px]:scroll-mt-[84px] py-20 min-[821px]:py-24 border-b border-[var(--line)]"
        >
          <div className="flex flex-col min-[821px]:flex-row min-[821px]:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.14em] text-[var(--accent)]">
                01 / Selected Product Work · Featured 01–03 &amp; Full Archive 01–08
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-[-0.04em] leading-[1.02] text-[var(--ink)]">
                Selected Case Studies
              </h2>
            </div>
            <p className="text-base sm:text-[18px] text-[var(--muted)] max-w-lg leading-[1.7]">
              Full step-by-step case breakdowns leading with featured work (01–03) and continuing through enterprise
              B2B SaaS, spatial AR, FinTech, EdTech, and IoT systems (04–08).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {CASE_STUDIES.map((study, idx) => {
              // Alternating editorial cadence (1 · 1 · 2 · 1 · 2 · 1) across all 8 case studies
              const isFullWidth = idx === 0 || idx === 1 || idx === 4 || idx === 7;
              const mediaCount = study.storyBlocks.reduce((acc, b) => {
                if (b.type === 'image' || b.type === 'embed') return acc + 1;
                if (b.type === 'accordion') {
                  return acc + b.blocks.filter((nb) => nb.type === 'image' || nb.type === 'embed').length;
                }
                return acc;
              }, 0);

              if (isFullWidth) {
                return (
                  <motion.article
                    key={study.id}
                    initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.75, delay: 0.04, ease: EASE_EXPO }}
                    className="group lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch rounded-2xl bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] border border-[var(--line)] p-6 sm:p-8 hover:border-[var(--border-h)] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectCase(study)}
                      className="lg:col-span-6 overflow-hidden rounded-xl bg-[#0d111a] border border-[var(--line)] cursor-pointer text-left"
                    >
                      <SafeImage
                        src={study.image}
                        alt={study.imageAlt}
                        fallbackLabel={study.title}
                        className="w-full h-full aspect-video object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </button>

                    <div className="lg:col-span-6 flex flex-col justify-between space-y-5 py-1">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--muted)]">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[var(--accent)] font-medium tabular-nums">{study.index}</span>
                            {study.featured && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[var(--proof)] font-medium">Featured</span>
                              </>
                            )}
                            <span aria-hidden="true">·</span>
                            <span>{study.domain}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{mediaCount} Artifacts</span>
                          </div>
                          <span className="tabular-nums">{study.year}</span>
                        </div>

                        <div>
                          <h3 className="font-display text-[26px] sm:text-[34px] font-bold tracking-[-0.035em] leading-[1.12] text-[var(--ink)] text-balance">
                            {study.title}
                          </h3>
                          <p className="mt-2 text-[13px] sm:text-sm font-mono-label text-[var(--muted)]">{study.role}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-3.5 pt-3 border-t border-[var(--line)] text-base sm:text-[17px] leading-[1.65]">
                          <div>
                            <span className="font-mono-label text-[13px] uppercase tracking-[0.1em] text-[var(--muted)] block mb-1">
                              Problem
                            </span>
                            <p className="text-[var(--muted)] line-clamp-2">{study.problem}</p>
                          </div>
                          <div>
                            <span className="font-mono-label text-[13px] uppercase tracking-[0.1em] text-[var(--accent)] block mb-1">
                              Key Decision
                            </span>
                            <p className="text-[var(--ink)] line-clamp-2">{study.solution[0]}</p>
                          </div>
                        </div>

                        <div className="pt-1 flex flex-wrap gap-x-5 gap-y-2 text-[13px] sm:text-sm font-mono-label font-medium text-[var(--proof)] tabular-nums">
                          {study.highlights.map((h) => (
                            <span key={h.label}>{h.compactValue || h.value}</span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectCase(study)}
                          className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-3 font-mono-label text-[13px] sm:text-sm font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Read Case Study</span>
                          <ArrowUpRight className="w-4 h-4 text-current" />
                        </button>

                        {study.figmaUrl && (
                          <a
                            href={study.figmaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] px-4 py-3 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                          >
                            <span>Figma</span>
                            <ArrowUpRight className="w-4 h-4 text-[var(--muted)]" />
                          </a>
                        )}

                        {study.liveUrl && (
                          <a
                            href={study.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] px-4 py-3 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                          >
                            <span>{study.liveLabel || 'Live Site'}</span>
                            <ArrowUpRight className="w-4 h-4 text-[var(--muted)]" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              }

              return (
                <motion.article
                  key={study.id}
                  initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.7, delay: (idx % 2) * 0.07, ease: EASE_EXPO }}
                  className="group lg:col-span-6 flex flex-col justify-between rounded-2xl bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] border border-[var(--line)] p-6 sm:p-7 hover:border-[var(--border-h)] transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectCase(study)}
                      className="w-full overflow-hidden rounded-xl bg-[#0d111a] border border-[var(--line)] cursor-pointer mb-5 text-left"
                    >
                      <SafeImage
                        src={study.image}
                        alt={study.imageAlt}
                        fallbackLabel={study.title}
                        className="w-full aspect-video object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--muted)]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[var(--accent)] font-medium tabular-nums">{study.index}</span>
                        {study.featured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--proof)] font-medium">Featured</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>{study.domain}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{mediaCount} Artifacts</span>
                      </div>
                      <span className="tabular-nums">{study.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl sm:text-[28px] font-bold tracking-[-0.03em] leading-[1.15] text-[var(--ink)] text-balance">
                      {study.title}
                    </h3>
                    <p className="mt-1.5 font-mono-label text-[13px] sm:text-sm text-[var(--muted)]">{study.role}</p>

                    <p className="mt-3.5 text-base sm:text-[17px] text-[var(--muted)] leading-[1.65] line-clamp-3">
                      {study.summary}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-[var(--line)] flex flex-wrap gap-x-4 gap-y-2 text-[13px] sm:text-sm font-mono-label font-medium text-[var(--proof)] tabular-nums">
                      {study.highlights.map((h) => (
                        <span key={h.label}>{h.compactValue || h.value}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectCase(study)}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-3 font-mono-label text-[13px] sm:text-sm font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-4 h-4 text-current" />
                    </button>

                    {study.figmaUrl && (
                      <a
                        href={study.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] px-4 py-3 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                      >
                        <span>Figma</span>
                        <ArrowUpRight className="w-4 h-4 text-[var(--muted)]" />
                      </a>
                    )}

                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 py-2 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--accent)] hover:underline whitespace-nowrap"
                      >
                        <span>{study.liveLabel || 'Live Site'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Section 3: Play */}
        <section
          id="play"
          className="scroll-mt-[68px] min-[821px]:scroll-mt-[84px] py-20 min-[821px]:py-24 border-b border-[var(--line)]"
        >
          <div className="flex flex-col min-[821px]:flex-row min-[821px]:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.14em] text-[var(--accent)]">
                02 / Visual Experiments &amp; Writing
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.25rem,5vw,4rem)] font-bold tracking-[-0.04em] leading-[1.02] text-[var(--ink)]">
                A little room to <em className="not-italic text-[var(--accent)]">play.</em>
              </h2>
            </div>
            <div className="space-y-4 max-w-lg">
              <p className="text-base sm:text-[18px] text-[var(--muted)] leading-[1.7]">
                Side explorations outside enterprise constraints—graphic design systems, 2D motion, CodePen sketches,
                and UX essays.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="/visual"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenVisual('all');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-2.5 font-mono-label text-[13px] font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                >
                  <span>Visual &amp; Motion Archive</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="/motion"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenVisual('motion');
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--paper-2)] hover:border-[var(--border-h)] px-4 py-2.5 font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                >
                  Motion (10)
                </a>
                <a
                  href="/graphic"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenVisual('graphic');
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--paper-2)] hover:border-[var(--border-h)] px-4 py-2.5 font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                >
                  Graphic (8)
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <motion.a
              href={PLAY_ITEMS[0].url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE_EXPO }}
              className="group lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] border border-[var(--line)] p-6 hover:border-[var(--border-h)] transition-colors"
            >
              <div className="overflow-hidden rounded-xl bg-[#0d111a] border border-[var(--line)] mb-6">
                <SafeImage
                  src={PLAY_ITEMS[0].image}
                  alt="Graphic design posters, Swiss typography grids, and print identity systems"
                  fallbackLabel={PLAY_ITEMS[0].title}
                  className="w-full aspect-video object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--muted)]">
                    {PLAY_ITEMS[0].category}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-[26px] font-bold tracking-[-0.03em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {PLAY_ITEMS[0].title}
                  </h3>
                  <p className="mt-2 text-base sm:text-[17px] text-[var(--muted)] max-w-lg leading-[1.65]">
                    {PLAY_ITEMS[0].description}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--paper-2)] text-[var(--ink)] group-hover:bg-[var(--cta-bg)] group-hover:text-[var(--cta-fg)] transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </motion.a>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {PLAY_ITEMS.slice(1).map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_EXPO }}
                  className="group flex items-start justify-between gap-4 rounded-xl bg-[linear-gradient(155deg,#151c2c_0%,#111622_100%)] border border-[var(--line)] p-5 hover:border-[var(--border-h)] transition-colors"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="w-11 h-11 rounded-xl border border-[var(--line)] group-hover:border-[var(--border-h)] bg-[#0d111a] flex items-center justify-center shrink-0 text-[var(--accent)] transition-colors mt-0.5">
                      <PlayPlatformIcon id={item.id} />
                    </span>
                    <div className="space-y-1.5 min-w-0">
                      <div className="font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--accent)]">
                        {item.category}
                      </div>
                      <h3 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.025em] leading-[1.2] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-[15px] sm:text-base text-[var(--muted)] leading-[1.6]">{item.description}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: About / Behind the Work & Experience Timeline */}
        <section
          id="about"
          className="scroll-mt-[68px] min-[821px]:scroll-mt-[84px] py-20 min-[821px]:py-24 border-b border-[var(--line)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE_EXPO }}
              className="lg:col-span-5 space-y-6"
            >
              <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.14em] text-[var(--accent)]">
                03 / Behind the Work
              </p>
              <h2 className="font-display text-3xl sm:text-[42px] font-bold tracking-[-0.035em] leading-[1.08] text-[var(--ink)] text-balance">
                Great design isn’t just aesthetics; it’s empathy, sharp prioritization, and shipped impact.
              </h2>
              <div className="space-y-4 text-[17px] sm:text-[18px] text-[var(--muted)] leading-[1.75]">
                <p>
                  Originally raised in Taiwan, I am now based between Vancouver, BC, Canada and San Rafael, CA, USA—with
                  over six years shipping B2B SaaS, connected IoT kiosks, and 0→1 mobile apps across North America and
                  Asia.
                </p>
                <p>
                  I partner with founders, product managers, and engineers to turn complex domain constraints into
                  scalable workflows—combining qualitative research, structured Notion PRDs, accessible design systems,
                  and AI-assisted prototyping to ship directly into production.
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--line)] space-y-3.5">
                <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.12em] text-[var(--accent)]">
                  Capabilities &amp; Location
                </p>
                <div className="space-y-3 text-[15px] sm:text-base">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                    <span className="sm:col-span-4 font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--muted)] pt-0.5">
                      Strategy &amp; Research
                    </span>
                    <span className="sm:col-span-8 text-[var(--ink)] font-medium leading-relaxed">
                      Product Strategy · Complex Workflow IA · Heuristic &amp; WCAG Audits · Notion PRDs
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                    <span className="sm:col-span-4 font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--muted)] pt-0.5">
                      Craft &amp; AI
                    </span>
                    <span className="sm:col-span-8 text-[var(--ink)] font-medium leading-relaxed">
                      Design Systems · Interaction &amp; 2D Motion · AI-Native Exploration · HTML / CSS Prototyping
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                    <span className="sm:col-span-4 font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--muted)] pt-0.5">
                      Location
                    </span>
                    <span className="sm:col-span-8 text-[var(--ink)] font-medium leading-relaxed">
                      Vancouver, BC, Canada &amp; San Rafael, CA, USA · Open to Remote, Hybrid &amp; Relocation
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--line)] space-y-4">
                <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.12em] text-[var(--accent)]">
                  Education &amp; Resume
                </p>
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="space-y-1">
                    <div className="text-[17px] font-semibold text-[var(--ink)]">{edu.degree}</div>
                    <div className="text-[15px] text-[var(--muted)]">
                      {edu.school} · {edu.location}
                    </div>
                  </div>
                ))}

                <div className="pt-2">
                  {RESUME_CONFIG.available ? (
                    <a
                      href={RESUME_CONFIG.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-3 font-mono-label text-[13px] sm:text-sm font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Download {RESUME_CONFIG.label}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Resume Request — Ying Lai')}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper-2)] hover:bg-[var(--surface)] px-5 py-3 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4 text-[var(--accent)]" />
                      <span>Request Resume PDF</span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.14em] text-[var(--accent)]">
                  Experience Timeline
                </p>
                <p className="text-[13px] sm:text-sm font-mono-label text-[var(--muted)]">
                  Includes concurrent founder initiatives alongside dedicated product roles.
                </p>
              </div>
              <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {EXPERIENCE.map((exp, idx) => (
                  <motion.div
                    key={`${exp.company}-${exp.period}`}
                    initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: idx * 0.05, ease: EASE_EXPO }}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-3 space-y-1">
                      <div className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--muted)] tabular-nums">
                        {exp.period}
                      </div>
                      {exp.engagement && (
                        <div className="font-mono-label text-[12px] uppercase tracking-[0.06em] text-[var(--proof)]">
                          {exp.engagement}
                        </div>
                      )}
                    </div>
                    <div className="sm:col-span-9 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 font-mono-label text-[13px] sm:text-sm text-[var(--accent)]">
                          <span>
                            {exp.company}
                            {exp.location ? ` · ${exp.location}` : ''}
                          </span>
                          {exp.liveUrl && (
                            <a
                              href={exp.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 text-[var(--proof)] hover:underline whitespace-nowrap"
                            >
                              <span>{exp.liveLabel || 'Live Site'}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-base sm:text-[17px] text-[var(--muted)] leading-[1.65]">{exp.focus}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SiteFooter variant="full" onOpenVisual={onOpenVisual} />
      </main>
    </div>
  );
}
