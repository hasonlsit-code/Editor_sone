import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#portfolio', label: 'Showreel (09)' },
  { href: '#contact', label: 'Liên hệ' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      {/* Top Page Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-[#121318]/5"
      >
        <div
          className="h-full bg-gradient-to-r from-[#E84C2B] via-[#F97316] to-[#2563EB] transition-[width] duration-100"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'studio-glass'
              : 'border border-[#121318]/8 bg-white/65 backdrop-blur-md'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="flex items-center gap-3 text-sm font-extrabold tracking-[0.16em] text-[#121318]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>{SITE_CONFIG.brandName}</span>
            <span className="hidden rounded-full border border-[#E84C2B]/25 bg-[#E84C2B]/8 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#E84C2B] sm:inline-flex">
              PORTFOLIO 2026
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5A5D68] transition-colors hover:text-[#121318]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Direct Zalo CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-[#121318] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#E84C2B] sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Zalo · {SITE_CONFIG.zaloNumberDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#121318]/12 bg-white text-[#121318] transition hover:border-[#E84C2B] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="studio-glass mt-2 rounded-2xl p-4 md:hidden">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#121318] transition hover:bg-[#121318]/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SITE_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E84C2B] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Zalo · {SITE_CONFIG.zaloNumberDisplay}</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
