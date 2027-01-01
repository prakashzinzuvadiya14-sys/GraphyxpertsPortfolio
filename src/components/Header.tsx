import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { PageId } from '../data/portfolio';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Services' },
  { id: 'packages', label: 'Packages' },
  { id: 'creatives', label: 'Creatives' },
  { id: 'reels', label: 'Reels' },
  { id: 'websites', label: 'Websites' },
  { id: 'meta-ads', label: 'Meta Ads' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: PageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050E1E]/95 shadow-[0_12px_32px_-10px_rgba(3,9,20,0.7)] border-b border-[#254575]'
          : 'bg-[#071326]/95 border-b border-[#193257]'
      } backdrop-blur-md`}
    >
      {/* Top dark-blue accent rail */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#0B1D3A] via-[#3B82F6] to-[#0B1D3A]"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-10">
        {/* Zone 1: Agency Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="group inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:text-sky-300 cursor-pointer focus-visible:outline-sky-400"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-xs bg-gradient-to-tr from-blue-600 to-sky-300 shadow-[0_0_10px_rgba(96,165,250,0.6)] transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
          />
          <span>Graphyxperts</span>
        </button>

        {/* Zone 2: Single-line dark-blue navigation links with animated underline */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`group relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-px cursor-pointer focus-visible:outline-sky-400 ${
                  active ? 'text-white' : 'text-slate-300 hover:text-sky-200'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-blue-500 to-sky-300 transition-transform duration-300 ease-out ${
                    active
                      ? 'scale-x-100 shadow-[0_0_10px_rgba(96,165,250,0.75)]'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`group hidden sm:inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-sky-400 ${
              currentPage === 'contact'
                ? 'border border-sky-400/60 bg-sky-500/20 text-sky-100 hover:bg-sky-500/30'
                : 'bg-blue-600 text-white shadow-[0_4px_16px_-4px_rgba(37,99,235,0.6)] hover:bg-blue-500 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_-4px_rgba(56,189,248,0.55)] active:translate-y-0'
            }`}
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#254575] bg-[#0B1D3A] text-slate-100 transition-all duration-200 hover:border-sky-400/70 hover:bg-blue-600/20 hover:text-white cursor-pointer focus-visible:outline-sky-400"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div className="border-t border-[#1D3A66] bg-[#0A1931] md:hidden">
          <nav aria-label="Mobile" className="flex flex-col px-5 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-blue-600/25 text-sky-200'
                      : 'text-slate-200 hover:bg-blue-500/15 hover:pl-4 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.85)]"
                    />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-500 cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
