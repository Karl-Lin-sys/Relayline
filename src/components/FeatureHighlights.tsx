import { useState } from 'react';
import { RotateCcw, Check } from 'lucide-react';
import { estimateCacheSavings } from '../utils/workflow';

const ROLLBACK_RELEASES = [
  {
    id: 'rel-284',
    version: 'Build #284',
    commit: '9f4a21c',
    timestamp: '14 minutes ago',
    summary: 'Auth token rotation & key vault commit',
    status: 'Current production',
  },
  {
    id: 'rel-283',
    version: 'Build #283',
    commit: '6a1c80d',
    timestamp: '3 hours ago',
    summary: 'Postgres connection pool timeout tuning',
    status: 'Verified snapshot',
  },
  {
    id: 'rel-282',
    version: 'Build #282',
    commit: '2e9b44f',
    timestamp: 'Yesterday',
    summary: 'Billing invoice PDF render fix',
    status: 'Verified snapshot',
  },
];

export function FeatureHighlights() {
  const [dailyBuilds, setDailyBuilds] = useState(45);
  const [coldMinutes, setColdMinutes] = useState(11);
  const [activeReleaseId, setActiveReleaseId] = useState(ROLLBACK_RELEASES[0].id);

  const savings = estimateCacheSavings(dailyBuilds, coldMinutes);

  return (
    <section id="features" className="border-b border-slate-200 bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">Core Workflow Architecture</p>
          <h2
            className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 md:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Four primitives that eliminate CI bottlenecks
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Every pull request receives an isolated build graph, deterministic cache layer, and instant rollback path without maintaining custom runner fleets.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01. Wide Card */}
          <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              01. Ephemeral PR Environments with Seeded Data
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every branch automatically spins up an isolated HTTPS preview backed by an anonymized copy-on-write Postgres snapshot. Reviewers test real schema migrations before merging.
            </p>
            <div className="mt-6 overflow-x-auto border-t border-slate-200 pt-5">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="pb-2 font-medium">Branch</th>
                    <th className="pb-2 font-medium">Database Seed</th>
                    <th className="pb-2 font-medium">Provision Time</th>
                    <th className="pb-2 text-right font-medium">Lifecycle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 font-mono text-slate-900">pr-418</td>
                    <td className="py-2.5">staging-anonymized</td>
                    <td className="py-2.5 font-mono tabular-nums">2.9s</td>
                    <td className="py-2.5 text-right text-emerald-700 font-medium">Active · 72h TTL</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-mono text-slate-900">pr-419</td>
                    <td className="py-2.5">edge-cache-fixture</td>
                    <td className="py-2.5 font-mono tabular-nums">1.8s</td>
                    <td className="py-2.5 text-right text-emerald-700 font-medium">Active · 48h TTL</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-mono text-slate-900">pr-414</td>
                    <td className="py-2.5">staging-anonymized</td>
                    <td className="py-2.5 font-mono tabular-nums">3.1s</td>
                    <td className="py-2.5 text-right text-slate-500">Merged · Torn down</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>

          {/* 02. Interactive Cache Calculator Card */}
          <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              02. Content-Addressed NVMe Cache
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Artifacts and dependency graphs are hashed by input contents and mounted directly over regional NVMe storage—no slow tarball downloads.
            </p>

            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="daily-builds-range" className="font-medium text-slate-700">
                    Daily team builds
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {dailyBuilds} / day
                  </span>
                </div>
                <input
                  id="daily-builds-range"
                  type="range"
                  min={10}
                  max={250}
                  step={5}
                  value={dailyBuilds}
                  onChange={(e) => setDailyBuilds(Number(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="cold-duration-range" className="font-medium text-slate-700">
                    Current cold build time
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {coldMinutes} min
                  </span>
                </div>
                <input
                  id="cold-duration-range"
                  type="range"
                  min={3}
                  max={35}
                  step={1}
                  value={coldMinutes}
                  onChange={(e) => setColdMinutes(Number(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-4">
                <div>
                  <p className="text-xs text-slate-500">Cached build time</p>
                  <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                    {savings.cachedDurationMin} min
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Engineer hours saved</p>
                  <p className="mt-1 font-display text-xl font-bold text-blue-700 tabular-nums">
                    {savings.hoursSavedPerMonth} hrs / mo
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* 03. Interactive Atomic Rollback Card */}
          <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              03. Instant Atomic Rollbacks
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every deployment keeps immutable edge pointers and container digests. Revert production traffic in under 400ms without re-running CI.
            </p>

            <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
              {ROLLBACK_RELEASES.map((release) => {
                const isActive = release.id === activeReleaseId;
                return (
                  <div
                    key={release.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-slate-900">{release.version}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-500">{release.commit}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-500">{release.timestamp}</span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-600">{release.summary}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveReleaseId(release.id)}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {isActive ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Active
                        </>
                      ) : (
                        <>
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          Restore
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </article>

          {/* 04. Wide Card: Affected Graph & Flaky Test Isolation */}
          <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              04. Affected Graph Pruning &amp; Flaky Test Quarantine
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Relayline parses your workspace dependency graph before scheduling runners. Only packages touched by a commit execute tests, while intermittent specs are automatically isolated and reported without blocking urgent hotfixes.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-xs text-slate-500">Workspace targets skipped</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                  74%
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Average monorepo package pruning across 40+ workspaces
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Cold runner boot time</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                  1.1s
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Firecracker microVMs ready on commit webhook arrival
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Automatic retry isolation</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                  99.2%
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  False-red PR blocks prevented via deterministic re-runs
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
