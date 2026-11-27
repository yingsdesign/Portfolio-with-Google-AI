/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import CaseStudyModal from './components/CaseStudyModal';
import HeroDive from './components/HeroDive';
import PortfolioBody from './components/PortfolioBody';
import type { CaseStudy } from './data/portfolio';

export default function App() {
  const [viewMode, setViewMode] = useState<'dive' | 'portfolio'>('dive');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [replayMode, setReplayMode] = useState<'hero' | 'case-last' | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const entryOriginRef = useRef<'hero' | 'case'>('case');

  const handleExitToPortfolio = useCallback((sectionId?: string, fromMode: 'hero' | 'case' = 'case') => {
    entryOriginRef.current = fromMode;
    setViewMode('portfolio');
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
    setReplayMode(target);
    setViewMode('dive');
    setReplayNonce((n) => n + 1);
  }, []);

  const handleInspectCaseFromDive = useCallback((study: CaseStudy) => {
    setActiveStudy(study);
  }, []);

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
        visible={viewMode === 'dive'}
        inputEnabled={viewMode === 'dive' && !activeStudy}
        onExitToPortfolio={handleExitToPortfolio}
        onInspectCase={handleInspectCaseFromDive}
        replayMode={replayMode}
        replayNonce={replayNonce}
      />

      {viewMode === 'portfolio' && (
        <PortfolioBody
          onSelectCase={(study) => setActiveStudy(study)}
          onReplayIntro={() => handleReturnToDive('hero')}
        />
      )}

      <CaseStudyModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
        onSelect={(study) => setActiveStudy(study)}
      />
    </>
  );
}
