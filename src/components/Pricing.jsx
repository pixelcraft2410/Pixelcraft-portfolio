import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { studioConfig } from '../config/studioConfig';
import { useReveal } from '../hooks/useReveal';

const categoryBadges = {
  Website: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  'Canva Design': 'border-pink-400/35 bg-pink-500/15 text-pink-200',
  'Care & Updates': 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
};

export function Pricing({ onSelectService }) {
  const [headerRef, headerVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();
  const [tableRef, tableVisible] = useReveal();

  return (
    <section id="pricing" className="relative py-20 text-white sm:py-28">
      <div className="mx-auto max-w-container px-5 sm:px-8">
        {/* Header */}
        <div
          ref={headerRef}
          className={`reveal max-w-2xl ${headerVisible ? 'is-visible' : ''}`}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-300">
            Introductory Pricing &amp; Budgets
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Honest introductory budgets built for local businesses.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {studioConfig.pricing.note}
          </p>
        </div>

        {/* 3 Primary Website Cards */}
        <div
          ref={gridRef}
          className={`reveal mt-12 grid gap-8 lg:grid-cols-3 ${gridVisible ? 'is-visible' : ''}`}
        >
          {studioConfig.pricing.plans.map((plan) => {
            const isFeatured = plan.featured;
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 backdrop-blur-xl sm:p-8 ${
                  isFeatured
                    ? 'border border-cyan-400/50 bg-gradient-to-b from-blue-600/25 via-indigo-900/40 to-midnight-950/80 shadow-2xl shadow-blue-600/20'
                    : `glass-panel ${plan.accentColor}`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                    {plan.badge && (
                      <span className="rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-3 py-1 font-mono text-[11px] font-semibold text-white shadow">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 border-b border-white/15 pb-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-200">
                      {plan.priceLabel}
                    </p>
                    <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white">
                      {plan.startingPrice}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200">
                      {plan.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-slate-200">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/20 text-emerald-300">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(plan.serviceValue)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isFeatured
                        ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-lg shadow-blue-600/25 hover:brightness-110'
                        : 'border border-white/20 bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete Introductory Price List (Websites, Canva Designs & Maintenance) */}
        <div
          ref={tableRef}
          className={`reveal glass-panel mt-12 overflow-hidden rounded-3xl ${
            tableVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col justify-between gap-3 border-b border-white/15 bg-white/[0.04] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                  Complete Introductory Service &amp; Budget Guide
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Click any service below to pre-select it in the quote form.
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
              All Services • Transparent Rates
            </span>
          </div>

          <div className="divide-y divide-white/10">
            {studioConfig.pricing.rateTable.map((row) => (
              <div
                key={row.service}
                className="flex flex-col justify-between gap-4 px-6 py-4 transition-colors hover:bg-white/[0.05] sm:flex-row sm:items-center sm:px-8"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display text-base font-semibold text-white">
                      {row.service}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                        categoryBadges[row.category] || 'border-white/20 bg-white/10 text-white'
                      }`}
                    >
                      {row.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 sm:text-sm">{row.note}</p>
                </div>

                <div className="flex items-center justify-between gap-5 sm:justify-end">
                  <span className="font-display text-xl font-extrabold text-white sm:text-2xl">
                    {row.price}
                  </span>
                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(row.service)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/20 hover:text-white"
                  >
                    <span>Select</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-300">
          Domain registration and third-party paid hosting (if needed beyond free Vercel tiers) are
          billed separately at actual cost. Quotes are confirmed upfront before any work begins.
        </p>
      </div>
    </section>
  );
}
