import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import {
  VIDEO_PROJECTS,
  type VideoCategory,
  type VideoProject,
} from '../data/portfolio';
import { LazyReveal } from './LazyReveal';

const VIDEO_CATEGORIES: VideoCategory[] = [
  'All',
  'Campus & BTS',
  'Food & Retail',
  'Healthcare',
  'Events & Civic',
];

function ReelCard({
  project,
  onSelect,
}: {
  project: VideoProject;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '180px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = () => {
    const el = previewRef.current;
    if (!el || !shouldLoad) return;
    el.muted = true;
    void el.play().catch(() => {
      // ignore blocked hover autoplay
    });
  };

  const handleMouseLeave = () => {
    const el = previewRef.current;
    if (!el) return;
    el.pause();
  };

  return (
    <article
      ref={cardRef}
      className="group flex flex-col"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* True 9:16 Reel-size responsive container */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Play ${project.title} for ${project.client}`}
        className="relative mx-auto w-full aspect-[9/16] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-left shadow-xs transition-all hover:border-blue-500 cursor-pointer"
      >
        {shouldLoad ? (
          <video
            ref={previewRef}
            src={`${project.video}#t=0.5`}
            muted
            loop
            playsInline
            preload="metadata"
            className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              project.aspect === 'square' ? 'object-contain bg-zinc-950' : 'object-cover'
            }`}
          />
        ) : (
          <div className="h-full w-full bg-zinc-900 animate-pulse" aria-hidden="true" />
        )}

        {/* Measured scrim for crisp text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* Center Play Trigger */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-white/90 text-zinc-950 shadow-md transition-all duration-200 group-hover:scale-105 group-hover:bg-blue-700 group-hover:text-white">
            <Play className="h-5 w-5 translate-x-0.5 fill-current" />
          </span>
        </div>

        {/* Bottom metadata inside reel frame */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 space-y-1">
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-200">
            <span className="truncate">{project.format}</span>
            <span className="font-mono tabular-nums shrink-0">{project.durationLabel}</span>
          </div>
          <p className="font-display text-sm font-semibold text-white leading-snug line-clamp-2">
            {project.title}
          </p>
        </div>
      </button>

      <div className="mt-3 space-y-0.5 px-0.5">
        <p className="text-xs text-zinc-500 truncate">
          {project.client} · {project.language}
        </p>
        <h2 className="font-display text-base font-semibold text-zinc-950 group-hover:text-blue-700 transition-colors">
          {project.title}
        </h2>
      </div>
    </article>
  );
}

export function VideoShowcase() {
  const [filter, setFilter] = useState<VideoCategory>('All');
  const [activeId, setActiveId] = useState<string | null>(null);

  const visibleVideos =
    filter === 'All'
      ? VIDEO_PROJECTS
      : VIDEO_PROJECTS.filter((item) => item.category === filter);

  const modalIndex =
    activeId !== null ? VIDEO_PROJECTS.findIndex((item) => item.id === activeId) : -1;
  const activeVideo = modalIndex >= 0 ? VIDEO_PROJECTS[modalIndex] : null;

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveId(null);
      if (e.key === 'ArrowRight') {
        const next = VIDEO_PROJECTS[(modalIndex + 1) % VIDEO_PROJECTS.length];
        setActiveId(next.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev =
          VIDEO_PROJECTS[(modalIndex - 1 + VIDEO_PROJECTS.length) % VIDEO_PROJECTS.length];
        setActiveId(prev.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10 lg:py-20">
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-blue-700">Video &amp; AI Video Editing</p>
          <h1
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Vertical 9:16 reels built for mobile watch time.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
            Videos lazy-load smoothly as you scroll across mobile, tablet, and desktop. Hover to
            preview or tap any reel to watch with full audio.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter video reels by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-zinc-100 p-1 border border-zinc-200 self-start md:self-auto"
        >
          {VIDEO_CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(category)}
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

      {/* Responsive Reel-Size 9:16 Grid with scroll reveal & lazy video loading */}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {visibleVideos.map((project, idx) => (
          <LazyReveal key={project.id} delayMs={Math.min(idx * 45, 220)}>
            <ReelCard project={project} onSelect={() => setActiveId(project.id)} />
          </LazyReveal>
        ))}
      </div>

      {/* Vertical Reel Theater Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setActiveId(null)}
        >
          <div
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white md:grid-cols-12 max-h-[92vh] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close video player"
              onClick={() => setActiveId(null)}
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-zinc-800 border border-zinc-200 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center justify-center bg-zinc-950 p-4 md:col-span-6 md:p-5">
              <div className="w-full max-w-[330px] aspect-[9/16] overflow-hidden rounded-xl bg-black flex items-center justify-center">
                <video
                  key={activeVideo.id}
                  src={activeVideo.video}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-y-auto p-6 md:col-span-6 md:p-8">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-medium text-blue-700">
                    {activeVideo.category} · {activeVideo.format} · {activeVideo.durationLabel}
                  </p>
                  <h3
                    id="video-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold text-zinc-950"
                  >
                    {activeVideo.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500">{activeVideo.client}</p>
                </div>

                <p className="text-sm leading-relaxed text-zinc-600">{activeVideo.summary}</p>

                <div className="border-t border-zinc-200 pt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Scope</span>
                    <span className="text-zinc-900 font-medium text-right">{activeVideo.role}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-zinc-500">Audio / Language</span>
                    <span className="text-zinc-900 font-medium text-right">{activeVideo.language}</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-xs text-zinc-500 mb-2">Production Notes</p>
                    <ul className="space-y-1.5 text-zinc-700">
                      {activeVideo.productionNotes.map((note) => (
                        <li key={note} className="flex items-center gap-2 text-sm">
                          <span aria-hidden="true" className="text-blue-700">
                            —
                          </span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-zinc-200 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      VIDEO_PROJECTS[
                        (modalIndex - 1 + VIDEO_PROJECTS.length) % VIDEO_PROJECTS.length
                      ];
                    setActiveId(prev.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2 text-xs font-medium text-zinc-800 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {modalIndex + 1} / {VIDEO_PROJECTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = VIDEO_PROJECTS[(modalIndex + 1) % VIDEO_PROJECTS.length];
                    setActiveId(next.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3.5 py-2 text-xs font-medium text-zinc-800 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
