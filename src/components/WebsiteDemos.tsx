import { useState } from 'react';
import {
  ArrowUpRight,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import { LazyReveal } from './LazyReveal';

type ViewportMode = 'desktop' | 'mobile';

interface LiveWebsiteDemo {
  id: string;
  label: string;
  title: string;
  url: string;
  displayUrl: string;
  category: string;
  description: string;
}

const LIVE_SITES: LiveWebsiteDemo[] = [
  {
    id: 'carema',
    label: 'Carema Healthcare',
    title: 'Carema Healthcare',
    url: 'https://caremahealthcare.com/',
    displayUrl: 'caremahealthcare.com',
    category: 'Healthcare E-Commerce',
    description: 'Orthopedic heating belts, mattresses, and wellness product storefront built for shoppers across India.',
  },
  {
    id: 'sssk',
    label: 'Shree Shakti Seva Kendra',
    title: 'Shree Shakti Seva Kendra (SSSK)',
    url: 'https://sssk.ngo/',
    displayUrl: 'sssk.ngo',
    category: 'NGO & Institutional',
    description: 'Non-profit platform in Gujarat highlighting tribal education and women empowerment initiatives.',
  },
  {
    id: 'jananta',
    label: 'Jananta Traders',
    title: 'Jananta Traders',
    url: 'https://jananta-traders-main.vercel.app/',
    displayUrl: 'jananta-traders-main.vercel.app',
    category: 'B2B Export Website',
    description: 'Indian chili powder exporter website presenting trade offerings and inquiry flows for UAE & GCC buyers.',
  },
  {
    id: 'meeshocrm',
    label: 'MeeshoLedger CRM',
    title: 'MeeshoLedger CRM',
    url: 'https://meeshocrm-five.vercel.app/',
    displayUrl: 'meeshocrm-five.vercel.app',
    category: 'SaaS & Seller Tool',
    description: 'Profit, settlement, and return calculator web application designed for Meesho marketplace sellers.',
  },
];

export function WebsiteDemos() {
  const [activeId, setActiveId] = useState<string>(LIVE_SITES[0].id);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const activeSite = LIVE_SITES.find((s) => s.id === activeId) ?? LIVE_SITES[0];

  const handleSelectSite = (id: string) => {
    if (id === activeId) return;
    setFrameLoaded(false);
    setActiveId(id);
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-blue-700">Live Website Demos</p>
          <h1
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Production websites you can explore live.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
            Switch between four live deployed sites inside the preview frame, toggle desktop or
            mobile width, or open any project directly in a new tab.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 rounded-xl bg-zinc-100 p-1 border border-zinc-200">
            <button
              type="button"
              aria-label="Desktop viewport preview"
              onClick={() => setViewport('desktop')}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                viewport === 'desktop'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <Monitor className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Mobile viewport preview"
              onClick={() => setViewport('mobile')}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                viewport === 'mobile'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <Smartphone className="h-4 w-4" />
            </button>
          </div>

          <a
            href={activeSite.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-all duration-200 hover:bg-blue-700 whitespace-nowrap shrink-0"
          >
            Open Live Site
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Minimalist Site Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select live website demo"
        className="mt-8 flex flex-wrap gap-2"
      >
        {LIVE_SITES.map((site) => {
          const active = site.id === activeSite.id;
          return (
            <button
              key={site.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => handleSelectSite(site.id)}
              className={`rounded-lg border px-4 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'border-zinc-950 bg-zinc-950 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-blue-400 hover:text-blue-700'
              }`}
            >
              {site.label}
            </button>
          );
        })}
      </div>

      {/* Live Browser Frame */}
      <LazyReveal className="mt-6 flex flex-col items-center">
        <div
          className={`w-full overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-sm transition-all duration-300 ${
            viewport === 'mobile' ? 'max-w-[400px]' : 'max-w-full'
          }`}
        >
          {/* Browser Chrome */}
          <div className="flex items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-100 px-4 py-3">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            </div>

            <a
              href={activeSite.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 truncate rounded-md bg-white px-3 py-1 text-center font-mono text-xs text-zinc-600 border border-zinc-200 hover:text-blue-700 transition-colors"
            >
              {activeSite.displayUrl}
            </a>

            <button
              type="button"
              aria-label="Expand live website preview"
              onClick={() => setFullscreen(true)}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-zinc-700 hover:bg-zinc-200 hover:text-blue-700 transition-colors shrink-0 cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Expand</span>
            </button>
          </div>

          <div className="relative h-[580px] w-full bg-zinc-50">
            {!frameLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-zinc-50 text-center px-6">
                <div className="h-7 w-7 rounded-full border-2 border-zinc-300 border-t-blue-700 animate-spin" />
                <p className="text-xs text-zinc-500">Loading {activeSite.displayUrl}…</p>
              </div>
            )}
            <iframe
              key={activeSite.url}
              src={activeSite.url}
              title={`Live preview of ${activeSite.title}`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => setFrameLoaded(true)}
              className={`h-full w-full border-0 transition-opacity duration-300 ${
                frameLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        </div>

        <div className="mt-4 flex w-full flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500">
          <span>
            {activeSite.category} · {activeSite.description}
          </span>
          <a
            href={activeSite.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-900 shrink-0"
          >
            Open in new tab
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </LazyReveal>

      {/* Minimalist All 4 Live Sites Directory */}
      <div className="mt-14 border-t border-zinc-200 pt-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {LIVE_SITES.map((site, idx) => {
            const selected = site.id === activeSite.id;
            return (
              <LazyReveal key={site.id} delayMs={idx * 55}>
                <div
                  className={`group flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-sm ${
                    selected
                      ? 'border-blue-300 bg-white'
                      : 'border-zinc-200 bg-white hover:border-blue-300'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-zinc-500">{site.category}</span>
                      <span className="font-mono text-xs text-zinc-400 truncate max-w-[200px]">
                        {site.displayUrl}
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-semibold text-zinc-950 transition-colors group-hover:text-blue-700">
                      {site.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-600">{site.description}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectSite(site.id);
                        window.scrollTo({ top: 140, behavior: 'smooth' });
                      }}
                      className="text-xs font-medium text-zinc-700 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      {selected ? 'Showing in preview' : 'Preview above'}
                    </button>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
                    >
                      Visit Live Site
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </LazyReveal>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Live Preview Modal */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen preview of ${activeSite.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-3 backdrop-blur-sm md:p-6"
          onClick={() => setFullscreen(false)}
        >
          <div
            className="flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-zinc-300 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200 bg-zinc-100 px-5 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-display text-sm font-semibold text-zinc-950 truncate">
                  {activeSite.title}
                </span>
                <a
                  href={activeSite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1 font-mono text-xs text-blue-700 hover:underline shrink-0"
                >
                  {activeSite.displayUrl}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <button
                type="button"
                aria-label="Close fullscreen preview"
                onClick={() => setFullscreen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-700 hover:bg-zinc-200 hover:text-blue-700 transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <iframe
              src={activeSite.url}
              title={`Expanded live preview of ${activeSite.title}`}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              className="flex-1 w-full border-0 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
