/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import CaseStudyPage from './components/CaseStudyPage';
import ErrorBoundary from './components/ErrorBoundary';
import HeroDive from './components/HeroDive';
import PortfolioBody from './components/PortfolioBody';
import SiteFooter from './components/SiteFooter';
import SiteNavbar from './components/SiteNavbar';
import VisualArchivePage, { type VisualFilter } from './components/VisualArchivePage';
import { getCaseStudyBySlug, type CaseStudy } from './data/portfolio';

const DEFAULT_TITLE = 'Ying Lai — Senior Product Designer (AI, SaaS & 0→1)';

interface ParsedLocation {
  study: CaseStudy | null;
  invalidProjectSlug: string | null;
  visualFilter: VisualFilter | null;
  hash: string;
}

function getVisualPath(filter: VisualFilter): string {
  if (filter === 'motion') return '/motion';
  if (filter === 'graphic') return '/graphic';
  return '/visual';
}

function getVisualTitle(filter: VisualFilter): string {
  if (filter === 'motion') return 'Motion Graphics & Interaction Studies — Ying Lai';
  if (filter === 'graphic') return 'Graphic Design & Brand Systems — Ying Lai';
  return 'Visual & Motion Craft Archive — Ying Lai';
}

function parseLocation(): ParsedLocation {
  if (typeof window === 'undefined') {
    return { study: null, invalidProjectSlug: null, visualFilter: null, hash: '' };
  }

  const pathname = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const lowerPath = pathname.toLowerCase();
  const hash = window.location.hash.replace(/^#/, '');

  if (lowerPath === '/visual') {
    return { study: null, invalidProjectSlug: null, visualFilter: 'all', hash };
  }
  if (lowerPath === '/motion') {
    return { study: null, invalidProjectSlug: null, visualFilter: 'motion', hash };
  }
  if (lowerPath === '/graphic') {
    return { study: null, invalidProjectSlug: null, visualFilter: 'graphic', hash };
  }

  const projectMatch = pathname.match(/^\/projects\/(.+)$/i);
  if (projectMatch) {
    let decodedSlug = projectMatch[1];
    try {
      decodedSlug = decodeURIComponent(projectMatch[1]);
    } catch {
      decodedSlug = projectMatch[1];
    }
    const study = getCaseStudyBySlug(decodedSlug) || null;
    return {
      study,
      invalidProjectSlug: study ? null : decodedSlug,
      visualFilter: null,
      hash,
    };
  }

  return { study: null, invalidProjectSlug: null, visualFilter: null, hash };
}

function syncCanonicalAndOgUrl() {
  if (typeof window === 'undefined') return;
  const pathname = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '');
  const canonicalUrl = `${window.location.origin}${pathname}`;

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (!ogUrlMeta) {
    ogUrlMeta = document.createElement('meta');
    ogUrlMeta.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrlMeta);
  }
  ogUrlMeta.setAttribute('content', canonicalUrl);
}

export default function App() {
  const initialLocation = parseLocation();

  const [viewMode, setViewMode] = useState<'dive' | 'portfolio'>(
    initialLocation.study || initialLocation.invalidProjectSlug || initialLocation.visualFilter || initialLocation.hash
      ? 'portfolio'
      : 'dive',
  );
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(initialLocation.study);
  const [invalidProjectSlug, setInvalidProjectSlug] = useState<string | null>(initialLocation.invalidProjectSlug);
  const [visualFilter, setVisualFilter] = useState<VisualFilter | null>(initialLocation.visualFilter);
  const [caseOrigin, setCaseOrigin] = useState<'dive' | 'portfolio' | 'visual'>('portfolio');
  const [replayMode, setReplayMode] = useState<'hero' | 'case-last' | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const entryOriginRef = useRef<'hero' | 'case'>('case');
  const portfolioScrollRef = useRef<number>(0);

  // Scroll to hash section on deep-linked homepage load (e.g. /#work)
  useEffect(() => {
    if (
      !initialLocation.study &&
      !initialLocation.invalidProjectSlug &&
      !initialLocation.visualFilter &&
      initialLocation.hash
    ) {
      const timer = setTimeout(() => {
        const el = document.getElementById(initialLocation.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [
    initialLocation.hash,
    initialLocation.invalidProjectSlug,
    initialLocation.study,
    initialLocation.visualFilter,
  ]);

  // Sync browser tab title + canonical URL + og:url
  useEffect(() => {
    if (activeStudy) {
      document.title = `${activeStudy.title} — Ying Lai`;
    } else if (visualFilter) {
      document.title = getVisualTitle(visualFilter);
    } else if (invalidProjectSlug) {
      document.title = 'Case Study Not Found — Ying Lai';
    } else {
      document.title = DEFAULT_TITLE;
    }
    syncCanonicalAndOgUrl();
  }, [activeStudy, invalidProjectSlug, visualFilter]);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const parsed = parseLocation();
      setActiveStudy(parsed.study);
      setInvalidProjectSlug(parsed.invalidProjectSlug);
      setVisualFilter(parsed.visualFilter);

      if (parsed.study) {
        setViewMode('portfolio');
        if (e.state?.origin === 'dive' || e.state?.origin === 'portfolio' || e.state?.origin === 'visual') {
          setCaseOrigin(e.state.origin);
        }
        return;
      }

      if (parsed.visualFilter || parsed.invalidProjectSlug) {
        setViewMode('portfolio');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (parsed.hash || e.state?.view === 'portfolio') {
        setViewMode('portfolio');
        if (parsed.hash) {
          requestAnimationFrame(() => {
            const el = document.getElementById(parsed.hash);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
      } else {
        setViewMode('dive');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleExitToPortfolio = useCallback((sectionId?: string, fromMode: 'hero' | 'case' = 'case') => {
    entryOriginRef.current = fromMode;
    setInvalidProjectSlug(null);
    setVisualFilter(null);
    setActiveStudy(null);
    setViewMode('portfolio');
    const nextUrl = sectionId ? `/#${sectionId}` : '/';
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({ view: 'portfolio', sectionId }, '', nextUrl);
    }
    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleOpenVisual = useCallback((filter: VisualFilter = 'all') => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setInvalidProjectSlug(null);
    setActiveStudy(null);
    setViewMode('portfolio');
    setVisualFilter(filter);
    const targetPath = getVisualPath(filter);
    if (window.location.pathname.replace(/\/+$/, '') !== targetPath) {
      window.history.pushState({ view: 'visual', filter }, '', targetPath);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const handleVisualFilterChange = useCallback((nextFilter: VisualFilter) => {
    setVisualFilter(nextFilter);
    const targetPath = getVisualPath(nextFilter);
    if (window.location.pathname.replace(/\/+$/, '') !== targetPath) {
      window.history.pushState({ view: 'visual', filter: nextFilter }, '', targetPath);
    }
  }, []);

  const handleReturnToDive = useCallback((target: 'hero' | 'case-last') => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setInvalidProjectSlug(null);
    setVisualFilter(null);
    setActiveStudy(null);
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState({ view: 'dive' }, '', '/');
    }
    setReplayMode(target);
    setViewMode('dive');
    setReplayNonce((n) => n + 1);
  }, []);

  const openCaseStudyPage = useCallback(
    (study: CaseStudy, origin: 'dive' | 'portfolio' | 'visual') => {
      if (origin === 'portfolio' && !activeStudy && !visualFilter) {
        portfolioScrollRef.current = window.scrollY;
      }
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      setInvalidProjectSlug(null);
      setVisualFilter(null);
      setCaseOrigin(origin);
      setViewMode('portfolio');
      setActiveStudy(study);
      const targetPath = `/projects/${study.slug}`;
      if (window.location.pathname.replace(/\/+$/, '') !== targetPath) {
        window.history.pushState({ projectSlug: study.slug, origin }, '', targetPath);
      }
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    },
    [activeStudy, visualFilter],
  );

  const handleBackFromCase = useCallback(() => {
    setInvalidProjectSlug(null);
    setActiveStudy(null);
    if (caseOrigin === 'dive') {
      setVisualFilter(null);
      if (window.location.pathname !== '/' || window.location.hash) {
        window.history.pushState({ view: 'dive' }, '', '/');
      }
      setViewMode('dive');
      return;
    }

    if (caseOrigin === 'visual') {
      setViewMode('portfolio');
      setVisualFilter('all');
      if (window.location.pathname !== '/visual') {
        window.history.pushState({ view: 'visual', filter: 'all' }, '', '/visual');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setVisualFilter(null);
    setViewMode('portfolio');
    window.history.pushState({ view: 'portfolio', sectionId: 'work' }, '', '/#work');
    requestAnimationFrame(() => {
      if (portfolioScrollRef.current > 0) {
        window.scrollTo({ top: portfolioScrollRef.current, behavior: 'auto' });
      } else {
        const el = document.getElementById('work');
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    });
  }, [caseOrigin]);

  // Bidirectional scroll: scrolling UP while resting at the very top of PortfolioBody smoothly returns to HeroDive
  useEffect(() => {
    if (viewMode !== 'portfolio' || activeStudy || invalidProjectSlug || visualFilter) return;

    let atTopSince = window.scrollY <= 2 ? performance.now() : 0;
    let touchStartY = 0;
    let locked = false;

    const onScroll = () => {
      if (window.scrollY <= 2) {
        if (atTopSince === 0) atTopSince = performance.now();
      } else {
        atTopSince = 0;
      }
    };

    const triggerReturn = () => {
      if (locked) return;
      locked = true;
      handleReturnToDive(entryOriginRef.current === 'case' ? 'case-last' : 'hero');
    };

    const onWheel = (e: WheelEvent) => {
      if (window.scrollY <= 2 && e.deltaY <= -22) {
        const rested = atTopSince > 0 && performance.now() - atTopSince > 260;
        if (rested) {
          e.preventDefault();
          triggerReturn();
        }
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.changedTouches.length !== 1) return;
      const dy = e.changedTouches[0].clientY - touchStartY;
      const rested = atTopSince > 0 && performance.now() - atTopSince > 200;
      if (window.scrollY <= 2 && dy >= 52 && rested) {
        triggerReturn();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [viewMode, activeStudy, invalidProjectSlug, visualFilter, handleReturnToDive]);

  const showDive = !activeStudy && !invalidProjectSlug && !visualFilter && viewMode === 'dive';

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden="true" />
      <HeroDive
        visible={showDive}
        inputEnabled={showDive}
        onExitToPortfolio={handleExitToPortfolio}
        onInspectCase={(study) => openCaseStudyPage(study, 'dive')}
        onOpenVisual={handleOpenVisual}
        replayMode={replayMode}
        replayNonce={replayNonce}
      />

      {!activeStudy && !invalidProjectSlug && !visualFilter && viewMode === 'portfolio' && (
        <ErrorBoundary
          fallbackTitle="Unable to render portfolio overview."
          onResetHome={() => handleReturnToDive('hero')}
        >
          <PortfolioBody
            onSelectCase={(study) => openCaseStudyPage(study, 'portfolio')}
            onReplayIntro={() => handleReturnToDive('hero')}
            onOpenVisual={handleOpenVisual}
          />
        </ErrorBoundary>
      )}

      {!activeStudy && !invalidProjectSlug && visualFilter && (
        <ErrorBoundary
          fallbackTitle="Unable to display Visual & Motion archive."
          onResetWork={() => handleExitToPortfolio('work', 'case')}
          onResetHome={() => handleReturnToDive('hero')}
        >
          <VisualArchivePage
            initialFilter={visualFilter}
            onFilterChange={handleVisualFilterChange}
            onBackHome={() => handleReturnToDive('hero')}
            onNavigateSection={(sectionId) => handleExitToPortfolio(sectionId, 'case')}
            onSelectCase={(study) => openCaseStudyPage(study, 'visual')}
          />
        </ErrorBoundary>
      )}

      {invalidProjectSlug && !activeStudy && (
        <div className="relative z-10 min-h-screen bg-[var(--paper)] text-[var(--ink)] flex flex-col">
          <SiteNavbar
            onBrandClick={() => handleReturnToDive('hero')}
            onNavigateSection={(sectionId) => handleExitToPortfolio(sectionId, 'case')}
            onOpenVisual={handleOpenVisual}
          />
          <main id="main-content" tabIndex={-1} className="flex-1 w-full px-[5vw] min-[821px]:px-[4.5vw] py-20 flex flex-col justify-center">
            <div className="max-w-xl space-y-5">
              <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.12em] text-[var(--accent)]">
                Case Study Not Found
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-[var(--ink)]">
                No case study matches “{invalidProjectSlug}”.
              </h1>
              <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
                The project link may have moved or been mistyped. Browse the full archive of 8 case studies or return
                to the opening studio showcase.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleExitToPortfolio('work', 'case')}
                  className="rounded-full bg-[var(--cta-bg)] hover:bg-[var(--cta-hover-bg)] text-[var(--cta-fg)] hover:text-[var(--cta-hover-fg)] px-6 py-3 font-mono-label text-[13px] sm:text-sm font-medium uppercase tracking-[0.08em] cursor-pointer transition-colors"
                >
                  Browse All Case Studies
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenVisual('all')}
                  className="rounded-full border border-[var(--line)] bg-[var(--paper-2)] hover:bg-[var(--surface)] text-[var(--ink)] px-5 py-3 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] cursor-pointer transition-colors"
                >
                  Visual &amp; Motion
                </button>
                <button
                  type="button"
                  onClick={() => handleReturnToDive('hero')}
                  className="rounded-full border border-[var(--line)] bg-[var(--paper-2)] hover:bg-[var(--surface)] text-[var(--ink)] px-5 py-3 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] cursor-pointer transition-colors"
                >
                  Studio Showcase
                </button>
              </div>
            </div>
          </main>
          <div className="w-full px-[5vw] min-[821px]:px-[4.5vw]">
            <SiteFooter variant="compact" onOpenVisual={handleOpenVisual} />
          </div>
        </div>
      )}

      {activeStudy && (
        <ErrorBoundary
          key={`eb-${activeStudy.id}`}
          fallbackTitle={`Unable to display ${activeStudy.ticketTitle}.`}
          onResetWork={() => handleExitToPortfolio('work', 'case')}
          onResetHome={() => handleReturnToDive('hero')}
        >
          <CaseStudyPage
            key={activeStudy.id}
            study={activeStudy}
            backLabel={
              caseOrigin === 'dive'
                ? 'Back to Studio Showcase'
                : caseOrigin === 'visual'
                  ? 'Visual & Motion Archive'
                  : 'All Projects'
            }
            onBack={handleBackFromCase}
            onBrandClick={() => handleReturnToDive('hero')}
            onNavigateSection={(sectionId) => handleExitToPortfolio(sectionId, 'case')}
            onSelectCase={(nextStudy) => openCaseStudyPage(nextStudy, caseOrigin)}
            onOpenVisual={handleOpenVisual}
          />
        </ErrorBoundary>
      )}
    </MotionConfig>
  );
}
