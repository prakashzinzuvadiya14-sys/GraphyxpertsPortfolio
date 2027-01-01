import { ArrowRight } from 'lucide-react';
import {
  PACKAGE_COMPARISON_GROUPS,
  PACKAGE_KEY_NOTES,
  PACKAGE_PLANS,
  PACKAGE_PLATFORMS,
} from '../data/portfolio';
import { LazyReveal } from './LazyReveal';

interface PackagesPageProps {
  onSelectPackage: (packageLabel: string) => void;
}

export function PackagesPage({ onSelectPackage }: PackagesPageProps) {
  return (
    <div className="bg-[#FAFAFA]">
      {/* Page Header */}
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-12 sm:px-6 lg:px-10 lg:pt-20 lg:pb-16">
        <div className="flex flex-col gap-4 border-b border-zinc-200 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700">Monthly Retainer Packages</p>
            <h1
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Social Media Branding &amp; Growth Plans
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
              Straightforward monthly packages covering branded posts, edited Reels, profile
              optimization, paid ads setup, and ongoing growth monitoring.
            </p>
          </div>
          <p className="text-xs text-zinc-500 shrink-0">
            Special &amp; festival days included · Extra reel: ₹400 / reel
          </p>
        </div>

        {/* 3-Column Package Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
          {PACKAGE_PLANS.map((plan, idx) => (
            <LazyReveal key={plan.id} delayMs={idx * 70} className="flex">
              <div
                className={`group flex w-full flex-col justify-between overflow-hidden rounded-2xl border bg-white transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md ${
                  plan.recommended
                    ? 'border-blue-300 ring-1 ring-blue-100'
                    : 'border-zinc-200 hover:border-blue-300'
                }`}
              >
                {/* Thin top accent bar strictly for recommended tier */}
                <div
                  className={`h-1 w-full ${
                    plan.recommended ? 'bg-blue-700' : 'bg-zinc-200'
                  }`}
                />

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        {plan.index}
                      </span>
                      {plan.recommended && (
                        <span className="text-xs font-semibold text-blue-700">Recommended</span>
                      )}
                    </div>

                    <h2 className="mt-2 font-display text-2xl font-bold text-zinc-950">
                      {plan.name}
                    </h2>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-mono text-3xl font-medium text-zinc-950 tabular-nums tracking-tight">
                        {plan.priceMonthly}
                      </span>
                      <span className="text-xs text-zinc-500">/ month</span>
                    </div>

                    {/* Posts & Reels Quota Row */}
                    <div className="mt-6 flex items-center gap-8 border-y border-zinc-200 py-4">
                      <div>
                        <p className="font-mono text-2xl font-medium text-zinc-950 tabular-nums">
                          {plan.postsPerMonth}
                        </p>
                        <p className="text-xs text-zinc-500">Posts / mo</p>
                      </div>
                      <div className="h-9 w-px bg-zinc-200" aria-hidden="true" />
                      <div>
                        <p className="font-mono text-2xl font-medium text-zinc-950 tabular-nums">
                          {plan.reelsPerMonth}
                        </p>
                        <p className="text-xs text-zinc-500">Reels / mo</p>
                      </div>
                    </div>

                    {/* Highlighted Deliverables */}
                    <ul className="mt-6 space-y-2.5">
                      {plan.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-700 leading-snug"
                        >
                          <span aria-hidden="true" className="text-blue-700 font-semibold">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-4">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectPackage(
                          `${plan.name} (${plan.priceMonthly}/month — ${plan.postsPerMonth} posts, ${plan.reelsPerMonth} reels)`
                        )
                      }
                      className={`flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        plan.recommended
                          ? 'bg-blue-700 text-white hover:bg-blue-800'
                          : 'bg-zinc-950 text-white hover:bg-blue-700'
                      }`}
                    >
                      Select {plan.name}
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                    <p className="text-xs text-zinc-500 text-center">{plan.footnote}</p>
                  </div>
                </div>
              </div>
            </LazyReveal>
          ))}
        </div>

        {/* Platforms Covered Strip */}
        <LazyReveal className="mt-14 border-t border-zinc-200 pt-10">
          <p className="text-xs font-medium text-blue-700">Platforms Covered</p>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PACKAGE_PLATFORMS.map((platform) => (
              <div
                key={platform.name}
                className="space-y-1 border-t border-zinc-200 pt-4 transition-colors duration-200 hover:border-blue-700"
              >
                <h3 className="font-display text-base font-semibold text-zinc-950">
                  {platform.name}
                </h3>
                <p className="text-xs leading-relaxed text-zinc-600">{platform.detail}</p>
              </div>
            ))}
          </div>
        </LazyReveal>
      </section>

      {/* Full Side-by-Side Comparison Table */}
      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-10 lg:py-20">
          <LazyReveal>
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-700">Comparison</p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Side-by-Side Deliverables
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Compare exact monthly limits, editing quality, support priority, and paid ad
                management across all three plans.
              </p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-zinc-200">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50">
                    <th className="py-4 px-5 font-display text-sm font-semibold text-zinc-950 w-[40%]">
                      Deliverable
                    </th>
                    <th className="py-4 px-4 text-center font-display text-sm font-semibold text-zinc-950">
                      <div>Starter Growth</div>
                      <div className="mt-0.5 font-mono text-xs font-normal text-zinc-500 tabular-nums">
                        ₹10,500 / month
                      </div>
                    </th>
                    <th className="py-4 px-4 text-center font-display text-sm font-semibold text-blue-800 bg-blue-50/70">
                      <div>Growth Pro</div>
                      <div className="mt-0.5 font-mono text-xs font-normal text-blue-700 tabular-nums">
                        ₹13,500 / month
                      </div>
                    </th>
                    <th className="py-4 px-4 text-center font-display text-sm font-semibold text-zinc-950">
                      <div>Leadership Max</div>
                      <div className="mt-0.5 font-mono text-xs font-normal text-zinc-500 tabular-nums">
                        ₹15,500 / month
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PACKAGE_COMPARISON_GROUPS.map((group) => (
                    <GroupRows key={group.title} group={group} />
                  ))}
                </tbody>
              </table>
            </div>
          </LazyReveal>

          {/* Key Notes */}
          <LazyReveal className="mt-14 border-t border-zinc-200 pt-10">
            <p className="text-xs font-medium text-blue-700">Key Notes</p>
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
              {PACKAGE_KEY_NOTES.map((note) => (
                <div key={note.title} className="space-y-1">
                  <h3 className="font-display text-sm font-semibold text-zinc-950">
                    {note.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{note.detail}</p>
                </div>
              ))}
            </div>
          </LazyReveal>
        </div>
      </section>
    </div>
  );
}

function GroupRows({
  group,
}: {
  group: { title: string; rows: { label: string; starter: string; growth: string; leadership: string }[] };
}) {
  return (
    <>
      <tr className="border-y border-zinc-200 bg-zinc-50/90">
        <td
          colSpan={4}
          className="px-5 py-2.5 text-xs font-semibold tracking-wide text-zinc-500 uppercase"
        >
          {group.title}
        </td>
      </tr>
      {group.rows.map((row) => (
        <tr
          key={row.label}
          className="border-b border-zinc-100 last:border-b-0 transition-colors hover:bg-zinc-50/70"
        >
          <td className="px-5 py-3.5 text-zinc-800">{row.label}</td>
          <td className="px-4 py-3.5 text-center text-zinc-600 font-mono text-xs tabular-nums">
            {row.starter}
          </td>
          <td className="px-4 py-3.5 text-center font-medium text-zinc-950 bg-blue-50/40 font-mono text-xs tabular-nums">
            {row.growth}
          </td>
          <td className="px-4 py-3.5 text-center text-zinc-600 font-mono text-xs tabular-nums">
            {row.leadership}
          </td>
        </tr>
      ))}
    </>
  );
}
