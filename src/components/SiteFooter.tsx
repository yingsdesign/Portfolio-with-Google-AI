import { useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { RESUME_CONFIG, SOCIAL_LINKS } from '../data/portfolio';
import { CONTACT_EMAIL, copyTextToClipboard } from '../utils/clipboard';

interface SiteFooterProps {
  variant?: 'full' | 'compact';
  onOpenVisual?: (filter?: 'all' | 'motion' | 'graphic') => void;
}

export default function SiteFooter({ variant = 'full', onOpenVisual }: SiteFooterProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(CONTACT_EMAIL);
    setCopyStatus(ok ? 'copied' : 'error');
    setTimeout(() => setCopyStatus('idle'), 3000);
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
              Based in Vancouver, BC, Canada &amp; San Rafael, CA, USA — open to full-time Senior Product Designer roles
              (AI-Native, Complex SaaS, 0→1), fractional leadership, and remote collaborations.
            </p>
          </div>

          <div className="relative z-10 flex flex-col items-start min-[821px]:items-end gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--footer-band-cta-bg)] hover:bg-[var(--footer-band-cta-hover)] text-[var(--footer-band-cta-fg)] px-5 py-3.5 font-mono-label text-[13px] sm:text-sm font-medium lowercase tracking-[0.04em] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--footer-band-fg)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copyStatus === 'copied' ? (
                  <Check className="w-4 h-4 text-[var(--proof)]" />
                ) : copyStatus === 'error' ? (
                  <AlertCircle className="w-4 h-4 text-amber-300" />
                ) : (
                  <Copy className="w-4 h-4 text-[var(--footer-band-em)]" />
                )}
                <span>
                  {copyStatus === 'copied'
                    ? 'Copied'
                    : copyStatus === 'error'
                      ? 'Copy Unavailable'
                      : 'Copy Email'}
                </span>
              </button>
              {RESUME_CONFIG.available ? (
                <a
                  href={RESUME_CONFIG.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--footer-band-fg)] transition-colors whitespace-nowrap"
                >
                  <FileText className="w-4 h-4 text-[var(--footer-band-em)]" />
                  <span>{RESUME_CONFIG.label}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Resume Request — Ying Lai')}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--footer-band-fg)] transition-colors whitespace-nowrap"
                >
                  <FileText className="w-4 h-4 text-[var(--footer-band-em)]" />
                  <span>Request Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
            {copyStatus === 'error' && (
              <p role="status" className="text-sm text-amber-200 font-mono-label">
                Clipboard blocked — please email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-white">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            )}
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

          <div className="relative z-10 flex flex-col items-start min-[821px]:items-end gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--footer-band-cta-bg)] hover:bg-[var(--footer-band-cta-hover)] text-[var(--footer-band-cta-fg)] px-5 py-3.5 font-mono-label text-[13px] sm:text-sm font-medium lowercase tracking-[0.04em] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 font-mono-label text-[13px] sm:text-sm uppercase tracking-[0.08em] text-[var(--footer-band-fg)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copyStatus === 'copied' ? (
                  <Check className="w-4 h-4 text-[var(--proof)]" />
                ) : copyStatus === 'error' ? (
                  <AlertCircle className="w-4 h-4 text-amber-300" />
                ) : (
                  <Copy className="w-4 h-4 text-[var(--footer-band-em)]" />
                )}
                <span>
                  {copyStatus === 'copied'
                    ? 'Copied'
                    : copyStatus === 'error'
                      ? 'Copy Unavailable'
                      : 'Copy Email'}
                </span>
              </button>
            </div>
            {copyStatus === 'error' && (
              <p role="status" className="text-sm text-amber-200 font-mono-label">
                Clipboard blocked — please email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-white">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            )}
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
          {onOpenVisual && (
            <a
              href="/visual"
              onClick={(e) => {
                e.preventDefault();
                onOpenVisual('all');
              }}
              className="py-1 text-[var(--accent)] hover:underline transition-colors whitespace-nowrap"
            >
              Visual &amp; Motion
            </a>
          )}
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
