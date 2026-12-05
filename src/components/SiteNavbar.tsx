interface SiteNavbarProps {
  onBrandClick: () => void;
  onNavigateSection: (sectionId: 'work' | 'play' | 'about' | 'contact') => void;
}

export default function SiteNavbar({ onBrandClick, onNavigateSection }: SiteNavbarProps) {
  return (
    <header className="sticky top-0 z-30 h-[74px] md:h-[84px] bg-[var(--header-bg)] backdrop-blur-lg transition-colors duration-300">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 md:px-[4.5vw]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onBrandClick();
          }}
          className="font-display text-[24px] font-extrabold tracking-[-0.09em] text-[var(--ink)] inline-flex items-start whitespace-nowrap shrink-0"
          aria-label="Ying Lai home"
        >
          YL
          <span className="font-mono-label text-[9px] font-medium tracking-normal text-[var(--accent)] ml-0.5 mt-0.5">
            ®
          </span>
        </a>

        <nav className="flex items-center gap-4 sm:gap-7 font-mono-label text-[10px] uppercase tracking-[0.08em] text-[var(--ink)]">
          <a
            href="/#work"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('work');
            }}
            className="hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
          >
            WORK
          </a>
          <a
            href="/#play"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('play');
            }}
            className="hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
          >
            PLAY
          </a>
          <a
            href="/#about"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('about');
            }}
            className="hidden sm:inline hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
          >
            ABOUT
          </a>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('contact');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--nav-cta-border)] px-3.5 sm:px-4 py-2 sm:py-2.5 text-[10px] text-[var(--ink)] hover:bg-[var(--cta-bg)] hover:border-[var(--cta-bg)] hover:text-[var(--cta-fg)] transition-colors whitespace-nowrap shrink-0 group"
          >
            <span>LET’S TALK</span>
            <span className="text-[var(--accent)] group-hover:text-[var(--cta-fg)] text-xs leading-none">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
