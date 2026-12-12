export type BillingCycle = 'monthly' | 'annual';

export interface PricingTier {
  id: 'starter' | 'team' | 'enterprise';
  name: string;
  audience: string;
  monthlyPrice: number;
  annualDiscountPercent: number;
  unitLabel: string;
  ctaLabel: string;
  highlighted?: boolean;
  limits: {
    buildMinutes: string;
    concurrentRunners: string;
    previewRetention: string;
    cacheStorage: string;
    security: string;
  };
  highlights: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For solo builders & open-source repos',
    monthlyPrice: 0,
    annualDiscountPercent: 0,
    unitLabel: 'forever free',
    ctaLabel: 'Start with Starter',
    limits: {
      buildMinutes: '1,500 min / mo',
      concurrentRunners: '2 concurrent',
      previewRetention: '24 hours',
      cacheStorage: '10 GB NVMe',
      security: 'GitHub & GitLab OAuth',
    },
    highlights: [
      'Up to 3 active repositories',
      'Ephemeral PR preview URLs',
      'Shared regional build cache',
      'Community forum support',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    audience: 'For growing engineering teams',
    monthlyPrice: 29,
    annualDiscountPercent: 20,
    unitLabel: 'per active committer / mo',
    ctaLabel: 'Start 14-day Team trial',
    highlighted: true,
    limits: {
      buildMinutes: '25,000 min / mo',
      concurrentRunners: '16 concurrent',
      previewRetention: '14 days',
      cacheStorage: '250 GB NVMe',
      security: 'Role-based preview access',
    },
    highlights: [
      'Unlimited repositories & monorepos',
      'Seeded ephemeral database branches',
      'Flaky test quarantine & auto-retry',
      'Instant atomic rollback history (90d)',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For regulated orgs at scale',
    monthlyPrice: 99,
    annualDiscountPercent: 20,
    unitLabel: 'per active committer / mo',
    ctaLabel: 'Request Enterprise setup',
    limits: {
      buildMinutes: 'Unlimited pooled',
      concurrentRunners: '64+ dedicated',
      previewRetention: 'Custom (up to 90d)',
      cacheStorage: '2 TB dedicated',
      security: 'SAML SSO, SCIM & SOC2 Type II',
    },
    highlights: [
      'Self-hosted or VPC-peered runners',
      'Hardware-isolated Firecracker sandboxes',
      'Audit log streaming to Datadog & Splunk',
      'Dedicated solutions engineer & 99.99% SLA',
    ],
  },
];

export interface ComputedTierPrice {
  effectiveMonthly: number;
  annualTotalPerSeat: number;
  annualSavingsPerSeat: number;
}

export function calculateTierPrice(tier: PricingTier, cycle: BillingCycle): ComputedTierPrice {
  if (tier.monthlyPrice === 0) {
    return {
      effectiveMonthly: 0,
      annualTotalPerSeat: 0,
      annualSavingsPerSeat: 0,
    };
  }

  if (cycle === 'monthly') {
    return {
      effectiveMonthly: tier.monthlyPrice,
      annualTotalPerSeat: tier.monthlyPrice * 12,
      annualSavingsPerSeat: 0,
    };
  }

  const discountedMonthly = Math.round(tier.monthlyPrice * (1 - tier.annualDiscountPercent / 100));
  const annualTotalPerSeat = discountedMonthly * 12;
  const annualSavingsPerSeat = tier.monthlyPrice * 12 - annualTotalPerSeat;

  return {
    effectiveMonthly: discountedMonthly,
    annualTotalPerSeat,
    annualSavingsPerSeat,
  };
}
