import { ArrowUp } from 'lucide-react';
import { type PageId } from '../data/portfolio';

interface FooterProps {
  currentPage?: PageId;
  onNavigate: (page: PageId) => void;
}

const LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Services' },
  { id: 'packages', label: 'Packages' },
  { id: 'creatives', label: 'Creatives' },
  { id: 'reels', label: 'Reels' },
  { id: 'websites', label: 'Websites' },
  { id: 'meta-ads', label: 'Meta Ads' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-[#1C355C] bg-gradient-to-b from-[#071326] via-[#091830] to-[#040B18] text-slate-200">
      {/* Top dark-blue accent rail */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#0B1D3A] via-[#3B82F6] to-[#0B1D3A]"
      />

      {/* Subtle ambient deep-blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-56 w-[520px] rounded-full bg-blue-600/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white transition-colors duration-200 hover:text-sky-300 cursor-pointer focus-visible:outline-sky-400"
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-xs bg-gradient-to-tr from-blue-600 to-sky-300 shadow-[0_0_10px_rgba(96,165,250,0.6)] transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
              />
              <span>Graphyxperts</span>
            </button>
            <p className="text-xs leading-relaxed text-slate-300">
              Video Editing · AI Video · Post Designing · Websites · SEO/AEO/GEO · Paid Ads
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium"
          >
            {LINKS.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`group relative py-1 whitespace-nowrap transition-all duration-200 hover:-translate-y-px cursor-pointer focus-visible:outline-sky-400 ${
                    active ? 'text-sky-300' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-blue-400 to-sky-300 transition-transform duration-300 ease-out ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-9 border-t border-[#1C355C] pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <span>© 2027 Graphyxperts · Prakash Zinzuvadiya &amp; Hirendrasinh Solanki</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex w-fit items-center gap-1.5 rounded-lg border border-[#22416E] bg-[#0B1D3A]/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all duration-200 hover:border-sky-400/70 hover:bg-blue-600/20 hover:text-white hover:-translate-y-0.5 cursor-pointer focus-visible:outline-sky-400"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-sky-300 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
