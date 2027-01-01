import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  AGENCY_NAME,
  AGENCY_PROCESS,
  CORE_SERVICES,
  INDUSTRIES_SERVED,
  MARQUEE_ITEMS,
  type PageId,
} from '../data/portfolio';
import { LazyReveal } from './LazyReveal';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const SERVICE_GROUPS: {
  title: string;
  subtitle: string;
  key: 'Creative & Web' | 'Search & Visibility' | 'Paid Advertising';
}[] = [
  {
    key: 'Creative & Web',
    title: 'Creative Production & Web Development',
    subtitle: 'Video editing, AI video editing, post designing, and responsive websites.',
  },
  {
    key: 'Search & Visibility',
    title: 'Search, Answer & Generative Visibility',
    subtitle: 'Ranking across Google Search, answer boxes, and AI-powered discovery.',
  },
  {
    key: 'Paid Advertising',
    title: 'Multi-Platform Paid Advertising',
    subtitle: 'Meta, Google, LinkedIn, X, ShareChat, and Moj campaigns built for inquiries.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="bg-[#FAFAFA]">
      {/* Minimalist Hero — No contact numbers, no portfolio previews */}
      <section className="bg-white border-b border-zinc-200">
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-6 lg:px-10 lg:pt-28 lg:pb-20">
          <div className="max-w-3xl space-y-7">
            <p className="text-xs font-medium tracking-wide text-blue-700">
              {AGENCY_NAME} · Digital Creative &amp; Growth Agency
            </p>

            <h1
              className="font-display font-bold tracking-tight text-zinc-950 leading-[1.05]"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                textWrap: 'balance',
              }}
            >
              Creative production, websites, search visibility, and paid ads built to grow.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-600 md:text-lg">
              We partner with ambitious brands on video editing, AI video editing, post designing,
              website development, SEO, AEO &amp; GEO, and performance campaigns across Meta,
              Google, LinkedIn, X, ShareChat, and Moj.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-sm whitespace-nowrap shrink-0"
              >
                Explore Services
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Our Team
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Minimalist unboxed scope strip */}
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-zinc-200 pt-8 md:grid-cols-4">
            <div className="transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-mono text-2xl font-medium text-zinc-950 tabular-nums lg:text-3xl">
                10
              </p>
              <p className="mt-1 text-xs text-zinc-500">Core digital services</p>
            </div>
            <div className="transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-mono text-2xl font-medium text-zinc-950 tabular-nums lg:text-3xl">
                5
              </p>
              <p className="mt-1 text-xs text-zinc-500">Paid ad networks</p>
            </div>
            <div className="transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-mono text-2xl font-medium text-zinc-950 tabular-nums lg:text-3xl">
                3
              </p>
              <p className="mt-1 text-xs text-zinc-500">SEO · AEO · GEO layers</p>
            </div>
            <div className="transition-transform duration-200 hover:-translate-y-0.5">
              <p className="font-mono text-2xl font-medium text-zinc-950 tabular-nums lg:text-3xl">
                4
              </p>
              <p className="mt-1 text-xs text-zinc-500">Step delivery process</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Marquee Divider */}
      <div className="overflow-hidden border-b border-zinc-200 bg-zinc-50 py-3">
        <div className="marquee-track items-center gap-8 text-xs font-medium text-zinc-500">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-zinc-300">
                /
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Section 1: Detailed Core Services with Lazy Scroll Reveal & Minimalist Hover */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
        <LazyReveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-blue-700">Services</p>
            <h2
              className="font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Everything included across creative, web, search, and paid growth.
            </h2>
          </div>
        </LazyReveal>

        <div className="mt-14 space-y-16">
          {SERVICE_GROUPS.map((group) => {
            const items = CORE_SERVICES.filter((s) => s.group === group.key);
            return (
              <div key={group.key} className="space-y-6">
                <LazyReveal>
                  <div className="flex flex-col gap-1 border-b border-zinc-200 pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-xl font-semibold text-zinc-950">
                      {group.title}
                    </h3>
                    <p className="text-xs text-zinc-500">{group.subtitle}</p>
                  </div>
                </LazyReveal>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {items.map((service, idx) => (
                    <LazyReveal key={service.index} delayMs={Math.min(idx * 60, 180)}>
                      <div className="group flex h-full flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-7 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
                        <div className="space-y-3">
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="font-mono text-xs text-zinc-400 transition-colors group-hover:text-blue-700 tabular-nums">
                              {service.index}
                            </span>
                            <span className="text-xs text-zinc-500">{service.idealFor}</span>
                          </div>

                          <h4 className="font-display text-xl font-semibold text-zinc-950 transition-colors group-hover:text-blue-700">
                            {service.title}
                          </h4>

                          <p className="text-sm leading-relaxed text-zinc-600">
                            {service.description}
                          </p>

                          <ul className="grid grid-cols-1 gap-1.5 border-t border-zinc-100 pt-4 sm:grid-cols-2">
                            {service.deliverables.map((del) => (
                              <li
                                key={del}
                                className="flex items-start gap-2 text-xs text-zinc-600 leading-relaxed"
                              >
                                <span aria-hidden="true" className="text-blue-600">
                                  ·
                                </span>
                                <span>{del}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                          <button
                            type="button"
                            onClick={() => onNavigate('contact')}
                            className="text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950 cursor-pointer"
                          >
                            Request details
                          </button>
                          {service.targetPage &&
                            service.actionLabel &&
                            service.targetPage !== 'contact' && (
                              <button
                                type="button"
                                onClick={() => onNavigate(service.targetPage!)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-900 cursor-pointer"
                              >
                                {service.actionLabel}
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                              </button>
                            )}
                        </div>
                      </div>
                    </LazyReveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Minimalist 4-Step Process */}
      <section className="border-y border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
          <LazyReveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-blue-700">Process</p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Four calm, structured steps from brief to launch.
              </h2>
            </div>
          </LazyReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {AGENCY_PROCESS.map((item, idx) => (
              <LazyReveal key={item.step} delayMs={idx * 65}>
                <div className="group flex h-full flex-col justify-between border-t border-zinc-200 pt-6 transition-colors duration-200 hover:border-blue-700">
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs text-zinc-400 transition-colors group-hover:text-blue-700 tabular-nums">
                      {item.step}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-zinc-950">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">{item.description}</p>
                  </div>
                  <p className="mt-5 text-xs text-zinc-500">{item.outputs}</p>
                </div>
              </LazyReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Minimalist Industries List */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
        <LazyReveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-blue-700">Industries</p>
            <h2
              className="font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Businesses we build and market for.
            </h2>
          </div>
        </LazyReveal>

        <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200">
          {INDUSTRIES_SERVED.map((ind, idx) => (
            <LazyReveal key={ind.name} delayMs={Math.min(idx * 45, 220)}>
              <div className="group grid grid-cols-1 gap-2 py-6 px-2 -mx-2 rounded-lg transition-colors duration-200 hover:bg-white md:grid-cols-12 md:items-baseline md:gap-6">
                <h3 className="font-display text-base font-semibold text-zinc-950 transition-colors group-hover:text-blue-700 md:col-span-4">
                  {ind.name}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 md:col-span-8">
                  {ind.focus}
                </p>
              </div>
            </LazyReveal>
          ))}
        </div>
      </section>

      {/* Section 4: Quiet Minimalist CTA (no phone numbers on Home page) */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
          <LazyReveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl space-y-2">
                <p className="text-xs font-medium text-blue-700">{AGENCY_NAME}</p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">
                  Planning a new website, reel series, or ad campaign?
                </h2>
                <p className="text-sm text-zinc-600">
                  Visit our contact page to connect directly with our co-founders or send a brief.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center gap-2 self-start md:self-auto rounded-lg bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer whitespace-nowrap"
              >
                Go to Contact Page
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </LazyReveal>
        </div>
      </section>
    </div>
  );
}
