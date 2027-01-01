import { useMemo, useRef, useState } from 'react';
import { ArrowDownRight, Maximize2, X } from 'lucide-react';
import {
  LIVE_META_SCREENSHOTS,
  META_AD_SPECIALTIES,
  META_CAMPAIGN_BLUEPRINTS,
  type LiveMetaScreenshot,
  type PageId,
} from '../data/portfolio';
import { LazyReveal } from './LazyReveal';

function formatINR(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('en-IN').format(Math.round(value));
}

interface MetaCampaignsProps {
  onNavigate: (page: PageId) => void;
}

export function MetaCampaigns({ onNavigate }: MetaCampaignsProps) {
  const [zoomedShot, setZoomedShot] = useState<LiveMetaScreenshot | null>(null);
  const [selectedId, setSelectedId] = useState(META_CAMPAIGN_BLUEPRINTS[0].id);
  const plannerRef = useRef<HTMLElement | null>(null);

  const campaign =
    META_CAMPAIGN_BLUEPRINTS.find((c) => c.id === selectedId) ??
    META_CAMPAIGN_BLUEPRINTS[0];

  const [spendByCampaign, setSpendByCampaign] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      META_CAMPAIGN_BLUEPRINTS.map((c) => [c.id, c.defaultMonthlySpend])
    )
  );

  const monthlySpend = spendByCampaign[campaign.id] ?? campaign.defaultMonthlySpend;

  const estimate = useMemo(() => {
    const impressions = (monthlySpend / campaign.benchmarks.cpm) * 1000;
    const clicks = impressions * (campaign.benchmarks.ctr / 100);
    const leads = Math.max(1, clicks * (campaign.benchmarks.landingToLeadRate / 100));
    const costPerLead = monthlySpend / leads;
    return { impressions, clicks, leads, costPerLead };
  }, [monthlySpend, campaign]);

  const handleOpenSpecialty = (blueprintId: string) => {
    setSelectedId(blueprintId);
    if (plannerRef.current) {
      plannerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAFAFA]">
      {/* Section 1: Real Live Meta Ads Manager Proofs (campaign names blurred) */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="max-w-2xl border-b border-zinc-200 pb-8">
          <p className="text-xs font-medium text-blue-700">Live Meta Ads Performance</p>
          <h1
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Verified Meta Ads Manager screenshots.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
            Real account reporting across messaging lead generation and reach campaigns. Client
            campaign names are permanently blurred directly in the images for privacy.
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {LIVE_META_SCREENSHOTS.map((shot) => (
            <LazyReveal key={shot.id}>
              <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                <div className="flex flex-col gap-3 border-b border-zinc-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs text-zinc-500">{shot.dateRange}</p>
                    <h2 className="mt-0.5 font-display text-xl font-bold text-zinc-950">
                      {shot.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setZoomedShot(shot)}
                    className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Zoom Full Report
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setZoomedShot(shot)}
                  aria-label={`Open full view of ${shot.title}`}
                  className="block w-full bg-zinc-50 p-3 sm:p-5 text-left cursor-zoom-in"
                >
                  <img
                    src={shot.image}
                    alt={`${shot.title} — Meta Ads Manager results with campaign names blurred`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto rounded-xl border border-zinc-200 shadow-xs"
                  />
                </button>

                <div className="border-t border-zinc-200 p-6 space-y-5">
                  <p className="text-sm leading-relaxed text-zinc-600">{shot.summary}</p>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {shot.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3.5"
                      >
                        <p className="text-xs text-zinc-500">{item.label}</p>
                        <p className="mt-1 font-mono text-lg font-medium text-zinc-950 tabular-nums">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-zinc-500">{shot.note}</p>
                </div>
              </article>
            </LazyReveal>
          ))}
        </div>
      </section>

      {/* Section 2: Additional Active Meta Ads Campaign Specialties */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
          <LazyReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-700">Campaign Specialties</p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Specialized Meta Ads verticals we actively run.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Select any specialty below to inspect its audience strategy and model monthly
                spend in the interactive planner.
              </p>
            </div>
          </LazyReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
            {META_AD_SPECIALTIES.map((spec, idx) => {
              const active = selectedId === spec.blueprintId;
              return (
                <LazyReveal key={spec.id} delayMs={idx * 65} className="flex">
                  <button
                    type="button"
                    onClick={() => handleOpenSpecialty(spec.blueprintId)}
                    className={`group flex w-full flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-sm cursor-pointer ${
                      active
                        ? 'border-blue-400 bg-blue-50/35'
                        : 'border-zinc-200 bg-[#FAFAFA] hover:border-blue-300 hover:bg-white'
                    }`}
                  >
                    <div className="space-y-3">
                      <p className="text-xs text-zinc-500">{spec.audienceType}</p>
                      <h3 className="font-display text-lg font-semibold text-zinc-950 leading-snug transition-colors group-hover:text-blue-700">
                        {spec.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-600">{spec.description}</p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-zinc-200/80 pt-3.5 text-xs">
                      <span className="text-zinc-500 truncate pr-2">{spec.goal}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-blue-700 shrink-0">
                        Open Planner
                        <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                      </span>
                    </div>
                  </button>
                </LazyReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Campaign Structure & Budget Estimator */}
      <section ref={plannerRef} className="border-t border-zinc-200 bg-[#FAFAFA]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-blue-700">Campaign Structure &amp; Planner</p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                How creatives pair with targeted ad funnels.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Select a vertical and drag the monthly spend slider to model illustrative funnel
                estimates.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Select Meta Ads campaign blueprint"
              className="flex flex-wrap items-center gap-2"
            >
              {META_CAMPAIGN_BLUEPRINTS.map((c) => {
                const active = c.id === campaign.id;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedId(c.id)}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-blue-400 hover:text-blue-700'
                    }`}
                  >
                    {c.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Ad Preview */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5">
                  <div>
                    <p className="text-xs font-semibold text-zinc-950">{campaign.name}</p>
                    <p className="text-xs text-zinc-500">Sponsored · {campaign.objective}</p>
                  </div>
                  <span className="text-xs text-zinc-400">Preview</span>
                </div>

                <div className="p-5 pb-4">
                  <p className="text-xs leading-relaxed text-zinc-700">{campaign.primaryText}</p>
                </div>

                {campaign.mediaType === 'video' && campaign.mediaSrc && (
                  <div className="bg-zinc-950">
                    <div className="mx-auto max-w-[280px] aspect-[9/16] overflow-hidden">
                      <video
                        key={campaign.mediaSrc}
                        src={campaign.mediaSrc}
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}

                {campaign.mediaType === 'image' && campaign.mediaSrc && (
                  <div className="bg-zinc-950">
                    <img
                      src={campaign.mediaSrc}
                      alt={campaign.headline}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="aspect-square w-full object-cover max-h-[380px]"
                    />
                  </div>
                )}

                {campaign.mediaType === 'card' && (
                  <div className="flex flex-col justify-between bg-zinc-900 px-6 py-10 text-white min-h-[240px]">
                    <p className="font-mono text-xs text-blue-300">{campaign.clientVertical}</p>
                    <div className="mt-6 space-y-2">
                      <p className="font-display text-2xl font-bold leading-snug text-white">
                        {campaign.headline}
                      </p>
                      <p className="text-xs text-zinc-300">{campaign.objective}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 border-t border-zinc-200 px-5 py-4">
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500 truncate">{campaign.clientVertical}</p>
                    <p className="font-display text-sm font-semibold text-zinc-950 truncate">
                      {campaign.headline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="shrink-0 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {campaign.ctaLabel}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Budget Estimator + Funnel */}
            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <label
                      htmlFor="monthly-spend-slider"
                      className="text-xs font-medium text-zinc-600"
                    >
                      Interactive Monthly Ad Spend
                    </label>
                    <p className="mt-1 font-mono text-3xl font-medium text-blue-700 tabular-nums">
                      {formatINR(monthlySpend)}
                    </p>
                  </div>
                  <p className="text-xs text-zinc-500">
                    Range: {formatINR(campaign.minSpend)} – {formatINR(campaign.maxSpend)}
                  </p>
                </div>

                <input
                  id="monthly-spend-slider"
                  type="range"
                  min={campaign.minSpend}
                  max={campaign.maxSpend}
                  step={1000}
                  value={monthlySpend}
                  onChange={(e) =>
                    setSpendByCampaign((prev) => ({
                      ...prev,
                      [campaign.id]: Number(e.target.value),
                    }))
                  }
                  className="budget-slider mt-5 w-full"
                />

                <div className="mt-6 grid grid-cols-2 gap-5 border-t border-zinc-200 pt-5 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-zinc-500">Est. Impressions</p>
                    <p className="mt-1 font-mono text-lg font-medium text-zinc-950 tabular-nums">
                      {formatNumber(estimate.impressions)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Est. Link Clicks</p>
                    <p className="mt-1 font-mono text-lg font-medium text-zinc-950 tabular-nums">
                      {formatNumber(estimate.clicks)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">{campaign.benchmarks.leadLabel}</p>
                    <p className="mt-1 font-mono text-lg font-medium text-zinc-950 tabular-nums">
                      {formatNumber(estimate.leads)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">{campaign.benchmarks.costUnitLabel}</p>
                    <p className="mt-1 font-mono text-lg font-medium text-blue-700 tabular-nums">
                      {formatINR(estimate.costPerLead)}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
                  Illustrative funnel projection ({formatINR(campaign.benchmarks.cpm)} CPM ·{' '}
                  {campaign.benchmarks.ctr}% CTR · {campaign.benchmarks.landingToLeadRate}% conversion).
                  Verified live account reporting is shown in the blurred screenshots above.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-zinc-950">
                  3-Stage Campaign Funnel
                </h3>
                <div className="space-y-4">
                  {campaign.funnelSteps.map((step) => (
                    <div key={step.stage} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-zinc-900">{step.stage}</span>
                        <span className="font-mono text-xs text-zinc-500 tabular-nums">
                          {step.sharePct}% volume
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200">
                        <div
                          className="h-full rounded-full bg-blue-700 transition-all duration-300"
                          style={{ width: `${step.sharePct}%` }}
                        />
                      </div>
                      <p className="text-xs text-zinc-600">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-zinc-200 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-zinc-500">Location &amp; Age</p>
                  <p className="mt-1 text-sm text-zinc-900">
                    {campaign.location} · Ages {campaign.ageRange}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Placements</p>
                  <p className="mt-1 text-sm text-zinc-900">{campaign.placements.join(' · ')}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-zinc-500">Audience Signals</p>
                  <p className="mt-1 text-sm text-zinc-900">{campaign.interests.join(' · ')}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-zinc-500">Strategy Note</p>
                  <p className="mt-1 text-sm text-zinc-700 leading-relaxed">{campaign.notes}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Zoom Modal for Blurred Meta Ads Screenshots */}
      {zoomedShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedShot.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm md:p-8"
          onClick={() => setZoomedShot(null)}
        >
          <div
            className="relative w-full max-w-6xl max-h-[92vh] overflow-auto rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-zinc-200 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-zinc-950">
                  {zoomedShot.title}
                </h3>
                <p className="text-xs text-zinc-500">
                  {zoomedShot.dateRange} · Campaign names blurred for privacy
                </p>
              </div>
              <button
                type="button"
                aria-label="Close zoomed report"
                onClick={() => setZoomedShot(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:border-blue-600 hover:text-blue-700 transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={zoomedShot.image}
              alt={`${zoomedShot.title} zoomed view`}
              referrerPolicy="no-referrer"
              className="w-full min-w-[780px] h-auto rounded-lg border border-zinc-200"
            />
          </div>
        </div>
      )}
    </div>
  );
}
