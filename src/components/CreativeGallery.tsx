import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  DESIGN_CREATIVES,
  type CreativeCategory,
  type DesignCreative,
} from '../data/portfolio';

const CATEGORIES: CreativeCategory[] = ['All', 'Electronics', 'Furniture', 'Footwear'];

export function CreativeGallery() {
  const [filter, setFilter] = useState<CreativeCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleCreatives =
    filter === 'All'
      ? DESIGN_CREATIVES
      : DESIGN_CREATIVES.filter((item) => item.category === filter);

  const activeCreative: DesignCreative | null =
    selectedIndex !== null ? visibleCreatives[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleCreatives.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCreatives.length) % visibleCreatives.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visibleCreatives.length]);

  const handleFilterChange = (category: CreativeCategory) => {
    setFilter(category);
    setSelectedIndex(null);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-blue-700">Post Designing Showcase</p>
          <h1
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Scroll-stopping posters and social ad artwork.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
            Promotional static creatives crafted for Meta feeds, product drops, and retail offers.
            Click any poster to inspect copy direction, placements, and palette.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter design creatives by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-zinc-100 p-1 border border-zinc-200 self-start md:self-auto"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleFilterChange(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {visibleCreatives.map((creative, idx) => (
          <article key={creative.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="relative w-full aspect-square overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left transition-colors hover:border-blue-400 cursor-pointer"
              aria-label={`Inspect ${creative.title}`}
            >
              <img
                src={creative.image}
                alt={`${creative.title} — ${creative.copyHeadline}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-medium text-zinc-950 shadow-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                Inspect
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <div className="mt-4 flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span>{creative.category}</span>
                <span aria-hidden="true">·</span>
                <span>{creative.format}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{creative.dimensions}</span>
              </div>
              <h2 className="font-display text-lg font-semibold text-zinc-950 group-hover:text-blue-700 transition-colors">
                {creative.title}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-600">{creative.objective}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeCreative && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="creative-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white lg:grid-cols-12 max-h-[90vh] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close creative viewer"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-zinc-800 border border-zinc-200 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-zinc-100 p-4 lg:col-span-7 lg:p-6">
              <img
                src={activeCreative.image}
                alt={activeCreative.title}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto rounded-xl object-contain"
              />
            </div>

            <div className="flex flex-col justify-between overflow-y-auto p-6 lg:col-span-5 lg:p-8">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-medium text-blue-700">
                    {activeCreative.category} · {activeCreative.format}
                  </p>
                  <h3
                    id="creative-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold text-zinc-950"
                  >
                    {activeCreative.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-zinc-600">
                  {activeCreative.description}
                </p>

                <div className="border-t border-zinc-200 pt-4 space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-zinc-500">Headline Hook</p>
                    <p className="mt-0.5 text-zinc-950 font-medium">
                      {activeCreative.copyHeadline}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Target Placements</p>
                    <p className="mt-0.5 text-zinc-700">{activeCreative.targetPlacement}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Deliverables</p>
                    <p className="mt-0.5 text-zinc-700">
                      {activeCreative.deliverables.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Palette Swatches</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      {activeCreative.palette.map((hex) => (
                        <div key={hex} className="flex items-center gap-1.5">
                          <span
                            className="h-5 w-5 rounded border border-zinc-300"
                            style={{ backgroundColor: hex }}
                          />
                          <span className="font-mono text-xs text-zinc-600">{hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {visibleCreatives.length > 1 && (
                <div className="mt-8 flex items-center justify-between border-t border-zinc-200 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleCreatives.length) % visibleCreatives.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2 text-xs font-medium text-zinc-800 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {selectedIndex + 1} / {visibleCreatives.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visibleCreatives.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2 text-xs font-medium text-zinc-800 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
