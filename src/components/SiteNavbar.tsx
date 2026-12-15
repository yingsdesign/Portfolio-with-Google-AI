interface SiteNavbarProps {
  onBrandClick: () => void;
  onNavigateSection: (sectionId: 'work' | 'play' | 'about' | 'contact') => void;
}

export default function SiteNavbar({ onBrandClick, onNavigateSection }: SiteNavbarProps) {
  return (
    <header className="sticky top-0 z-30 h-[64px] min-[821px]:h-[78px] bg-[var(--header-bg)] backdrop-blur-lg transition-colors duration-300">
      <div className="flex h-full w-full items-center justify-between gap-8 px-[5vw] min-[821px]:px-[4.5vw]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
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

        <nav className="flex items-center gap-[14px] min-[821px]:gap-[clamp(18px,2.8vw,42px)] font-mono-label text-[13px] min-[821px]:text-sm font-medium uppercase tracking-[0.08em] text-[var(--ink)]">
          <a
            href="/#work"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('work');
            }}
            className="py-2 hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
          >
            WORK
          </a>
          <a
            href="/#play"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('play');
            }}
            className="py-2 hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0"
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
            <span className="text-[var(--accent)] group-hover:text-[var(--cta-fg)] text-sm leading-none">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
