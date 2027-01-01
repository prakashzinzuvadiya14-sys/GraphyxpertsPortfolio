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
    <div className="bg-[#F5F8FD]">
      {/* Minimalist Hero — White canvas with subtle cool-blue wash, no contact numbers, no portfolio previews */}
      <section className="relative overflow-hidden border-b border-[#C5D6EF]/80 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[540px] rounded-full bg-gradient-to-bl from-blue-100/70 via-sky-50/60 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-32 w-80 bg-gradient-to-tr from-[#E8F0FC]/60 to-transparent blur-2xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-6 lg:px-10 lg:pt-28 lg:pb-20">
          <div className="max-w-3xl space-y-7">
            <p className="text-xs font-semibold tracking-wide text-[#1D4ED8]">
              {AGENCY_NAME} · Digital Creative &amp; Growth Agency
            </p>

            <h1
              className="font-display font-bold tracking-tight text-[#071326] leading-[1.05]"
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
                className="btn-sheen group inline-flex items-center gap-2 rounded-lg border border-[#1C355C] bg-[#071326] px-6 py-3 text-sm font-medium text-white hover:border-blue-500 hover:bg-[#0B1D3A] whitespace-nowrap shrink-0"
              >
                Explore Services
                <ArrowDown className="h-4 w-4 text-sky-300 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group relative inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[#0B1D3A] transition-colors duration-200 hover:text-blue-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Contact Our Team</span>
                <ArrowUpRight className="h-4 w-4 text-blue-700 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-[#071326] to-blue-600 transition-transform duration-300 scale-x-100 opacity-30 group-hover:opacity-100"
                />
              </button>
            </div>
          </div>

          {/* Minimalist unboxed scope strip with blue hover accents */}
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-[#C5D6EF]/80 pt-8 md:grid-cols-4">
            {[
              { value: '10', label: 'Core digital services' },
              { value: '5', label: 'Paid ad networks' },
              { value: '3', label: 'SEO · AEO · GEO layers' },
              { value: '4', label: 'Step delivery process' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="group transition-transform duration-200 hover:-translate-y-0.5"
              >
                <p className="font-mono text-2xl font-medium text-[#071326] transition-colors duration-200 group-hover:text-blue-700 tabular-nums lg:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-zinc-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Midnight-Blue Marquee Accent Band */}
      <div className="overflow-hidden border-y border-[#1C355C] bg-[#071326] py-3.5">
        <div className="marquee-track items-center gap-8 text-xs font-medium tracking-wide text-slate-200">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="transition-colors duration-200 hover:text-sky-300">{item}</span>
              <span aria-hidden="true" className="text-sky-400/70">
                /
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Section 1: Detailed Core Services on Subtle Ice-Blue Background */}
      <section id="services" className="bg-[#F5F8FD]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
          <LazyReveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#1D4ED8]">Services</p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#071326] md:text-4xl"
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
                    <div className="flex flex-col gap-1 border-b border-[#C5D6EF] pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-xl font-semibold text-[#071326]">
                        {group.title}
                      </h3>
                      <p className="text-xs text-zinc-600">{group.subtitle}</p>
                    </div>
                  </LazyReveal>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {items.map((service, idx) => (
                      <LazyReveal key={service.index} delayMs={Math.min(idx * 60, 180)}>
                        <div className="card-blue-hover group flex h-full flex-col justify-between rounded-xl border border-[#C5D6EF]/90 bg-white p-7">
                          <div className="space-y-3">
                            <div className="flex items-baseline justify-between gap-4">
                              <span className="font-mono text-xs text-slate-400 transition-colors duration-200 group-hover:text-blue-700 tabular-nums">
                                {service.index}
                              </span>
                              <span className="text-xs text-zinc-500">{service.idealFor}</span>
                            </div>

                            <h4 className="font-display text-xl font-semibold text-[#071326] transition-colors duration-200 group-hover:text-blue-700">
                              {service.title}
                            </h4>

                            <p className="text-sm leading-relaxed text-zinc-600">
                              {service.description}
                            </p>

                            <ul className="grid grid-cols-1 gap-1.5 border-t border-[#E6EEF9] pt-4 sm:grid-cols-2">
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

                          <div className="mt-6 flex items-center justify-between border-t border-[#E6EEF9] pt-4">
                            <button
                              type="button"
                              onClick={() => onNavigate('contact')}
                              className="text-xs font-medium text-zinc-600 transition-colors duration-200 hover:text-[#071326] cursor-pointer"
                            >
                              Request details
                            </button>
                            {service.targetPage &&
                              service.actionLabel &&
                              service.targetPage !== 'contact' && (
                                <button
                                  type="button"
                                  onClick={() => onNavigate(service.targetPage!)}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] transition-colors duration-200 hover:text-[#071326] cursor-pointer"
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
        </div>
      </section>

      {/* Section 2: Minimalist 4-Step Process on Crisp White */}
      <section className="border-y border-[#C5D6EF]/80 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
          <LazyReveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#1D4ED8]">Process</p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#071326] md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Four calm, structured steps from brief to launch.
              </h2>
            </div>
          </LazyReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {AGENCY_PROCESS.map((item, idx) => (
              <LazyReveal key={item.step} delayMs={idx * 65}>
                <div className="group flex h-full flex-col justify-between rounded-b-xl border-t-2 border-[#C5D6EF] pt-6 px-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B1D3A]">
                  <div className="space-y-2.5">
                    <p className="font-mono text-xs text-slate-400 transition-colors duration-200 group-hover:text-blue-700 tabular-nums">
                      {item.step}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#071326] transition-colors duration-200 group-hover:text-blue-800">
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

      {/* Section 3: Industries List on Subtle Ice-Blue Background */}
      <section className="bg-[#F5F8FD]">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-10 lg:py-24">
          <LazyReveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#1D4ED8]">Industries</p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#071326] md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Businesses we build and market for.
              </h2>
            </div>
          </LazyReveal>

          <div className="mt-10 divide-y divide-[#C5D6EF]/90 border-y border-[#C5D6EF]/90">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <LazyReveal key={ind.name} delayMs={Math.min(idx * 45, 220)}>
                <div className="group grid grid-cols-1 gap-2 rounded-lg px-3 py-6 -mx-3 transition-all duration-200 hover:bg-white hover:shadow-[0_6px_20px_-14px_rgba(7,19,38,0.28)] md:grid-cols-12 md:items-baseline md:gap-6">
                  <h3 className="font-display text-base font-semibold text-[#071326] transition-colors duration-200 group-hover:text-blue-700 md:col-span-4">
                    {ind.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 md:col-span-8">
                    {ind.focus}
                  </p>
                </div>
              </LazyReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Dark Midnight-Blue Closing CTA Band (no phone numbers on Home page) */}
      <section className="relative overflow-hidden border-t border-[#1C355C] bg-gradient-to-br from-[#071326] via-[#0B1D3A] to-[#071326]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-64 w-[460px] -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
          <LazyReveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl space-y-2.5">
                <p className="text-xs font-semibold tracking-wide text-sky-300">{AGENCY_NAME}</p>
                <h2
                  className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl"
                  style={{ textWrap: 'balance' }}
                >
                  Planning a new website, reel series, or ad campaign?
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  Visit our contact page to connect directly with our co-founders or send a brief.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="btn-sheen group inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-sky-400/40 bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:border-sky-300 hover:bg-blue-500 cursor-pointer whitespace-nowrap focus-visible:outline-sky-300"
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
