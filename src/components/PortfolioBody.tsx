import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import {
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE,
  PLAY_ITEMS,
  SOCIAL_LINKS,
  type CaseStudy,
} from '../data/portfolio';
import ParticleField from './ParticleField';
import SiteNavbar from './SiteNavbar';

interface PortfolioBodyProps {
  onSelectCase: (study: CaseStudy) => void;
  onReplayIntro: () => void;
}

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export default function PortfolioBody({ onSelectCase, onReplayIntro }: PortfolioBodyProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('ying.lai.design@gmail.com').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSection = (sectionId: 'work' | 'play' | 'about' | 'contact') => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--paper)] bg-[radial-gradient(ellipse_80%_460px_at_50%_0%,rgba(37,99,235,0.12),transparent_70%)] text-[var(--ink)] selection:bg-[var(--cta-bg)] selection:text-[var(--cta-fg)] transition-colors duration-300">
      <SiteNavbar
        onBrandClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onNavigateSection={scrollToSection}
      />

      <main id="top" className="w-full px-[5vw] min-[821px]:px-[4.5vw]">
        {/* Section 1: Recruiter Impact & Quick-Scan Bar with subtle particle motion */}
        <section className="relative overflow-hidden pt-14 pb-16 md:pt-20 md:pb-20 border-b border-[var(--line)]">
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
              className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span aria-hidden="true">↑</span>
              <span>Scroll up to return to Studio Dive</span>
            </button>

            <div className="flex flex-wrap items-center gap-3 font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
              <span className="text-[var(--ink)] font-medium">Open to Full-Time &amp; Fractional Product Design</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--accent)]">Authorized in Canada · Open to US Remote &amp; Relocation</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <h1 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-[var(--ink)] max-w-3xl text-balance">
                Architectural decisions &amp; verified{' '}
                <em className="not-italic text-[var(--accent)]">product impact.</em>
              </h1>

              {/* Instant Recruiter Actions */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-3 font-mono-label text-[10px] font-medium uppercase tracking-[0.1em] transition-colors whitespace-nowrap"
                >
                  <span>Explore Cases</span>
                  <ArrowDown className="w-3.5 h-3.5 text-current" />
                </a>
                <a
                  href="https://www.linkedin.com/in/yinglaidesign"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] hover:bg-[var(--paper-2)] border border-[var(--line)] px-4 py-3 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--ink)] transition-colors whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full bg-transparent hover:bg-[var(--paper-2)] border border-[var(--line)] px-4 py-3 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[var(--proof)]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[var(--muted)]" />
                  )}
                  <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* 3-Metric Proof Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_EXPO }}
            className="relative z-10 mt-12 pt-8 border-t border-[var(--line)] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
          >
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] tabular-nums">
                40+ UX Fixes
              </div>
              <div className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                UpMeals OS · Enterprise B2B SaaS
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--accent)] tabular-nums">
                +11% Purchase Lift
              </div>
              <div className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                Drinkfill · Connected Beverage Kiosk
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--proof)] tabular-nums">
                90.31% SUS Score
              </div>
              <div className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                Neesh · 0→1 App Store Launch (25 User Tests)
              </div>
            </div>
          </motion.div>
        </section>

        {/* Section 2: Selected Work — Full 01–08 Case Study Archive */}
        <section id="work" className="py-20 md:py-24 border-b border-[var(--line)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                01 / Selected Product Work · 01 — 08
              </p>
              <h2 className="mt-2 font-display text-[clamp(32px,5vw,60px)] font-bold tracking-[-0.045em] leading-[0.95] text-[var(--ink)]">
                Selected Case Studies
              </h2>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
              Full step-by-step case breakdowns across enterprise B2B SaaS, connected kiosk hardware, iOS 0→1 launch,
              spatial AR, FinTech, EdTech, and responsive web systems.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {CASE_STUDIES.map((study, idx) => {
              // Alternating editorial cadence (1 · 1 · 2 · 1 · 2 · 1) across all 8 case studies
              const isFullWidth = idx === 0 || idx === 1 || idx === 4 || idx === 7;
              const mediaCount = study.storyBlocks.filter(
                (b) => b.type === 'image' || b.type === 'embed',
              ).length;

              if (isFullWidth) {
                return (
                  <motion.article
                    key={study.id}
                    initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.14 }}
                    transition={{ duration: 0.75, delay: 0.04, ease: EASE_EXPO }}
                    className="group lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-8 hover:border-[var(--border-h)] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectCase(study)}
                      className="lg:col-span-6 overflow-hidden rounded-xl bg-[var(--paper-2)] border border-[var(--line)] cursor-pointer text-left"
                    >
                      <img
                        src={study.image}
                        alt={study.imageAlt}
                        className="w-full h-full aspect-video object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </button>

                    <div className="lg:col-span-6 flex flex-col justify-between space-y-5 py-1">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[var(--accent)] font-medium tabular-nums">{study.index}</span>
                            <span aria-hidden="true">·</span>
                            <span>{study.domain}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{mediaCount} Artifacts</span>
                          </div>
                          <span className="tabular-nums">{study.year}</span>
                        </div>

                        <div>
                          <h3 className="font-display text-2xl sm:text-[30px] font-bold tracking-[-0.04em] leading-[1.08] text-[var(--ink)] text-balance">
                            {study.title}
                          </h3>
                          <p className="mt-1.5 text-[11px] font-mono-label text-[var(--muted)]">{study.role}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-3 pt-2 border-t border-[var(--line)] text-sm leading-relaxed">
                          <div>
                            <span className="font-mono-label text-[9px] uppercase tracking-[0.12em] text-[var(--muted)] block mb-0.5">
                              Problem
                            </span>
                            <p className="text-[var(--muted)] line-clamp-2">{study.problem}</p>
                          </div>
                          <div>
                            <span className="font-mono-label text-[9px] uppercase tracking-[0.12em] text-[var(--accent)] block mb-0.5">
                              Key Decision
                            </span>
                            <p className="text-[var(--ink)] line-clamp-2">{study.solution[0]}</p>
                          </div>
                        </div>

                        <div className="pt-1 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-mono-label font-medium text-[var(--proof)] tabular-nums">
                          {study.highlights.map((h) => (
                            <span key={h.label}>{h.value}</span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectCase(study)}
                          className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-5 py-2.5 font-mono-label text-[10px] font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Read Full Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-current" />
                        </button>

                        {study.figmaUrl && (
                          <a
                            href={study.figmaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] px-4 py-2.5 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                          >
                            <span>Figma</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                          </a>
                        )}

                        {study.liveUrl && (
                          <a
                            href={study.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] px-4 py-2.5 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                          >
                            <span>{study.liveLabel || 'Live Site'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                          </a>
                        )}

                        {study.videoUrl && (
                          <a
                            href={study.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2 py-2 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--accent)] hover:underline whitespace-nowrap"
                          >
                            <span>Video</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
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
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.7, delay: (idx % 2) * 0.07, ease: EASE_EXPO }}
                  className="group lg:col-span-6 flex flex-col justify-between rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-7 hover:border-[var(--border-h)] transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectCase(study)}
                      className="w-full overflow-hidden rounded-xl bg-[var(--paper-2)] border border-[var(--line)] cursor-pointer mb-5 text-left"
                    >
                      <img
                        src={study.image}
                        alt={study.imageAlt}
                        className="w-full aspect-video object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[var(--accent)] font-medium tabular-nums">{study.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.domain}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{mediaCount} Artifacts</span>
                      </div>
                      <span className="tabular-nums">{study.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.035em] leading-[1.12] text-[var(--ink)] text-balance">
                      {study.title}
                    </h3>
                    <p className="mt-1 font-mono-label text-[10px] text-[var(--muted)]">{study.role}</p>

                    <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed line-clamp-3">{study.summary}</p>

                    <div className="mt-4 pt-3 border-t border-[var(--line)] flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] font-mono-label font-medium text-[var(--proof)] tabular-nums">
                      {study.highlights.map((h) => (
                        <span key={h.label}>{h.value}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectCase(study)}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-4 py-2 font-mono-label text-[10px] font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Read Full Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-current" />
                    </button>

                    {study.figmaUrl && (
                      <a
                        href={study.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] px-3.5 py-2 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                      >
                        <span>Figma</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                      </a>
                    )}

                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--accent)] hover:underline whitespace-nowrap"
                      >
                        <span>{study.liveLabel || 'Live Site'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Section 3: Play */}
        <section id="play" className="py-20 md:py-24 border-b border-[var(--line)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                02 / Visual Experiments &amp; Writing
              </p>
              <h2 className="mt-2 font-display text-[clamp(32px,5vw,60px)] font-bold tracking-[-0.045em] leading-[0.95] text-[var(--ink)]">
                A little room to <em className="not-italic text-[var(--accent)]">play.</em>
              </h2>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
              Side explorations outside enterprise constraints—graphic design systems, 2D motion, CodePen sketches,
              and UX essays.
            </p>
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
              className="group lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-6 hover:border-[var(--border-h)] transition-colors"
            >
              <div className="overflow-hidden rounded-xl bg-[var(--paper-2)] border border-[var(--line)] mb-6">
                <img
                  src={PLAY_ITEMS[0].image}
                  alt="Graphic design posters, Swiss typography grids, and print identity systems"
                  className="w-full aspect-video object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                    {PLAY_ITEMS[0].category}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.03em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {PLAY_ITEMS[0].title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--muted)] max-w-lg leading-relaxed">
                    {PLAY_ITEMS[0].description}
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--paper-2)] text-[var(--ink)] group-hover:bg-[var(--cta-bg)] group-hover:text-[var(--cta-fg)] transition-colors shrink-0">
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
                  className="group flex items-center justify-between gap-4 rounded-xl bg-[var(--surface)] border border-[var(--line)] p-5 hover:bg-[var(--paper-2)] hover:border-[var(--border-h)] transition-colors"
                >
                  <div className="space-y-1">
                    <div className="font-mono-label text-[9px] uppercase tracking-[0.1em] text-[var(--accent)]">
                      {item.category}
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-[-0.03em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">{item.description}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: About / Behind the Work & Experience Timeline */}
        <section id="about" className="py-20 md:py-24 border-b border-[var(--line)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: EASE_EXPO }}
              className="lg:col-span-5 space-y-6"
            >
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                03 / Behind the Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.045em] leading-[1.02] text-[var(--ink)] text-balance">
                Great design isn’t just aesthetics; it’s empathy, sharp prioritization, and shipped impact.
              </h2>
              <div className="space-y-4 text-[15px] text-[var(--muted)] leading-[1.75]">
                <p>
                  Originally raised in Taiwan, I now call Vancouver home—with design sensibilities shaped by
                  European exchange adventures and over six years shipping B2B SaaS, connected IoT kiosks, and
                  0→1 mobile apps across San Francisco, Taipei, Hong Kong, and Canada.
                </p>
                <p>
                  I specialize in turning ambiguous 0→1 ideas into focused, shippable MVPs—aligning engineering
                  teams with structured PRDs, protecting first-time users from feature overload, and pairing
                  AI-assisted prototyping with HTML/CSS to carry systems directly into live production.
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--line)] space-y-3">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  Workflow &amp; Eligibility
                </p>
                <div className="space-y-2.5 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                    <span className="sm:col-span-4 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
                      Craft &amp; Systems
                    </span>
                    <span className="sm:col-span-8 text-[var(--ink)] font-medium leading-relaxed">
                      Product Strategy · UX Research · Notion PRDs · Design Systems · 2D Motion
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                    <span className="sm:col-span-4 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
                      AI &amp; Code
                    </span>
                    <span className="sm:col-span-8 text-[var(--ink)] font-medium leading-relaxed">
                      AI-Accelerated Prototyping · HTML / CSS · Direct Web Shipping
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                    <span className="sm:col-span-4 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
                      Availability
                    </span>
                    <span className="sm:col-span-8 text-[var(--ink)] font-medium leading-relaxed">
                      Authorized in Canada (Vancouver, BC) · Open to US Remote, Hybrid &amp; Relocation
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--line)] space-y-4">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  Education
                </p>
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="space-y-0.5">
                    <div className="text-sm font-semibold text-[var(--ink)]">{edu.degree}</div>
                    <div className="text-xs text-[var(--muted)]">
                      {edu.school} · {edu.location}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="lg:col-span-7">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mb-6">
                Experience Timeline
              </p>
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
                    <div className="sm:col-span-3 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] tabular-nums">
                      {exp.period}
                    </div>
                    <div className="sm:col-span-9 space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[var(--ink)]">
                          {exp.role}
                        </h3>
                        <span className="font-mono-label text-[10px] text-[var(--accent)]">
                          {exp.company} · {exp.location}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--muted)] leading-relaxed">{exp.focus}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: High-Contrast Lead/Contact Band + Site Footer */}
        <footer id="contact" className="py-16 md:py-20">
          <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(145deg,#171d2c_0%,#1c253a_100%)] text-[var(--footer-band-fg)] border border-[rgba(147,197,253,0.2)] p-8 sm:p-12 md:p-14 flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div
              className="pointer-events-none absolute -top-24 right-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.22),transparent_70%)]"
              aria-hidden="true"
            />
            <div className="relative z-10 space-y-4 max-w-xl">
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--footer-band-eyebrow)]">
                Connect · Vancouver, BC
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.045em] leading-[0.98] text-[var(--footer-band-fg)] text-balance">
                Make the next step <em className="not-italic text-[var(--footer-band-em)]">feel obvious.</em>
              </h2>
              <p className="text-sm text-[var(--footer-band-muted)] leading-relaxed">
                Open to full-time Senior Product / UI/UX Design, fractional product leadership, and AI-accelerated
                web builds across Canada &amp; US.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3">
              <a
                href="mailto:ying.lai.design@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--footer-band-cta-bg)] hover:bg-[var(--footer-band-cta-hover)] text-[var(--footer-band-cta-fg)] px-5 py-3 font-mono-label text-[11px] font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>ying.lai.design@gmail.com</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-3 font-mono-label text-[11px] uppercase tracking-[0.08em] text-[var(--footer-band-fg)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[var(--footer-band-eyebrow)]" />
                ) : (
                  <Copy className="w-4 h-4 text-[var(--footer-band-em)]" />
                )}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          <div className="pt-8 mt-10 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-mono-label text-[9px] uppercase tracking-[0.1em] text-[var(--muted)]">
            <div className="flex items-center gap-4">
              <span className="font-display text-[20px] font-extrabold tracking-[-0.09em] text-[var(--ink)] inline-flex items-start">
                YL<span className="font-mono-label text-[8px] text-[var(--accent)] ml-0.5">®</span>
              </span>
              <span>DESIGNED WITH INTENTION · VANCOUVER, BC</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div>© 2026 YING LAI</div>
          </div>
        </footer>
      </main>
    </div>
  );
}
