import { Check } from 'lucide-react';
import {
  BillingCycle,
  PRICING_TIERS,
  PricingTier,
  calculateTierPrice,
} from '../utils/pricing';

interface PricingSectionProps {
  billingCycle: BillingCycle;
  onChangeBillingCycle: (cycle: BillingCycle) => void;
  onSelectTier: (tier: PricingTier) => void;
}

const COMPARISON_ROWS: {
  label: string;
  key: keyof PricingTier['limits'];
}[] = [
  { label: 'Included build minutes', key: 'buildMinutes' },
  { label: 'Concurrent Firecracker runners', key: 'concurrentRunners' },
  { label: 'Ephemeral preview retention', key: 'previewRetention' },
  { label: 'Regional NVMe cache storage', key: 'cacheStorage' },
  { label: 'Access control & compliance', key: 'security' },
];

export function PricingSection({
  billingCycle,
  onChangeBillingCycle,
  onSelectTier,
}: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b border-slate-200 bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-700">Transparent Pricing</p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Predictable per-committer pricing with pooled build minutes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Only pay for active committers pushing code. Reviewers, product managers, and read-only observers join every workspace free.
            </p>
          </div>

          {/* Monthly vs Annual Segmented Toggle */}
          <div className="flex flex-col items-start gap-2 md:items-end">
            <div
              role="group"
              aria-label="Billing cadence"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-1"
            >
              <button
                type="button"
                aria-pressed={billingCycle === 'monthly'}
                onClick={() => onChangeBillingCycle('monthly')}
                className={`rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                  billingCycle === 'monthly'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                aria-pressed={billingCycle === 'annual'}
                onClick={() => onChangeBillingCycle('annual')}
                className={`rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                  billingCycle === 'annual'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual
              </button>
            </div>
            <p className="text-xs font-medium text-blue-700">
              {billingCycle === 'annual'
                ? 'Annual billing active · 20% discount applied'
                : 'Switch to annual billing to save 20% per seat'}
            </p>
          </div>
        </div>

        {/* Tier Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const computed = calculateTierPrice(tier, billingCycle);
            const isHighlighted = Boolean(tier.highlighted);

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl bg-white p-6 md:p-8 ${
                  isHighlighted
                    ? 'border-2 border-blue-700 shadow-sm'
                    : 'border border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {tier.name}
                    </h3>
                    {isHighlighted && (
                      <span className="text-xs font-semibold text-blue-700">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{tier.audience}</p>

                  <div className="mt-6 border-t border-slate-200 pt-6">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-4xl font-bold tracking-tight text-slate-900 tabular-nums">
                        ${computed.effectiveMonthly}
                      </span>
                      <span className="text-xs text-slate-600">{tier.unitLabel}</span>
                    </div>

                    <p className="mt-1.5 min-h-[1.25rem] text-xs text-slate-500 tabular-nums">
                      {tier.monthlyPrice === 0
                        ? 'No credit card required'
                        : billingCycle === 'annual'
                        ? `$${computed.annualTotalPerSeat.toLocaleString()} billed annually · Save $${computed.annualSavingsPerSeat.toLocaleString()}/seat`
                        : `$${computed.annualTotalPerSeat.toLocaleString()}/yr when billed monthly`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTier(tier)}
                    className={`mt-6 w-full rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      isHighlighted
                        ? 'bg-blue-700 text-white hover:bg-blue-800'
                        : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>

                  <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-700">
                    {tier.highlights.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tier Limits Matrix */}
        <div className="mt-12 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-6 py-4">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Tier specification comparison
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-6 py-3.5">Capability &amp; Quota</th>
                  {PRICING_TIERS.map((tier) => (
                    <th key={tier.id} className="px-6 py-3.5 text-slate-900">
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.key} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-medium text-slate-700">{row.label}</td>
                    {PRICING_TIERS.map((tier) => (
                      <td key={tier.id} className="px-6 py-3.5 font-mono text-xs text-slate-800 tabular-nums">
                        {tier.limits[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
