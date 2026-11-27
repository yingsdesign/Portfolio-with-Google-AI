import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Copy, Mail, RotateCcw } from 'lucide-react';
import {
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE,
  PLAY_ITEMS,
  SOCIAL_LINKS,
  type CaseStudy,
} from '../data/portfolio';
import ParticleField from './ParticleField';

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

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)] selection:bg-[var(--cta-bg)] selection:text-[var(--cta-fg)] transition-colors duration-300">
      {/* Sticky Topbar matching ying-lai-portfolio.pages.dev */}
      <header className="sticky top-0 z-30 h-[74px] md:h-[84px] border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-lg transition-colors duration-300">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-6 md:px-[4.5vw]">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-[24px] font-extrabold tracking-[-0.09em] text-[var(--ink)] inline-flex items-start whitespace-nowrap shrink-0"
            aria-label="Ying Lai home"
          >
            YL
            <span className="font-mono-label text-[9px] font-medium tracking-normal text-[var(--accent)] ml-0.5 mt-0.5">
              ®
            </span>
          </a>

          <span className="hidden lg:inline ml-auto mr-6 font-mono-label text-[10px] tracking-[0.1em] text-[var(--muted)] whitespace-nowrap">
            VANCOUVER, CANADA&nbsp; / &nbsp;OPEN TO WORK
          </span>

          <nav className="flex items-center gap-4 sm:gap-7 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--ink)]">
            <a href="#work" className="hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0">
              WORK
            </a>
            <a href="#play" className="hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0">
              PLAY
            </a>
            <a href="#about" className="hidden sm:inline hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0">
              ABOUT
            </a>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3 h-3" />
              <span className="hidden sm:inline">REPLAY INTRO</span>
              <span className="sm:hidden">INTRO</span>
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--nav-cta-border)] px-3.5 sm:px-4 py-2 sm:py-2.5 text-[10px] text-[var(--ink)] hover:bg-[var(--cta-bg)] hover:border-[var(--cta-bg)] hover:text-[var(--cta-fg)] transition-colors whitespace-nowrap shrink-0 group"
            >
              <span>LET’S TALK</span>
              <span className="text-[var(--accent)] group-hover:text-[var(--cta-fg)] text-xs leading-none">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1280px] px-6 md:px-[4.5vw]">
        {/* Section 1: Recruiter Impact & Quick-Scan Bar with subtle particle motion */}
        <section className="relative overflow-hidden pt-14 pb-16 md:pt-20 md:pb-20 border-b border-[var(--line)]">
          <div className="pointer-events-none absolute inset-0 z-0 opacity-75">
            <ParticleField variant="paper" />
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
              <span className="text-[var(--ink)] font-medium">Open to Senior Product Roles</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--accent)]">6+ Years Experience · Vancouver, CA</span>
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
                Neesh · 0→1 iOS App (25 User Tests)
              </div>
            </div>
          </motion.div>
        </section>

        {/* Section 2: Selected Work (Problem -> Decision -> Impact) */}
        <section id="work" className="py-20 md:py-24 border-b border-[var(--line)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                01 / Selected Product Work · Problem → Decision → Impact
              </p>
              <h2 className="mt-2 font-display text-[clamp(32px,5vw,60px)] font-bold tracking-[-0.045em] leading-[0.95] text-[var(--ink)]">
                Featured Case Studies
              </h2>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md leading-relaxed">
              Deep architectural breakdowns &amp; Figma files—complementing the interactive screen previews above.
            </p>
          </div>

          <div className="space-y-10">
            {CASE_STUDIES.map((study, idx) => (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.8, delay: idx * 0.08, ease: EASE_EXPO }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-8 hover:border-[var(--border-h)] transition-colors"
              >
                <div
                  className="lg:col-span-6 overflow-hidden rounded-xl bg-[var(--paper-2)] border border-[var(--line)] cursor-pointer relative"
                  onClick={() => onSelectCase(study)}
                >
                  <span className="absolute top-3 left-3 z-10 bg-[var(--header-bg)] backdrop-blur-sm border border-[var(--line)] px-2.5 py-1 font-mono-label text-[9px] tracking-[0.1em] text-[var(--ink)]">
                    {study.index}
                  </span>
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    className="w-full h-full aspect-video object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between space-y-5 py-1">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[var(--accent)] font-medium tabular-nums">{study.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.domain}</span>
                      </div>
                      <span>{study.year}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-[30px] font-bold tracking-[-0.04em] leading-[1.08] text-[var(--ink)] text-balance">
                        {study.title}
                      </h3>
                      <p className="mt-1.5 text-[11px] font-mono-label text-[var(--muted)]">{study.role}</p>
                    </div>

                    {/* Problem -> Key Decision breakdown */}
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

                    {/* Verified Outcome Highlights */}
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

                    <a
                      href={study.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--paper-2)] hover:bg-[var(--surface)] border border-[var(--line)] px-4 py-2.5 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors whitespace-nowrap"
                    >
                      <span>Figma</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted)]" />
                    </a>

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
            ))}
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
                Great design isn’t just aesthetics; it’s empathy, problem-solving, and impact.
              </h2>
              <div className="space-y-4 text-[15px] text-[var(--muted)] leading-[1.75]">
                <p>
                  Originally raised in Taiwan, I now call Vancouver home—with design sensibilities shaped by
                  European exchange adventures and over six years building digital products across San Francisco,
                  Taipei, Hong Kong, and Canada.
                </p>
                <p>
                  Starting from a blank canvas and molding ideas into functional, delightful “digital babies” is my
                  playground. With a cup of Taiwanese bubble tea or espresso nearby, I love diving into 2D motion
                  graphics, design systems, and human-centered research.
                </p>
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
          <div className="relative overflow-hidden rounded-3xl bg-[var(--footer-band-bg)] text-[var(--footer-band-fg)] border border-[var(--line)] p-8 sm:p-12 md:p-14 flex flex-col md:flex-row md:items-end justify-between gap-10">
            <div
              className="pointer-events-none absolute -top-24 right-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,var(--accent-soft),transparent_70%)]"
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
                Available for senior product design, SaaS architecture, and interactive UI/UX collaborations.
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
