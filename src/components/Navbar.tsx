import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-colors duration-200 ${
        scrolled ? 'border-b border-slate-200 shadow-sm' : 'border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Exact original SHRINATH SOLAR logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1F3A] rounded"
          aria-label="SHRINATH SOLAR Home"
        >
          <img
            src={BRAND.logoSrc}
            alt="SHRINATH SOLAR — Bright Energy, Better Tomorrow"
            className="h-10 sm:h-11 md:h-12 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-sm font-semibold text-[#0B1F3A]/85 transition-colors duration-150 hover:text-[#15803D] relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#F5B700] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Tablet/medium compact nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex xl:hidden items-center gap-4"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-[13px] font-semibold text-[#0B1F3A]/85 transition-colors duration-150 hover:text-[#15803D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#123057] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
          >
            Get Free Quote
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#0B1F3A] transition-colors hover:bg-slate-50"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-semibold text-[#0B1F3A] transition-colors hover:text-[#15803D]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-[#F5B700] px-5 text-sm font-bold text-[#0B1F3A] transition-colors hover:bg-[#D99B00]"
            >
              Get Free Quote
            </a>
            <a
              href={BRAND.phoneHref}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-[#0B1F3A] px-5 text-sm font-semibold text-white tabular-nums"
            >
              Call Now: {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
