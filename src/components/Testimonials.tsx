import { useState } from 'react';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarPath: string;
  initials: string;
  outcomeMetric: string;
  quote: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'maya-lin',
    name: 'Maya Lin',
    role: 'Director of Platform Engineering',
    company: 'Kestrel Pay',
    avatarPath: '/src/assets/images/avatar_maya_lin_1797060199221.jpg',
    initials: 'ML',
    outcomeMetric: '14m to 1m 48s median PR feedback',
    quote:
      'Our TypeScript monorepo used to stall behind 14-minute GitHub Actions queues. Moving to Relayline content-addressed caches cut median PR checks under two minutes across 42 engineers.',
  },
  {
    id: 'david-okafor',
    name: 'David Okafor',
    role: 'Principal Infrastructure Engineer',
    company: 'Veridian Cloud',
    avatarPath: '/src/assets/images/avatar_david_okafor_1797060199531.jpg',
    initials: 'DO',
    outcomeMetric: '68% lower CI compute spend in Q1',
    quote:
      'We eliminated custom Packer runner images and flaky artifact tarballs in a single afternoon. Affected graph pruning skips untouched services so we stopped paying for redundant builds.',
  },
  {
    id: 'hannah-lindqvist',
    name: 'Hannah Lindqvist',
    role: 'VP of Engineering',
    company: 'Nordic Ledger',
    avatarPath: '/src/assets/images/avatar_hannah_lindqvist_1797060200260.jpg',
    initials: 'HL',
    outcomeMetric: '0 rollback downtime events in 12 months',
    quote:
      'Product managers inspect real seeded preview branches on every pull request before merge. On the rare occasion a release regresses, atomic pointer rollbacks restore production traffic immediately.',
  },
];

function AvatarImage({ src, alt, initials }: { src: string; alt: string; initials: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-200 font-display text-sm font-semibold text-slate-700"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-full object-cover border border-slate-200"
    />
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="border-b border-slate-200 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700">Customer Proof</p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Measured speedups across production engineering teams
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            <div>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums md:text-2xl">
                1m 48s
              </p>
              <p className="mt-1 text-xs text-slate-600">Median PR check time</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums md:text-2xl">
                68%
              </p>
              <p className="mt-1 text-xs text-slate-600">Lower CI compute spend</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-slate-900 tabular-nums md:text-2xl">
                380ms
              </p>
              <p className="mt-1 text-xs text-slate-600">Median atomic rollback</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-6"
            >
              <div>
                <p className="text-xs font-semibold text-blue-700 tabular-nums">
                  {item.outcomeMetric}
                </p>
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-slate-200 pt-4">
                <AvatarImage src={item.avatarPath} alt={item.name} initials={item.initials} />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900">
                    {item.name}
                  </div>
                  <div className="text-xs leading-snug text-slate-600">
                    {item.role}, {item.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
