import { type PageId } from '../data/portfolio';

interface FooterProps {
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

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-base font-bold tracking-tight text-zinc-950 hover:text-blue-700 transition-colors cursor-pointer"
            >
              Graphyxperts
            </button>
            <p className="text-xs text-zinc-500">
              Video Editing · AI Video · Post Designing · Websites · SEO/AEO/GEO · Paid Ads
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-600">
            {LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="hover:text-blue-700 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-zinc-100 pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500">
          <span>© 2027 Graphyxperts · Prakash Zinzuvadiya &amp; Hirendrasinh Solanki</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-left sm:text-right hover:text-blue-700 transition-colors cursor-pointer"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
