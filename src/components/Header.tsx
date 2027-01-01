import { useState } from 'react';
import { Menu, X } from 'lucide-react';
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

  const handleNav = (id: PageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-10">
        {/* Zone 1: Agency Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 hover:text-blue-700 transition-colors cursor-pointer"
        >
          Graphyxperts
        </button>

        {/* Zone 2: Clean single-line page navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-blue-700' : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-0.5 bg-blue-700 transition-all duration-200 ${
                    active ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'contact'
                ? 'bg-zinc-900 text-white'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            Contact Us
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white md:hidden">
          <nav aria-label="Mobile" className="flex flex-col px-5 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    active ? 'bg-blue-50 text-blue-700' : 'text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
