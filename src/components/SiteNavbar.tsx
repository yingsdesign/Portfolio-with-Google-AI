import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';

interface SiteNavbarProps {
  onBrandClick: () => void;
  onNavigateSection: (sectionId: 'work' | 'play' | 'about' | 'contact') => void;
  onOpenVisual?: (filter?: 'all' | 'motion' | 'graphic') => void;
  activePage?: 'portfolio' | 'visual' | 'case';
}

export default function SiteNavbar({
  onBrandClick,
  onNavigateSection,
  onOpenVisual,
  activePage = 'portfolio',
}: SiteNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 h-[64px] min-[821px]:h-[78px] bg-[var(--header-bg)] backdrop-blur-lg transition-colors duration-300 border-b border-[var(--line)]/50">
        <div className="flex h-full w-full items-center justify-between gap-6 px-[5vw] min-[821px]:px-[4.5vw]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onBrandClick();
            }}
            className="font-display text-[24px] min-[821px]:text-[26px] font-extrabold tracking-[-0.09em] text-[var(--ink)] inline-flex items-start whitespace-nowrap shrink-0"
            aria-label="Ying Lai home"
          >
            YL
            <span className="font-mono-label text-[11px] font-medium tracking-normal text-[var(--accent)] ml-0.5 mt-0.5">
              ®
            </span>
          </a>

          <nav
            className="flex items-center gap-[12px] min-[821px]:gap-[clamp(18px,2.4vw,36px)] font-mono-label text-[13px] min-[821px]:text-sm font-medium uppercase tracking-[0.08em] text-[var(--ink)]"
            aria-label="Primary navigation"
          >
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('work');
              }}
              aria-current={activePage === 'case' ? 'page' : undefined}
              className={`py-2 hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 ${
                activePage === 'case' ? 'text-[var(--accent)]' : ''
              }`}
            >
              WORK
            </a>

            {onOpenVisual && (
              <a
                href="/visual"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenVisual('all');
                }}
                aria-current={activePage === 'visual' ? 'page' : undefined}
                className={`hidden sm:inline-block py-2 hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 ${
                  activePage === 'visual' ? 'text-[var(--accent)]' : ''
                }`}
              >
                VISUAL
              </a>
            )}

            <a
              href="/#play"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('play');
              }}
              className="hidden sm:inline-block py-2 hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
            >
              PLAY
            </a>
            <a
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('about');
              }}
              className="py-2 hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
            >
              ABOUT
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contact');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--nav-cta-border)] bg-[rgba(10,12,16,0.24)] px-3.5 py-2 min-[821px]:px-5 min-[821px]:py-2.5 text-[13px] min-[821px]:text-sm text-[var(--ink)] hover:bg-[var(--cta-bg)] hover:border-[var(--cta-bg)] hover:text-[var(--cta-fg)] transition-colors whitespace-nowrap shrink-0 group"
            >
              <span>LET’S TALK</span>
              <span className="text-[var(--accent)] group-hover:text-[var(--cta-fg)] text-sm leading-none" aria-hidden="true">
                ↗
              </span>
            </a>

            {onOpenVisual && (
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close extra menu' : 'More sections'}
                className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--line)] text-[var(--ink)] cursor-pointer shrink-0"
              >
                <Menu className="w-4 h-4" />
              </button>
            )}
          </nav>
        </div>

        {menuOpen && onOpenVisual && (
          <div className="sm:hidden bg-[var(--paper-2)] border-b border-[var(--line)] px-[5vw] py-3 flex items-center gap-6 font-mono-label text-[13px] uppercase tracking-[0.08em]">
            <a
              href="/visual"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onOpenVisual('all');
              }}
              className={`py-1.5 ${activePage === 'visual' ? 'text-[var(--accent)] font-medium' : 'text-[var(--ink)]'}`}
            >
              VISUAL &amp; MOTION
            </a>
            <a
              href="/#play"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onNavigateSection('play');
              }}
              className="py-1.5 text-[var(--ink)]"
            >
              PLAY
            </a>
          </div>
        )}
      </header>
    </>
  );
}
