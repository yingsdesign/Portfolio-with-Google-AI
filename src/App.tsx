/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import CaseStudyPage from './components/CaseStudyPage';
import HeroDive from './components/HeroDive';
import PortfolioBody from './components/PortfolioBody';
import { getCaseStudyBySlug, type CaseStudy } from './data/portfolio';

const DEFAULT_TITLE = 'Ying Lai — Senior Product & UI/UX Designer';

function parseStudyFromLocation(): CaseStudy | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  return getCaseStudyBySlug(decodeURIComponent(match[1])) || null;
}

export default function App() {
  const initialStudy = parseStudyFromLocation();
  const initialHash = typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '';

  const [viewMode, setViewMode] = useState<'dive' | 'portfolio'>(
    initialStudy || initialHash ? 'portfolio' : 'dive',
  );
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(initialStudy);
  const [caseOrigin, setCaseOrigin] = useState<'dive' | 'portfolio'>('portfolio');
  const [replayMode, setReplayMode] = useState<'hero' | 'case-last' | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const entryOriginRef = useRef<'hero' | 'case'>('case');
  const portfolioScrollRef = useRef<number>(0);

  // Scroll to hash section on deep-linked homepage load (e.g. /#work)
  useEffect(() => {
    if (!initialStudy && initialHash) {
      setTimeout(() => {
        const el = document.getElementById(initialHash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, []);

  // Sync browser tab title
  useEffect(() => {
    document.title = activeStudy ? `${activeStudy.title} — Ying Lai` : DEFAULT_TITLE;
  }, [activeStudy]);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      const nextStudy = parseStudyFromLocation();
      setActiveStudy(nextStudy);
      if (nextStudy) {
        if (e.state?.origin === 'dive' || e.state?.origin === 'portfolio') {
          setCaseOrigin(e.state.origin);
        }
        return;
      }

      const hash = window.location.hash.replace('#', '');
      if (hash || e.state?.view === 'portfolio') {
        setViewMode('portfolio');
        if (hash) {
          requestAnimationFrame(() => {
            const el = document.getElementById(hash);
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

  const handleReturnToDive = useCallback((target: 'hero' | 'case-last') => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveStudy(null);
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState({ view: 'dive' }, '', '/');
    }
    setReplayMode(target);
    setViewMode('dive');
    setReplayNonce((n) => n + 1);
  }, []);

  const openCaseStudyPage = useCallback((study: CaseStudy, origin: 'dive' | 'portfolio') => {
    if (origin === 'portfolio') {
      portfolioScrollRef.current = window.scrollY;
    }
    setCaseOrigin(origin);
    setActiveStudy(study);
    const targetPath = `/projects/${study.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ projectSlug: study.slug, origin }, '', targetPath);
    }
  }, []);

  const handleBackFromCase = useCallback(() => {
    setActiveStudy(null);
    if (caseOrigin === 'dive') {
      if (window.location.pathname !== '/') {
        window.history.pushState({ view: 'dive' }, '', '/');
      }
      setViewMode('dive');
      return;
    }

    setViewMode('portfolio');
    window.history.pushState({ view: 'portfolio' }, '', '/#work');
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
    if (viewMode !== 'portfolio' || activeStudy) return;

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
  }, [viewMode, activeStudy, handleReturnToDive]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <HeroDive
        visible={!activeStudy && viewMode === 'dive'}
        inputEnabled={!activeStudy && viewMode === 'dive'}
        onExitToPortfolio={handleExitToPortfolio}
        onInspectCase={(study) => openCaseStudyPage(study, 'dive')}
        replayMode={replayMode}
        replayNonce={replayNonce}
      />

      {!activeStudy && viewMode === 'portfolio' && (
        <PortfolioBody
          onSelectCase={(study) => openCaseStudyPage(study, 'portfolio')}
          onReplayIntro={() => handleReturnToDive('hero')}
        />
      )}

      {activeStudy && (
        <CaseStudyPage
          study={activeStudy}
          backLabel={caseOrigin === 'dive' ? 'Back to Device Showcase' : 'All Projects'}
          onBack={handleBackFromCase}
          onBrandClick={() => handleReturnToDive('hero')}
          onNavigateSection={(sectionId) => handleExitToPortfolio(sectionId, 'case')}
          onSelectCase={(nextStudy) => openCaseStudyPage(nextStudy, caseOrigin)}
        />
      )}
    </>
  );
}
