import React, { useEffect, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#portfolio', label: 'Dự án' },
  { href: '#services', label: 'Dịch vụ' },
  { href: '#workflow', label: 'Quy trình' },
  { href: '#booking', label: 'Booking' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [timecode, setTimecode] = useState('00:00:00:00');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateTc = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      const f = String(Math.floor((now.getMilliseconds() / 1000) * 24)).padStart(
        2,
        '0',
      );
      setTimecode(`${h}:${m}:${s}:${f}`);
    };
    updateTc();
    const timer = window.setInterval(updateTc, 125);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'cinema-glass border-white/12 shadow-2xl'
              : 'border border-white/8 bg-[#070709]/45 backdrop-blur-md'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="flex items-center gap-3 text-sm font-bold tracking-[0.16em] text-[#F5F2EB]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span>{SITE_CONFIG.brandName}</span>
            <span className="hidden rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#F5A623] md:inline-flex">
              REC · {timecode}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#9C9991] transition-colors hover:text-[#F5F2EB]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="#booking"
              className="hidden items-center gap-2 rounded-full bg-[#F5A623] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#070709] transition hover:bg-[#fbbf24] sm:inline-flex"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Đặt Lịch Ngay</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F2EB] transition hover:border-[#F5A623]/60 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="cinema-glass mt-2 rounded-2xl p-4 md:hidden">
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F5F2EB] transition hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5A623] px-4 py-2.5 text-sm font-semibold text-[#070709]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Đặt Lịch Booking</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
