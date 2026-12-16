import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolio';

interface SiteFooterProps {
  variant?: 'full' | 'compact';
}

export default function SiteFooter({ variant = 'full' }: SiteFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('ying.lai.design@gmail.com').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className={variant === 'full' ? 'py-16 min-[821px]:py-20' : 'pt-14 pb-12'}>
      {variant === 'full' ? (
        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(145deg,#171d2c_0%,#1c253a_100%)] text-[var(--footer-band-fg)] border border-[rgba(147,197,253,0.2)] p-8 sm:p-12 min-[821px]:p-14 flex flex-col min-[821px]:flex-row min-[821px]:items-end justify-between gap-10">
          <div
            className="pointer-events-none absolute -top-24 right-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.22),transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative z-10 space-y-4 max-w-xl">
            <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.14em] text-[var(--footer-band-eyebrow)]">
              04 / Connect · Vancouver, BC, Canada &amp; San Rafael, CA, USA
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.02] text-[var(--footer-band-fg)] text-balance">
              Make the next step <em className="not-italic text-[var(--footer-band-em)]">feel obvious.</em>
            </h2>
            <p className="text-base sm:text-[17px] text-[var(--footer-band-muted)] leading-[1.7]">
              Based in Vancouver, BC, Canada &amp; San Rafael, CA, USA — open to full-time Senior Product / UI/UX Design,
              fractional product leadership, and remote collaborations.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <a
              href="mailto:ying.lai.design@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--footer-band-cta-bg)] hover:bg-[var(--footer-band-cta-hover)] text-[var(--footer-band-cta-fg)] px-5 py-3.5 font-mono-label text-[13px] sm:text-sm font-medium lowercase tracking-[0.04em] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              <span>ying.lai.design@gmail.com</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--footer-band-fg)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[var(--proof)]" />
              ) : (
                <Copy className="w-4 h-4 text-[var(--footer-band-em)]" />
              )}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(145deg,#171d2c_0%,#1c253a_100%)] text-[var(--footer-band-fg)] border border-[rgba(147,197,253,0.2)] p-7 sm:p-10 flex flex-col min-[821px]:flex-row min-[821px]:items-center justify-between gap-6">
          <div
            className="pointer-events-none absolute -top-20 right-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.18),transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative z-10 space-y-2 max-w-xl">
            <p className="font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.14em] text-[var(--footer-band-eyebrow)]">
              Connect · Vancouver, BC, Canada &amp; San Rafael, CA, USA
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.035em] leading-[1.08] text-[var(--footer-band-fg)] text-balance">
              Want to walk through this project in detail?
            </h2>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="mailto:ying.lai.design@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--footer-band-cta-bg)] hover:bg-[var(--footer-band-cta-hover)] text-[var(--footer-band-cta-fg)] px-5 py-3.5 font-mono-label text-[13px] sm:text-sm font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              <span>Let’s Talk ↗</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--footer-band-fg)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[var(--proof)]" />
              ) : (
                <Copy className="w-4 h-4 text-[var(--footer-band-em)]" />
              )}
              <span>{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>
      )}

      <div className="pt-8 mt-10 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 font-mono-label text-[13px] uppercase tracking-[0.08em] text-[var(--muted)]">
        <div className="flex items-center gap-4">
          <span className="font-display text-[22px] font-extrabold tracking-[-0.09em] text-[var(--ink)] inline-flex items-start">
            YL<span className="font-mono-label text-[11px] text-[var(--accent)] ml-0.5">®</span>
          </span>
          <span>DESIGNED WITH INTENTION · VANCOUVER, BC, CANADA &amp; SAN RAFAEL, CA, USA</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-[var(--accent)] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div>© 2026 YING LAI</div>
      </div>
    </footer>
  );
}
